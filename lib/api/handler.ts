import "server-only"

import { cookies } from "next/headers"
import type * as z from "zod"

import { userSchema } from "./auth-schemas"
import { nestUrl } from "./env"
import { readResponse, type ApiErrorBody } from "./errors"
import { clearSession, tokensSchema, writeSession } from "./session"

/** Lỗi do chính Next trả, cùng dạng với lỗi của nest-kit. */
export function errorResponse(error: Omit<ApiErrorBody, "requestId">) {
  const body: ApiErrorBody = { ...error, requestId: crypto.randomUUID() }
  return Response.json(body, { status: body.statusCode })
}

/** Chuyển nguyên status và body của nest-kit về trình duyệt. */
export function relay(upstream: Response) {
  const headers = new Headers()
  for (const name of ["Content-Type", "Retry-After"]) {
    const value = upstream.headers.get(name)
    if (value) headers.set(name, value)
  }
  return new Response(upstream.body, { status: upstream.status, headers })
}

/** Gọi đầu mọi handler đổi dữ liệu. Có trả về nghĩa là request đến từ trang khác. */
export function rejectCrossOrigin(request: Request) {
  const host = request.headers.get("Host")
  const origin = request.headers.get("Origin")
  if (origin === `https://${host}` || origin === `http://${host}`) return
  return errorResponse({
    statusCode: 403,
    errorCode: "forbidden",
    message: "Yêu cầu đến từ một trang khác nên bị từ chối",
  })
}

const signInResponseSchema = tokensSchema.extend({ user: userSchema })

/** Đăng nhập hoặc đăng ký: token vào cookie HttpOnly, trình duyệt chỉ nhận `user`. */
export async function signIn(
  request: Request,
  path: "/auth/login" | "/auth/register",
  bodySchema: z.ZodType
) {
  const rejected = rejectCrossOrigin(request)
  if (rejected) return rejected

  // Body không phải JSON thì coi như không gửi gì, để schema báo lỗi.
  const body = bodySchema.safeParse(
    await request.json().catch(() => undefined)
  )
  if (!body.success) {
    return errorResponse({
      statusCode: 400,
      errorCode: "validation_failed",
      message: "Dữ liệu không hợp lệ",
      fieldErrors: body.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    })
  }

  const upstream = await fetch(nestUrl(path), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body.data),
  })
  if (!upstream.ok) return relay(upstream)

  const { user, ...tokens } = await readResponse(upstream, signInResponseSchema)
  writeSession(await cookies(), tokens)
  return Response.json(user, { status: upstream.status })
}

/** Đăng xuất: xoá cookie dù thu hồi được hay không. 401 nghĩa là phiên đã chết sẵn. */
export async function signOut(request: Request, revoke: () => Promise<Response>) {
  const rejected = rejectCrossOrigin(request)
  if (rejected) return rejected

  const upstream = await revoke().catch((error: unknown) => {
    // Next chỉ gửi cookie kèm response mà handler trả về. Để lỗi này ném tiếp
    // thì lệnh xoá cookie mất theo và phiên còn nguyên trong trình duyệt.
    console.error(error)
    return errorResponse({
      statusCode: 500,
      errorCode: "internal_error",
      message:
        "Đã đăng xuất ở trình duyệt này, nhưng máy chủ chưa thu hồi được phiên",
    })
  })
  clearSession(await cookies())
  if (upstream.ok || upstream.status === 401) {
    return new Response(null, { status: 204 })
  }
  return relay(upstream)
}
