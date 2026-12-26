"use client"

import { useState } from "react"
import { RotateCcwIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { TextReveal } from "@/registry/motion/text-reveal"

export function TextRevealDemo() {
  const [runKey, setRunKey] = useState(0)

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">
          Tách từ và cụm ký tự tiếng Việt chuẩn grapheme, giữ câu nguyên vẹn cho trình đọc màn hình.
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

      <div key={runKey} className="flex flex-col gap-5">
        <div className="rounded-lg border border-border bg-card p-4">
          <span className="mb-2 block text-xs font-medium text-muted-foreground">
            Theo từng từ (by=&quot;word&quot;)
          </span>
          <p className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
            <TextReveal
              text="Bộ giao diện gọn nhẹ, tối ưu cho ứng dụng tiếng Việt."
              by="word"
            />
          </p>
        </div>

        <div className="rounded-lg border border-border bg-card p-4">
          <span className="mb-2 block text-xs font-medium text-muted-foreground">
            Theo cụm ký tự (by=&quot;char&quot; — không tách dấu)
          </span>
          <p className="font-heading text-lg font-medium text-foreground">
            <TextReveal
              text="Chuyển động có kiểm soát, không nhảy bố cục."
              by="char"
            />
          </p>
        </div>
      </div>
    </div>
  )
}
