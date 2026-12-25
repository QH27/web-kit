import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { PasswordInput } from "@/registry/ui/password-input"

describe("PasswordInput", () => {
  it("mặc định ẩn mật khẩu và đổi sang hiện/ẩn khi bấm nút", () => {
    render(<PasswordInput aria-label="Mật khẩu" defaultValue="bi-mat-123" />)

    const input = screen.getByLabelText("Mật khẩu") as HTMLInputElement
    expect(input.type).toBe("password")

    const toggle = screen.getByRole("button", { name: "Hiện mật khẩu" })
    expect(toggle.getAttribute("aria-pressed")).toBe("false")

    fireEvent.click(toggle)
    expect(input.type).toBe("text")
    expect(
      screen.getByRole("button", { name: "Ẩn mật khẩu" }).getAttribute("aria-pressed")
    ).toBe("true")

    fireEvent.click(screen.getByRole("button", { name: "Ẩn mật khẩu" }))
    expect(input.type).toBe("password")
  })

  it("khoá cả input lẫn nút hiện/ẩn khi disabled", () => {
    render(<PasswordInput aria-label="Mật khẩu" disabled />)

    expect((screen.getByLabelText("Mật khẩu") as HTMLInputElement).disabled).toBe(true)
    expect(
      (screen.getByRole("button", { name: "Hiện mật khẩu" }) as HTMLButtonElement).disabled
    ).toBe(true)
  })
})
