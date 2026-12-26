"use client"

import { useState } from "react"
import { RotateCcwIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Marquee } from "@/registry/motion/marquee"

const techStack = [
  "Next.js 16",
  "React 19",
  "Tailwind CSS 4",
  "Base UI",
  "Zod 4",
  "TanStack Query 5",
  "TanStack Table v9",
  "Motion 15",
] as const

export function MarqueeDemo() {
  const [runKey, setRunKey] = useState(0)

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">
          Di chuột hoặc focus vào dải để tạm dừng. Bản sao nhân đôi được gắn aria-hidden và inert.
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

      <div key={runKey} className="flex flex-col gap-3">
        <Marquee
          durationSeconds={20}
          ariaLabel="Danh sách công nghệ chiều xuôi"
          className="rounded-lg border border-border bg-card py-3"
        >
          {techStack.map((label) => (
            <Badge key={label} variant="secondary" className="px-3 py-1 text-xs">
              {label}
            </Badge>
          ))}
        </Marquee>

        <Marquee
          durationSeconds={26}
          reverse
          ariaLabel="Danh sách công nghệ chiều ngược"
          className="rounded-lg border border-border bg-muted/40 py-3"
        >
          {techStack.map((label) => (
            <Badge key={label} variant="outline" className="px-3 py-1 text-xs">
              {label}
            </Badge>
          ))}
        </Marquee>
      </div>
    </div>
  )
}
