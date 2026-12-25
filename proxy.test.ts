// @vitest-environment node
import { unstable_doesMiddlewareMatch as doesProxyMatch } from "next/experimental/testing/server"
import { NextRequest } from "next/server"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { config, proxy } from "./proxy"

const nest = vi.fn<typeof fetch>()

beforeEach(() => {
  nest.mockReset()
  vi.stubGlobal("fetch", nest)
  vi.stubEnv("NEST_API_URL", "http://nest.test")
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

function visit(path: string, cookie = "") {
  return new NextRequest(`http://localhost:3000${path}`, {
    headers: { Cookie: cookie },
  })
}

const reused = {
  statusCode: 401,
  errorCode: "refresh_token_reused",
  message: "Refresh token đã được dùng",
  requestId: "req-1",
}

describe("proxy", () => {
  it.each(["", "wk_access=a1", "wk_access=a1; wk_refresh=r1"])(
    "cookie %j thì cho đi tiếp, không gọi nest-kit",
    async (cookie) => {
      const response = await proxy(visit("/", cookie))

      expect(response.headers.get("x-middleware-next")).toBe("1")
      expect(nest).not.toHaveBeenCalled()
    }
  )

  it("chỉ còn wk_refresh thì làm mới cho cả request này lẫn trình duyệt", async () => {
    nest.mockResolvedValue(
      Response.json({ accessToken: "a2", refreshToken: "r2", expiresIn: 900 })
    )
    const request = visit("/", "wk_refresh=lam-moi; theme=dark")

    const response = await proxy(request)

    expect(request.headers.get("Cookie")).toBe(
      "wk_refresh=r2; theme=dark; wk_access=a2"
    )
    expect(response.cookies.get("wk_access")).toMatchObject({
      value: "a2",
      httpOnly: true,
      maxAge: 870,
    })
    expect(response.cookies.get("wk_refresh")).toMatchObject({
      value: "r2",
      httpOnly: true,
    })
  })

  it("refresh trả 401: trang thì về /login, API thì nhận body lỗi, đều xoá cookie", async () => {
    nest.mockImplementation(async () => Response.json(reused, { status: 401 }))

    const page = await proxy(visit("/profile", "wk_refresh=het-han-1"))
    expect(page.status).toBe(307)
    expect(page.headers.get("Location")).toBe("http://localhost:3000/login")

    const api = await proxy(visit("/api/v1/orders", "wk_refresh=het-han-2"))
    expect(api.status).toBe(401)
    await expect(api.json()).resolves.toEqual(reused)

    for (const response of [page, api]) {
      expect(response.cookies.get("wk_access")?.value).toBe("")
      expect(response.cookies.get("wk_refresh")?.value).toBe("")
    }
  })

  it("nest-kit hỏng: trang ghi log rồi đi tiếp không xoá cookie, API vẫn báo lỗi", async () => {
    nest.mockRejectedValue(new TypeError("fetch failed"))
    const errorLog = vi.spyOn(console, "error").mockImplementation(() => {})

    try {
      const page = await proxy(visit("/", "wk_refresh=mat-mang-page"))
      expect(page.headers.get("x-middleware-next")).toBe("1")
      expect(page.cookies.get("wk_access")).toBeUndefined()
      expect(page.cookies.get("wk_refresh")).toBeUndefined()
      expect(errorLog).toHaveBeenCalledTimes(1)

      await expect(
        proxy(visit("/api/v1/orders", "wk_refresh=mat-mang-api"))
      ).rejects.toThrow("fetch failed")
    } finally {
      errorLog.mockRestore()
    }
  })

  it.each([
    ["/", true],
    ["/login", true],
    ["/mode-toggle", true],
    ["/api/v1/orders", true],
    ["/api/v1/files/anh.png", true],
    ["/api/auth/me", true],
    ["/api/auth/logout", true],
    ["/api/auth/login", false],
    ["/api/auth/register", false],
    ["/_next/static/chunks/app.js", false],
    ["/favicon.ico", false],
    ["/next.svg", false],
  ])("%s có chạy qua proxy: %s", (url, matched) => {
    expect(doesProxyMatch({ config, url })).toBe(matched)
  })
})
