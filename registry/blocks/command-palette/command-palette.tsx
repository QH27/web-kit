"use client"

import { Fragment, useEffect, useState, type ReactNode } from "react"
import { cn } from "cn"
import { SearchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"

export type CommandPaletteItem = {
  id: string
  label: string
  keywords?: readonly string[]
  shortcut?: string
  icon?: ReactNode
  disabled?: boolean
  onSelect: () => void
}

export type CommandPaletteGroup = {
  heading: string
  items: readonly CommandPaletteItem[]
}

export type CommandPaletteProps = {
  groups: readonly CommandPaletteGroup[]
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** Phím tắt cùng Ctrl/⌘ để bật/tắt bảng lệnh. Mặc định `"k"`. */
  shortcutKey?: string
  enableShortcut?: boolean
  placeholder?: string
  emptyMessage?: string
  title?: string
  description?: string
  /** Truyền `null` để ẩn nút kích hoạt mặc định; truyền phần tử riêng để tuỳ biến. */
  trigger?: ReactNode | null
  triggerLabel?: string
  disabled?: boolean
  className?: string
}

/** Bảng lệnh nhanh ghép `Command` trong `Dialog`, mở bằng `Ctrl+K` hoặc `⌘K`. */
export function CommandPalette({
  groups,
  open: controlledOpen,
  onOpenChange,
  shortcutKey = "k",
  enableShortcut = true,
  placeholder = "Tìm lệnh hoặc trang...",
  emptyMessage = "Không tìm thấy kết quả phù hợp.",
  title = "Bảng lệnh nhanh",
  description = "Tìm kiếm nhanh trang hoặc thao tác trong ứng dụng.",
  trigger,
  triggerLabel = "Tìm lệnh nhanh...",
  disabled = false,
  className,
}: CommandPaletteProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false)
  const open = controlledOpen ?? uncontrolledOpen

  function setOpen(next: boolean) {
    if (disabled && next) return
    if (controlledOpen === undefined) {
      setUncontrolledOpen(next)
    }
    onOpenChange?.(next)
  }

  useEffect(() => {
    if (!enableShortcut || disabled) return

    function handleKeyDown(event: KeyboardEvent) {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === shortcutKey.toLowerCase()
      ) {
        event.preventDefault()
        if (controlledOpen === undefined) {
          setUncontrolledOpen((prev) => {
            const next = !prev
            onOpenChange?.(next)
            return next
          })
        } else {
          onOpenChange?.(!controlledOpen)
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [controlledOpen, disabled, enableShortcut, onOpenChange, shortcutKey])

  const visibleGroups = groups.filter((group) => group.items.length > 0)

  return (
    <>
      {trigger === undefined ? (
        <Button
          type="button"
          variant="outline"
          disabled={disabled}
          onClick={() => setOpen(true)}
          className={cn(
            "w-full max-w-xs justify-between gap-2 text-muted-foreground",
            className
          )}
        >
          <span className="flex min-w-0 items-center gap-2 truncate">
            <SearchIcon aria-hidden="true" className="size-4 shrink-0" />
            <span className="truncate">{triggerLabel}</span>
          </span>
          <kbd className="pointer-events-none hidden shrink-0 rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground sm:inline-block">
            ⌘{shortcutKey.toUpperCase()}
          </kbd>
        </Button>
      ) : (
        trigger
      )}

      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title={title}
        description={description}
      >
        <Command>
          <CommandInput placeholder={placeholder} />
          <CommandList>
            <CommandEmpty>{emptyMessage}</CommandEmpty>
            {visibleGroups.map((group, groupIndex) => (
              <Fragment key={group.heading}>
                {groupIndex > 0 && <CommandSeparator />}
                <CommandGroup heading={group.heading}>
                  {group.items.map((item) => (
                    <CommandItem
                      key={item.id}
                      value={item.label}
                      keywords={item.keywords ? [...item.keywords] : undefined}
                      disabled={item.disabled}
                      onSelect={() => {
                        item.onSelect()
                        setOpen(false)
                      }}
                    >
                      {item.icon}
                      <span className="min-w-0 truncate">{item.label}</span>
                      {item.shortcut && (
                        <CommandShortcut>{item.shortcut}</CommandShortcut>
                      )}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </Fragment>
            ))}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}
