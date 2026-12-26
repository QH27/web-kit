"use client"

import { useCallback, useEffect, useRef, useState } from "react"

export type UseCopyToClipboardOptions = {
  /** Thời gian (ms) tự đưa `copied` về `false` sau khi copy thành công (mặc định `2000`). */
  resetAfterMs?: number
}

export type UseCopyToClipboardResult = {
  copied: boolean
  copy: (text: string) => Promise<void>
  reset: () => void
}

/**
 * Copy chuỗi vào clipboard qua `navigator.clipboard.writeText`.
 * Nếu trình duyệt không hỗ trợ hoặc thao tác thất bại sẽ đặt `copied = false` và ném lại lỗi.
 */
export function useCopyToClipboard(
  options?: UseCopyToClipboardOptions
): UseCopyToClipboardResult {
  const resetAfterMs = options?.resetAfterMs ?? 2000
  if (!Number.isFinite(resetAfterMs) || resetAfterMs < 0) {
    throw new RangeError(
      `resetAfterMs phải là số không âm hữu hạn, nhận được: ${String(resetAfterMs)}`
    )
  }

  const [copied, setCopied] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isMountedRef = useRef(true)

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  useEffect(() => {
    isMountedRef.current = true
    return () => {
      isMountedRef.current = false
      clearTimer()
    }
  }, [clearTimer])

  const reset = useCallback(() => {
    clearTimer()
    setCopied(false)
  }, [clearTimer])

  const copy = useCallback(
    async (text: string) => {
      clearTimer()

      if (
        typeof navigator === "undefined" ||
        typeof navigator.clipboard?.writeText !== "function"
      ) {
        if (isMountedRef.current) setCopied(false)
        throw new Error("Clipboard API không khả dụng trong môi trường hiện tại")
      }

      try {
        await navigator.clipboard.writeText(text)
      } catch (error) {
        if (isMountedRef.current) setCopied(false)
        throw error
      }

      if (!isMountedRef.current) return

      setCopied(true)
      if (resetAfterMs > 0) {
        timerRef.current = setTimeout(() => {
          timerRef.current = null
          if (isMountedRef.current) {
            setCopied(false)
          }
        }, resetAfterMs)
      }
    },
    [clearTimer, resetAfterMs]
  )

  return { copied, copy, reset }
}
