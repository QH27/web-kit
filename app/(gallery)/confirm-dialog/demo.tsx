"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { ConfirmDialogProvider, useConfirm } from "@/registry/ui/confirm-dialog"

function ConfirmTriggers() {
  const confirm = useConfirm()
  const [lastResult, setLastResult] = useState("Chưa mở hộp thoại")

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          onClick={async () => {
            const ok = await confirm({
              title: "Xuất bản thay đổi?",
              description:
                "Phiên bản mới sẽ hiển thị ngay cho toàn bộ thành viên trong nhóm.",
              confirmLabel: "Xuất bản",
              cancelLabel: "Để sau",
            })
            setLastResult(`Xuất bản: ${ok ? "true (đồng ý)" : "false (đã huỷ)"}`)
          }}
        >
          Xác nhận mặc định
        </Button>
        <Button
          type="button"
          variant="destructive"
          onClick={async () => {
            const ok = await confirm({
              title: "Xoá vĩnh viễn đơn hàng #ORD-2026?",
              description:
                "Toàn bộ lịch sử thanh toán và chứng từ đối soát của chi nhánh khu vực miền Trung sẽ bị xoá và không thể khôi phục.",
              confirmLabel: "Xoá vĩnh viễn",
              cancelLabel: "Giữ lại",
              variant: "destructive",
            })
            setLastResult(`Xoá đơn: ${ok ? "true (đồng ý)" : "false (đã huỷ)"}`)
          }}
        >
          Xác nhận nguy hiểm (destructive)
        </Button>
      </div>
      <p className="font-mono text-xs text-muted-foreground">
        Kết quả promise gần nhất: {lastResult}
      </p>
    </div>
  )
}

export function ConfirmDialogDemo() {
  return (
    <ConfirmDialogProvider>
      <ConfirmTriggers />
    </ConfirmDialogProvider>
  )
}
