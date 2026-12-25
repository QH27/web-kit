"use client"

import * as React from "react"
import { XIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type TagInputProps = Omit<
  React.ComponentProps<"input">,
  "value" | "defaultValue" | "onChange" | "type"
> & {
  value: string[]
  onValueChange: (tags: string[]) => void
  /** Số thẻ tối đa cho phép. */
  maxTags?: number
}

/** Ô nhập nhiều thẻ tự do (Enter hoặc dấu phẩy để thêm, Backspace để xoá thẻ cuối). */
export function TagInput({
  value,
  onValueChange,
  maxTags,
  className,
  disabled,
  placeholder = "Nhập thẻ rồi nhấn Enter...",
  onKeyDown,
  onPaste,
  ...props
}: TagInputProps) {
  const [draft, setDraft] = React.useState("")
  const inputRef = React.useRef<HTMLInputElement>(null)
  const atLimit = maxTags !== undefined && value.length >= maxTags

  function commitTokens(rawTokens: string[]) {
    if (disabled) return
    const next = [...value]
    const seen = new Set(value.map((tag) => tag.toLowerCase()))

    for (const raw of rawTokens) {
      if (maxTags !== undefined && next.length >= maxTags) break
      const token = raw.trim()
      if (!token) continue
      const key = token.toLowerCase()
      if (seen.has(key)) continue
      seen.add(key)
      next.push(token)
    }

    if (next.length !== value.length) {
      onValueChange(next)
    }
  }

  function removeTag(index: number) {
    if (disabled) return
    onValueChange(value.filter((_, i) => i !== index))
    inputRef.current?.focus()
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const raw = event.target.value
    if (raw.includes(",")) {
      const parts = raw.split(",")
      const trailing = parts.pop() ?? ""
      commitTokens(parts)
      setDraft(trailing)
      return
    }
    setDraft(raw)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" && !event.nativeEvent.isComposing) {
      event.preventDefault()
      if (draft.trim()) {
        commitTokens([draft])
        setDraft("")
      }
    } else if (event.key === "Backspace" && draft === "" && value.length > 0) {
      onValueChange(value.slice(0, -1))
    }
    onKeyDown?.(event)
  }

  function handlePaste(event: React.ClipboardEvent<HTMLInputElement>) {
    const pasted = event.clipboardData.getData("text")
    if (/[,\n\r]/.test(pasted)) {
      event.preventDefault()
      commitTokens(pasted.split(/[,\n\r]+/))
      setDraft("")
    }
    onPaste?.(event)
  }

  return (
    <div
      data-slot="tag-input"
      data-disabled={disabled || undefined}
      className={cn(
        "flex min-h-8 w-full flex-wrap items-center gap-1 rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 data-disabled:cursor-not-allowed data-disabled:bg-input/50 data-disabled:opacity-50 dark:bg-input/30 dark:has-aria-invalid:ring-destructive/40",
        className
      )}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("button")) return
        inputRef.current?.focus()
      }}
    >
      {value.map((tag, index) => (
        <Badge key={tag} variant="secondary" className="gap-1 pr-1">
          <span className="max-w-48 truncate">{tag}</span>
          <button
            type="button"
            disabled={disabled}
            aria-label={`Xoá thẻ ${tag}`}
            className="inline-flex size-4 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none"
            onClick={() => removeTag(index)}
          >
            <XIcon className="size-3" aria-hidden="true" />
          </button>
        </Badge>
      ))}
      <input
        ref={inputRef}
        type="text"
        disabled={disabled}
        value={draft}
        placeholder={atLimit ? undefined : placeholder}
        aria-disabled={disabled || undefined}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onPaste={handlePaste}
        className="min-w-20 flex-1 bg-transparent py-0.5 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
        {...props}
      />
    </div>
  )
}
