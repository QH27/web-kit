"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"

export function LoadDemo() {
  const [loading, setLoading] = useState(false)

  function reload() {
    setLoading(true)
    setTimeout(() => setLoading(false), 2000)
  }

  return (
    <div className="flex flex-col items-start gap-4">
      <div aria-busy={loading} className="flex w-full items-center gap-3">
        {loading ? (
          <>
            <Skeleton className="size-10 shrink-0 rounded-full" />
            <div className="flex flex-1 flex-col">
              <div className="flex h-5 items-center">
                <Skeleton className="h-3.5 w-40 max-w-full" />
              </div>
              <div className="flex h-5 items-center">
                <Skeleton className="h-3.5 w-56 max-w-full" />
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-medium">
              NA
            </div>
            <div className="min-w-0 flex-1 text-sm">
              <p className="truncate font-medium">Nguyễn Thị Ánh</p>
              <p className="truncate text-muted-foreground">
                Kế toán, chi nhánh Đà Nẵng
              </p>
            </div>
          </>
        )}
      </div>
      <Button
        variant="outline"
        disabled={loading}
        focusableWhenDisabled
        className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
        onClick={reload}
      >
        Tải lại
      </Button>
    </div>
  )
}
