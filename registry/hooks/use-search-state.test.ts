import { act, renderHook } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"
import * as z from "zod"

import { useSearchState } from "@/registry/hooks/use-search-state"

const replaceMock = vi.fn()
let currentSearch = ""

vi.mock("next/navigation", () => ({
  usePathname: () => "/orders",
  useSearchParams: () => new URLSearchParams(currentSearch),
  useRouter: () => ({ replace: replaceMock }),
}))

const tableSearchSchema = z.object({
  page: z.coerce.number().int().min(1).catch(1),
  pageSize: z.coerce.number().int().min(1).max(100).catch(20),
  q: z.string().catch(""),
  sort: z.string().optional().catch(undefined),
})

describe("useSearchState", () => {
  beforeEach(() => {
    replaceMock.mockReset()
    currentSearch = ""
  })

  it("parse query params qua schema Zod và rơi về giá trị catch khi param sai", () => {
    currentSearch = "page=3&pageSize=50&q=hoa&sort=-createdAt"
    const { result } = renderHook(() => useSearchState(tableSearchSchema))

    expect(result.current[0]).toEqual({
      page: 3,
      pageSize: 50,
      q: "hoa",
      sort: "-createdAt",
    })

    currentSearch = "page=abc&pageSize=999"
    const { result: fallback } = renderHook(() =>
      useSearchState(tableSearchSchema)
    )
    expect(fallback.current[0]).toEqual({
      page: 1,
      pageSize: 20,
      q: "",
      sort: undefined,
    })
  })

  it("cập nhật URL bằng router.replace, xoá key rỗng/undefined và giữ nguyên param không liên quan", () => {
    currentSearch = "utm=demo&page=2&q=ao"
    const { result } = renderHook(() => useSearchState(tableSearchSchema))

    act(() => {
      result.current[1]({ page: 1, q: "", sort: "-createdAt" })
    })

    expect(replaceMock).toHaveBeenCalledWith(
      "/orders?utm=demo&page=1&sort=-createdAt",
      { scroll: false }
    )
  })

  it("hỗ trợ updater function và không gọi router.replace khi URL không đổi", () => {
    currentSearch = "page=2&pageSize=20"
    const { result } = renderHook(() => useSearchState(tableSearchSchema))

    act(() => {
      result.current[1]((prev) => ({ page: prev.page + 1 }))
    })
    expect(replaceMock).toHaveBeenCalledWith("/orders?page=3&pageSize=20", {
      scroll: false,
    })

    replaceMock.mockReset()
    act(() => {
      result.current[1]({ page: 2 })
    })
    expect(replaceMock).not.toHaveBeenCalled()
  })

  it("bỏ dấu ? khi mọi param đều bị xoá", () => {
    currentSearch = "q=test"
    const { result } = renderHook(() => useSearchState(tableSearchSchema))

    act(() => {
      result.current[1]({ q: "" })
    })

    expect(replaceMock).toHaveBeenCalledWith("/orders", { scroll: false })
  })

  it("ném ZodError khi schema không có catch và URL chứa giá trị sai", () => {
    const strictSchema = z.object({ page: z.coerce.number().int().min(1) })
    currentSearch = "page=not-a-number"

    expect(() => renderHook(() => useSearchState(strictSchema))).toThrow()
  })
})
