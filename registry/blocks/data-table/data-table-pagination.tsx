"use client"

import type { RowData } from "@tanstack/react-table"
import { cn } from "cn"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import type { DataTableInstance } from "./data-table"

/** Giới hạn kích thước trang tối đa theo `docs/API_CONTRACT.md`. */
export const MAX_PAGE_SIZE = 100

export const DEFAULT_PAGE_SIZE_OPTIONS = [10, 20, 50, 100] as const

/** Chặn `pageSize` trong khoảng 1..100 đúng API contract. */
export function clampPageSize(size: number): number {
  if (!Number.isFinite(size)) return 20
  const truncated = Math.trunc(size)
  if (truncated < 1) return 1
  if (truncated > MAX_PAGE_SIZE) return MAX_PAGE_SIZE
  return truncated
}

export type DataTablePaginationProps<TData extends RowData> = {
  table: DataTableInstance<TData>
  pageSizeOptions?: readonly number[]
  showSelectionSummary?: boolean
  disabled?: boolean
  className?: string
}

/** Thanh phân trang server dùng `manualPagination` + `rowCount` từ `total`, giới hạn `pageSize` tối đa 100. */
export function DataTablePagination<TData extends RowData>({
  table,
  pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
  showSelectionSummary = true,
  disabled = false,
  className,
}: DataTablePaginationProps<TData>) {
  const { pageIndex, pageSize } = table.state.pagination
  const safePageSize = clampPageSize(pageSize)
  const totalRows = table.getRowCount()
  const pageCount = Math.max(0, table.getPageCount())
  const selectedCount = table.getSelectedRowIds().length
  const currentPage = pageCount === 0 ? 0 : Math.min(pageIndex + 1, pageCount)

  const uniqueSizes = Array.from(
    new Set([
      ...pageSizeOptions.map(clampPageSize),
      safePageSize,
    ])
  ).sort((a, b) => a - b)

  const pageSizeItems = uniqueSizes.map((size) => ({
    value: String(size),
    label: `${size} / trang`,
  }))

  return (
    <div
      className={cn(
        "flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between",
        className
      )}
    >
      <div className="text-muted-foreground tabular-nums">
        {showSelectionSummary && selectedCount > 0 ? (
          <span>
            Đã chọn <strong className="font-medium text-foreground">{selectedCount}</strong> /{" "}
            {totalRows} dòng
          </span>
        ) : (
          <span>Tổng {totalRows} dòng</span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 sm:gap-4">
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Hiển thị</span>
          <Select
            items={pageSizeItems}
            value={String(safePageSize)}
            disabled={disabled}
            onValueChange={(nextValue) => {
              if (nextValue === null) return
              const nextSize = clampPageSize(Number(nextValue))
              table.setPagination({ pageIndex: 0, pageSize: nextSize })
            }}
          >
            <SelectTrigger
              size="sm"
              aria-label="Số dòng mỗi trang"
              className="w-[108px]"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end" alignItemWithTrigger={false}>
              {pageSizeItems.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <span className="min-w-24 text-center font-medium tabular-nums">
          Trang {currentPage} / {pageCount}
        </span>

        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label="Trang đầu"
            disabled={disabled || !table.getCanPreviousPage()}
            onClick={() => table.firstPage()}
          >
            <ChevronsLeftIcon aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label="Trang trước"
            disabled={disabled || !table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
          >
            <ChevronLeftIcon aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label="Trang sau"
            disabled={disabled || !table.getCanNextPage()}
            onClick={() => table.nextPage()}
          >
            <ChevronRightIcon aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label="Trang cuối"
            disabled={disabled || !table.getCanNextPage()}
            onClick={() => table.lastPage()}
          >
            <ChevronsRightIcon aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  )
}
