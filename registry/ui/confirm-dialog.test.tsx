import { useState } from "react"
import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ConfirmDialogProvider, useConfirm } from "@/registry/ui/confirm-dialog"

function TriggerDemo() {
  const confirm = useConfirm()
  const [answer, setAnswer] = useState<string>("chưa chọn")

  return (
    <div>
      <button
        type="button"
        onClick={async () => {
          const ok = await confirm({
            title: "Xoá đơn hàng?",
            description: "Thao tác này không thể hoàn tác.",
            confirmLabel: "Xoá ngay",
            cancelLabel: "Giữ lại",
            variant: "destructive",
          })
          setAnswer(ok ? "đồng ý" : "đã huỷ")
        }}
      >
        Mở hộp thoại
      </button>
      <output>{answer}</output>
    </div>
  )
}

describe("ConfirmDialogProvider & useConfirm", () => {
  it("trả true khi người dùng bấm nút xác nhận và false khi bấm huỷ", async () => {
    render(
      <ConfirmDialogProvider>
        <TriggerDemo />
      </ConfirmDialogProvider>
    )

    fireEvent.click(screen.getByRole("button", { name: "Mở hộp thoại" }))
    expect(await screen.findByText("Xoá đơn hàng?")).toBeTruthy()
    expect(
      screen.getByText("Thao tác này không thể hoàn tác.")
    ).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Xoá ngay" }))
    await waitFor(() => {
      expect(screen.getByRole("status").textContent).toBe("đồng ý")
    })

    // Mở lại và bấm huỷ
    fireEvent.click(screen.getByRole("button", { name: "Mở hộp thoại" }))
    expect(await screen.findByText("Xoá đơn hàng?")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Giữ lại" }))
    await waitFor(() => {
      expect(screen.getByRole("status").textContent).toBe("đã huỷ")
    })
  })

  it("xử lý tuần tự hai lời gọi confirm xếp hàng mà không làm rơi hộp thoại thứ hai khi huỷ cái đầu", async () => {
    const results: boolean[] = []
    function QueuedDemo() {
      const confirm = useConfirm()
      return (
        <button
          type="button"
          onClick={() => {
            void confirm({ title: "Bước 1", cancelLabel: "Huỷ bước 1" }).then(
              (r) => results.push(r)
            )
            void confirm({ title: "Bước 2", confirmLabel: "Đồng ý bước 2" }).then(
              (r) => results.push(r)
            )
          }}
        >
          Chạy 2 hộp thoại
        </button>
      )
    }

    render(
      <ConfirmDialogProvider>
        <QueuedDemo />
      </ConfirmDialogProvider>
    )

    fireEvent.click(screen.getByRole("button", { name: "Chạy 2 hộp thoại" }))
    expect(await screen.findByText("Bước 1")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Huỷ bước 1" }))

    expect(await screen.findByText("Bước 2")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Đồng ý bước 2" }))

    await waitFor(() => {
      expect(results).toEqual([false, true])
    })
  })

  it("ném lỗi rõ ràng khi gọi useConfirm ngoài ConfirmDialogProvider", () => {
    expect(() => render(<TriggerDemo />)).toThrow(/ConfirmDialogProvider/)
  })
})
