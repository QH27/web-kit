export type ToSlugViOptions = {
  /** Ký tự phân cách giữa các từ (mặc định `"-"`). */
  separator?: string
  /** Độ dài tối đa của slug sau khi chuyển đổi; cắt sạch dấu phân cách dư ở cuối. */
  maxLength?: number
}

function trimSeparator(
  value: string,
  separator: string,
  trimStart: boolean
): string {
  if (separator.length === 0) return value
  let result = value
  if (trimStart) {
    while (result.startsWith(separator)) {
      result = result.slice(separator.length)
    }
  }
  while (result.endsWith(separator)) {
    result = result.slice(0, result.length - separator.length)
  }
  return result
}

/**
 * Chuyển chuỗi tiếng Việt có dấu thành URL slug ASCII chữ thường:
 * chuẩn hoá NFD để bỏ dấu thanh, đổi riêng `đ`/`Đ` thành `d`.
 */
export function toSlugVi(input: string, options?: ToSlugViOptions): string {
  const separator = options?.separator ?? "-"
  const maxLength = options?.maxLength

  if (
    maxLength !== undefined &&
    (!Number.isInteger(maxLength) || maxLength < 0)
  ) {
    throw new RangeError(
      `maxLength phải là số nguyên không âm, nhận được: ${String(maxLength)}`
    )
  }

  let slug = input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, separator)

  slug = trimSeparator(slug, separator, true)

  if (maxLength !== undefined && slug.length > maxLength) {
    slug = trimSeparator(slug.slice(0, maxLength), separator, false)
  }

  return slug
}
