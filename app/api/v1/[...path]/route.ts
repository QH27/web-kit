import type { NextRequest } from "next/server"

import { errorResponse, rejectCrossOrigin, relay } from "@/lib/api/handler"
import { fetchNest } from "@/lib/api/server"

export function GET(request: NextRequest) {
  return forward(request)
}

async function mutate(request: NextRequest) {
  return (
    rejectCrossOrigin(request) ?? forward(request, await request.arrayBuffer())
  )
}

export { mutate as POST, mutate as PATCH, mutate as DELETE }

/** Chuyển request tới cùng đường dẫn ở nest-kit, gắn Bearer của phiên hiện tại. */
async function forward(request: NextRequest, body?: ArrayBuffer) {
  const { pathname, search } = request.nextUrl
  const path = pathname.slice("/api/v1".length)

  // nest-kit trả token trong body của /auth/*. Nhóm này chỉ đi qua /api/auth/*
  // của Next, nơi token được cất vào cookie. So trên đường dẫn đã giải mã và
  // không phân biệt hoa thường, như cách nest-kit khớp route.
  if (/^\/+auth(\/|$)/i.test(decodeURIComponent(path))) {
    return errorResponse({
      statusCode: 404,
      errorCode: "not_found",
      message: "Không có đường dẫn này. Đăng nhập đi qua /api/auth",
    })
  }

  const contentType = request.headers.get("Content-Type")
  return relay(
    await fetchNest(path + search, {
      method: request.method,
      headers: contentType ? { "Content-Type": contentType } : undefined,
      body,
    })
  )
}
