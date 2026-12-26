"use client"

import { useMemo, useState } from "react"
import type {
  ColumnVisibilityState,
  PaginationState,
  RowSelectionState,
} from "@tanstack/react-table"
import * as z from "zod"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "@/components/ui/toast"
import {
  DataTable,
  type DataTableColumnDef,
} from "@/registry/blocks/data-table/data-table"
import {
  DataTableColumnHeader,
  parseSortParam,
  serializeSortParam,
} from "@/registry/blocks/data-table/data-table-column-header"
import { clampPageSize } from "@/registry/blocks/data-table/data-table-pagination"
import { DataTableToolbar } from "@/registry/blocks/data-table/data-table-toolbar"
import { useSearchState } from "@/registry/hooks/use-search-state"
import { formatMoney, type Money } from "@/registry/lib/money"

type OrderStatus = "paid" | "pending" | "cancelled"

type OrderRecord = {
  id: string
  code: string
  customerName: string
  status: OrderStatus
  total: Money
  createdAt: string
}

const statusMeta: Record<
  OrderStatus,
  { label: string; variant: "default" | "secondary" | "destructive" }
> = {
  paid: { label: "Đã thanh toán", variant: "default" },
  pending: { label: "Chờ xử lý", variant: "secondary" },
  cancelled: { label: "Đã huỷ", variant: "destructive" },
}

const STATUS_FILTER_ITEMS = [
  { value: "all", label: "Mọi trạng thái" },
  { value: "paid", label: "Đã thanh toán" },
  { value: "pending", label: "Chờ xử lý" },
  { value: "cancelled", label: "Đã huỷ" },
] as const

const ALLOWED_SORT_FIELDS = new Set([
  "code",
  "customerName",
  "amount",
  "createdAt",
])

const MOCK_ORDERS: readonly OrderRecord[] = [
  {
    id: "ord_1001",
    code: "DH-2026-001",
    customerName: "Nguyễn Văn An",
    status: "paid",
    total: { amount: 1_250_000, currency: "VND" },
    createdAt: "2026-12-25T09:15:00.000Z",
  },
  {
    id: "ord_1002",
    code: "DH-2026-002",
    customerName: "Trần Thị Bích Ngọc",
    status: "pending",
    total: { amount: 890_000, currency: "VND" },
    createdAt: "2026-12-24T14:40:00.000Z",
  },
  {
    id: "ord_1003",
    code: "DH-2026-003",
    customerName: "Công ty TNHH Thương mại & Dịch vụ Minh Phát, Quận 3",
    status: "paid",
    total: { amount: 15_400_000, currency: "VND" },
    createdAt: "2026-12-24T11:05:00.000Z",
  },
  {
    id: "ord_1004",
    code: "DH-2026-004",
    customerName: "Lê Hoàng Cường",
    status: "cancelled",
    total: { amount: 420_000, currency: "VND" },
    createdAt: "2026-12-23T16:20:00.000Z",
  },
  {
    id: "ord_1005",
    code: "DH-2026-005",
    customerName: "Phạm Thị Diệu Linh",
    status: "paid",
    total: { amount: 3_150_000, currency: "VND" },
    createdAt: "2026-12-23T08:50:00.000Z",
  },
  {
    id: "ord_1006",
    code: "DH-2026-006",
    customerName: "Võ Quốc Huy",
    status: "pending",
    total: { amount: 2_780_000, currency: "VND" },
    createdAt: "2026-12-22T17:12:00.000Z",
  },
  {
    id: "ord_1007",
    code: "DH-2026-007",
    customerName: "Đỗ Thị Thu Hà",
    status: "paid",
    total: { amount: 640_000, currency: "VND" },
    createdAt: "2026-12-22T10:30:00.000Z",
  },
  {
    id: "ord_1008",
    code: "DH-2026-008",
    customerName: "Bùi Minh Tuấn",
    status: "paid",
    total: { amount: 5_900_000, currency: "VND" },
    createdAt: "2026-12-21T15:00:00.000Z",
  },
  {
    id: "ord_1009",
    code: "DH-2026-009",
    customerName: "Hoàng Gia Bảo",
    status: "pending",
    total: { amount: 1_120_000, currency: "VND" },
    createdAt: "2026-12-21T09:10:00.000Z",
  },
  {
    id: "ord_1010",
    code: "DH-2026-010",
    customerName: "Đặng Thị Kim Oanh",
    status: "cancelled",
    total: { amount: 950_000, currency: "VND" },
    createdAt: "2026-12-20T18:25:00.000Z",
  },
  {
    id: "ord_1011",
    code: "DH-2026-011",
    customerName: "Trịnh Xuân Trường",
    status: "paid",
    total: { amount: 7_300_000, currency: "VND" },
    createdAt: "2026-12-20T07:45:00.000Z",
  },
  {
    id: "ord_1012",
    code: "DH-2026-012",
    customerName: "Phan Ngọc Mai",
    status: "paid",
    total: { amount: 1_840_000, currency: "VND" },
    createdAt: "2026-12-19T13:15:00.000Z",
  },
]

const searchSchema = z.object({
  page: z.coerce.number().int().min(1).catch(1),
  pageSize: z.coerce.number().int().min(1).max(100).catch(5),
  sort: z.string().catch("-createdAt"),
  q: z.string().catch(""),
  status: z.enum(["all", "paid", "pending", "cancelled"]).catch("all"),
})

const COLUMN_LABELS: Record<string, string> = {
  code: "Mã đơn",
  customerName: "Khách hàng",
  status: "Trạng thái",
  amount: "Tổng tiền",
  createdAt: "Ngày tạo",
}

function formatDateVi(iso: string): string {
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(iso))
}

const orderColumns: DataTableColumnDef<OrderRecord>[] = [
  {
    id: "code",
    accessorKey: "code",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Mã đơn" />
    ),
    cell: ({ row }) => (
      <span className="font-mono text-xs font-medium">{row.original.code}</span>
    ),
  },
  {
    id: "customerName",
    accessorKey: "customerName",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Khách hàng" />
    ),
    cell: ({ row }) => (
      <span className="block max-w-[260px] truncate" title={row.original.customerName}>
        {row.original.customerName}
      </span>
    ),
  },
  {
    id: "status",
    accessorKey: "status",
    header: "Trạng thái",
    enableSorting: false,
    cell: ({ row }) => {
      const info = statusMeta[row.original.status]
      return <Badge variant={info.variant}>{info.label}</Badge>
    },
  },
  {
    id: "amount",
    accessorFn: (row) => row.total.amount,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Tổng tiền" />
    ),
    cell: ({ row }) => (
      <span className="font-medium tabular-nums">
        {formatMoney(row.original.total, "vi-VN")}
      </span>
    ),
  },
  {
    id: "createdAt",
    accessorKey: "createdAt",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Ngày tạo" />
    ),
    cell: ({ row }) => (
      <span className="text-muted-foreground tabular-nums">
        {formatDateVi(row.original.createdAt)}
      </span>
    ),
  },
]

const csvColumns = [
  { header: "ID", value: (row: OrderRecord) => row.id },
  { header: "Mã đơn", value: (row: OrderRecord) => row.code },
  { header: "Khách hàng", value: (row: OrderRecord) => row.customerName },
  {
    header: "Trạng thái",
    value: (row: OrderRecord) => statusMeta[row.status].label,
  },
  { header: "Số tiền (VND)", value: (row: OrderRecord) => row.total.amount },
  { header: "Ngày tạo", value: (row: OrderRecord) => row.createdAt },
]

export function DataTableInteractiveDemo() {
  const [search, setSearch] = useSearchState(searchSchema)
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
  const [columnVisibility, setColumnVisibility] =
    useState<ColumnVisibilityState>({})
  const [lastCsvPreview, setLastCsvPreview] = useState<string | null>(null)

  const sorting = useMemo(
    () => parseSortParam(search.sort, ALLOWED_SORT_FIELDS),
    [search.sort]
  )

  const pagination = useMemo<PaginationState>(
    () => ({
      pageIndex: Math.max(0, search.page - 1),
      pageSize: clampPageSize(search.pageSize),
    }),
    [search.page, search.pageSize]
  )

  // Mô phỏng xử lý phía server (filter -> sort -> offset slice) theo docs/API_CONTRACT.md.
  const { pageItems, total, filteredAll } = useMemo(() => {
    const query = search.q.trim().toLocaleLowerCase("vi")
    const filtered = MOCK_ORDERS.filter((item) => {
      if (search.status !== "all" && item.status !== search.status) return false
      if (!query) return true
      return (
        item.customerName.toLocaleLowerCase("vi").includes(query) ||
        item.code.toLocaleLowerCase("vi").includes(query)
      )
    })

    const sorted = [...filtered].sort((a, b) => {
      for (const rule of sorting) {
        let diff = 0
        if (rule.id === "code") diff = a.code.localeCompare(b.code, "vi")
        else if (rule.id === "customerName")
          diff = a.customerName.localeCompare(b.customerName, "vi")
        else if (rule.id === "amount") diff = a.total.amount - b.total.amount
        else if (rule.id === "createdAt")
          diff = a.createdAt.localeCompare(b.createdAt)
        if (diff !== 0) return rule.desc ? -diff : diff
      }
      return 0
    })

    const start = pagination.pageIndex * pagination.pageSize
    return {
      pageItems: sorted.slice(start, start + pagination.pageSize),
      total: sorted.length,
      filteredAll: sorted,
    }
  }, [pagination.pageIndex, pagination.pageSize, search.q, search.status, sorting])

  const selectedIds = Object.keys(rowSelection)
  const hasActiveFilters = search.q !== "" || search.status !== "all"

  const simulatedQuery = useMemo(() => {
    const params = new URLSearchParams()
    params.set("page", String(search.page))
    params.set("pageSize", String(search.pageSize))
    if (search.sort) params.set("sort", search.sort)
    if (search.q) params.set("q", search.q)
    if (search.status !== "all") params.set("status", search.status)
    return `/api/v1/orders?${params.toString()}`
  }, [search.page, search.pageSize, search.q, search.sort, search.status])

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1 rounded-lg bg-muted/60 px-3 py-2 text-xs">
        <span className="text-muted-foreground">
          Query mô phỏng theo API contract (giữ Shift + bấm tiêu đề cột để sắp xếp nhiều cột):
        </span>
        <code translate="no" className="font-mono break-all text-foreground">
          GET {simulatedQuery}
        </code>
      </div>

      <DataTable
        data={pageItems}
        columns={orderColumns}
        getRowId={(row) => row.id}
        total={total}
        enableRowSelection
        pageSizeOptions={[5, 10, 20, 50, 100]}
        pagination={pagination}
        onPaginationChange={(updater) => {
          const next =
            typeof updater === "function" ? updater(pagination) : updater
          setSearch({
            page: next.pageIndex + 1,
            pageSize: clampPageSize(next.pageSize),
          })
        }}
        sorting={sorting}
        onSortingChange={(updater) => {
          const next = typeof updater === "function" ? updater(sorting) : updater
          setSearch({
            page: 1,
            sort: serializeSortParam(next),
          })
        }}
        rowSelection={rowSelection}
        onRowSelectionChange={setRowSelection}
        columnVisibility={columnVisibility}
        onColumnVisibilityChange={setColumnVisibility}
        emptyTitle="Không tìm thấy đơn hàng"
        emptyDescription="Thử đổi từ khoá hoặc bỏ bộ lọc trạng thái."
        emptyAction={
          hasActiveFilters ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setSearch({ page: 1, q: "", status: "all" })}
            >
              Xoá bộ lọc
            </Button>
          ) : undefined
        }
        toolbar={(table) => (
          <DataTableToolbar
            table={table}
            searchValue={search.q}
            searchPlaceholder="Tìm mã đơn, tên khách hàng..."
            onSearchChange={(q) => setSearch({ page: 1, q })}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={() => setSearch({ page: 1, q: "", status: "all" })}
            columnLabels={COLUMN_LABELS}
            filters={
              <Select
                items={STATUS_FILTER_ITEMS}
                value={search.status}
                onValueChange={(next) => {
                  if (
                    next === "all" ||
                    next === "paid" ||
                    next === "pending" ||
                    next === "cancelled"
                  ) {
                    setSearch({ page: 1, status: next })
                  }
                }}
              >
                <SelectTrigger
                  size="sm"
                  aria-label="Lọc theo trạng thái"
                  className="w-[152px]"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent align="start" alignItemWithTrigger={false}>
                  {STATUS_FILTER_ITEMS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            }
            actions={
              selectedIds.length > 0 ? (
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    toast.add({
                      title: `Đã chọn ${selectedIds.length} đơn`,
                      description: selectedIds.join(", "),
                    })
                  }}
                >
                  Xem {selectedIds.length} ID đã chọn
                </Button>
              ) : undefined
            }
            csvExport={{
              filename: "danh-sach-don-hang.csv",
              rows: filteredAll,
              columns: csvColumns,
              onExport: (csv) => {
                setLastCsvPreview(csv.replace(/^\uFEFF/, ""))
                toast.add({
                  title: "Đã tạo CSV UTF-8 BOM",
                  description: `${filteredAll.length} dòng sẵn sàng mở bằng Excel.`,
                  type: "success",
                })
              },
            }}
          />
        )}
      />

      {lastCsvPreview && (
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-muted-foreground">
            Nội dung CSV vừa xuất (có BOM UTF-8 ở đầu file thật):
          </span>
          <pre className="max-h-40 overflow-auto rounded-lg bg-muted p-3 font-mono text-xs text-foreground">
            {lastCsvPreview}
          </pre>
        </div>
      )}
    </div>
  )
}

export function DataTableLoadingDemo() {
  return (
    <DataTable
      data={[]}
      columns={orderColumns}
      getRowId={(row) => row.id}
      total={0}
      isLoading
      skeletonRowCount={4}
      pagination={{ pageIndex: 0, pageSize: 10 }}
      onPaginationChange={() => {}}
    />
  )
}

export function DataTableEmptyDemo() {
  return (
    <DataTable
      data={[]}
      columns={orderColumns}
      getRowId={(row) => row.id}
      total={0}
      emptyTitle="Chưa có đơn hàng nào"
      emptyDescription="Khi khách hàng đặt mua, danh sách đơn sẽ hiển thị tại đây."
      pagination={{ pageIndex: 0, pageSize: 10 }}
      onPaginationChange={() => {}}
    />
  )
}

export function DataTableErrorDemo() {
  const [retryCount, setRetryCount] = useState(0)

  return (
    <DataTable
      data={[]}
      columns={orderColumns}
      getRowId={(row) => row.id}
      total={0}
      error={{
        message:
          retryCount > 0
            ? `Vẫn chưa kết nối được máy chủ (đã thử lại ${retryCount} lần).`
            : "Máy chủ quản trị tạm thời không phản hồi.",
        errorCode: "internal_error",
        requestId: "req_table_500_demo",
      }}
      onRetry={() => setRetryCount((count) => count + 1)}
      pagination={{ pageIndex: 0, pageSize: 10 }}
      onPaginationChange={() => {}}
    />
  )
}

export function DataTableDisabledLongDemo() {
  const longRows: OrderRecord[] = [
    {
      id: "ord_long_1",
      code: "DH-2026-LONG-0001",
      customerName:
        "Tổng Công ty Cổ phần Xuất nhập khẩu Nông sản và Công nghệ Thực phẩm Đồng bằng Sông Cửu Long",
      status: "paid",
      total: { amount: 128_500_000, currency: "VND" },
      createdAt: "2026-12-25T10:00:00.000Z",
    },
    {
      id: "ord_long_2",
      code: "DH-2026-LONG-0002",
      customerName:
        "Nguyễn Thị Phương Thảo — Chi nhánh Phân phối Thiết bị Y tế Thành phố Hồ Chí Minh",
      status: "pending",
      total: { amount: 49_750_000, currency: "VND" },
      createdAt: "2026-12-24T08:30:00.000Z",
    },
  ]

  return (
    <DataTable
      data={longRows}
      columns={orderColumns}
      getRowId={(row) => row.id}
      total={2}
      enableRowSelection
      disabled
      pagination={{ pageIndex: 0, pageSize: 10 }}
      onPaginationChange={() => {}}
    />
  )
}
