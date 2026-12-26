"use client"

import { useState } from "react"
import { Check, Copy, RotateCcw } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"
import { useCopyToClipboard } from "@/registry/hooks/use-copy-to-clipboard"

export function CopyToClipboardDemo() {
  const [text, setText] = useState(
    "Xin chào web-kit — Bộ công cụ giao diện tiếng Việt chuẩn shadcn/ui!"
  )
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const { copied, copy, reset } = useCopyToClipboard({ resetAfterMs: 2000 })

  async function handleCopy() {
    setErrorMessage(null)
    try {
      await copy(text)
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Không thể sao chép vào clipboard"
      )
    }
  }

  async function handleSimulateClipboardError() {
    setErrorMessage(null)
    const hadOwnClipboard = Object.prototype.hasOwnProperty.call(
      navigator,
      "clipboard"
    )
    const originalDescriptor = Object.getOwnPropertyDescriptor(
      navigator,
      "clipboard"
    )

    try {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: {
          writeText: () =>
            Promise.reject(
              new Error("Trình duyệt từ chối quyền ghi clipboard (giả lập)")
            ),
        },
      })
      await copy(text)
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Không thể sao chép vào clipboard"
      )
    } finally {
      if (hadOwnClipboard && originalDescriptor) {
        Object.defineProperty(navigator, "clipboard", originalDescriptor)
      } else {
        Reflect.deleteProperty(navigator, "clipboard")
      }
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <Field>
        <FieldLabel htmlFor="copy-demo-text">
          Nội dung tiếng Việt để sao chép
        </FieldLabel>
        <Textarea
          id="copy-demo-text"
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </Field>

      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" onClick={handleCopy}>
          {copied ? <Check data-icon="inline-start" /> : <Copy data-icon="inline-start" />}
          {copied ? "Đã sao chép (tự tắt sau 2s)" : "Sao chép"}
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setErrorMessage(null)
            reset()
          }}
        >
          <RotateCcw data-icon="inline-start" />
          Đặt lại trạng thái
        </Button>

        <Button
          type="button"
          variant="destructive"
          onClick={handleSimulateClipboardError}
        >
          Thử lỗi Clipboard
        </Button>

        <Badge variant={copied ? "default" : "secondary"}>
          copied = {String(copied)}
        </Badge>
      </div>

      {errorMessage && (
        <Alert variant="destructive">
          <AlertTitle>Sao chép thất bại</AlertTitle>
          <AlertDescription className="wrap-break-word">
            Hook đã đặt <code className="font-mono">copied = false</code> và ném
            lại lỗi: {errorMessage}
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}
