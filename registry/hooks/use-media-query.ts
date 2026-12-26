"use client"

import { useCallback, useSyncExternalStore } from "react"

/**
 * Theo dõi một CSS media query qua `window.matchMedia` và `useSyncExternalStore`.
 * Trả về `serverSnapshot` (mặc định `false`) trên server hoặc khi `matchMedia` không khả dụng.
 */
export function useMediaQuery(
  query: string,
  serverSnapshot = false
): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (
        typeof window === "undefined" ||
        typeof window.matchMedia !== "function"
      ) {
        return () => {}
      }

      const mql = window.matchMedia(query)
      mql.addEventListener("change", onChange)
      return () => mql.removeEventListener("change", onChange)
    },
    [query]
  )

  const getSnapshot = useCallback(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return serverSnapshot
    }
    return window.matchMedia(query).matches
  }, [query, serverSnapshot])

  const getServerSnapshot = useCallback(() => serverSnapshot, [serverSnapshot])

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
