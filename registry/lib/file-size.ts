/**
 * Cơ số quy đổi dung lượng file:
 * - `1024`: hệ nhị phân (mặc định; `1 KB = 1024 B`, hoặc `1 KiB = 1024 B` với `standard: "iec"`).
 * - `1000`: hệ thập phân SI (`1 KB = 1000 B`, `1 MB = 1000 KB`).
 */
export type FileSizeBase = 1024 | 1000

export type FormatFileSizeOptions = {
  /**
   * Hệ cơ số quy đổi: `1024` (nhị phân, mặc định) hoặc `1000` (thập phân SI).
   */
  base?: FileSizeBase
  /** Số chữ số thập phân tối đa (mặc định `0` cho B và `1` cho KB trở lên). */
  decimals?: number
  /** Locale định dạng số qua `Intl.NumberFormat` (mặc định `"vi-VN"`). */
  locale?: string
  /**
   * Chuẩn ký hiệu đơn vị:
   * - `"short"` (mặc định): `B, KB, MB, GB, TB, PB`
   * - `"iec"` (chỉ áp dụng khi `base === 1024`): `B, KiB, MiB, GiB, TiB, PiB`
   */
  standard?: "short" | "iec"
}

const SHORT_UNITS = ["B", "KB", "MB", "GB", "TB", "PB"] as const
const IEC_UNITS = ["B", "KiB", "MiB", "GiB", "TiB", "PiB"] as const

/**
 * Định dạng dung lượng byte sang chuỗi dễ đọc theo locale (`vi-VN` mặc định),
 * hỗ trợ cả hệ nhị phân `1024` (mặc định, có tuỳ chọn chuẩn `"iec"`) và hệ thập phân SI `1000`.
 */
export function formatFileSize(
  bytes: number,
  options?: FormatFileSizeOptions
): string {
  if (!Number.isFinite(bytes) || bytes < 0) {
    throw new RangeError(
      `bytes phải là số không âm hữu hạn, nhận được: ${String(bytes)}`
    )
  }

  const base: FileSizeBase = options?.base ?? 1024
  const locale = options?.locale ?? "vi-VN"
  const standard = options?.standard ?? "short"

  if (
    options?.decimals !== undefined &&
    (!Number.isInteger(options.decimals) ||
      options.decimals < 0 ||
      options.decimals > 20)
  ) {
    throw new RangeError(
      `decimals phải là số nguyên từ 0 đến 20, nhận được: ${String(options.decimals)}`
    )
  }

  const units = base === 1024 && standard === "iec" ? IEC_UNITS : SHORT_UNITS

  let value = bytes
  let unitIndex = 0
  while (value >= base && unitIndex < units.length - 1) {
    value /= base
    unitIndex += 1
  }

  const maximumFractionDigits = options?.decimals ?? (unitIndex === 0 ? 0 : 1)
  const formatted = new Intl.NumberFormat(locale, {
    maximumFractionDigits,
  }).format(value)

  return `${formatted} ${units[unitIndex]}`
}
