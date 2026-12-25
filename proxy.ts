import { NextResponse, type NextRequest } from "next/server"

import { ApiError } from "@/lib/api/errors"
import { refreshOnce } from "@/lib/api/refresh"
import {
  ACCESS_COOKIE,
  clearSession,
  REFRESH_COOKIE,
  writeSession,
  type Tokens,
} from "@/lib/api/session"

/** Làm mới token trước khi render, vì Server Component không ghi được cookie. */
export async function proxy(request: NextRequest) {
  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value
  if (request.cookies.has(ACCESS_COOKIE) || !refreshToken) {
    return NextResponse.next()
  }

  let tokens: Tokens
  try {
    tokens = await refreshOnce(refreshToken)
  } catch (error) {
    if (error instanceof ApiError && error.statusCode === 401) {
      return endSession(request, error)
    }
    if (!request.nextUrl.pathname.startsWith("/api/")) {
      console.error("[proxy] Không thể làm mới phiên:", error)
      return NextResponse.next()
    }
    throw error
  }

  // Route handler và Server Component phía sau phải thấy token mới ngay trong
  // request này, còn trình duyệt nhận cookie mới qua response.
  request.cookies.set(ACCESS_COOKIE, tokens.accessToken)
  request.cookies.set(REFRESH_COOKIE, tokens.refreshToken)
  const response = NextResponse.next({ request: { headers: request.headers } })
  writeSession(response.cookies, tokens)
  return response
}

function endSession(request: NextRequest, error: ApiError) {
  const response = request.nextUrl.pathname.startsWith("/api/")
    ? NextResponse.json(error.body, { status: error.statusCode })
    : NextResponse.redirect(new URL("/login", request.url))
  clearSession(response.cookies)
  return response
}

export const config = {
  matcher: [
    // Route handler, trừ hai route tạo phiên mới.
    "/api/((?!auth/login$|auth/register$).*)",
    // Trang, trừ asset của Next và file trong public/.
    "/((?!api/|_next/|.*\\.(?:ico|svg|png|jpg|jpeg|webp|txt|xml)$).*)",
  ],
}
