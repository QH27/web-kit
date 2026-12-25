export type Money = {
  /** Số tiền dạng số nguyên theo đơn vị nhỏ nhất (VND là đồng, USD là cent). */
  amount: number
  /** Mã tiền tệ ISO 4217 (ví dụ "VND", "USD"). */
  currency: string
}

const ISO_CURRENCY = /^[A-Z]{3}$/

function createCurrencyFormatter(currency: string, locale: string) {
  const code = currency.trim().toUpperCase()
  if (!ISO_CURRENCY.test(code)) {
    throw new RangeError(`Mã tiền tệ không hợp lệ: "${currency}"`)
  }
  return {
    code,
    formatter: new Intl.NumberFormat(locale, {
      style: "currency",
      currency: code,
    }),
  }
}

function isStringNumericLiteral(value: string): value is Intl.StringNumericLiteral {
  return /^-?\d+(?:\.\d+)?$/.test(value)
}

/** Số chữ số thập phân của một loại tiền tệ theo Intl.NumberFormat. */
export function getCurrencyFractionDigits(
  currency: string,
  locale: string
): number {
  const { formatter } = createCurrencyFormatter(currency, locale)
  return formatter.resolvedOptions().maximumFractionDigits ?? 0
}

/** Định dạng tiền tệ theo locale. Giữ chính xác từng đơn vị nhỏ nhất tới MAX_SAFE_INTEGER. */
export function formatMoney(money: Money, locale: string): string {
  if (!Number.isSafeInteger(money.amount)) {
    throw new RangeError(
      `amount phải là số nguyên an toàn, nhận được: ${String(money.amount)}`
    )
  }

  const { formatter } = createCurrencyFormatter(money.currency, locale)
  const digits = formatter.resolvedOptions().maximumFractionDigits ?? 0
  if (digits === 0) {
    return formatter.format(money.amount)
  }

  const sign = money.amount < 0 ? "-" : ""
  const padded = String(Math.abs(money.amount)).padStart(digits + 1, "0")
  const splitAt = padded.length - digits
  const literal = `${sign}${padded.slice(0, splitAt)}.${padded.slice(splitAt)}`
  if (!isStringNumericLiteral(literal)) {
    throw new RangeError(`Không thể định dạng số tiền: ${money.amount}`)
  }
  return formatter.format(literal)
}

function getLocaleSeparators(locale: string) {
  const parts = new Intl.NumberFormat(locale).formatToParts(12345.6)
  return {
    group: parts.find((p) => p.type === "group")?.value ?? ",",
    decimal: parts.find((p) => p.type === "decimal")?.value ?? ".",
  }
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

/**
 * Parse chuỗi người dùng nhập thành `{ amount, currency }` bằng xử lý chuỗi,
 * không dùng số thực để tránh sai số dấu phẩy động.
 */
export function parseMoney(
  input: string,
  currency: string,
  locale: string
): Money {
  const { code, formatter } = createCurrencyFormatter(currency, locale)
  const digits = formatter.resolvedOptions().maximumFractionDigits ?? 0
  const { group, decimal } = getLocaleSeparators(locale)
  const symbol =
    formatter.formatToParts(0).find((p) => p.type === "currency")?.value ?? ""

  // Bỏ khoảng trắng, ký hiệu tiền tệ và mã tiền tệ bao quanh.
  let cleaned = input.replace(/[\s\u00A0\u202F]/g, "")
  if (symbol) {
    cleaned = cleaned.replace(new RegExp(escapeRegExp(symbol), "gi"), "")
  }
  cleaned = cleaned.replace(new RegExp(escapeRegExp(code), "gi"), "")

  if (!cleaned) {
    throw new RangeError(`Chuỗi tiền không hợp lệ: "${input}"`)
  }

  let negative = false
  if (cleaned.startsWith("-")) {
    negative = true
    cleaned = cleaned.slice(1)
  } else if (cleaned.startsWith("+")) {
    cleaned = cleaned.slice(1)
  }

  if (!cleaned || cleaned.includes("-") || cleaned.includes("+")) {
    throw new RangeError(`Chuỗi tiền không hợp lệ: "${input}"`)
  }

  const decimalParts = cleaned.split(decimal)
  if (decimalParts.length > 2) {
    throw new RangeError(`Chuỗi tiền có nhiều dấu thập phân: "${input}"`)
  }

  const rawInteger = decimalParts[0] ?? ""
  const rawFraction = decimalParts[1] ?? ""

  if (digits === 0 && decimalParts.length === 2) {
    throw new RangeError(
      `Tiền tệ ${code} không hỗ trợ phần thập phân: "${input}"`
    )
  }
  if (decimalParts.length === 2 && rawFraction.length === 0) {
    throw new RangeError(`Phần thập phân không được để trống: "${input}"`)
  }
  if (rawFraction.length > digits) {
    throw new RangeError(
      `Tiền tệ ${code} tối đa ${digits} chữ số thập phân: "${input}"`
    )
  }
  if (rawFraction && !/^\d+$/.test(rawFraction)) {
    throw new RangeError(`Phần thập phân không hợp lệ: "${input}"`)
  }

  const groupParts = group ? rawInteger.split(group) : [rawInteger]
  if (groupParts.some((part) => part.length === 0)) {
    throw new RangeError(`Dấu phân cách hàng nghìn không hợp lệ: "${input}"`)
  }
  const intWithoutGroup = groupParts.join("")
  if (!/^\d+$/.test(intWithoutGroup)) {
    throw new RangeError(`Phần nguyên không hợp lệ: "${input}"`)
  }

  const paddedFraction = rawFraction.padEnd(digits, "0")
  const combined = BigInt(`${intWithoutGroup}${paddedFraction}`)
  const signed = negative && combined !== BigInt(0) ? -combined : combined
  const maxSafe = BigInt(Number.MAX_SAFE_INTEGER)

  if (signed > maxSafe || signed < -maxSafe) {
    throw new RangeError(`Số tiền vượt giới hạn an toàn: "${input}"`)
  }

  return { amount: Number(signed), currency: code }
}
