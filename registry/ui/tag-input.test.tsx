import { useState } from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TagInput } from "@/registry/ui/tag-input"

function ControlledTags({
  initial = [] as string[],
  maxTags,
  disabled,
}: {
  initial?: string[]
  maxTags?: number
  disabled?: boolean
}) {
  const [tags, setTags] = useState(initial)
  return (
    <TagInput
      aria-label="Thẻ phân loại"
      value={tags}
      onValueChange={setTags}
      maxTags={maxTags}
      disabled={disabled}
    />
  )
}

describe("TagInput", () => {
  it("thêm thẻ bằng Enter hoặc dấu phẩy, bỏ trùng không phân biệt hoa thường và xoá bằng Backspace hoặc nút X", () => {
    render(<ControlledTags initial={["React"]} />)

    const input = screen.getByLabelText("Thẻ phân loại")
    fireEvent.change(input, { target: { value: "Next.js" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(screen.getByText("Next.js")).toBeTruthy()

    // Trùng không phân biệt hoa thường -> bỏ qua
    fireEvent.change(input, { target: { value: "react" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(screen.getAllByText(/react/i)).toHaveLength(1)

    // Thêm bằng dấu phẩy
    fireEvent.change(input, { target: { value: "Tailwind," } })
    expect(screen.getByText("Tailwind")).toBeTruthy()

    // Xoá thẻ cụ thể bằng nút có aria-label
    fireEvent.click(screen.getByRole("button", { name: "Xoá thẻ Next.js" }))
    expect(screen.queryByText("Next.js")).toBeNull()

    // Backspace khi ô trống xoá thẻ cuối cùng ("Tailwind")
    fireEvent.keyDown(input, { key: "Backspace" })
    expect(screen.queryByText("Tailwind")).toBeNull()
    expect(screen.getByText("React")).toBeTruthy()
  })

  it("tôn trọng maxTags khi gõ và khi dán nhiều thẻ", () => {
    render(<ControlledTags maxTags={2} />)

    const input = screen.getByLabelText("Thẻ phân loại")
    fireEvent.paste(input, {
      clipboardData: { getData: () => "Một, Hai, Ba" },
    })

    expect(screen.getByText("Một")).toBeTruthy()
    expect(screen.getByText("Hai")).toBeTruthy()
    expect(screen.queryByText("Ba")).toBeNull()
  })

  it("khoá input và nút xoá khi disabled", () => {
    render(<ControlledTags initial={["UI"]} disabled />)

    expect(
      (screen.getByLabelText("Thẻ phân loại") as HTMLInputElement).disabled
    ).toBe(true)
    expect(
      (screen.getByRole("button", { name: "Xoá thẻ UI" }) as HTMLButtonElement)
        .disabled
    ).toBe(true)
  })
})
