// @vitest-environment node
import { NextResponse } from "next/server"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { loginSchema } from "@/lib/api/auth-schemas"
import { signIn, signOut } from "@/lib/api/handler"

// Lọ cookie của route handler, đọc lại được bằng header Set-Cookie.
let jar: NextResponse
vi.mock("next/headers", () => ({ cookies: async () => jar.cookies }))

const nest = vi.fn<typeof fetch>()

beforeEach(() => {
  jar = new NextResponse()
  nest.mockReset()
  vi.stubGlobal("fetch", nest)
  vi.stubEnv("NEST_API_URL", "http://nest.test")
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

function post(body: unknown, origin = "http://localhost:3000") {
  return new Request("http://localhost:3000/api/auth/login", {
    method: "POST",
    headers: { Host: "localhost:3000", Origin: origin },
    body: JSON.stringify(body),
  })
}

const credentials = { email: "an@example.com", password: "mat-khau" }

const invalidCredentials = {
  statusCode: 401,
  errorCode: "invalid_credentials",
  message: "Email hoặc mật khẩu không đúng",
  requestId: "req-1",
}

const expired =
  /^wk_(access|refresh)=; Path=\/; Expires=Thu, 01 Jan 1970 00:00:00 GMT$/

describe("signIn", () => {
  it("cất token vào cookie HttpOnly, chỉ trả user", async () => {
    nest.mockResolvedValue(
      Response.json({
        accessToken: "access-1",
        refreshToken: "refresh-1",
        expiresIn: 900,
        user: { id: "u1" },
      })
    )

    const response = await signIn(post(credentials), "/auth/login", loginSchema)

    expect(response.status).toBe(200)
    await expect(response.json()).resolves.toEqual({ id: "u1" })
    const [access, refresh] = jar.headers.getSetCookie()
    expect(access).toMatch(/^wk_access=access-1; Path=\/;.* Max-Age=870;/)
    expect(access).toMatch(/HttpOnly; SameSite=lax$/)
    expect(refresh).toBe(
      "wk_refresh=refresh-1; Path=/; HttpOnly; SameSite=lax"
    )
  })

  it("nest-kit trả lỗi thì chuyển nguyên, không đặt cookie", async () => {
    nest.mockResolvedValue(Response.json(invalidCredentials, { status: 401 }))

    const response = await signIn(post(credentials), "/auth/login", loginSchema)

    expect(response.status).toBe(401)
    await expect(response.json()).resolves.toEqual(invalidCredentials)
    expect(jar.headers.getSetCookie()).toEqual([])
  })

  it("dữ liệu sai thì trả fieldErrors, không gọi nest-kit", async () => {
    const response = await signIn(
      post({ email: "an@", password: "" }),
      "/auth/login",
      loginSchema
    )

    expect(response.status).toBe(400)
    await expect(response.json()).resolves.toMatchObject({
      errorCode: "validation_failed",
      fieldErrors: [
        { field: "email", message: "Email không đúng định dạng" },
        { field: "password", message: "Nhập mật khẩu" },
      ],
    })
    expect(nest).not.toHaveBeenCalled()
  })

  it.each(["https://ke-xau.example", "null"])(
    "Origin %s thì trả 403, không gọi nest-kit",
    async (origin) => {
      const response = await signIn(
        post(credentials, origin),
        "/auth/login",
        loginSchema
      )

      expect(response.status).toBe(403)
      expect(nest).not.toHaveBeenCalled()
    }
  )
})

describe("signOut", () => {
  it.each([
    ["204", new Response(null, { status: 204 }), 204],
    ["401, phiên đã chết sẵn", new Response("{}", { status: 401 }), 204],
    ["500", new Response("{}", { status: 500 }), 500],
  ])("nest-kit trả %s thì vẫn xoá cookie", async (_, upstream, status) => {
    const response = await signOut(post({}), async () => upstream)

    expect(response.status).toBe(status)
    const cookies = jar.headers.getSetCookie()
    expect(cookies).toHaveLength(2)
    for (const cookie of cookies) expect(cookie).toMatch(expired)
  })

  it("không gọi được nest-kit thì vẫn xoá cookie và báo lỗi", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {})
    const failure = new TypeError("fetch failed")

    const response = await signOut(post({}), () => Promise.reject(failure))

    expect(response.status).toBe(500)
    await expect(response.json()).resolves.toMatchObject({
      errorCode: "internal_error",
    })
    expect(jar.headers.getSetCookie()).toHaveLength(2)
    expect(log).toHaveBeenCalledWith(failure)
    log.mockRestore()
  })
})
