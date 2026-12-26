import { useState } from "react"
import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import type {
  PaginationState,
  RowSelectionState,
  SortingState,
  ColumnVisibilityState,
} from "@tanstack/react-table"
import { beforeEach, describe, expect, it, vi } from "vitest"
import * as z from "zod"

import { useSearchState } from "@/registry/hooks/use-search-state"
import {
  DataTable,
  type DataTableColumnDef,
} from "@/registry/blocks/data-table/data-table"
import {
  DataTableColumnHeader,
  parseSortParam,
  serializeSortParam,
} from "@/registry/blocks/data-table/data-table-column-header"
import {
  MAX_PAGE_SIZE,
  clampPageSize,
} from "@/registry/blocks/data-table/data-table-pagination"
import { DataTableToolbar } from "@/registry/blocks/data-table/data-table-toolbar"

const replaceMock = vi.fn()
let mockSearch = ""

vi.mock("next/navigation", () => ({
  usePathname: () => "/data-table",
  useSearchParams: () => new URLSearchParams(mockSearch),
  useRouter: () => ({ replace: replaceMock }),
}))

type OrderRow = {
  id: string
  name: string
  createdAt: string
  amount: number
}

const sampleRows: OrderRow[] = [
  {
    id: "ord_001",
    name: "Đơn hàng Nguyễn Văn An, Quận 1",
    createdAt: "2026-12-20T08:00:00.000Z",
    amount: 250000,
  },
  {
    id: "ord_002",
    name: "Đơn hàng Trần Thị Bích",
    createdAt: "2026-12-21T09:30:00.000Z",
    amount: 420000,
  },
]

const columns: DataTableColumnDef<OrderRow>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Khách hàng" />
    ),
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Ngày tạo" />
    ),
  },
  {
    accessorKey: "amount",
    header: "Số tiền",
    enableSorting: false,
  },
]

describe("DataTable contract helpers", () => {
  it("serialize và parse query ?sort=-createdAt,name đúng API contract", () => {
    expect(
      serializeSortParam([
        { id: "createdAt", desc: true },
        { id: "name", desc: false },
      ])
    ).toBe("-createdAt,name")
    expect(serializeSortParam([])).toBe("")

    expect(parseSortParam("-createdAt,name")).toEqual([
      { id: "createdAt", desc: true },
      { id: "name", desc: false },
    ])
    expect(
      parseSortParam(
        "-createdAt,evilField,name,-createdAt",
        new Set(["createdAt", "name"])
      )
    ).toEqual([
      { id: "createdAt", desc: true },
      { id: "name", desc: false },
    ])
    expect(parseSortParam("")).toEqual([])
    expect(parseSortParam(undefined)).toEqual([])
  })

  it("giới hạn pageSize tối đa 100 theo API contract", () => {
    expect(MAX_PAGE_SIZE).toBe(100)
    expect(clampPageSize(20)).toBe(20)
    expect(clampPageSize(250)).toBe(100)
    expect(clampPageSize(0)).toBe(1)
    expect(clampPageSize(-10)).toBe(1)
  })
})

describe("DataTable block", () => {
  it("hỗ trợ sort thủ công (manualSorting) và xuất chuỗi sort chuẩn contract", () => {
    function SortHarness() {
      const [sorting, setSorting] = useState<SortingState>([])
      return (
        <div>
          <output data-testid="sort-param">{serializeSortParam(sorting)}</output>
          <DataTable
            data={sampleRows}
            columns={columns}
            getRowId={(row) => row.id}
            total={2}
            pagination={{ pageIndex: 0, pageSize: 20 }}
            onPaginationChange={() => {}}
            sorting={sorting}
            onSortingChange={setSorting}
          />
        </div>
      )
    }

    render(<SortHarness />)

    const createdHeaderButton = screen.getByRole("button", { name: /Ngày tạo/ })
    // Bấm lần 1 -> asc
    fireEvent.click(createdHeaderButton)
    expect(screen.getByTestId("sort-param").textContent).toBe("createdAt")

    // Bấm lần 2 -> desc (-createdAt)
    fireEvent.click(createdHeaderButton)
    expect(screen.getByTestId("sort-param").textContent).toBe("-createdAt")

    // Bấm lần 3 -> bỏ sort
    fireEvent.click(createdHeaderButton)
    expect(screen.getByTestId("sort-param").textContent).toBe("")
  })

  it("chọn nhiều dòng lưu đúng id dạng string qua getRowId thay vì chỉ số mảng", () => {
    function SelectionHarness() {
      const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
      return (
        <div>
          <output data-testid="selected-ids">
            {Object.keys(rowSelection).sort().join(",")}
          </output>
          <DataTable
            data={sampleRows}
            columns={columns}
            getRowId={(row) => row.id}
            total={2}
            enableRowSelection
            rowSelection={rowSelection}
            onRowSelectionChange={setRowSelection}
            pagination={{ pageIndex: 0, pageSize: 20 }}
            onPaginationChange={() => {}}
          />
        </div>
      )
    }

    render(<SelectionHarness />)

    const firstRowCheckbox = screen.getByRole("checkbox", {
      name: "Chọn dòng ord_001",
    })
    fireEvent.click(firstRowCheckbox)
    expect(screen.getByTestId("selected-ids").textContent).toBe("ord_001")

    // Chọn tất cả dòng trên trang
    const selectAllCheckbox = screen.getByRole("checkbox", {
      name: "Chọn tất cả dòng trên trang",
    })
    fireEvent.click(selectAllCheckbox)
    expect(screen.getByTestId("selected-ids").textContent).toBe(
      "ord_001,ord_002"
    )

    // Bỏ chọn tất cả
    fireEvent.click(selectAllCheckbox)
    expect(screen.getByTestId("selected-ids").textContent).toBe("")
  })

  it("phân trang server dùng rowCount từ total và điều hướng trang chính xác", () => {
    function PaginationHarness() {
      const [pagination, setPagination] = useState<PaginationState>({
        pageIndex: 0,
        pageSize: 20,
      })
      return (
        <div>
          <output data-testid="page-state">
            {`${pagination.pageIndex + 1}:${pagination.pageSize}`}
          </output>
          <DataTable
            data={sampleRows}
            columns={columns}
            getRowId={(row) => row.id}
            total={45}
            pagination={pagination}
            onPaginationChange={setPagination}
          />
        </div>
      )
    }

    render(<PaginationHarness />)

    expect(screen.getByText("Trang 1 / 3")).toBeTruthy()
    const prevBtn = screen.getByRole("button", { name: "Trang trước" })
    const nextBtn = screen.getByRole("button", { name: "Trang sau" })
    expect((prevBtn as HTMLButtonElement).disabled).toBe(true)
    expect((nextBtn as HTMLButtonElement).disabled).toBe(false)

    fireEvent.click(nextBtn)
    expect(screen.getByTestId("page-state").textContent).toBe("2:20")
    expect(screen.getByText("Trang 2 / 3")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Trang cuối" }))
    expect(screen.getByTestId("page-state").textContent).toBe("3:20")
    expect(screen.getByText("Trang 3 / 3")).toBeTruthy()
    expect(
      (screen.getByRole("button", { name: "Trang sau" }) as HTMLButtonElement)
        .disabled
    ).toBe(true)
  })

  it("ẩn/hiện cột qua DataTableViewOptions và lọc + xuất CSV UTF-8 BOM qua DataTableToolbar", async () => {
    const onExport = vi.fn()
    const onSearchChange = vi.fn()
    const onResetFilters = vi.fn()

    function ToolbarHarness() {
      const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>(
        {}
      )
      return (
        <DataTable
          data={sampleRows}
          columns={columns}
          getRowId={(row) => row.id}
          total={2}
          pagination={{ pageIndex: 0, pageSize: 20 }}
          onPaginationChange={() => {}}
          columnVisibility={columnVisibility}
          onColumnVisibilityChange={setColumnVisibility}
          toolbar={(table) => (
            <DataTableToolbar
              table={table}
              searchValue="An"
              onSearchChange={onSearchChange}
              hasActiveFilters
              onResetFilters={onResetFilters}
              csvExport={{
                filename: "don-hang.csv",
                columns: [
                  { header: "Mã", value: (r) => r.id },
                  { header: "Khách hàng", value: (r) => r.name },
                ],
                onExport,
              }}
            />
          )}
        />
      )
    }

    render(<ToolbarHarness />)

    // Filter search & reset
    fireEvent.change(screen.getByRole("searchbox", { name: "Tìm kiếm" }), {
      target: { value: "Bích" },
    })
    expect(onSearchChange).toHaveBeenCalledWith("Bích")

    fireEvent.click(screen.getByRole("button", { name: /Xoá lọc/ }))
    expect(onResetFilters).toHaveBeenCalledTimes(1)

    // Xuất CSV dùng registry/lib/csv.ts (có BOM UTF-8 + escape dấu phẩy)
    fireEvent.click(screen.getByRole("button", { name: /Xuất CSV/ }))
    expect(onExport).toHaveBeenCalledTimes(1)
    const exportedCsv = onExport.mock.calls[0]?.[0] as string
    expect(exportedCsv.startsWith("\uFEFF")).toBe(true)
    expect(exportedCsv).toContain(
      'ord_001,"Đơn hàng Nguyễn Văn An, Quận 1"'
    )

    // Ẩn cột "Số tiền" qua DropdownMenu
    expect(screen.getByText("Số tiền")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Hiển thị cột/ }))
    const amountItem = await screen.findByRole("menuitemcheckbox", {
      name: "Số tiền",
    })
    fireEvent.click(amountItem)

    await waitFor(() => {
      expect(screen.queryByRole("columnheader", { name: "Số tiền" })).toBeNull()
    })
  })

  it("hiện đúng trạng thái loading (skeleton), rỗng (Empty) và lỗi (ErrorState)", () => {
    const onRetry = vi.fn()

    const { rerender } = render(
      <DataTable
        data={[]}
        columns={columns}
        getRowId={(row) => row.id}
        total={0}
        isLoading
        skeletonRowCount={3}
        pagination={{ pageIndex: 0, pageSize: 20 }}
        onPaginationChange={() => {}}
      />
    )
    expect(document.querySelectorAll('[data-slot="skeleton"]').length).toBeGreaterThan(0)

    // Trạng thái rỗng
    rerender(
      <DataTable
        data={[]}
        columns={columns}
        getRowId={(row) => row.id}
        total={0}
        emptyTitle="Chưa có đơn hàng"
        emptyDescription="Thử bỏ bộ lọc để xem tất cả."
        pagination={{ pageIndex: 0, pageSize: 20 }}
        onPaginationChange={() => {}}
      />
    )
    expect(screen.getByText("Chưa có đơn hàng")).toBeTruthy()
    expect(screen.getByText("Thử bỏ bộ lọc để xem tất cả.")).toBeTruthy()

    // Trạng thái lỗi
    rerender(
      <DataTable
        data={[]}
        columns={columns}
        getRowId={(row) => row.id}
        total={0}
        error={{
          message: "Không tải được danh sách đơn hàng",
          errorCode: "internal_error",
          requestId: "req-table-500",
        }}
        onRetry={onRetry}
        pagination={{ pageIndex: 0, pageSize: 20 }}
        onPaginationChange={() => {}}
      />
    )
    expect(screen.getByText("Không tải được danh sách đơn hàng")).toBeTruthy()
    expect(screen.getByText("req-table-500")).toBeTruthy()
    expect(onRetry).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole("button", { name: "Thử lại" }))
    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  it("hỗ trợ multi-sort bằng Shift+Click (-createdAt,name) và đồng bộ URL qua useSearchState", async () => {
    replaceMock.mockReset()
    mockSearch = "page=2&pageSize=20"

    const urlSchema = z.object({
      page: z.coerce.number().int().min(1).catch(1),
      pageSize: z.coerce.number().int().min(1).max(100).catch(20),
      sort: z.string().catch(""),
      q: z.string().catch(""),
    })

    function UrlSyncedTable() {
      const [search, setSearch] = useSearchState(urlSchema)
      const sorting = parseSortParam(
        search.sort,
        new Set(["createdAt", "name"])
      )
      const pagination: PaginationState = {
        pageIndex: search.page - 1,
        pageSize: search.pageSize,
      }

      return (
        <DataTable
          data={sampleRows}
          columns={columns}
          getRowId={(row) => row.id}
          total={45}
          pageSizeOptions={[10, 20, 250]}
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
            const next =
              typeof updater === "function" ? updater(sorting) : updater
            setSearch({ page: 1, sort: serializeSortParam(next) })
          }}
          toolbar={(table) => (
            <DataTableToolbar
              table={table}
              searchValue={search.q}
              onSearchChange={(q) => setSearch({ page: 1, q })}
              columnLabels={{ name: "Khách hàng", createdAt: "Ngày tạo" }}
            />
          )}
        />
      )
    }

    const { rerender } = render(<UrlSyncedTable />)

    // Bấm chọn kích thước trang: 250 phải bị chặn xuống 100 / trang
    fireEvent.click(screen.getByRole("combobox", { name: "Số dòng mỗi trang" }))
    const option100 = await screen.findByRole("option", { name: "100 / trang" })
    expect(screen.queryByRole("option", { name: "250 / trang" })).toBeNull()
    fireEvent.pointerDown(option100)
    fireEvent.click(option100)
    expect(replaceMock).toHaveBeenLastCalledWith(
      "/data-table?page=1&pageSize=100",
      { scroll: false }
    )

    // Giả lập URL đã có ?sort=-createdAt rồi Shift+Click cột name -> -createdAt,name
    replaceMock.mockReset()
    mockSearch = "page=2&pageSize=20&sort=-createdAt"
    rerender(<UrlSyncedTable />)

    fireEvent.click(screen.getByRole("button", { name: /Khách hàng/ }), {
      shiftKey: true,
    })
    expect(replaceMock).toHaveBeenLastCalledWith(
      "/data-table?page=1&pageSize=20&sort=-createdAt%2Cname",
      { scroll: false }
    )

    // Nhập bộ lọc q -> reset page về 1 và cập nhật param q riêng
    replaceMock.mockReset()
    fireEvent.change(screen.getByRole("searchbox", { name: "Tìm kiếm" }), {
      target: { value: "Nguyễn" },
    })
    expect(replaceMock).toHaveBeenLastCalledWith(
      "/data-table?page=1&pageSize=20&sort=-createdAt&q=Nguy%E1%BB%85n",
      { scroll: false }
    )
  })
})

beforeEach(() => {
  replaceMock.mockReset()
  mockSearch = ""
})
