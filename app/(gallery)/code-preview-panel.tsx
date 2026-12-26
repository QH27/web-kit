"use client"

import { useState } from "react"
import { cn } from "cn"
import { ChevronDownIcon, Code2Icon } from "lucide-react"

import { CopyButton } from "./copy-button"

export type LoadedSourceFile = {
  path: string
  content: string
}

/** Khung client gọn hiển thị mã nguồn đã đọc ở Server Component kèm nút Copy 1 bấm. */
export function CodePreviewPanel({
  files,
}: {
  files: readonly LoadedSourceFile[]
}) {
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  if (files.length === 0) return null

  const activeFile = files[activeIndex] ?? files[0]

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          className="flex min-w-0 flex-1 items-center gap-2 text-left text-xs font-medium text-foreground outline-none focus-visible:underline"
        >
          <Code2Icon
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground"
          />
          <span className="truncate">
            Xem &amp; copy mã nguồn thật ({files.length} file)
          </span>
          <ChevronDownIcon
            aria-hidden="true"
            className={cn(
              "size-3.5 shrink-0 text-muted-foreground transition-transform motion-reduce:transition-none",
              open && "rotate-180"
            )}
          />
        </button>

        <CopyButton
          text={activeFile.content}
          label="Copy code"
          copiedLabel="Đã chép"
          ariaLabel={`Sao chép mã nguồn ${activeFile.path}`}
        />
      </div>

      {open && (
        <div className="border-t border-border">
          {files.length > 1 && (
            <div
              role="tablist"
              aria-label="Danh sách file nguồn"
              className="flex flex-wrap gap-1 border-b border-border bg-muted/40 px-2 py-1.5"
            >
              {files.map((file, index) => {
                const isSelected = index === activeIndex
                const shortName = file.path.split("/").at(-1) ?? file.path
                return (
                  <button
                    key={file.path}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(index)}
                    className={cn(
                      "rounded-md px-2 py-1 font-mono text-xs transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isSelected
                        ? "bg-background font-medium text-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {shortName}
                  </button>
                )
              })}
            </div>
          )}

          <div className="flex items-center justify-between border-b border-border/60 bg-muted/30 px-3 py-1 text-[11px] text-muted-foreground">
            <code translate="no" className="truncate font-mono">
              {activeFile.path}
            </code>
          </div>

          <pre
            translate="no"
            className="max-h-96 overflow-auto bg-muted/20 p-3 font-mono text-xs leading-relaxed text-foreground"
          >
            <code>{activeFile.content}</code>
          </pre>
        </div>
      )}
    </div>
  )
}
