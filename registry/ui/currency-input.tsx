"use client"

import * as React from "react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import {
  formatMoney,
  getCurrencyFractionDigits,
  parseMoney,
  type Money,
} from "@/registry/lib/money"

type CurrencyInputProps = Omit<
  React.ComponentProps<"input">,
  "type" | "value" | "defaultValue" | "onChange" | "inputMode"
> & {
  /** Giá trị tiền theo contract `{ amount, currency }`, hoặc `null` khi rỗng. */
  value: Money | null
  onValueChange: (value: Money | null) => void
  /** Mã tiền tệ ISO 4217. Mặc định `"VND"`. */
  currency?: string
  /** Locale dùng để định dạng và parse. Mặc định `"vi-VN"`. */
  locale?: string
  allowNegative?: boolean
}

function formatNumericPart(money: Money | null, locale: string): string {
  if (!money) return ""
  const formatted = formatMoney(money, locale)
  const formatter = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: money.currency,
  })
  const symbol =
    formatter.formatToParts(0).find((p) => p.type === "currency")?.value ?? ""
  return (symbol ? formatted.replace(symbol, "") : formatted)
    .replace(money.currency, "")
    .trim()
}

/** Ô nhập tiền tệ trả `{ amount, currency }` theo đơn vị nhỏ nhất, dùng `registry/lib/money.ts`. */
export function CurrencyInput({
  value,
  onValueChange,
  currency = "VND",
  locale = "vi-VN",
  allowNegative = false,
  className,
  disabled,
  onFocus,
  onBlur,
  ...props
}: CurrencyInputProps) {
  const activeCurrency = (value?.currency ?? currency).toUpperCase()
  const fractionDigits = getCurrencyFractionDigits(activeCurrency, locale)
  const [focused, setFocused] = React.useState(false)
  const [draft, setDraft] = React.useState("")

  const displayValue = focused ? draft : formatNumericPart(value, locale)

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const raw = event.target.value
    setDraft(raw)

    if (!raw.trim()) {
      onValueChange(null)
      return
    }

    try {
      const parsed = parseMoney(raw, activeCurrency, locale)
      if (!allowNegative && parsed.amount < 0) return
      onValueChange(parsed)
    } catch {
      // Giữ nguyên draft khi người dùng đang gõ dở (ví dụ "-" hoặc "19.").
    }
  }

  return (
    <InputGroup className={className} data-disabled={disabled || undefined}>
      <InputGroupInput
        type="text"
        inputMode={fractionDigits > 0 ? "decimal" : "numeric"}
        disabled={disabled}
        value={displayValue}
        onChange={handleChange}
        onFocus={(event) => {
          setDraft(formatNumericPart(value, locale))
          setFocused(true)
          onFocus?.(event)
        }}
        onBlur={(event) => {
          setFocused(false)
          onBlur?.(event)
        }}
        {...props}
      />
      <InputGroupAddon align="inline-end">
        <InputGroupText translate="no">{activeCurrency}</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  )
}
