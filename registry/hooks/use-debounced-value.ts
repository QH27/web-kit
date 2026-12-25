"use client"

import { useEffect, useState } from "react"

/** Trì hoãn cập nhật một giá trị trong `delayMs` mili-giây sau lần đổi cuối cùng. */
export function useDebouncedValue<T>(value: T, delayMs: number): T {
  if (!Number.isFinite(delayMs) || delayMs < 0) {
    throw new RangeError(
      `delayMs phải là số không âm hữu hạn, nhận được: ${String(delayMs)}`
    )
  }

  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    if (delayMs === 0) return
    const timer = setTimeout(() => {
      setDebounced(value)
    }, delayMs)
    return () => clearTimeout(timer)
  }, [value, delayMs])

  return delayMs === 0 ? value : debounced
}
