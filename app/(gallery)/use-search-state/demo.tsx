"use client"

import * as z from "zod"

import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useSearchState } from "@/registry/hooks/use-search-state"

const demoSchema = z.object({
  q: z.string().catch(""),
  page: z.coerce.number().int().min(1).catch(1),
  sort: z.enum(["-createdAt", "name"]).catch("-createdAt"),
})

export function SearchStateDemo() {
  const [state, setState] = useSearchState(demoSchema)

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field>
          <FieldLabel htmlFor="search-state-q">Từ khoá (?q=...)</FieldLabel>
          <Input
            id="search-state-q"
            value={state.q}
            onChange={(e) => setState({ q: e.target.value, page: 1 })}
            placeholder="Tìm kiếm..."
          />
        </Field>
        <div className="flex flex-wrap items-end gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              setState((prev) => ({ page: Math.max(1, prev.page - 1) }))
            }
          >
            Trang trước
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => setState((prev) => ({ page: prev.page + 1 }))}
          >
            Trang sau
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              setState((prev) => ({
                sort: prev.sort === "-createdAt" ? "name" : "-createdAt",
              }))
            }
          >
            Đổi sort
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => setState({ q: "", page: undefined, sort: undefined })}
          >
            Xoá lọc
          </Button>
        </div>
      </div>
      <pre className="overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs">
        <code>{JSON.stringify(state, null, 2)}</code>
      </pre>
    </div>
  )
}
