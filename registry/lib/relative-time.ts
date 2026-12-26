const RELATIVE_UNITS: ReadonlyArray<{
  unit: Intl.RelativeTimeFormatUnit
  seconds: number
}> = [
  { unit: "year", seconds: 365 * 24 * 60 * 60 },
  { unit: "month", seconds: 30 * 24 * 60 * 60 },
  { unit: "week", seconds: 7 * 24 * 60 * 60 },
  { unit: "day", seconds: 24 * 60 * 60 },
  { unit: "hour", seconds: 60 * 60 },
  { unit: "minute", seconds: 60 },
  { unit: "second", seconds: 1 },
]

export type FormatRelativeTimeOptions = {
  /** Mốc thời gian tham chiếu để so sánh (mặc định là `Date.now()`). */
  now?: Date | number
  /** Locale truyền cho `Intl.RelativeTimeFormat` (mặc định `"vi-VN"`). */
  locale?: string
  /** Kiểu hiển thị `"long"` | `"short"` | `"narrow"` (mặc định `"long"`). */
  style?: Intl.RelativeTimeFormatStyle
  /** Chế độ số `"auto"` | `"always"` (mặc định `"auto"`). */
  numeric?: Intl.RelativeTimeFormatNumeric
}

function toTimestampMs(value: Date | number | string, name: string): number {
  let ms: number
  if (value instanceof Date) {
    ms = value.getTime()
  } else if (typeof value === "number") {
    ms = value
  } else {
    ms = value.trim().length === 0 ? Number.NaN : Date.parse(value)
  }

  if (!Number.isFinite(ms)) {
    throw new RangeError(
      `${name} không phải mốc thời gian hợp lệ: ${String(value)}`
    )
  }
  return ms
}

/**
 * Định dạng khoảng thời gian tương đối bằng `Intl.RelativeTimeFormat`
 * (ví dụ: `"5 giây trước"`, `"Hôm qua"`, `"Ngày mai"`, `"bây giờ"`).
 */
export function formatRelativeTime(
  input: Date | number | string,
  options?: FormatRelativeTimeOptions
): string {
  const inputMs = toTimestampMs(input, "input")
  const nowMs =
    options?.now !== undefined ? toTimestampMs(options.now, "now") : Date.now()

  const locale = options?.locale ?? "vi-VN"
  const style = options?.style ?? "long"
  const numeric = options?.numeric ?? "auto"

  const diffSeconds = Math.round((inputMs - nowMs) / 1000)
  const absSeconds = Math.abs(diffSeconds)

  const matched =
    RELATIVE_UNITS.find((entry) => absSeconds >= entry.seconds) ??
    RELATIVE_UNITS[RELATIVE_UNITS.length - 1]

  const rounded = Math.round(diffSeconds / matched.seconds)
  const value = rounded === 0 ? 0 : rounded

  return new Intl.RelativeTimeFormat(locale, { numeric, style }).format(
    value,
    matched.unit
  )
}
