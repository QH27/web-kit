"use client"

import * as React from "react"
import { CalendarIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"
import {
  getPresetDateRange,
  parseIsoDate,
  type DateRange,
  type DateRangePreset,
} from "@/registry/lib/date-range"

export type DateRangePresetOption = {
  id: DateRangePreset
  label: string
}

const DEFAULT_PRESETS: readonly DateRangePresetOption[] = [
  { id: "today", label: "Hôm nay" },
  { id: "this-week", label: "Tuần này" },
  { id: "last-week", label: "Tuần trước" },
  { id: "this-month", label: "Tháng này" },
  { id: "last-month", label: "Tháng trước" },
  { id: "this-quarter", label: "Quý này" },
  { id: "last-quarter", label: "Quý trước" },
]

type DateRangePickerProps = {
  value: DateRange | null
  onValueChange: (value: DateRange | null) => void
  /** Múi giờ IANA để tính các mẫu tuần/tháng/quý. Mặc định `"Asia/Ho_Chi_Minh"`. */
  timeZone?: string
  /** Locale hiển thị ngày trên nút. Mặc định `"vi-VN"`. */
  locale?: string
  /** Mốc thời điểm hiện tại dùng để tính mẫu (hữu ích khi test hoặc truyền từ server). */
  now?: Date | string
  presets?: readonly DateRangePresetOption[]
  placeholder?: string
  clearable?: boolean
  disabled?: boolean
  id?: string
  className?: string
  "aria-invalid"?: boolean
  "aria-describedby"?: string
}

function isoDateToLocalDate(iso: string): Date {
  const { year, month, day } = parseIsoDate(iso)
  return new Date(year, month - 1, day)
}

function localDateToIsoDate(date: Date): string {
  const y = String(date.getFullYear()).padStart(4, "0")
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const d = String(date.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

function formatIsoDate(iso: string, locale: string): string {
  const { year, month, day } = parseIsoDate(iso)
  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)))
}

/** Bộ chọn khoảng ngày có mẫu tuần/tháng/quý dùng Popover, Calendar, ToggleGroup và `date-range.ts`. */
export function DateRangePicker({
  value,
  onValueChange,
  timeZone = "Asia/Ho_Chi_Minh",
  locale = "vi-VN",
  now,
  presets = DEFAULT_PRESETS,
  placeholder = "Chọn khoảng ngày",
  clearable = false,
  disabled = false,
  id,
  className,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
}: DateRangePickerProps) {
  const [open, setOpen] = React.useState(false)
  const [draftFrom, setDraftFrom] = React.useState<Date | undefined>(undefined)

  const selected = React.useMemo(() => {
    if (draftFrom) return { from: draftFrom, to: undefined }
    if (!value) return undefined
    return {
      from: isoDateToLocalDate(value.from),
      to: isoDateToLocalDate(value.to),
    }
  }, [draftFrom, value])

  const activePreset = React.useMemo(() => {
    if (!value) return undefined
    const anchor = now ?? new Date()
    return presets.find((preset) => {
      const range = getPresetDateRange(preset.id, anchor, timeZone)
      return range.from === value.from && range.to === value.to
    })?.id
  }, [now, presets, timeZone, value])

  const label = value
    ? `${formatIsoDate(value.from, locale)} – ${formatIsoDate(value.to, locale)}`
    : placeholder

  return (
    <div className={cn("inline-flex max-w-full items-center gap-1", className)}>
      <Popover
        open={open}
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen)
          if (!nextOpen) setDraftFrom(undefined)
        }}
      >
        <PopoverTrigger
          render={
            <Button
              id={id}
              type="button"
              variant="outline"
              disabled={disabled}
              aria-invalid={ariaInvalid}
              aria-describedby={ariaDescribedBy}
              className={cn(
                "min-w-0 justify-start font-normal",
                !value && "text-muted-foreground"
              )}
            />
          }
        >
          <CalendarIcon data-icon="inline-start" aria-hidden="true" />
          <span className="truncate">{label}</span>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="w-auto max-w-[calc(100vw-2rem)] gap-3 p-3"
        >
          {presets.length > 0 && (
            <ToggleGroup
              variant="outline"
              size="sm"
              className="flex flex-wrap gap-1"
              value={activePreset ? [activePreset] : []}
              onValueChange={(nextValues) => {
                const chosen = nextValues[0]
                if (!chosen) return
                const preset = presets.find((p) => p.id === chosen)
                if (!preset) return
                setDraftFrom(undefined)
                onValueChange(
                  getPresetDateRange(preset.id, now ?? new Date(), timeZone)
                )
                setOpen(false)
              }}
            >
              {presets.map((preset) => (
                <ToggleGroupItem key={preset.id} value={preset.id}>
                  {preset.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          )}
          <Calendar
            mode="range"
            weekStartsOn={1}
            selected={selected}
            defaultMonth={selected?.from}
            onSelect={(nextRange) => {
              if (!nextRange?.from) {
                setDraftFrom(undefined)
                onValueChange(null)
                return
              }
              if (!nextRange.to) {
                setDraftFrom(nextRange.from)
                return
              }
              setDraftFrom(undefined)
              onValueChange({
                from: localDateToIsoDate(nextRange.from),
                to: localDateToIsoDate(nextRange.to),
              })
              setOpen(false)
            }}
          />
        </PopoverContent>
      </Popover>
      {clearable && value && (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          disabled={disabled}
          aria-label="Xoá khoảng ngày"
          onClick={() => {
            setDraftFrom(undefined)
            onValueChange(null)
          }}
        >
          <XIcon aria-hidden="true" />
        </Button>
      )}
    </div>
  )
}
