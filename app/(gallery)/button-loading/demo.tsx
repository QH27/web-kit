"use client"

import { useTransition } from "react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export function ButtonLoadingDemo() {
  const [isPending, startTransition] = useTransition()

  function handleSave() {
    startTransition(async () => {
      await new Promise((resolve) => setTimeout(resolve, 1200))
    })
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        type="button"
        disabled={isPending}
        focusableWhenDisabled
        className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
        onClick={handleSave}
      >
        {isPending && <Spinner data-icon="inline-start" aria-label="Đang lưu" />}
        {isPending ? "Đang lưu thay đổi..." : "Lưu thay đổi (thử bấm)"}
      </Button>
      <Button
        type="button"
        variant="outline"
        disabled
        focusableWhenDisabled
        className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
      >
        <Spinner data-icon="inline-start" aria-hidden="true" />
        Đang đồng bộ dữ liệu
      </Button>
      <Button
        type="button"
        variant="destructive"
        disabled
        focusableWhenDisabled
        className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
      >
        <Spinner data-icon="inline-start" aria-hidden="true" />
        Đang xoá chứng từ
      </Button>
    </div>
  )
}
