"use client"

import { useCallback, useMemo } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import type * as z from "zod"

type SearchStateOptions = {
  /** Có cuộn lên đầu trang khi đổi query hay không. Mặc định `false`. */
  scroll?: boolean
}

type SearchStatePatch<T> = Partial<T> | ((prev: T) => Partial<T>)

function readSearchParams(params: URLSearchParams): Record<string, string | string[]> {
  const result: Record<string, string | string[]> = {}
  const seen = new Set<string>()
  for (const key of params.keys()) {
    if (seen.has(key)) continue
    seen.add(key)
    const all = params.getAll(key)
    result[key] = all.length > 1 ? all : (all[0] ?? "")
  }
  return result
}

/**
 * Đọc và đồng bộ state trên URL query string, validate ranh giới bằng schema Zod 4.
 * Lưu ý: component dùng hook này trong trang tĩnh cần được bọc bởi `<Suspense>`.
 */
export function useSearchState<
  Schema extends z.ZodType<Record<string, unknown>>,
>(
  schema: Schema,
  options?: SearchStateOptions
): [z.output<Schema>, (patch: SearchStatePatch<z.output<Schema>>) => void] {
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()
  const searchString = searchParams.toString()
  const scroll = options?.scroll ?? false

  const state = useMemo(() => {
    const raw = readSearchParams(new URLSearchParams(searchString))
    return schema.parse(raw)
  }, [schema, searchString])

  const setState = useCallback(
    (patch: SearchStatePatch<z.output<Schema>>) => {
      const updates = typeof patch === "function" ? patch(state) : patch
      const next = new URLSearchParams(searchString)

      for (const [key, value] of Object.entries(updates)) {
        if (value === undefined || value === null || value === "") {
          next.delete(key)
          continue
        }
        if (Array.isArray(value)) {
          next.delete(key)
          for (const entry of value) {
            if (entry !== undefined && entry !== null && entry !== "") {
              next.append(key, String(entry))
            }
          }
          continue
        }
        next.set(key, String(value))
      }

      const nextQuery = next.toString()
      if (nextQuery === searchString) return

      router.replace(nextQuery ? `${pathname}?${nextQuery}` : pathname, {
        scroll,
      })
    },
    [pathname, router, scroll, searchString, state]
  )

  return [state, setState]
}
