import { useState } from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AsyncCombobox } from "@/registry/ui/async-combobox"

type Option = { id: string; name: string }

function renderWithQuery(ui: React.ReactNode) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  return render(
    <QueryClientProvider client={client}>{ui}</QueryClientProvider>
  )
}

function Demo({
  queryFn,
  onSelect,
}: {
  queryFn: (search: string, signal: AbortSignal) => Promise<Option[]>
  onSelect?: (val: Option | null) => void
}) {
  const [value, setValue] = useState<Option | null>(null)
  return (
    <AsyncCombobox
      aria-label="Chọn tỉnh thành"
      queryKey={["provinces"]}
      queryFn={queryFn}
      value={value}
      onValueChange={(next) => {
        setValue(next)
        onSelect?.(next)
      }}
      getItemValue={(item) => item.id}
      getItemLabel={(item) => item.name}
      debounceMs={0}
      placeholder="Tìm tỉnh thành..."
    />
  )
}

describe("AsyncCombobox", () => {
  it("gọi queryFn khi mở và chọn được mục trả về", async () => {
    const queryFn = vi.fn(async (search: string) => {
      const all: Option[] = [
        { id: "hn", name: "Hà Nội" },
        { id: "hcm", name: "TP. Hồ Chí Minh" },
      ]
      return all.filter((o) =>
        o.name.toLowerCase().includes(search.toLowerCase())
      )
    })
    const onSelect = vi.fn()

    renderWithQuery(<Demo queryFn={queryFn} onSelect={onSelect} />)
    expect(queryFn).not.toHaveBeenCalled()

    const input = screen.getByLabelText("Chọn tỉnh thành")
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: "Hà" } })

    const option = await screen.findByText("Hà Nội")
    fireEvent.click(option)

    await waitFor(() => {
      expect(onSelect).toHaveBeenCalledWith({ id: "hn", name: "Hà Nội" })
    })
  })

  it("hiện trạng thái rỗng và trạng thái lỗi kèm nút thử lại", async () => {
    let fail = true
    const queryFn = vi.fn(async () => {
      if (fail) throw new Error("Mất kết nối")
      return []
    })

    renderWithQuery(<Demo queryFn={queryFn} />)

    const input = screen.getByLabelText("Chọn tỉnh thành")
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: "abc" } })

    expect(
      await screen.findByText("Không tải được danh sách.")
    ).toBeTruthy()

    fail = false
    fireEvent.click(screen.getByRole("button", { name: "Thử lại" }))

    expect(await screen.findByText("Không tìm thấy kết quả.")).toBeTruthy()
  })
})
