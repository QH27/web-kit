"use client"

import { useState } from "react"

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { AsyncCombobox } from "@/registry/ui/async-combobox"

type Province = { id: string; name: string; region: string }

const PROVINCES: Province[] = [
  { id: "hn", name: "Thành phố Hà Nội", region: "Miền Bắc" },
  { id: "hcm", name: "Thành phố Hồ Chí Minh", region: "Miền Nam" },
  { id: "dn", name: "Thành phố Đà Nẵng", region: "Miền Trung" },
  { id: "hp", name: "Thành phố Hải Phòng", region: "Miền Bắc" },
  { id: "ct", name: "Thành phố Cần Thơ", region: "Miền Nam" },
  {
    id: "tth",
    name: "Thành phố Huế — Trung tâm di sản văn hoá miền Trung Việt Nam",
    region: "Miền Trung",
  },
]

function delay(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, ms)
    signal.addEventListener("abort", () => {
      clearTimeout(timer)
      reject(new DOMException("Aborted", "AbortError"))
    })
  })
}

async function searchProvinces(search: string, signal: AbortSignal) {
  await delay(250, signal)
  const keyword = search.trim().toLowerCase()
  if (!keyword) return PROVINCES
  return PROVINCES.filter((item) =>
    item.name.toLowerCase().includes(keyword)
  )
}

async function failQuery(_search: string, signal: AbortSignal): Promise<Province[]> {
  await delay(200, signal)
  throw new Error("API đang bảo trì")
}

export function AsyncComboboxDemo() {
  const [selected, setSelected] = useState<Province | null>(null)
  const [errorSelected, setErrorSelected] = useState<Province | null>(null)

  return (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="combo-default">
          Tìm tỉnh / thành phố (có loading, rỗng và dữ liệu dài)
        </FieldLabel>
        <AsyncCombobox
          id="combo-default"
          className="w-full"
          queryKey={["gallery-provinces"]}
          queryFn={searchProvinces}
          value={selected}
          onValueChange={setSelected}
          getItemValue={(item) => item.id}
          getItemLabel={(item) => item.name}
          renderItem={(item) => (
            <span className="flex min-w-0 flex-col">
              <span className="truncate">{item.name}</span>
              <span className="text-xs text-muted-foreground">
                {item.region}
              </span>
            </span>
          )}
          placeholder="Gõ Hà Nội, Đà Nẵng hoặc từ không có để xem trạng thái rỗng..."
        />
        <p className="font-mono text-xs text-muted-foreground">
          Đã chọn: {selected ? `${selected.id} (${selected.name})` : "null"}
        </p>
      </Field>
      <Field>
        <FieldLabel htmlFor="combo-disabled">Disabled</FieldLabel>
        <AsyncCombobox
          id="combo-disabled"
          className="w-full"
          disabled
          queryKey={["gallery-provinces-disabled"]}
          queryFn={searchProvinces}
          value={PROVINCES[0] ?? null}
          onValueChange={() => {}}
          getItemValue={(item) => item.id}
          getItemLabel={(item) => item.name}
        />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="combo-error">Lỗi tải dữ liệu & validate</FieldLabel>
        <AsyncCombobox
          id="combo-error"
          className="w-full"
          aria-invalid
          aria-describedby="combo-error-msg"
          queryKey={["gallery-provinces-error"]}
          queryFn={failQuery}
          value={errorSelected}
          onValueChange={setErrorSelected}
          getItemValue={(item) => item.id}
          getItemLabel={(item) => item.name}
          placeholder="Mở để xem trạng thái lỗi kèm nút Thử lại..."
        />
        <FieldError id="combo-error-msg">
          Vui lòng chọn tỉnh / thành phố nhận hàng.
        </FieldError>
      </Field>
    </FieldGroup>
  )
}
