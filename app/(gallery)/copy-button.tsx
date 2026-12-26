"use client"

import { cn } from "cn"
import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { useCopyToClipboard } from "@/registry/hooks/use-copy-to-clipboard"

export type CopyButtonProps = {
  text: string
  label?: string
  copiedLabel?: string
  ariaLabel?: string
  variant?: "outline" | "ghost" | "secondary"
  size?: "xs" | "sm"
  className?: string
}

/** Nút sao chép 1 bấm dùng `useCopyToClipboard`, báo lỗi rõ qua toast khi trình duyệt chặn clipboard. */
export function CopyButton({
  text,
  label = "Copy",
  copiedLabel = "Đã chép",
  ariaLabel,
  variant = "outline",
  size = "xs",
  className,
}: CopyButtonProps) {
  const { copied, copy } = useCopyToClipboard()

  async function handleCopy() {
    try {
      await copy(text)
    } catch {
      toast.add({
        title: "Không thể sao chép",
        description: "Trình duyệt chặn quyền truy cập clipboard.",
        type: "error",
      })
    }
  }

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      aria-label={ariaLabel}
      onClick={() => void handleCopy()}
      className={cn("shrink-0 gap-1.5", className)}
    >
      {copied ? (
        <CheckIcon aria-hidden="true" className="size-3.5 text-primary" />
      ) : (
        <CopyIcon aria-hidden="true" className="size-3.5" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </Button>
  )
}
