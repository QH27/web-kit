"use client"

import { useState } from "react"
import { RotateCcwIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Reveal,
  RevealGroup,
  RevealItem,
} from "@/registry/motion/reveal"

const cards = [
  {
    title: "Chỉ dùng transform & opacity",
    detail: "Không thay đổi kích thước khung, giữ 0 layout shift khi cuộn trang.",
  },
  {
    title: "Stagger đồng bộ token",
    detail: "Các thẻ xuất hiện nối tiếp theo khoảng giãn 60ms dùng stagger() của motion.",
  },
  {
    title: "Tôn trọng Reduced Motion",
    detail: "Bật prefers-reduced-motion sẽ bỏ dịch chuyển trục, chỉ hiện opacity mượt.",
  },
] as const

export function RevealDemo() {
  const [runKey, setRunKey] = useState(0)

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">
          Bấm Chạy lại để mount lại cả khối đơn lẫn nhóm stagger.
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setRunKey((k) => k + 1)}
          className="gap-1.5"
        >
          <RotateCcwIcon aria-hidden="true" className="size-3.5" />
          Chạy lại
        </Button>
      </div>

      <div key={runKey} className="flex flex-col gap-4">
        <Reveal direction="up" className="rounded-lg border border-border bg-muted/40 p-4">
          <p className="text-sm font-medium text-foreground">
            Reveal đơn lẻ — hiện từ dưới lên (16px, 250ms, easeOut)
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Chạy đúng 1 lần khi đi vào khung nhìn (viewport once).
          </p>
        </Reveal>

        <RevealGroup
          staggerBy="base"
          className="grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {cards.map((card) => (
            <RevealItem
              key={card.title}
              className="rounded-lg border border-border bg-card p-4"
            >
              <p className="text-sm font-medium text-foreground">{card.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{card.detail}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </div>
  )
}
