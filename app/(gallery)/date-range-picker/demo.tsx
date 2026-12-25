"use client"

import { useState } from "react"

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import type { DateRange } from "@/registry/lib/date-range"
import { DateRangePicker } from "@/registry/ui/date-range-picker"

export function DateRangePickerDemo() {
  const [range, setRange] = useState<DateRange | null>({
    from: "2026-12-21",
    to: "2026-12-27",
  })
  const [emptyRange, setEmptyRange] = useState<DateRange | null>(null)

  return (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="range-default">
          Mặc định (có mẫu tuần/tháng/quý và nút xoá)
        </FieldLabel>
        <DateRangePicker
          id="range-default"
          value={range}
          onValueChange={setRange}
          timeZone="Asia/Ho_Chi_Minh"
          clearable
        />
        <p className="font-mono text-xs text-muted-foreground">
          Giá trị contract: {JSON.stringify(range)}
        </p>
      </Field>
      <Field>
        <FieldLabel htmlFor="range-empty">Trạng thái rỗng</FieldLabel>
        <DateRangePicker
          id="range-empty"
          value={emptyRange}
          onValueChange={setEmptyRange}
          clearable
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="range-disabled">Disabled</FieldLabel>
        <DateRangePicker
          id="range-disabled"
          disabled
          value={{ from: "2026-01-01", to: "2026-03-31" }}
          onValueChange={() => {}}
        />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="range-error">Lỗi validate</FieldLabel>
        <DateRangePicker
          id="range-error"
          aria-invalid
          aria-describedby="range-error-msg"
          value={null}
          onValueChange={() => {}}
        />
        <FieldError id="range-error-msg">
          Cần chọn khoảng thời gian báo cáo.
        </FieldError>
      </Field>
    </FieldGroup>
  )
}
