"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { ErrorState } from "@/registry/ui/error-state"

/** Lần thử đầu vẫn lỗi, lần thứ hai thì tải được. */
export function RetryDemo() {
  const [attempts, setAttempts] = useState(0)

  async function retry() {
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setAttempts((count) => count + 1)
  }

  if (attempts >= 2) {
    return (
      <div className="flex flex-col items-center gap-3 p-6 text-sm">
        <p>Đã tải được dữ liệu.</p>
        <Button variant="outline" onClick={() => setAttempts(0)}>
          Xem lại lỗi
        </Button>
      </div>
    )
  }

  return (
    <ErrorState
      error={{
        errorCode: "internal_error",
        message:
          attempts === 0
            ? "Không tải được danh sách đơn hàng."
            : "Vẫn chưa tải được danh sách đơn hàng.",
        requestId: `req_7f39-${attempts}`,
      }}
      onRetry={retry}
    />
  )
}

export function CrashDemo() {
  const [crashed, setCrashed] = useState(false)
  if (crashed) throw new Error("Lỗi thử từ trang gallery Error State")

  return (
    <Button variant="outline" onClick={() => setCrashed(true)}>
      Ném lỗi khi render
    </Button>
  )
}
