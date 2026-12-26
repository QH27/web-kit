import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { beforeAll, describe, expect, it, vi } from "vitest"

import {
  CommandPalette,
  type CommandPaletteGroup,
} from "@/registry/blocks/command-palette/command-palette"

beforeAll(() => {
  class StubResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("ResizeObserver", StubResizeObserver)
  Element.prototype.scrollIntoView = vi.fn()
})

describe("CommandPalette", () => {
  it("mở bằng phím tắt Ctrl+K / Cmd+K, lọc lệnh và gọi onSelect rồi tự đóng", async () => {
    const onOpenOrders = vi.fn()
    const onCreateInvoice = vi.fn()

    const groups: CommandPaletteGroup[] = [
      {
        heading: "Điều hướng",
        items: [
          {
            id: "orders",
            label: "Danh sách đơn hàng",
            keywords: ["order", "ban hang"],
            shortcut: "G O",
            onSelect: onOpenOrders,
          },
        ],
      },
      {
        heading: "Thao tác",
        items: [
          {
            id: "invoice",
            label: "Tạo hoá đơn mới",
            onSelect: onCreateInvoice,
          },
        ],
      },
    ]

    render(<CommandPalette groups={groups} />)

    expect(screen.queryByPlaceholderText("Tìm lệnh hoặc trang...")).toBeNull()

    // Bấm Ctrl+K để mở
    fireEvent.keyDown(document, { key: "k", ctrlKey: true })
    const input = await screen.findByPlaceholderText("Tìm lệnh hoặc trang...")
    expect(input).toBeTruthy()
    expect(screen.getByText("Danh sách đơn hàng")).toBeTruthy()
    expect(screen.getByText("Tạo hoá đơn mới")).toBeTruthy()

    // Chọn một mục -> gọi onSelect và đóng dialog
    fireEvent.click(screen.getByText("Tạo hoá đơn mới"))
    expect(onCreateInvoice).toHaveBeenCalledTimes(1)

    await waitFor(() => {
      expect(screen.queryByPlaceholderText("Tìm lệnh hoặc trang...")).toBeNull()
    })

    // Bấm Cmd+K (metaKey) cũng mở lại được
    fireEvent.keyDown(document, { key: "k", metaKey: true })
    expect(
      await screen.findByPlaceholderText("Tìm lệnh hoặc trang...")
    ).toBeTruthy()
  })

  it("không mở khi disabled", () => {
    render(
      <CommandPalette
        disabled
        groups={[
          {
            heading: "Chung",
            items: [{ id: "a", label: "Mục A", onSelect: () => {} }],
          },
        ]}
      />
    )

    fireEvent.keyDown(document, { key: "k", ctrlKey: true })
    expect(screen.queryByPlaceholderText("Tìm lệnh hoặc trang...")).toBeNull()
  })
})
