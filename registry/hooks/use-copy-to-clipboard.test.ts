import { act, renderHook } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { useCopyToClipboard } from "@/registry/hooks/use-copy-to-clipboard"

describe("useCopyToClipboard", () => {
  const originalClipboard = navigator.clipboard

  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: originalClipboard,
    })
  })

  it("copy thành công, bật copied=true và tự reset sau resetAfterMs", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    })

    const { result } = renderHook(() => useCopyToClipboard())
    expect(result.current.copied).toBe(false)

    await act(async () => {
      await result.current.copy("web-kit")
    })

    expect(writeText).toHaveBeenCalledWith("web-kit")
    expect(result.current.copied).toBe(true)

    act(() => {
      vi.advanceTimersByTime(1999)
    })
    expect(result.current.copied).toBe(true)

    act(() => {
      vi.advanceTimersByTime(1)
    })
    expect(result.current.copied).toBe(false)
  })

  it("reset timer khi copy lại liên tiếp và hỗ trợ reset thủ công", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    })

    const { result } = renderHook(() =>
      useCopyToClipboard({ resetAfterMs: 1000 })
    )

    await act(async () => {
      await result.current.copy("lan-1")
    })
    act(() => {
      vi.advanceTimersByTime(700)
    })
    await act(async () => {
      await result.current.copy("lan-2")
    })
    act(() => {
      vi.advanceTimersByTime(700)
    })
    expect(result.current.copied).toBe(true)

    act(() => {
      vi.advanceTimersByTime(300)
    })
    expect(result.current.copied).toBe(false)

    await act(async () => {
      await result.current.copy("lan-3")
    })
    expect(result.current.copied).toBe(true)

    act(() => {
      result.current.reset()
    })
    expect(result.current.copied).toBe(false)
  })

  it("ném lại lỗi và đặt copied=false khi clipboard.writeText bị từ chối", async () => {
    const writeError = new Error("Clipboard permission denied")
    const writeText = vi.fn().mockRejectedValue(writeError)
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    })

    const { result } = renderHook(() => useCopyToClipboard())

    let caught: unknown
    await act(async () => {
      try {
        await result.current.copy("secret")
      } catch (error) {
        caught = error
      }
    })

    expect(caught).toBe(writeError)
    expect(result.current.copied).toBe(false)
  })

  it("ném lỗi khi trình duyệt không có Clipboard API", async () => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: undefined,
    })

    const { result } = renderHook(() => useCopyToClipboard())

    await expect(
      act(async () => {
        await result.current.copy("hello")
      })
    ).rejects.toThrow()
    expect(result.current.copied).toBe(false)
  })

  it("dọn timer khi unmount", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    })
    const clearSpy = vi.spyOn(globalThis, "clearTimeout")

    const { result, unmount } = renderHook(() => useCopyToClipboard())
    await act(async () => {
      await result.current.copy("cleanup")
    })
    unmount()

    expect(clearSpy).toHaveBeenCalled()
    clearSpy.mockRestore()
  })
})
