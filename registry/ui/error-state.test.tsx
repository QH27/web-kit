import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ErrorState } from "@/registry/ui/error-state"

describe("ErrorState", () => {
  it.each([
    ["forbidden", "Bạn không có quyền xem mục này"],
    ["refresh_token_reused", "Phiên đăng nhập đã hết"],
    ["internal_error", "Có lỗi xảy ra"],
    [undefined, "Có lỗi xảy ra"],
  ])("errorCode %s thì tiêu đề là %j", (errorCode, title) => {
    render(<ErrorState error={{ errorCode, message: "Chi tiết từ API." }} />)

    const alert = screen.getByRole("alert")
    expect(alert.textContent).toBe(`${title}Chi tiết từ API.`)
    expect(screen.queryByRole("button")).toBeNull()
  })

  it("chỉ thử lại khi bấm, khoá nút mà vẫn giữ focus tới khi xong", async () => {
    let finish = () => {}
    const retry = vi.fn(
      () => new Promise<void>((resolve) => (finish = resolve))
    )
    render(
      <ErrorState
        error={{ message: "Không tải được.", requestId: "req-1" }}
        onRetry={retry}
      />
    )
    const button = screen.getByRole("button", { name: "Thử lại" })
    expect(retry).not.toHaveBeenCalled()

    button.focus()
    fireEvent.click(button)
    fireEvent.click(button)

    expect(retry).toHaveBeenCalledTimes(1)
    expect(button.getAttribute("aria-disabled")).toBe("true")
    expect(screen.getByRole("status", { name: "Đang thử lại" })).toBeTruthy()
    expect(document.activeElement).toBe(button)

    await act(async () => finish())
    expect(button.getAttribute("aria-disabled")).toBe("false")
    expect(screen.queryByRole("status")).toBeNull()
    expect(screen.getByRole("alert").textContent).toContain("req-1")
  })
})
