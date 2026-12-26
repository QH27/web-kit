"use client"

import { createContext, useMemo, useState, type ReactNode } from "react"
import {
  columnFilteringFeature,
  columnVisibilityFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  tableFeatures,
  useTable,
  type CellData,
  type ColumnDef,
  type ColumnFiltersState,
  type OnChangeFn,
  type PaginationState,
  type ReactTable,
  type RowData,
  type RowSelectionState,
  type SortingState,
  type ColumnVisibilityState,
} from "@tanstack/react-table"
import { cn } from "cn"

import { Checkbox } from "@/components/ui/checkbox"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ErrorState } from "@/registry/ui/error-state"

import {
  DataTablePagination,
  clampPageSize,
} from "./data-table-pagination"

export const DataTableDisabledContext = createContext(false)

export const dataTableFeatures = tableFeatures({
  columnFilteringFeature,
  columnVisibilityFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
})

export type DataTableFeatures = typeof dataTableFeatures

export type DataTableInstance<TData extends RowData> = ReactTable<
  DataTableFeatures,
  TData
>

export type DataTableColumnDef<
  TData extends RowData,
  TValue extends CellData = CellData,
> = ColumnDef<DataTableFeatures, TData, TValue>

/** Cột checkbox chọn nhiều dòng, lưu id dạng string qua `getRowId`. */
export function createSelectionColumn<TData extends RowData>(options?: {
  disabled?: boolean
}): DataTableColumnDef<TData> {
  const disabled = options?.disabled ?? false
  return {
    id: "select",
    enableSorting: false,
    enableHiding: false,
    header: ({ table }) => {
      const isAllSelected = table.getIsAllPageRowsSelected()
      const isSomeSelected =
        table.getIsSomePageRowsSelected() && !isAllSelected
      return (
        <Checkbox
          aria-label="Chọn tất cả dòng trên trang"
          checked={isAllSelected}
          indeterminate={isSomeSelected}
          disabled={disabled}
          onCheckedChange={(checked) =>
            table.toggleAllPageRowsSelected(Boolean(checked))
          }
        />
      )
    },
    cell: ({ row }) => (
      <Checkbox
        aria-label={`Chọn dòng ${row.id}`}
        checked={row.getIsSelected()}
        disabled={disabled || !row.getCanSelect()}
        onCheckedChange={(checked) => row.toggleSelected(Boolean(checked))}
      />
    ),
  }
}

export type DataTableError = {
  message: string
  errorCode?: string
  requestId?: string
}

export type DataTableProps<TData extends RowData> = {
  data: TData[]
  columns: DataTableColumnDef<TData>[]
  /** Bắt buộc trả về ID dạng string ổn định theo API contract (không dùng chỉ số mảng). */
  getRowId: (row: TData) => string
  /** Tổng số bản ghi trên server (`total` từ API phân trang offset). */
  total: number
  pagination: PaginationState
  onPaginationChange: OnChangeFn<PaginationState>
  sorting?: SortingState
  onSortingChange?: OnChangeFn<SortingState>
  columnFilters?: ColumnFiltersState
  onColumnFiltersChange?: OnChangeFn<ColumnFiltersState>
  rowSelection?: RowSelectionState
  onRowSelectionChange?: OnChangeFn<RowSelectionState>
  columnVisibility?: ColumnVisibilityState
  onColumnVisibilityChange?: OnChangeFn<ColumnVisibilityState>
  enableRowSelection?: boolean
  pageSizeOptions?: readonly number[]
  showPagination?: boolean
  toolbar?: (table: DataTableInstance<TData>) => ReactNode
  isLoading?: boolean
  skeletonRowCount?: number
  error?: DataTableError | null
  onRetry?: () => unknown
  emptyTitle?: string
  emptyDescription?: string
  emptyAction?: ReactNode
  caption?: string
  disabled?: boolean
  className?: string
}

/**
 * Bảng dữ liệu quản trị dùng TanStack Table v9 (`useTable`, `tableFeatures`).
 * Toàn bộ sort, filter và phân trang chạy chế độ server (`manual*`), chọn nhiều lưu theo `getRowId` dạng string.
 */
export function DataTable<TData extends RowData>({
  data,
  columns,
  getRowId,
  total,
  pagination,
  onPaginationChange,
  sorting: controlledSorting,
  onSortingChange,
  columnFilters: controlledColumnFilters,
  onColumnFiltersChange,
  rowSelection: controlledRowSelection,
  onRowSelectionChange,
  columnVisibility: controlledColumnVisibility,
  onColumnVisibilityChange,
  enableRowSelection = false,
  pageSizeOptions,
  showPagination = true,
  toolbar,
  isLoading = false,
  skeletonRowCount,
  error = null,
  onRetry,
  emptyTitle = "Không có dữ liệu",
  emptyDescription = "Chưa có bản ghi nào khớp với điều kiện hiện tại.",
  emptyAction,
  caption,
  disabled = false,
  className,
}: DataTableProps<TData>) {
  const [internalSorting, setInternalSorting] = useState<SortingState>([])
  const [internalColumnFilters, setInternalColumnFilters] =
    useState<ColumnFiltersState>([])
  const [internalRowSelection, setInternalRowSelection] =
    useState<RowSelectionState>({})
  const [internalColumnVisibility, setInternalColumnVisibility] =
    useState<ColumnVisibilityState>({})

  const sorting = controlledSorting ?? internalSorting
  const handleSortingChange = onSortingChange ?? setInternalSorting

  const columnFilters = controlledColumnFilters ?? internalColumnFilters
  const handleColumnFiltersChange =
    onColumnFiltersChange ?? setInternalColumnFilters

  const rowSelection = controlledRowSelection ?? internalRowSelection
  const handleRowSelectionChange =
    onRowSelectionChange ?? setInternalRowSelection

  const columnVisibility =
    controlledColumnVisibility ?? internalColumnVisibility
  const handleColumnVisibilityChange =
    onColumnVisibilityChange ?? setInternalColumnVisibility

  const safePagination = useMemo<PaginationState>(
    () => ({
      pageIndex: Math.max(0, pagination.pageIndex),
      pageSize: clampPageSize(pagination.pageSize),
    }),
    [pagination.pageIndex, pagination.pageSize]
  )

  const resolvedColumns = useMemo<DataTableColumnDef<TData>[]>(() => {
    if (!enableRowSelection) return columns
    return [createSelectionColumn<TData>({ disabled }), ...columns]
  }, [columns, disabled, enableRowSelection])

  const table = useTable({
    features: dataTableFeatures,
    data,
    columns: resolvedColumns,
    getRowId,
    manualSorting: true,
    manualFiltering: true,
    manualPagination: true,
    rowCount: Math.max(0, total),
    enableRowSelection: enableRowSelection && !disabled,
    state: {
      pagination: safePagination,
      sorting,
      columnFilters,
      rowSelection,
      columnVisibility,
    },
    onPaginationChange,
    onSortingChange: handleSortingChange,
    onColumnFiltersChange: handleColumnFiltersChange,
    onRowSelectionChange: handleRowSelectionChange,
    onColumnVisibilityChange: handleColumnVisibilityChange,
  })

  const visibleColumnCount = Math.max(1, table.getVisibleLeafColumns().length)
  const rows = table.getRowModel().rows
  const skeletonRows = skeletonRowCount ?? Math.min(safePagination.pageSize, 5)

  return (
    <DataTableDisabledContext.Provider value={disabled || isLoading}>
      <div className={cn("flex flex-col gap-3", className)}>
        {toolbar?.(table)}

        {error ? (
          <div className="rounded-lg border border-border bg-card">
            <ErrorState error={error} onRetry={onRetry} />
          </div>
        ) : (
          <div className="overflow-hidden rounded-lg border border-border bg-card">
            <Table>
              {caption && <TableCaption className="sr-only">{caption}</TableCaption>}
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      const sorted = header.column.getIsSorted()
                      const ariaSort = header.column.getCanSort()
                        ? sorted === "asc"
                          ? "ascending"
                          : sorted === "desc"
                            ? "descending"
                            : "none"
                        : undefined
                      return (
                        <TableHead
                          key={header.id}
                          colSpan={header.colSpan}
                          aria-sort={ariaSort}
                        >
                          {header.isPlaceholder ? null : (
                            <table.FlexRender header={header} />
                          )}
                        </TableHead>
                      )
                    })}
                  </TableRow>
                ))}
              </TableHeader>

              <TableBody>
                {isLoading ? (
                  Array.from({ length: skeletonRows }).map((_, rowIdx) => (
                    <TableRow key={`skeleton-${rowIdx}`}>
                      {Array.from({ length: visibleColumnCount }).map(
                        (__, cellIdx) => (
                          <TableCell key={`skeleton-${rowIdx}-${cellIdx}`}>
                            <Skeleton className="h-4 w-full max-w-[180px]" />
                          </TableCell>
                        )
                      )}
                    </TableRow>
                  ))
                ) : rows.length > 0 ? (
                  rows.map((row) => (
                    <TableRow
                      key={row.id}
                      data-state={row.getIsSelected() ? "selected" : undefined}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
                          <table.FlexRender cell={cell} />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow className="hover:bg-transparent">
                    <TableCell colSpan={visibleColumnCount} className="p-0">
                      <Empty className="border-0">
                        <EmptyHeader>
                          <EmptyTitle>{emptyTitle}</EmptyTitle>
                          <EmptyDescription>{emptyDescription}</EmptyDescription>
                        </EmptyHeader>
                        {emptyAction && <EmptyContent>{emptyAction}</EmptyContent>}
                      </Empty>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        )}

        {showPagination && !error && (
          <DataTablePagination
            table={table}
            pageSizeOptions={pageSizeOptions}
            showSelectionSummary={enableRowSelection}
            disabled={disabled || isLoading}
          />
        )}
      </div>
    </DataTableDisabledContext.Provider>
  )
}
