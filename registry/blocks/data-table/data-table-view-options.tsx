"use client"

import type { RowData } from "@tanstack/react-table"
import { cn } from "cn"
import { SlidersHorizontalIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import type { DataTableInstance } from "./data-table"

export type DataTableViewOptionsProps<TData extends RowData> = {
  table: DataTableInstance<TData>
  /** Nhãn hiển thị cho từng mã cột (ưu tiên hơn `column.columnDef.header` hoặc `column.id`). */
  columnLabels?: Readonly<Record<string, string>>
  label?: string
  disabled?: boolean
  className?: string
}

/** Menu ẩn/hiện cột dùng `columnVisibilityFeature` và Base UI DropdownMenu. */
export function DataTableViewOptions<TData extends RowData>({
  table,
  columnLabels,
  label = "Hiển thị cột",
  disabled = false,
  className,
}: DataTableViewOptionsProps<TData>) {
  const hideableColumns = table
    .getAllLeafColumns()
    .filter((column) => column.getCanHide())

  if (hideableColumns.length === 0) return null

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        disabled={disabled}
        render={
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={disabled}
            className={cn("gap-1.5", className)}
          />
        }
      >
        <SlidersHorizontalIcon aria-hidden="true" className="size-3.5" />
        <span>{label}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Chọn cột hiển thị</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {hideableColumns.map((column) => {
            const columnLabel =
              columnLabels?.[column.id] ??
              (typeof column.columnDef.header === "string"
                ? column.columnDef.header
                : column.id)

            return (
              <DropdownMenuCheckboxItem
                key={column.id}
                checked={column.getIsVisible()}
                onCheckedChange={(checked) =>
                  column.toggleVisibility(Boolean(checked))
                }
              >
                {columnLabel}
              </DropdownMenuCheckboxItem>
            )
          })}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
