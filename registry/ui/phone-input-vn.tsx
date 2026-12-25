"use client"

import * as React from "react"
import { PhoneIcon } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  formatPhoneVn,
  isValidPhoneVn,
  normalizePhoneVn,
  type PhoneVnFormat,
} from "@/registry/lib/phone-vn"

type PhoneInputVnProps = Omit<
  React.ComponentProps<"input">,
  "type" | "value" | "defaultValue" | "onChange" | "inputMode"
> & {
  value: string
  onValueChange: (value: string) => void
  /** Định dạng chuẩn hoá trả về khi hợp lệ (`"national"` = `0912345678`, `"e164"` = `+84912345678`). */
  outputFormat?: PhoneVnFormat
}

function formatDisplayPhone(value: string, outputFormat: PhoneVnFormat): string {
  if (!value) return ""
  return isValidPhoneVn(value) ? formatPhoneVn(value, outputFormat) : value
}

/** Ô nhập số điện thoại di động Việt Nam, chuẩn hoá và định dạng bằng `registry/lib/phone-vn.ts`. */
export function PhoneInputVn({
  value,
  onValueChange,
  outputFormat = "national",
  className,
  disabled,
  placeholder = "0912 345 678",
  onFocus,
  onBlur,
  ...props
}: PhoneInputVnProps) {
  const [focused, setFocused] = React.useState(false)
  const [draft, setDraft] = React.useState("")

  const displayValue = focused ? draft : formatDisplayPhone(value, outputFormat)

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const raw = event.target.value
    setDraft(raw)
    onValueChange(
      isValidPhoneVn(raw) ? normalizePhoneVn(raw, outputFormat) : raw
    )
  }

  return (
    <InputGroup className={className} data-disabled={disabled || undefined}>
      <InputGroupAddon align="inline-start">
        <PhoneIcon aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupInput
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder={placeholder}
        disabled={disabled}
        value={displayValue}
        onChange={handleChange}
        onFocus={(event) => {
          setDraft(formatDisplayPhone(value, outputFormat))
          setFocused(true)
          onFocus?.(event)
        }}
        onBlur={(event) => {
          setFocused(false)
          onBlur?.(event)
        }}
        {...props}
      />
    </InputGroup>
  )
}
