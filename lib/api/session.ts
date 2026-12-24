import "server-only"

import type { NextResponse } from "next/server"
import * as z from "zod"

export const ACCESS_COOKIE = "wk_access"
export const REFRESH_COOKIE = "wk_refresh"

// Cookie hết hạn sớm hơn token thật: còn `wk_access` nghĩa là token còn dùng được.
const EXPIRY_MARGIN_SECONDS = 30

export const tokensSchema = z.object({
  accessToken: z.string().min(1),
  refreshToken: z.string().min(1),
  // Ngắn hơn thì trừ khoảng an toàn xong gần như không còn thời gian dùng.
  expiresIn: z.int().gt(60),
})

export type Tokens = z.infer<typeof tokensSchema>

/** Nhận `await cookies()` trong route handler hoặc `response.cookies` trong proxy. */
type CookieStore = Pick<NextResponse["cookies"], "set" | "delete">

export function writeSession(store: CookieStore, tokens: Tokens) {
  const options = {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
  } as const

  store.set(ACCESS_COOKIE, tokens.accessToken, {
    ...options,
    maxAge: tokens.expiresIn - EXPIRY_MARGIN_SECONDS,
  })
  // Contract chưa nêu thời hạn refresh token nên đây là cookie phiên.
  store.set(REFRESH_COOKIE, tokens.refreshToken, options)
}

export function clearSession(store: CookieStore) {
  store.delete(ACCESS_COOKIE)
  store.delete(REFRESH_COOKIE)
}
