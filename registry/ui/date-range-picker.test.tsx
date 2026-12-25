import { useState } from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import type { DateRange } from "@/registry/lib/date-range"
import { DateRangePicker } from "@/registry/ui/date-range-picker"

function ControlledPicker({
  initial = null,
  onChange,
  disabled,
}: {
  initial?: DateRange | null
  onChange?: (value: DateRange | null) => void
  disabled?: boolean
}) {
  const [range, setRange] = useState<DateRange | null>(initial)
  return (
    <DateRangePicker
      value={range}
      onValueChange={(next) => {
        setRange(next)
        onChange?.(next)
      }}
      now="2026-01-31T23:30:00.000Z"
      timeZone="Asia/Ho_Chi_Minh"
      disabled={disabled}
      clearable
    />
  )
}

describe("DateRangePicker", () => {
  it("chọn mẫu Tuần này và Quý này tính đúng theo múi giờ Asia/Ho_Chi_Minh", () => {
    const onChange = vi.fn()
    render(<ControlledPicker onChange={onChange} />)

    const trigger = screen.getByRole("button", { name: /Chọn khoảng ngày/i })
    fireEvent.click(trigger)

    fireEvent.click(screen.getByRole("button", { name: "Tuần này" }))
    // 2026-01-31T23:30Z = 2026-02-01 (Chủ nhật) ở VN -> tuần từ Thứ Hai 2026-01-26 .. 2026-02-01
    expect(onChange).toHaveBeenLastCalledWith({
      from: "2026-01-26",
      to: "2026-02-01",
    })

    // Mở lại và chọn Quý này
    fireEvent.click(screen.getByRole("button", { name: /26\/01\/2026/i }))
    fireEvent.click(screen.getByRole("button", { name: "Quý này" }))
    expect(onChange).toHaveBeenLastCalledWith({
      from: "2026-01-01",
      to: "2026-03-31",
    })
  })

  it("hỗ trợ xoá khoảng ngày khi clearable và khoá khi disabled", () => {
    const onChange = vi.fn()
    const { rerender } = render(
      <ControlledPicker
        initial={{ from: "2026-02-01", to: "2026-02-28" }}
        onChange={onChange}
      />
    )

    fireEvent.click(screen.getByRole("button", { name: "Xoá khoảng ngày" }))
    expect(onChange).toHaveBeenCalledWith(null)

    rerender(<ControlledPicker disabled />)
    expect(
      (
        screen.getByRole("button", {
          name: /Chọn khoảng ngày/i,
        }) as HTMLButtonElement
      ).disabled
    ).toBe(true)
  })
})
