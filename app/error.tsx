"use client"

import { ApiError } from "@/lib/api/errors"
import { ErrorState } from "@/registry/ui/error-state"

type ErrorPageProps = {
  error: unknown
  retry: () => void
}

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  return (
    <main className="flex min-h-svh flex-col">
      <ErrorState error={toView(error)} onRetry={retry} />
    </main>
  )
}

// Lỗi ngoài contract chỉ báo chung, vì message của nó viết cho lập trình viên.
// Chi tiết đã có trong console (Next.js tự ghi) hoặc trong log của server, tìm
// theo `digest`.
function toView(error: unknown) {
  if (error instanceof ApiError) return error
  const digest =
    error instanceof Error && "digest" in error ? String(error.digest) : undefined
  return { message: "Trang này gặp lỗi khi hiển thị.", requestId: digest }
}
