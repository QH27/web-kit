import "server-only"

import * as z from "zod"

const envSchema = z.object({
  NEST_API_URL: z.url("Phải là URL của nest-kit, ví dụ http://localhost:3001"),
})

/**
 * URL của một endpoint nest-kit. `path` tính từ /api/v1, ví dụ "/auth/login".
 *
 * Biến môi trường được kiểm ở đây, không phải lúc import: proxy.ts import file
 * này ở mọi request, nên kiểm lúc import thì thiếu biến là cả gallery và
 * `next build` cùng hỏng dù không gọi tới nest-kit.
 */
export function nestUrl(path: string) {
  const env = envSchema.safeParse(process.env)
  if (!env.success) {
    throw new Error(
      `Biến môi trường chưa đúng, xem .env.example:\n${z.prettifyError(env.error)}`
    )
  }
  return new URL(`/api/v1${path}`, env.data.NEST_API_URL)
}
