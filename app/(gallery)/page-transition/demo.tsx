"use client"

import { startTransition, useState } from "react"
import { ArrowRightIcon, RotateCcwIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  PageTransition,
  TransitionLink,
} from "@/registry/motion/page-transition"

const previewPanels = [
  {
    id: "panel-a",
    title: "Trang danh sách (trạng thái A)",
    body: "Chuyển đổi qua startTransition kích hoạt React <ViewTransition> bằng trình duyệt gốc.",
  },
  {
    id: "panel-b",
    title: "Trang chi tiết (trạng thái B)",
    body: "Trình duyệt chưa hỗ trợ startViewTransition sẽ tự động chuyển tức thì không lỗi.",
  },
] as const

export function PageTransitionDemo() {
  const [panelIdx, setPanelIdx] = useState(0)
  const panel = previewPanels[panelIdx]

  function handleReplay() {
    startTransition(() => {
      setPanelIdx((prev) => (prev === 0 ? 1 : 0))
    })
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <TransitionLink
          href="/page-transition/chi-tiet"
          direction="forward"
          className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Mở trang chi tiết (nav-forward)
          <ArrowRightIcon aria-hidden="true" className="size-3.5" />
        </TransitionLink>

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

      <div className="min-h-28 rounded-lg border border-border bg-card p-4">
        <PageTransition mode="fade">
          <div key={panel.id} className="flex flex-col gap-1">
            <p className="text-sm font-medium text-foreground">{panel.title}</p>
            <p className="text-sm text-muted-foreground">{panel.body}</p>
          </div>
        </PageTransition>
      </div>
    </div>
  )
}
