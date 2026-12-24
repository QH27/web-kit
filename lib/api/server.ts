import "server-only"

import { cookies } from "next/headers"
import type * as z from "zod"

import { nestUrl } from "./env"
import { readResponse } from "./errors"
import { ACCESS_COOKIE } from "./session"

/** Gọi nest-kit kèm Bearer của phiên hiện tại, trả response thô cho route handler. */
export async function fetchNest(path: string, init: RequestInit = {}) {
  const accessToken = (await cookies()).get(ACCESS_COOKIE)?.value
  const headers = new Headers(init.headers)
  if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`)
  return fetch(nestUrl(path), { ...init, headers })
}

/**
 * Server Component lấy dữ liệu từ nest-kit. `path` tính từ /api/v1, ví dụ
 * "/orders?limit=20". Ném `ApiError` khi API trả lỗi.
 */
export async function serverApi<T>(path: string, schema: z.ZodType<T>) {
  return readResponse(await fetchNest(path), schema)
}
