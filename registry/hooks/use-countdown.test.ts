import { act, renderHook } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import {
  splitCountdownMs,
  useCountdown,
} from "@/registry/hooks/use-countdown"

describe("splitCountdownMs", () => {
  it("tách đúng ngày, giờ, phút, giây và trạng thái kết thúc", () => {
    expect(splitCountdownMs(0)).toEqual({
      remainingMs: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isFinished: true,
    })

    expect(splitCountdownMs(-1000)).toEqual({
      remainingMs: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isFinished: true,
    })

    expect(splitCountdownMs(500)).toEqual({
      remainingMs: 500,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isFinished: false,
    })

    const oneDayOneHourOneMinOneSec =
      (1 * 86400 + 1 * 3600 + 1 * 60 + 1) * 1000
    expect(splitCountdownMs(oneDayOneHourOneMinOneSec)).toEqual({
      remainingMs: oneDayOneHourOneMinOneSec,
      days: 1,
      hours: 1,
      minutes: 1,
      seconds: 1,
      isFinished: false,
    })
  })
})

describe("useCountdown", () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date("2026-12-26T10:00:00.000Z"))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("trả trạng thái đã kết thúc ngay với null hoặc mốc quá khứ và không gọi onComplete", () => {
    const onComplete = vi.fn()

    const { result: nullResult } = renderHook(() =>
      useCountdown(null, { onComplete })
    )
    expect(nullResult.current).toEqual({
      remainingMs: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isFinished: true,
    })

    const { result: pastResult } = renderHook(() =>
      useCountdown(Date.now() - 5000, { onComplete })
    )
    expect(pastResult.current.isFinished).toBe(true)
    expect(pastResult.current.remainingMs).toBe(0)

    act(() => {
      vi.advanceTimersByTime(3000)
    })
    expect(onComplete).not.toHaveBeenCalled()
  })

  it("tính theo đồng hồ hệ thống không trôi nhịp khi Date.now() nhảy vọt", () => {
    const target = new Date(Date.now() + 10_000)
    const { result } = renderHook(() =>
      useCountdown(target, { intervalMs: 1000 })
    )

    expect(result.current.remainingMs).toBe(10_000)
    expect(result.current.seconds).toBe(10)
    expect(result.current.isFinished).toBe(false)

    // Giả lập tab ngủ đông 6 giây rồi tick 1 giây kế tiếp
    act(() => {
      vi.setSystemTime(Date.now() + 6000)
      vi.advanceTimersByTime(1000)
    })

    expect(result.current.remainingMs).toBe(3000)
    expect(result.current.seconds).toBe(3)
    expect(result.current.isFinished).toBe(false)
  })

  it("gọi onComplete đúng một lần khi chạm 0 và dừng interval", () => {
    const onComplete = vi.fn()
    const clearSpy = vi.spyOn(globalThis, "clearInterval")
    const target = Date.now() + 3000

    const { result } = renderHook(() =>
      useCountdown(target, { intervalMs: 1000, onComplete })
    )

    act(() => {
      vi.advanceTimersByTime(2000)
    })
    expect(result.current.remainingMs).toBe(1000)
    expect(onComplete).not.toHaveBeenCalled()

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(result.current.remainingMs).toBe(0)
    expect(result.current.isFinished).toBe(true)
    expect(onComplete).toHaveBeenCalledTimes(1)
    expect(clearSpy).toHaveBeenCalled()

    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(onComplete).toHaveBeenCalledTimes(1)
    clearSpy.mockRestore()
  })

  it("dọn interval khi unmount", () => {
    const clearSpy = vi.spyOn(globalThis, "clearInterval")
    const { unmount } = renderHook(() => useCountdown(Date.now() + 10_000))

    unmount()
    expect(clearSpy).toHaveBeenCalled()
    clearSpy.mockRestore()
  })
})
