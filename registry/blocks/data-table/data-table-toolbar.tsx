"use client"

import type { ReactNode } from "react"
import type { RowData } from "@tanstack/react-table"
import { cn } from "cn"
import { DownloadIcon, SearchIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toCsv, type CsvColumn } from "@/registry/lib/csv"

import type { DataTableInstance } from "./data-table"
import { DataTableViewOptions } from "./data-table-view-options"

export type DataTableCsvExportConfig<TData> = {
  columns: readonly CsvColumn<TData>[]
  /** Danh sách dòng cần xuất. Bỏ trống sẽ xuất các dòng hiện có trên bảng. */
  rows?: readonly TData[]
  filename?: string
  label?: string
  /** Tuỳ chọn nhận chuỗi CSV để tự xử lý (hoặc kiểm thử) thay vì tải file trực tiếp. */
  onExport?: (csv: string) => void
}

export type DataTableToolbarProps<TData extends RowData> = {
  table: DataTableInstance<TData>
  searchValue?: string
  onSearchChange?: (value: string) => void
  searchPlaceholder?: string
  searchLabel?: string
  /** Các bộ lọc riêng lẻ (mỗi bộ lọc ứng với một query param theo API contract). */
  filters?: ReactNode
  hasActiveFilters?: boolean
  onResetFilters?: () => void
  resetLabel?: string
  csvExport?: DataTableCsvExportConfig<TData>
  showViewOptions?: boolean
  columnLabels?: Readonly<Record<string, string>>
  actions?: ReactNode
  disabled?: boolean
  className?: string
}

function downloadCsvFile(csv: string, filename: string) {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

/** Thanh công cụ bảng dữ liệu: ô tìm kiếm, bộ lọc riêng theo query param, xuất CSV UTF-8 BOM và ẩn/hiện cột. */
export function DataTableToolbar<TData extends RowData>({
  table,
  searchValue,
  onSearchChange,
  searchPlaceholder = "Tìm kiếm...",
  searchLabel = "Tìm kiếm",
  filters,
  hasActiveFilters = false,
  onResetFilters,
  resetLabel = "Xoá lọc",
  csvExport,
  showViewOptions = true,
  columnLabels,
  actions,
  disabled = false,
  className,
}: DataTableToolbarProps<TData>) {
  const currentRows = table.getRowModel().rows.map((row) => row.original)
  const exportRows = csvExport?.rows ?? currentRows
  const canExport =
    Boolean(csvExport) && exportRows.length > 0 && !disabled

  function handleExportCsv() {
    if (!csvExport || exportRows.length === 0 || disabled) return
    const csv = toCsv(exportRows, csvExport.columns)
    if (csvExport.onExport) {
      csvExport.onExport(csv)
      return
    }
    downloadCsvFile(csv, csvExport.filename ?? "du-lieu.csv")
  }

  return (
    <div
      className={cn(
        "flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between",
        className
      )}
    >
      <div className="flex flex-1 flex-wrap items-center gap-2">
        {onSearchChange && (
          <div className="relative w-full sm:max-w-xs">
            <SearchIcon
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              type="search"
              aria-label={searchLabel}
              placeholder={searchPlaceholder}
              value={searchValue ?? ""}
              disabled={disabled}
              onChange={(event) => onSearchChange(event.target.value)}
              className="pl-8"
            />
          </div>
        )}
        {filters}
        {hasActiveFilters && onResetFilters && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={disabled}
            onClick={onResetFilters}
            className="gap-1 text-muted-foreground hover:text-foreground"
          >
            <XIcon aria-hidden="true" className="size-3.5" />
            <span>{resetLabel}</span>
          </Button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {actions}
        {csvExport && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!canExport}
            onClick={handleExportCsv}
            className="gap-1.5"
          >
            <DownloadIcon aria-hidden="true" className="size-3.5" />
            <span>{csvExport.label ?? "Xuất CSV"}</span>
          </Button>
        )}
        {showViewOptions && (
          <DataTableViewOptions
            table={table}
            columnLabels={columnLabels}
            disabled={disabled}
          />
        )}
      </div>
    </div>
  )
}
