"use client"

import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useMediaQuery } from "@/registry/hooks/use-media-query"

const PRESET_QUERIES = [
  "(max-width: 639px)",
  "(min-width: 768px)",
  "(orientation: landscape)",
  "(hover: hover)",
] as const

export function MediaQueryDemo() {
  const [customQuery, setCustomQuery] = useState("(max-width: 639px)")

  const isMdUp = useMediaQuery("(min-width: 768px)")
  const isLgUp = useMediaQuery("(min-width: 1024px)")
  const prefersDark = useMediaQuery("(prefers-color-scheme: dark)")
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)")
  const customMatched = useMediaQuery(customQuery)

  const queries = [
    { label: "Màn hình từ md trở lên", query: "(min-width: 768px)", value: isMdUp },
    { label: "Màn hình từ lg trở lên", query: "(min-width: 1024px)", value: isLgUp },
    {
      label: "Hệ thống ưu tiên nền tối",
      query: "(prefers-color-scheme: dark)",
      value: prefersDark,
    },
    {
      label: "Giảm chuyển động (reduced motion)",
      query: "(prefers-reduced-motion: reduce)",
      value: prefersReducedMotion,
    },
  ]

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-3 sm:grid-cols-2">
        {queries.map((entry) => (
          <div
            key={entry.query}
            className="flex min-w-0 items-center justify-between gap-3 rounded-lg bg-muted p-3"
          >
            <div className="min-w-0">
              <p className="text-sm font-medium">{entry.label}</p>
              <p className="font-mono text-xs text-muted-foreground break-all">
                {entry.query}
              </p>
            </div>
            <Badge variant={entry.value ? "default" : "secondary"}>
              {entry.value ? "Khớp" : "Không khớp"}
            </Badge>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 rounded-lg border p-4">
        <div className="flex flex-wrap gap-2">
          {PRESET_QUERIES.map((preset) => (
            <Button
              key={preset}
              type="button"
              size="sm"
              variant={customQuery === preset ? "default" : "outline"}
              onClick={() => setCustomQuery(preset)}
            >
              {preset}
            </Button>
          ))}
        </div>

        <Field>
          <FieldLabel htmlFor="media-query-input">
            Thử media query tuỳ chỉnh (kéo thay đổi kích thước cửa sổ để xem cập
            nhật)
          </FieldLabel>
          <div className="flex flex-wrap items-center gap-2">
            <Input
              id="media-query-input"
              value={customQuery}
              onChange={(e) => setCustomQuery(e.target.value)}
              className="min-w-0 flex-1 font-mono text-sm"
            />
            <Badge variant={customMatched ? "default" : "secondary"}>
              {customMatched ? "true" : "false"}
            </Badge>
          </div>
        </Field>
      </div>
    </div>
  )
}
