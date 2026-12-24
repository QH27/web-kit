import type * as z from "zod"

import { readResponse } from "./errors"

type RequestOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE"
  /** Gửi dạng JSON. */
  body?: unknown
  signal?: AbortSignal
}

/**
 * Trình duyệt gọi route handler của Next, ví dụ "/api/v1/orders". Dùng làm
 * `queryFn`, `mutationFn` của TanStack Query. Ném `ApiError` khi API trả lỗi;
 * 401 do app/providers.tsx xử lý.
 */
export async function browserApi<T>(
  path: `/api/${string}`,
  schema: z.ZodType<T>,
  { method = "GET", body, signal }: RequestOptions = {}
) {
  const response = await fetch(path, {
    method,
    headers:
      body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal,
  })
  return readResponse(response, schema)
}
