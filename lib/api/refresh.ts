import "server-only"

import { createHash } from "node:crypto"

import { nestUrl } from "./env"
import { readResponse } from "./errors"
import { tokensSchema, type Tokens } from "./session"

const KEEP_RESULT_MS = 30_000

type Entry = { tokens: Promise<Tokens>; expiresAt: number }

// State dùng chung giữa các request, cố ý: refresh token chỉ dùng được một lần,
// nên mọi request mang cùng token phải nhận chung một kết quả. Chỉ đúng khi app
// chạy một tiến trình, xem "Giới hạn" trong docs/ARCHITECTURE.md.
const entries = new Map<string, Entry>()

/** Đổi refresh token lấy cặp token mới. Mỗi refresh token chỉ gọi nest-kit một lần. */
export function refreshOnce(refreshToken: string): Promise<Tokens> {
  const now = Date.now()
  for (const [key, entry] of entries) {
    if (entry.expiresAt <= now) entries.delete(key)
  }

  const key = createHash("sha256").update(refreshToken).digest("hex")
  const existing = entries.get(key)
  if (existing) return existing.tokens

  const entry: Entry = {
    tokens: requestRefresh(refreshToken),
    expiresAt: Infinity,
  }
  entries.set(key, entry)
  entry.tokens.then(
    // Request gửi đi trước khi trình duyệt nhận cookie mới vẫn mang token cũ.
    () => (entry.expiresAt = Date.now() + KEEP_RESULT_MS),
    () => entries.delete(key)
  )
  return entry.tokens
}

async function requestRefresh(refreshToken: string) {
  const response = await fetch(nestUrl("/auth/refresh"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
  })
  return readResponse(response, tokensSchema)
}
