// @vitest-environment node
import { createServer, type Server } from "node:http"
import type { AddressInfo } from "node:net"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { ApiError } from "@/lib/api/errors"
import { refreshOnce } from "@/lib/api/refresh"

// nest-kit giả: đếm số request refresh và trả lời theo `reply`.
let server: Server
let received: string[]
let reply: { status: number; body: unknown }

const success = {
  status: 200,
  body: { accessToken: "access-2", refreshToken: "refresh-2", expiresIn: 900 },
}

const reused = {
  status: 401,
  body: {
    statusCode: 401,
    errorCode: "refresh_token_reused",
    message: "Refresh token đã được dùng",
    requestId: "req-1",
  },
}

beforeEach(async () => {
  received = []
  reply = success
  server = createServer((request, response) => {
    let body = ""
    request.on("data", (chunk) => (body += chunk))
    request.on("end", () => {
      received.push(`${request.method} ${request.url} ${body}`)
      response.writeHead(reply.status, { "Content-Type": "application/json" })
      response.end(JSON.stringify(reply.body))
    })
  })
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve))
  const { port } = server.address() as AddressInfo
  vi.stubEnv("NEST_API_URL", `http://127.0.0.1:${port}`)
  // Chỉ giả đồng hồ, giữ nguyên timer thật để request mạng chạy được.
  vi.useFakeTimers({ toFake: ["Date"] })
})

afterEach(async () => {
  vi.useRealTimers()
  vi.unstubAllEnvs()
  await new Promise((resolve) => server.close(resolve))
})

function callFiveTimes(refreshToken: string) {
  return Array.from({ length: 5 }, () => refreshOnce(refreshToken))
}

describe("refreshOnce", () => {
  it("5 lời gọi đồng thời chỉ tạo 1 request", async () => {
    const results = await Promise.all(callFiveTimes("dong-thoi"))

    expect(received).toEqual([
      'POST /api/v1/auth/refresh {"refreshToken":"dong-thoi"}',
    ])
    for (const tokens of results) expect(tokens).toEqual(success.body)
  })

  it("gọi lại trong 30 giây thì dùng kết quả cũ, quá 30 giây mới gọi tiếp", async () => {
    await refreshOnce("goi-lai")

    vi.setSystemTime(Date.now() + 29_000)
    await refreshOnce("goi-lai")
    expect(received).toHaveLength(1)

    vi.setSystemTime(Date.now() + 2_000)
    await refreshOnce("goi-lai")
    expect(received).toHaveLength(2)
  })

  it("nest-kit trả lỗi thì cả 5 lời gọi nhận lỗi đó, lời gọi sau không bị kẹt", async () => {
    reply = reused
    const results = await Promise.allSettled(callFiveTimes("bi-loi"))

    expect(received).toHaveLength(1)
    for (const result of results) {
      expect(result).toMatchObject({
        status: "rejected",
        reason: { errorCode: "refresh_token_reused", statusCode: 401 },
      })
      expect((result as PromiseRejectedResult).reason).toBeInstanceOf(ApiError)
    }

    reply = success
    await expect(refreshOnce("bi-loi")).resolves.toEqual(success.body)
    expect(received).toHaveLength(2)
  })
})
