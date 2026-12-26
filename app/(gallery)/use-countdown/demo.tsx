"use client"

import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useCountdown } from "@/registry/hooks/use-countdown"

function pad2(value: number) {
  return String(value).padStart(2, "0")
}

export function CountdownDemo() {
  // Khởi tạo null để HTML server và lần render đầu trên client khớp hoàn toàn.
  const [targetTime, setTargetTime] = useState<number | null>(null)
  const [completedCount, setCompletedCount] = useState(0)

  const { remainingMs, days, hours, minutes, seconds, isFinished } =
    useCountdown(targetTime, {
      onComplete: () => {
        setCompletedCount((prev) => prev + 1)
      },
    })

  const isRunning = targetTime !== null && !isFinished

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          onClick={() => setTargetTime(Date.now() + 15_000)}
        >
          Bắt đầu 15 giây
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => setTargetTime(Date.now() + 60_000)}
        >
          Bắt đầu 1 phút
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() =>
            setTargetTime(Date.now() + (2 * 86_400 + 3 * 3600 + 45) * 1000)
          }
        >
          Bắt đầu 2 ngày 3 giờ
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={() => setTargetTime(null)}
        >
          Đặt lại (null)
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <Badge variant={isRunning ? "default" : "secondary"}>
          {targetTime === null
            ? "Chưa đặt mốc (null)"
            : isFinished
              ? "Đã kết thúc (isFinished = true)"
              : "Đang đếm ngược"}
        </Badge>
        <span className="text-muted-foreground">
          Số lần gọi <code className="font-mono">onComplete</code>:{" "}
          <strong className="text-foreground tabular-nums">
            {completedCount}
          </strong>
        </span>
      </div>

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-lg bg-muted p-3 text-center">
          <dt className="text-xs text-muted-foreground">Ngày</dt>
          <dd className="mt-1 font-mono text-2xl font-semibold tabular-nums">
            {pad2(days)}
          </dd>
        </div>
        <div className="rounded-lg bg-muted p-3 text-center">
          <dt className="text-xs text-muted-foreground">Giờ</dt>
          <dd className="mt-1 font-mono text-2xl font-semibold tabular-nums">
            {pad2(hours)}
          </dd>
        </div>
        <div className="rounded-lg bg-muted p-3 text-center">
          <dt className="text-xs text-muted-foreground">Phút</dt>
          <dd className="mt-1 font-mono text-2xl font-semibold tabular-nums">
            {pad2(minutes)}
          </dd>
        </div>
        <div className="rounded-lg bg-muted p-3 text-center">
          <dt className="text-xs text-muted-foreground">Giây</dt>
          <dd className="mt-1 font-mono text-2xl font-semibold tabular-nums">
            {pad2(seconds)}
          </dd>
        </div>
      </dl>

      <p className="font-mono text-xs text-muted-foreground tabular-nums">
        remainingMs: {remainingMs} ms
      </p>
    </div>
  )
}
