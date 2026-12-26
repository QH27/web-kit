"use client"

import { startTransition, useState } from "react"
import { RotateCcwIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SharedElement } from "@/registry/motion/shared-element"

export function SharedElementInlineReplay() {
  const [expanded, setExpanded] = useState(false)

  function handleReplay() {
    startTransition(() => {
      setExpanded((prev) => !prev)
    })
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">
          Thử nhanh hiệu ứng morph tại chỗ (dùng tên riêng để không trùng với thẻ chuyển route bên trên).
        </p>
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

      <div className="min-h-36 rounded-lg border border-border bg-muted/30 p-4">
        {!expanded ? (
          <div className="flex items-center gap-3">
            <SharedElement name="shared-inline-preview">
              <div className="flex size-16 shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-primary/15 font-mono text-xs font-semibold text-primary">
                CARD
              </div>
            </SharedElement>
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground">
                Trạng thái thu gọn
              </p>
              <p className="text-xs text-muted-foreground">
                Bấm Chạy lại để morph phần tử chung sang khung lớn hơn.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <SharedElement name="shared-inline-preview">
              <div className="flex h-24 w-full items-center justify-center rounded-xl border border-primary/25 bg-primary/15 font-mono text-sm font-semibold text-primary">
                CARD — ĐÃ PHÓNG TO
              </div>
            </SharedElement>
            <p className="text-xs text-muted-foreground">
              Cùng một tên view-transition (shared-inline-preview), trình duyệt tự tính quỹ đạo morph mượt.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
