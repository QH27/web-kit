"use client"

import * as React from "react"
import { useQuery } from "@tanstack/react-query"

import { Button } from "@/components/ui/button"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import { Spinner } from "@/components/ui/spinner"
import { useDebouncedValue } from "@/registry/hooks/use-debounced-value"

type AsyncComboboxProps<TItem> = {
  value: TItem | null
  onValueChange: (value: TItem | null) => void
  /** Tiền tố cache key của TanStack Query; từ khoá tìm kiếm được nối vào cuối. */
  queryKey: readonly unknown[]
  /** Hàm gọi dữ liệu từ ngoài truyền vào, nhận từ khoá đã debounce và AbortSignal. */
  queryFn: (search: string, signal: AbortSignal) => Promise<TItem[]>
  getItemValue: (item: TItem) => string
  getItemLabel: (item: TItem) => string
  renderItem?: (item: TItem) => React.ReactNode
  debounceMs?: number
  placeholder?: string
  emptyMessage?: string
  errorMessage?: string
  loadingMessage?: string
  showClear?: boolean
  disabled?: boolean
  id?: string
  className?: string
  "aria-label"?: string
  "aria-labelledby"?: string
  "aria-describedby"?: string
  "aria-invalid"?: boolean
}

/** Combobox tìm kiếm bất đồng bộ qua TanStack Query và `useDebouncedValue`. */
export function AsyncCombobox<TItem>({
  value,
  onValueChange,
  queryKey,
  queryFn,
  getItemValue,
  getItemLabel,
  renderItem,
  debounceMs = 300,
  placeholder = "Tìm kiếm...",
  emptyMessage = "Không tìm thấy kết quả.",
  errorMessage = "Không tải được danh sách.",
  loadingMessage = "Đang tìm kiếm...",
  showClear = true,
  disabled = false,
  id,
  className,
  ...ariaProps
}: AsyncComboboxProps<TItem>) {
  const [open, setOpen] = React.useState(false)
  const [inputValue, setInputValue] = React.useState(
    value ? getItemLabel(value) : ""
  )
  const debouncedSearch = useDebouncedValue(inputValue, debounceMs)

  const query = useQuery({
    queryKey: [...queryKey, debouncedSearch],
    queryFn: ({ signal }) => queryFn(debouncedSearch, signal),
    enabled: open && !disabled,
  })

  const items = query.data ?? []

  return (
    <Combobox
      items={items}
      value={value}
      open={open}
      disabled={disabled}
      filter={null}
      itemToStringLabel={getItemLabel}
      isItemEqualToValue={(a, b) => getItemValue(a) === getItemValue(b)}
      onOpenChange={setOpen}
      onValueChange={(next) => {
        onValueChange(next)
        setInputValue(next ? getItemLabel(next) : "")
      }}
      onInputValueChange={(nextInput, details) => {
        if (details.reason === "input-change" || details.reason === "input-clear") {
          setInputValue(nextInput)
          if (!open && !disabled) setOpen(true)
        }
      }}
    >
      <ComboboxInput
        id={id}
        className={className}
        placeholder={placeholder}
        disabled={disabled}
        showClear={showClear && value !== null}
        {...ariaProps}
      />
      <ComboboxContent>
        {query.isPending || query.isFetching ? (
          <div className="flex items-center justify-center gap-2 py-4 text-sm text-muted-foreground">
            <Spinner aria-hidden="true" />
            <span>{loadingMessage}</span>
          </div>
        ) : query.isError ? (
          <div
            role="alert"
            className="flex flex-col items-center gap-2 px-3 py-4 text-center text-sm"
          >
            <p className="text-destructive">{errorMessage}</p>
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={() => {
                void query.refetch()
              }}
            >
              Thử lại
            </Button>
          </div>
        ) : (
          <>
            <ComboboxEmpty>{emptyMessage}</ComboboxEmpty>
            <ComboboxList>
              {(item: TItem) => (
                <ComboboxItem key={getItemValue(item)} value={item}>
                  {renderItem ? renderItem(item) : getItemLabel(item)}
                </ComboboxItem>
              )}
            </ComboboxList>
          </>
        )}
      </ComboboxContent>
    </Combobox>
  )
}
