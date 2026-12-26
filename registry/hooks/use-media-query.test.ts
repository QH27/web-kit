import { act, renderHook } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { useMediaQuery } from "@/registry/hooks/use-media-query"

type ChangeListener = (event: MediaQueryListEvent) => void

function createMatchMediaController(initialMatches: Record<string, boolean>) {
  const states = { ...initialMatches }
  const listenersByQuery = new Map<string, Set<ChangeListener>>()
  const removedCalls: string[] = []

  const matchMedia = vi.fn((query: string): MediaQueryList => {
    let listeners = listenersByQuery.get(query)
    if (!listeners) {
      listeners = new Set<ChangeListener>()
      listenersByQuery.set(query, listeners)
    }

    return {
      get matches() {
        return states[query] ?? false
      },
      media: query,
      onchange: null,
      addEventListener: (_type: string, listener: EventListenerOrEventListenerObject) => {
        if (typeof listener === "function") {
          listeners.add(listener as ChangeListener)
        }
      },
      removeEventListener: (_type: string, listener: EventListenerOrEventListenerObject) => {
        if (typeof listener === "function") {
          listeners.delete(listener as ChangeListener)
          removedCalls.push(query)
        }
      },
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => true,
    }
  })

  function setMatches(query: string, nextMatches: boolean) {
    states[query] = nextMatches
    const listeners = listenersByQuery.get(query)
    if (!listeners) return
    const event = new Event("change") as MediaQueryListEvent
    for (const listener of listeners) {
      listener(event)
    }
  }

  return { matchMedia, setMatches, listenersByQuery, removedCalls }
}

describe("useMediaQuery", () => {
  const originalMatchMedia = window.matchMedia

  afterEach(() => {
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: originalMatchMedia,
    })
  })

  it("trả về true/false theo trạng thái matchMedia ban đầu", () => {
    const controller = createMatchMediaController({
      "(min-width: 768px)": true,
      "(prefers-color-scheme: dark)": false,
    })
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: controller.matchMedia,
    })

    const { result: tablet } = renderHook(() =>
      useMediaQuery("(min-width: 768px)")
    )
    expect(tablet.current).toBe(true)

    const { result: dark } = renderHook(() =>
      useMediaQuery("(prefers-color-scheme: dark)")
    )
    expect(dark.current).toBe(false)
  })

  it("cập nhật giá trị khi sự kiện change của MediaQueryList xảy ra", () => {
    const query = "(max-width: 639px)"
    const controller = createMatchMediaController({ [query]: false })
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: controller.matchMedia,
    })

    const { result } = renderHook(() => useMediaQuery(query))
    expect(result.current).toBe(false)

    act(() => {
      controller.setMatches(query, true)
    })
    expect(result.current).toBe(true)

    act(() => {
      controller.setMatches(query, false)
    })
    expect(result.current).toBe(false)
  })

  it("đăng ký lại listener sạch sẽ khi prop query thay đổi và huỷ khi unmount", () => {
    const q1 = "(min-width: 768px)"
    const q2 = "(min-width: 1024px)"
    const controller = createMatchMediaController({ [q1]: true, [q2]: false })
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: controller.matchMedia,
    })

    const { result, rerender, unmount } = renderHook(
      ({ query }) => useMediaQuery(query),
      { initialProps: { query: q1 } }
    )

    expect(result.current).toBe(true)
    expect(controller.listenersByQuery.get(q1)?.size).toBe(1)

    rerender({ query: q2 })
    expect(result.current).toBe(false)
    expect(controller.listenersByQuery.get(q1)?.size).toBe(0)
    expect(controller.listenersByQuery.get(q2)?.size).toBe(1)
    expect(controller.removedCalls).toContain(q1)

    act(() => {
      controller.setMatches(q2, true)
    })
    expect(result.current).toBe(true)

    unmount()
    expect(controller.listenersByQuery.get(q2)?.size).toBe(0)
  })

  it("trả serverSnapshot an toàn khi window.matchMedia không khả dụng", () => {
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: undefined,
    })

    const { result } = renderHook(() =>
      useMediaQuery("(min-width: 768px)", true)
    )
    expect(result.current).toBe(true)
  })
})
