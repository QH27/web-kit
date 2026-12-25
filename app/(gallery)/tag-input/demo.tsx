"use client"

import { useState } from "react"

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { TagInput } from "@/registry/ui/tag-input"

export function TagInputDemo() {
  const [tags, setTags] = useState(["Next.js", "Base UI", "Tiếng Việt có dấu"])
  const [limited, setLimited] = useState(["Khuyến mãi", "Giao nhanh"])
  const [empty, setEmpty] = useState<string[]>([])

  return (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="tag-default">Mặc định</FieldLabel>
        <TagInput id="tag-default" value={tags} onValueChange={setTags} />
      </Field>
      <Field>
        <FieldLabel htmlFor="tag-max">Giới hạn tối đa 3 thẻ</FieldLabel>
        <TagInput
          id="tag-max"
          maxTags={3}
          value={limited}
          onValueChange={setLimited}
          placeholder="Còn tối đa 1 thẻ..."
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="tag-empty">Trạng thái rỗng</FieldLabel>
        <TagInput id="tag-empty" value={empty} onValueChange={setEmpty} />
      </Field>
      <Field>
        <FieldLabel htmlFor="tag-disabled">Disabled</FieldLabel>
        <TagInput
          id="tag-disabled"
          disabled
          value={["Đã duyệt", "Không sửa được"]}
          onValueChange={() => {}}
        />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="tag-error">Lỗi validate</FieldLabel>
        <TagInput
          id="tag-error"
          aria-invalid
          aria-describedby="tag-error-msg"
          value={[]}
          onValueChange={() => {}}
        />
        <FieldError id="tag-error-msg">Cần chọn ít nhất một thẻ.</FieldError>
      </Field>
      <Field>
        <FieldLabel htmlFor="tag-long">Dữ liệu dài</FieldLabel>
        <TagInput
          id="tag-long"
          value={[
            "Danh mục sản phẩm điện tử tiêu dùng khu vực miền Trung và Tây Nguyên",
            "Đơn hàng ưu tiên xử lý trong ngày",
          ]}
          onValueChange={() => {}}
        />
      </Field>
    </FieldGroup>
  )
}
