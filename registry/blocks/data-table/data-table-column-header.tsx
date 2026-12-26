"use client"

import { useContext } from "react"
import type { Column, RowData, SortingState } from "@tanstack/react-table"
import { cn } from "cn"
import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import {
  DataTableDisabledContext,
  type DataTableFeatures,
} from "./data-table"

/** Chuyển `SortingState` của TanStack Table thành chuỗi `?sort=-createdAt,name` theo API contract. */
export function serializeSortParam(sorting: SortingState): string {
  return sorting
    .filter((item) => item.id.trim() !== "")
    .map((item) => (item.desc ? `-${item.id}` : item.id))
    .join(",")
}

/**
 * Đọc chuỗi `?sort=-createdAt,name` thành `SortingState`.
 * Nên truyền `allowedFields` để bỏ qua tên cột không hợp lệ từ URL.
 */
export function parseSortParam(
  sortParam: string | undefined,
  allowedFields?: ReadonlySet<string>
): SortingState {
  if (!sortParam) return []
  const result: SortingState = []
  const seen = new Set<string>()

  for (const rawToken of sortParam.split(",")) {
    const token = rawToken.trim()
    if (!token) continue
    const desc = token.startsWith("-")
    const id = desc ? token.slice(1).trim() : token
    if (!id || seen.has(id)) continue
    if (allowedFields && !allowedFields.has(id)) continue
    seen.add(id)
    result.push({ id, desc })
  }

  return result
}

export type DataTableColumnHeaderProps<
  TData extends RowData,
  TValue = unknown,
> = {
  column: Column<DataTableFeatures, TData, TValue>
  title: string
  disabled?: boolean
  className?: string
}

/** Tiêu đề cột hỗ trợ sắp xếp thủ công (bấm để đổi tăng / giảm / bỏ, giữ Shift để xếp nhiều cột). */
export function DataTableColumnHeader<
  TData extends RowData,
  TValue = unknown,
>({
  column,
  title,
  disabled = false,
  className,
}: DataTableColumnHeaderProps<TData, TValue>) {
  const tableDisabled = useContext(DataTableDisabledContext)
  const isDisabled = disabled || tableDisabled

  if (!column.getCanSort()) {
    return <span className={cn("font-medium", className)}>{title}</span>
  }

  const sorted = column.getIsSorted()
  const toggleHandler = column.getToggleSortingHandler()

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      disabled={isDisabled}
      onClick={toggleHandler}
      className={cn("-ml-2 h-8 gap-1.5 font-medium text-foreground", className)}
    >
      <span>{title}</span>
      {sorted === "asc" ? (
        <ArrowUpIcon aria-hidden="true" className="size-3.5" />
      ) : sorted === "desc" ? (
        <ArrowDownIcon aria-hidden="true" className="size-3.5" />
      ) : (
        <ArrowUpDownIcon
          aria-hidden="true"
          className="size-3.5 text-muted-foreground"
        />
      )}
    </Button>
  )
}
