"use client"

import { useState } from "react"
import { RotateCcwIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CountUp } from "@/registry/motion/count-up"

const metrics = [
  { label: "Đơn hàng hoàn tất", to: 12840, suffix: "", decimals: 0 },
  { label: "Tỷ lệ giao đúng hẹn", to: 98.6, suffix: "%", decimals: 1 },
  { label: "Doanh thu tháng", to: 425000000, suffix: " ₫", decimals: 0 },
] as const

export function CountUpDemo() {
  const [runKey, setRunKey] = useState(0)

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">
          Các con số giữ sẵn bề rộng số cuối (0 CLS) bằng tabular-nums.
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

      <div
        key={runKey}
        className="grid grid-cols-1 gap-3 sm:grid-cols-3"
      >
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="flex flex-col gap-1 rounded-lg border border-border bg-card p-4"
          >
            <span className="text-xs text-muted-foreground">{metric.label}</span>
            <CountUp
              to={metric.to}
              decimals={metric.decimals}
              suffix={metric.suffix}
              className="text-2xl font-semibold tracking-tight text-foreground"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
