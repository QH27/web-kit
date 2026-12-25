import { act, renderHook } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { useDebouncedValue } from "@/registry/hooks/use-debounced-value"

describe("useDebouncedValue", () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("trả giá trị ban đầu ngay lập tức và chỉ cập nhật sau khoảng trễ", () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebouncedValue(value, delay),
      { initialProps: { value: "a", delay: 300 } }
    )

    expect(result.current).toBe("a")

    rerender({ value: "ab", delay: 300 })
    act(() => {
      vi.advanceTimersByTime(200)
    })
    expect(result.current).toBe("a")

    // Đổi tiếp trước khi hết 300ms thì reset bộ đếm
    rerender({ value: "abc", delay: 300 })
    act(() => {
      vi.advanceTimersByTime(200)
    })
    expect(result.current).toBe("a")

    act(() => {
      vi.advanceTimersByTime(100)
    })
    expect(result.current).toBe("abc")
  })

  it("delayMs = 0 trả ngay giá trị mới nhất", () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebouncedValue(value, 0),
      { initialProps: { value: "x" } }
    )

    rerender({ value: "xy" })
    expect(result.current).toBe("xy")
  })

  it("dọn timer khi unmount", () => {
    const clearSpy = vi.spyOn(globalThis, "clearTimeout")
    const { rerender, unmount } = renderHook(
      ({ value }) => useDebouncedValue(value, 300),
      { initialProps: { value: "a" } }
    )

    rerender({ value: "b" })
    unmount()

    expect(clearSpy).toHaveBeenCalled()
    clearSpy.mockRestore()
  })

  it("ném RangeError khi delayMs âm hoặc không hữu hạn", () => {
    expect(() => renderHook(() => useDebouncedValue("a", -1))).toThrow(
      RangeError
    )
    expect(() => renderHook(() => useDebouncedValue("a", Number.NaN))).toThrow(
      RangeError
    )
  })
})
