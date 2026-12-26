"use client"

import { useEffect, useRef, useState } from "react"

export type CountdownResult = {
  remainingMs: number
  days: number
  hours: number
  minutes: number
  seconds: number
  isFinished: boolean
}

export type UseCountdownOptions = {
  /** Chu kỳ cập nhật UI theo mili-giây (mặc định `1000`). */
  intervalMs?: number
  /** Callback gọi tối đa một lần cho mỗi mốc đích khi đếm ngược chạm `0`. */
  onComplete?: () => void
}

/** Tách số mili-giây còn lại thành ngày, giờ, phút, giây và cờ `isFinished`. */
export function splitCountdownMs(ms: number): CountdownResult {
  const remainingMs = Number.isFinite(ms) && ms > 0 ? ms : 0
  const totalSeconds = Math.floor(remainingMs / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return {
    remainingMs,
    days,
    hours,
    minutes,
    seconds,
    isFinished: remainingMs === 0,
  }
}

function resolveTargetMs(targetTime: Date | number | null): number | null {
  if (targetTime === null) return null
  const ms = targetTime instanceof Date ? targetTime.getTime() : targetTime
  return Number.isFinite(ms) ? ms : null
}

/**
 * Đếm ngược tới một mốc thời gian đích bằng cách lấy hiệu `targetMs - Date.now()`
 * trên mỗi tick (không cộng dồn `setInterval`), tự dừng và dọn timer khi chạm 0 hoặc unmount.
 */
export function useCountdown(
  targetTime: Date | number | null,
  options?: UseCountdownOptions
): CountdownResult {
  const intervalMs = options?.intervalMs ?? 1000
  if (!Number.isFinite(intervalMs) || intervalMs <= 0) {
    throw new RangeError(
      `intervalMs phải là số dương hữu hạn, nhận được: ${String(intervalMs)}`
    )
  }

  const targetMs = resolveTargetMs(targetTime)
  const [now, setNow] = useState(() => Date.now())

  const onCompleteRef = useRef(options?.onComplete)
  const mountedRef = useRef(false)
  const completedTargetRef = useRef<number | null>(null)

  useEffect(() => {
    onCompleteRef.current = options?.onComplete
  }, [options?.onComplete])

  useEffect(() => {
    let syncTimer: ReturnType<typeof setTimeout> | undefined
    if (mountedRef.current) {
      syncTimer = setTimeout(() => {
        setNow(Date.now())
      }, 0)
    } else {
      mountedRef.current = true
    }

    if (targetMs === null || targetMs <= Date.now()) {
      return () => {
        if (syncTimer !== undefined) clearTimeout(syncTimer)
      }
    }

    const timer = setInterval(() => {
      const current = Date.now()
      setNow(current)

      if (current >= targetMs) {
        clearInterval(timer)
        if (completedTargetRef.current !== targetMs) {
          completedTargetRef.current = targetMs
          onCompleteRef.current?.()
        }
      }
    }, intervalMs)

    return () => {
      if (syncTimer !== undefined) clearTimeout(syncTimer)
      clearInterval(timer)
    }
  }, [targetMs, intervalMs])

  const remainingMs =
    targetMs === null ? 0 : Math.max(0, targetMs - now)

  return splitCountdownMs(remainingMs)
}
