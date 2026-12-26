"use client"

import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { formatRelativeTime } from "@/registry/lib/relative-time"

// Mốc cố định để render ban đầu trên server và client khớp nhau (tránh hydration mismatch).
const ANCHOR_NOW = new Date("2026-12-26T10:00:00.000Z").getTime()

const PRESET_OFFSETS = [
  { label: "Bây giờ (0 giây)", offsetMs: 0 },
  { label: "5 giây trước", offsetMs: -5 * 1000 },
  { label: "15 phút trước", offsetMs: -15 * 60 * 1000 },
  { label: "2 giờ trước", offsetMs: -2 * 60 * 60 * 1000 },
  { label: "Hôm qua (-1 ngày)", offsetMs: -24 * 60 * 60 * 1000 },
  { label: "Ngày mai (+1 ngày)", offsetMs: 24 * 60 * 60 * 1000 },
  { label: "2 tuần nữa", offsetMs: 14 * 24 * 60 * 60 * 1000 },
  { label: "3 tháng trước", offsetMs: -90 * 24 * 60 * 60 * 1000 },
  { label: "Năm ngoái (-1 năm)", offsetMs: -365 * 24 * 60 * 60 * 1000 },
] as const

export function RelativeTimeDemo() {
  const [isoInput, setIsoInput] = useState(
    new Date(ANCHOR_NOW - 15 * 60 * 1000).toISOString()
  )
  const [locale, setLocale] = useState<"vi-VN" | "en-US">("vi-VN")
  const [numeric, setNumeric] = useState<Intl.RelativeTimeFormatNumeric>("auto")
  const [style, setStyle] = useState<Intl.RelativeTimeFormatStyle>("long")

  let formatted: string | null = null
  let errorMessage: string | null = null
  try {
    formatted = formatRelativeTime(isoInput, {
      now: ANCHOR_NOW,
      locale,
      numeric,
      style,
    })
  } catch (error) {
    errorMessage =
      error instanceof Error ? error.message : "Mốc thời gian không hợp lệ"
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-2">
        {PRESET_OFFSETS.map((preset) => (
          <Button
            key={preset.label}
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setIsoInput(new Date(ANCHOR_NOW + preset.offsetMs).toISOString())
            }
          >
            {preset.label}
          </Button>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setIsoInput("khong-hop-le")}
        >
          Thử input sai
        </Button>
      </div>

      <Field>
        <FieldLabel htmlFor="relative-time-input">
          Chuỗi thời gian ISO (so với mốc 2026-12-26T10:00:00.000Z)
        </FieldLabel>
        <Input
          id="relative-time-input"
          value={isoInput}
          onChange={(e) => setIsoInput(e.target.value)}
          placeholder="2026-12-26T09:45:00.000Z"
          className="font-mono text-sm"
        />
      </Field>

      <div className="flex flex-wrap gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            Locale:
          </span>
          {(["vi-VN", "en-US"] as const).map((item) => (
            <Button
              key={item}
              type="button"
              size="sm"
              variant={locale === item ? "default" : "outline"}
              onClick={() => setLocale(item)}
            >
              {item}
            </Button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            Numeric:
          </span>
          {(["auto", "always"] as const).map((item) => (
            <Button
              key={item}
              type="button"
              size="sm"
              variant={numeric === item ? "default" : "outline"}
              onClick={() => setNumeric(item)}
            >
              {item}
            </Button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            Style:
          </span>
          {(["long", "short", "narrow"] as const).map((item) => (
            <Button
              key={item}
              type="button"
              size="sm"
              variant={style === item ? "default" : "outline"}
              onClick={() => setStyle(item)}
            >
              {item}
            </Button>
          ))}
        </div>
      </div>

      <div className="rounded-lg bg-muted p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground">Kết quả</span>
          <Badge variant={errorMessage ? "destructive" : "secondary"}>
            {errorMessage ? "RangeError" : `${locale} · ${numeric} · ${style}`}
          </Badge>
        </div>
        {errorMessage ? (
          <p className="mt-2 text-sm text-destructive wrap-break-word">
            {errorMessage}
          </p>
        ) : (
          <p className="mt-2 text-lg font-medium wrap-break-word">
            {formatted}
          </p>
        )}
      </div>
    </div>
  )
}
