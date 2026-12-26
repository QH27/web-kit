"use client"

import { useState } from "react"
import { RotateCcwIcon } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"

import { Button } from "@/components/ui/button"
import {
  motionCssVars,
  motionDuration,
  motionDurationMs,
  motionEase,
} from "@/registry/motion/motion-tokens"

const tokenRows = [
  {
    name: "fast",
    cssVar: motionCssVars.fast,
    value: `${motionDurationMs.fast} ms (${motionDuration.fast}s)`,
    duration: motionDuration.fast,
    ease: motionEase.easeOut,
    usage: "Hover, focus, đổi màu",
  },
  {
    name: "base",
    cssVar: motionCssVars.base,
    value: `${motionDurationMs.base} ms (${motionDuration.base}s)`,
    duration: motionDuration.base,
    ease: motionEase.easeOut,
    usage: "Vào/ra, mở/đóng",
  },
  {
    name: "slow",
    cssVar: motionCssVars.slow,
    value: `${motionDurationMs.slow} ms (${motionDuration.slow}s)`,
    duration: motionDuration.slow,
    ease: motionEase.easeInOut,
    usage: "Chuyển trang, layout lớn",
  },
] as const

export function MotionTokensDemo() {
  const [runKey, setRunKey] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">
          So sánh tốc độ chạy giữa 3 mức thời lượng trên cùng quãng đường.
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
        {tokenRows.map((row) => (
          <div
            key={row.name}
            className="flex flex-col gap-2 rounded-lg border border-border bg-card p-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <code className="font-mono font-semibold text-foreground">
                  {row.name}
                </code>
                <span className="text-muted-foreground tabular-nums">
                  {row.value}
                </span>
              </div>
              <span className="text-muted-foreground">{row.usage}</span>
            </div>

            <div className="relative h-2 overflow-hidden rounded-full bg-muted">
              <motion.div
                initial={
                  prefersReducedMotion ? { opacity: 0, scaleX: 1 } : { scaleX: 0 }
                }
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: row.duration, ease: row.ease }}
                style={{ transformOrigin: "left center" }}
                className="h-full w-full rounded-full bg-primary"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
