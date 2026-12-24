// @vitest-environment node
import { NextRequest, NextResponse } from "next/server"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { GET, POST } from "./route"

let jar: NextResponse
vi.mock("next/headers", () => ({ cookies: async () => jar.cookies }))

const nest = vi.fn<typeof fetch>()

beforeEach(() => {
  jar = new NextResponse()
  jar.cookies.set("wk_access", "access-1")
  nest.mockReset()
  vi.stubGlobal("fetch", nest)
  vi.stubEnv("NEST_API_URL", "http://nest.test")
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

const site = "http://localhost:3000"

describe("/api/v1/*", () => {
  it("gọi cùng đường dẫn ở nest-kit kèm Bearer, không kèm cookie", async () => {
    nest.mockResolvedValue(
      new Response('{"items":[],"nextCursor":null}', {
        status: 429,
        headers: {
          "Content-Type": "application/json",
          "Retry-After": "30",
          "X-Powered-By": "nest",
        },
      })
    )

    const response = await GET(
      new NextRequest(`${site}/api/v1/orders/a%2Fb?limit=20`, {
        headers: { Cookie: "wk_access=access-1; wk_refresh=refresh-1" },
      })
    )

    const [url, init] = nest.mock.calls[0]
    expect(String(url)).toBe("http://nest.test/api/v1/orders/a%2Fb?limit=20")
    expect([...new Headers(init?.headers)]).toEqual([
      ["authorization", "Bearer access-1"],
    ])
    expect(response.status).toBe(429)
    expect(Object.fromEntries(response.headers)).toEqual({
      "content-type": "application/json",
      "retry-after": "30",
    })
    await expect(response.text()).resolves.toBe('{"items":[],"nextCursor":null}')
  })

  // nest-kit trả token trong body của /auth/*.
  it.each([
    "/api/v1/auth/refresh",
    "/api/v1/AUTH/login",
    "/api/v1/%61uth/login",
    "/api/v1/auth%2Flogin",
    "/api/v1/orders/../auth/login",
    "/api/v1//auth/login",
  ])("chặn %s", async (path) => {
    const response = await POST(
      new NextRequest(site + path, {
        method: "POST",
        headers: { Host: "localhost:3000", Origin: site },
      })
    )

    expect(response.status).toBe(404)
    expect(nest).not.toHaveBeenCalled()
  })

  it("đổi dữ liệu từ trang khác thì trả 403", async () => {
    const response = await POST(
      new NextRequest(`${site}/api/v1/orders`, {
        method: "POST",
        headers: { Host: "localhost:3000", Origin: "https://ke-xau.example" },
      })
    )

    expect(response.status).toBe(403)
    expect(nest).not.toHaveBeenCalled()
  })
})
