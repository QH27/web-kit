"use client"

import { useState } from "react"

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import type { Money } from "@/registry/lib/money"
import { CurrencyInput } from "@/registry/ui/currency-input"

export function CurrencyInputDemo() {
  const [vnd, setVnd] = useState<Money | null>({
    amount: 150000,
    currency: "VND",
  })
  const [usd, setUsd] = useState<Money | null>({
    amount: 1999,
    currency: "USD",
  })
  const [negative, setNegative] = useState<Money | null>({
    amount: -250000,
    currency: "VND",
  })
  const [large, setLarge] = useState<Money | null>({
    amount: 95000000000,
    currency: "VND",
  })

  return (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="money-vnd">Số tiền VND (vi-VN)</FieldLabel>
        <CurrencyInput
          id="money-vnd"
          currency="VND"
          locale="vi-VN"
          value={vnd}
          onValueChange={setVnd}
          placeholder="0"
        />
        <p className="font-mono text-xs text-muted-foreground">
          Giá trị contract: {JSON.stringify(vnd)}
        </p>
      </Field>
      <Field>
        <FieldLabel htmlFor="money-usd">Số tiền USD theo cent (en-US)</FieldLabel>
        <CurrencyInput
          id="money-usd"
          currency="USD"
          locale="en-US"
          value={usd}
          onValueChange={setUsd}
          placeholder="0.00"
        />
        <p className="font-mono text-xs text-muted-foreground">
          Giá trị contract: {JSON.stringify(usd)}
        </p>
      </Field>
      <Field>
        <FieldLabel htmlFor="money-neg">Cho phép số âm (điều chỉnh)</FieldLabel>
        <CurrencyInput
          id="money-neg"
          currency="VND"
          locale="vi-VN"
          allowNegative
          value={negative}
          onValueChange={setNegative}
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="money-large">Số lớn</FieldLabel>
        <CurrencyInput
          id="money-large"
          currency="VND"
          locale="vi-VN"
          value={large}
          onValueChange={setLarge}
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="money-disabled">Disabled</FieldLabel>
        <CurrencyInput
          id="money-disabled"
          currency="VND"
          locale="vi-VN"
          disabled
          value={{ amount: 500000, currency: "VND" }}
          onValueChange={() => {}}
        />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="money-error">Lỗi validate</FieldLabel>
        <CurrencyInput
          id="money-error"
          currency="VND"
          locale="vi-VN"
          aria-invalid
          aria-describedby="money-error-msg"
          value={null}
          onValueChange={() => {}}
          placeholder="Nhập giá bán"
        />
        <FieldError id="money-error-msg">
          Số tiền phải lớn hơn 0 đồng.
        </FieldError>
      </Field>
    </FieldGroup>
  )
}
