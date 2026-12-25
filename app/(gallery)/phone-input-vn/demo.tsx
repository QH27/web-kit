"use client"

import { useState } from "react"

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { isValidPhoneVn } from "@/registry/lib/phone-vn"
import { PhoneInputVn } from "@/registry/ui/phone-input-vn"

export function PhoneInputVnDemo() {
  const [national, setNational] = useState("0912345678")
  const [e164, setE164] = useState("+84987654321")
  const [invalid, setInvalid] = useState("012345")

  return (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="phone-national">Chuẩn nội địa (0x)</FieldLabel>
        <PhoneInputVn
          id="phone-national"
          value={national}
          onValueChange={setNational}
        />
        <p className="font-mono text-xs text-muted-foreground">
          Giá trị: {JSON.stringify(national)} · hợp lệ:{" "}
          {String(isValidPhoneVn(national))}
        </p>
      </Field>
      <Field>
        <FieldLabel htmlFor="phone-e164">Chuẩn quốc tế (E.164)</FieldLabel>
        <PhoneInputVn
          id="phone-e164"
          outputFormat="e164"
          value={e164}
          onValueChange={setE164}
        />
        <p className="font-mono text-xs text-muted-foreground">
          Giá trị: {JSON.stringify(e164)}
        </p>
      </Field>
      <Field>
        <FieldLabel htmlFor="phone-disabled">Disabled</FieldLabel>
        <PhoneInputVn
          id="phone-disabled"
          disabled
          value="0381234567"
          onValueChange={() => {}}
        />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="phone-error">Lỗi số không hợp lệ</FieldLabel>
        <PhoneInputVn
          id="phone-error"
          value={invalid}
          onValueChange={setInvalid}
          aria-invalid
          aria-describedby="phone-error-msg"
        />
        <FieldError id="phone-error-msg">
          Số điện thoại di động Việt Nam phải gồm 10 chữ số đúng đầu số.
        </FieldError>
      </Field>
    </FieldGroup>
  )
}
