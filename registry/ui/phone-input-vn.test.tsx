import { useState } from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PhoneInputVn } from "@/registry/ui/phone-input-vn"

function ControlledPhone({
  outputFormat = "national" as const,
  onChange,
}: {
  outputFormat?: "national" | "e164"
  onChange?: (value: string) => void
}) {
  const [value, setValue] = useState("")
  return (
    <PhoneInputVn
      aria-label="Số điện thoại"
      outputFormat={outputFormat}
      value={value}
      onValueChange={(next) => {
        setValue(next)
        onChange?.(next)
      }}
    />
  )
}

describe("PhoneInputVn", () => {
  it("chuẩn hoá số hợp lệ thành dạng nội địa và định dạng lại khi blur", () => {
    const onChange = vi.fn()
    render(<ControlledPhone onChange={onChange} />)

    const input = screen.getByLabelText("Số điện thoại") as HTMLInputElement
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: "+84 912-345-678" } })
    expect(onChange).toHaveBeenLastCalledWith("0912345678")

    fireEvent.blur(input)
    expect(input.value).toBe("0912 345 678")
  })

  it("xuất E.164 khi outputFormat='e164' và giữ nguyên chuỗi chưa hợp lệ để người dùng sửa", () => {
    const onChange = vi.fn()
    render(<ControlledPhone outputFormat="e164" onChange={onChange} />)

    const input = screen.getByLabelText("Số điện thoại") as HTMLInputElement
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: "0912" } })
    expect(onChange).toHaveBeenLastCalledWith("0912")
    fireEvent.blur(input)
    expect(input.value).toBe("0912")

    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: "0912 345 678" } })
    expect(onChange).toHaveBeenLastCalledWith("+84912345678")
    fireEvent.blur(input)
    expect(input.value).toBe("+84 912 345 678")
  })
})
