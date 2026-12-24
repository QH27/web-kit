"use client"

import "./globals.css"

import ErrorPage from "./error"

/**
 * Thay cho cả root layout khi chính nó hỏng, nên phải tự có <html> và <body>.
 * Font và theme do root layout đặt cũng không còn: ở đây dùng font của máy và
 * luôn là giao diện sáng.
 */
export default function GlobalError(
  props: React.ComponentProps<typeof ErrorPage>
) {
  return (
    <html lang="vi">
      <body style={{ fontFamily: "system-ui, sans-serif" }}>
        <title>Có lỗi xảy ra · web-kit</title>
        <ErrorPage {...props} />
      </body>
    </html>
  )
}
