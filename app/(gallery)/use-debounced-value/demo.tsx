"use client"

import { useState } from "react"

import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useDebouncedValue } from "@/registry/hooks/use-debounced-value"

export function DebouncedValueDemo() {
  const [query, setQuery] = useState("")
  const debounced = useDebouncedValue(query, 400)

  return (
    <div className="flex flex-col gap-4">
      <Field>
        <FieldLabel htmlFor="debounce-demo-input">
          Gõ từ khoá (trễ 400 ms)
        </FieldLabel>
        <Input
          id="debounce-demo-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Nhập tiếng Việt có dấu..."
        />
      </Field>
      <dl className="grid gap-2 text-sm sm:grid-cols-2">
        <div className="rounded-lg bg-muted p-3">
          <dt className="text-xs text-muted-foreground">Giá trị tức thời</dt>
          <dd className="mt-1 font-mono break-all">{query || "(rỗng)"}</dd>
        </div>
        <div className="rounded-lg bg-muted p-3">
          <dt className="text-xs text-muted-foreground">
            Giá trị sau debounce (400 ms)
          </dt>
          <dd className="mt-1 font-mono break-all">{debounced || "(rỗng)"}</dd>
        </div>
      </dl>
    </div>
  )
}
