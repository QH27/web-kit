import { useState } from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import type { Money } from "@/registry/lib/money"
import { CurrencyInput } from "@/registry/ui/currency-input"

function ControlledVnd({
  initial = null,
  onChange,
}: {
  initial?: Money | null
  onChange?: (val: Money | null) => void
}) {
  const [value, setValue] = useState<Money | null>(initial)
  return (
    <CurrencyInput
      aria-label="Giá tiền"
      currency="VND"
      locale="vi-VN"
      value={value}
      onValueChange={(next) => {
        setValue(next)
        onChange?.(next)
      }}
    />
  )
}

describe("CurrencyInput", () => {
  it("parse giá trị VND ra { amount, currency } khi gõ và định dạng lại khi blur", () => {
    const onChange = vi.fn()
    render(<ControlledVnd onChange={onChange} />)

    const input = screen.getByLabelText("Giá tiền") as HTMLInputElement
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: "150000" } })
    expect(onChange).toHaveBeenLastCalledWith({
      amount: 150000,
      currency: "VND",
    })

    fireEvent.blur(input)
    expect(input.value).toBe("150.000")
  })

  it("trả null khi xoá trắng ô nhập", () => {
    const onChange = vi.fn()
    render(
      <ControlledVnd
        initial={{ amount: 50000, currency: "VND" }}
        onChange={onChange}
      />
    )

    const input = screen.getByLabelText("Giá tiền")
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: "" } })
    expect(onChange).toHaveBeenLastCalledWith(null)
  })

  it("hỗ trợ USD theo cent chính xác không lệch số thực", () => {
    const onChange = vi.fn()
    render(
      <CurrencyInput
        aria-label="Amount"
        currency="USD"
        locale="en-US"
        value={null}
        onValueChange={onChange}
      />
    )

    const input = screen.getByLabelText("Amount")
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: "19.99" } })
    expect(onChange).toHaveBeenCalledWith({ amount: 1999, currency: "USD" })
  })

  it("chặn số âm khi allowNegative = false và cho phép khi allowNegative = true", () => {
    const onNoNeg = vi.fn()
    const { rerender } = render(
      <CurrencyInput
        aria-label="Số tiền"
        currency="VND"
        locale="vi-VN"
        value={null}
        onValueChange={onNoNeg}
      />
    )

    const input = screen.getByLabelText("Số tiền")
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: "-50000" } })
    expect(onNoNeg).not.toHaveBeenCalled()

    const onAllowNeg = vi.fn()
    rerender(
      <CurrencyInput
        aria-label="Số tiền"
        currency="VND"
        locale="vi-VN"
        allowNegative
        value={null}
        onValueChange={onAllowNeg}
      />
    )
    fireEvent.change(input, { target: { value: "-60000" } })
    expect(onAllowNeg).toHaveBeenCalledWith({ amount: -60000, currency: "VND" })
  })
})
