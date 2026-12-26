"use client"

import { useState } from "react"
import { ChevronDownIcon, RotateCcwIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Collapse } from "@/registry/motion/collapse"

export function CollapseDemo() {
  const [open, setOpen] = useState(true)
  const [runKey, setRunKey] = useState(0)

  function handleReplay() {
    setOpen(false)
    setRunKey((k) => k + 1)
    requestAnimationFrame(() => setOpen(true))
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-expanded={open}
          aria-controls="collapse-demo-panel"
          onClick={() => setOpen((prev) => !prev)}
          className="gap-1.5"
        >
          <ChevronDownIcon
            aria-hidden="true"
            className={cn(
              "size-4 transition-transform motion-reduce:transition-none",
              open && "rotate-180"
            )}
          />
          {open ? "Thu gọn chi tiết" : "Mở rộng chi tiết"}
        </Button>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleReplay}
          className="gap-1.5"
        >
          <RotateCcwIcon aria-hidden="true" className="size-3.5" />
          Chạy lại
        </Button>
      </div>

      <div key={runKey} className="rounded-lg border border-border bg-card">
        <div className="px-4 py-3 text-sm font-medium text-foreground">
          Thông tin vận chuyển & xuất hoá đơn điện tử
        </div>
        <Collapse open={open} id="collapse-demo-panel">
          <div className="border-t border-border px-4 py-3 text-sm text-muted-foreground">
            <p>
              Đơn hàng đặt trước 16:00 sẽ được bàn giao đơn vị vận chuyển ngay trong ngày tại nội thành TP. Hồ Chí Minh và Hà Nội.
            </p>
            <p className="mt-2">
              Hoá đơn VAT điện tử tự động gửi về email đăng ký ngay sau khi thanh toán thành công.
            </p>
          </div>
        </Collapse>
      </div>
    </div>
  )
}
