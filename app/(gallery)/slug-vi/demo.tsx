"use client"

import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { toSlugVi } from "@/registry/lib/slug-vi"

const SAMPLE_TITLES = [
  "Đắk Lắk — Phở bò tái nạm 24/7",
  "Thừa Thiên Huế",
  "ĐỒNG HỒ 24/7",
  "  Xin chào, Việt Nam!!! -- 2026  ",
] as const

export function SlugViDemo() {
  const [text, setText] = useState<string>(SAMPLE_TITLES[0])
  const [separator, setSeparator] = useState<"-" | "_" | "">("-")
  const [maxLength, setMaxLength] = useState<number | undefined>(undefined)

  const slug = toSlugVi(text, { separator, maxLength })

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-2">
        {SAMPLE_TITLES.map((sample) => (
          <Button
            key={sample}
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setText(sample)}
          >
            {sample.trim()}
          </Button>
        ))}
      </div>

      <Field>
        <FieldLabel htmlFor="slug-vi-input">
          Chuỗi tiếng Việt cần tạo slug
        </FieldLabel>
        <Input
          id="slug-vi-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Nhập tiêu đề bài viết hoặc tên sản phẩm..."
        />
      </Field>

      <div className="flex flex-wrap gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            Separator:
          </span>
          {(
            [
              { label: '"-" (gạch nối)', value: "-" },
              { label: '"_" (gạch dưới)', value: "_" },
              { label: '"" (nối liền)', value: "" },
            ] as const
          ).map((option) => (
            <Button
              key={option.label}
              type="button"
              size="sm"
              variant={separator === option.value ? "default" : "outline"}
              onClick={() => setSeparator(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            maxLength:
          </span>
          {(
            [
              { label: "Không giới hạn", value: undefined },
              { label: "12 ký tự", value: 12 },
              { label: "20 ký tự", value: 20 },
            ] as const
          ).map((option) => (
            <Button
              key={option.label}
              type="button"
              size="sm"
              variant={maxLength === option.value ? "default" : "outline"}
              onClick={() => setMaxLength(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="rounded-lg bg-muted p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground">Slug đầu ra</span>
          <Badge variant="secondary">{slug.length} ký tự</Badge>
        </div>
        <p className="mt-2 font-mono text-base font-medium break-all">
          {slug || "(rỗng)"}
        </p>
        <p className="mt-2 text-xs text-muted-foreground break-all">
          URL xem trước: https://example.com/bai-viet/{slug}
        </p>
      </div>
    </div>
  )
}
