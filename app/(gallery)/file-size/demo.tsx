"use client"

import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { type FileSizeBase, formatFileSize } from "@/registry/lib/file-size"

const BYTE_PRESETS = [
  { label: "0 B", value: "0" },
  { label: "512 B", value: "512" },
  { label: "1000 B", value: "1000" },
  { label: "1024 B", value: "1024" },
  { label: "1,5 MiB (1572864)", value: "1572864" },
  { label: "1 GB SI (10⁹)", value: "1000000000" },
  { label: "1 GiB (2³⁰)", value: "1073741824" },
  { label: "1 TiB (2⁴⁰)", value: "1099511627776" },
  { label: "Số âm (-5)", value: "-5" },
] as const

export function FileSizeDemo() {
  const [bytesText, setBytesText] = useState("1572864")
  const [base, setBase] = useState<FileSizeBase>(1024)
  const [standard, setStandard] = useState<"short" | "iec">("short")
  const [locale, setLocale] = useState<"vi-VN" | "en-US">("vi-VN")
  const [decimals, setDecimals] = useState<number | undefined>(undefined)

  const parsedBytes = bytesText.trim() === "" ? Number.NaN : Number(bytesText)

  let activeResult: string | null = null
  let errorMessage: string | null = null

  try {
    activeResult = formatFileSize(parsedBytes, {
      base,
      standard,
      locale,
      decimals,
    })
  } catch (error) {
    errorMessage =
      error instanceof Error ? error.message : "Giá trị bytes không hợp lệ"
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-2">
        {BYTE_PRESETS.map((preset) => (
          <Button
            key={preset.label}
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setBytesText(preset.value)}
          >
            {preset.label}
          </Button>
        ))}
      </div>

      <Field>
        <FieldLabel htmlFor="file-size-input">Số byte cần định dạng</FieldLabel>
        <Input
          id="file-size-input"
          value={bytesText}
          onChange={(e) => setBytesText(e.target.value)}
          placeholder="Nhập số byte không âm (ví dụ 1572864)..."
          className="font-mono"
        />
      </Field>

      <div className="flex flex-wrap gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            Hệ cơ số:
          </span>
          <Button
            type="button"
            size="sm"
            variant={base === 1024 ? "default" : "outline"}
            onClick={() => setBase(1024)}
          >
            1024 (nhị phân)
          </Button>
          <Button
            type="button"
            size="sm"
            variant={base === 1000 ? "default" : "outline"}
            onClick={() => {
              setBase(1000)
              setStandard("short")
            }}
          >
            1000 (thập phân SI)
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            Chuẩn ký hiệu:
          </span>
          <Button
            type="button"
            size="sm"
            variant={standard === "short" ? "default" : "outline"}
            onClick={() => setStandard("short")}
          >
            short (KB, MB)
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={base !== 1024}
            variant={
              base === 1024 && standard === "iec" ? "default" : "outline"
            }
            onClick={() => setStandard("iec")}
          >
            iec (KiB, MiB)
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            Locale:
          </span>
          {(["vi-VN", "en-US"] as const).map((item) => (
            <Button
              key={item}
              type="button"
              size="sm"
              variant={locale === item ? "default" : "outline"}
              onClick={() => setLocale(item)}
            >
              {item}
            </Button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            Số lẻ:
          </span>
          {(
            [
              { label: "Mặc định", value: undefined },
              { label: "0", value: 0 },
              { label: "2", value: 2 },
            ] as const
          ).map((item) => (
            <Button
              key={item.label}
              type="button"
              size="sm"
              variant={decimals === item.value ? "default" : "outline"}
              onClick={() => setDecimals(item.value)}
            >
              {item.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="rounded-lg bg-muted p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground">
            Kết quả theo tuỳ chọn đang chọn
          </span>
          <Badge variant={errorMessage ? "destructive" : "secondary"}>
            {errorMessage ? "RangeError" : `base ${base} · ${standard}`}
          </Badge>
        </div>
        {errorMessage ? (
          <p className="mt-2 text-sm text-destructive wrap-break-word">
            {errorMessage}
          </p>
        ) : (
          <p className="mt-2 font-mono text-xl font-semibold">
            {activeResult}
          </p>
        )}
      </div>

      {!errorMessage && (
        <dl className="grid gap-3 text-sm sm:grid-cols-3">
          <div className="min-w-0 rounded-lg border p-3">
            <dt className="text-xs text-muted-foreground">
              Hệ 1024 · short (mặc định)
            </dt>
            <dd className="mt-1 font-mono font-medium">
              {formatFileSize(parsedBytes, { base: 1024, locale, decimals })}
            </dd>
          </div>
          <div className="min-w-0 rounded-lg border p-3">
            <dt className="text-xs text-muted-foreground">
              Hệ 1024 · chuẩn IEC
            </dt>
            <dd className="mt-1 font-mono font-medium">
              {formatFileSize(parsedBytes, {
                base: 1024,
                standard: "iec",
                locale,
                decimals,
              })}
            </dd>
          </div>
          <div className="min-w-0 rounded-lg border p-3">
            <dt className="text-xs text-muted-foreground">
              Hệ 1000 · thập phân SI
            </dt>
            <dd className="mt-1 font-mono font-medium">
              {formatFileSize(parsedBytes, { base: 1000, locale, decimals })}
            </dd>
          </div>
        </dl>
      )}
    </div>
  )
}
