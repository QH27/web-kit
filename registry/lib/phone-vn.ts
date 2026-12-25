export type PhoneVnFormat = "national" | "e164"

// Đầu số di động 10 chữ số hiện hành tại Việt Nam.
const VN_MOBILE_NATIONAL = /^0(?:3[2-9]|5[25689]|7[06-9]|8[1-9]|9[0-46-9])\d{7}$/

/**
 * Chuẩn hoá số điện thoại di động Việt Nam về dạng `0xxxxxxxxx` hoặc `+84xxxxxxxxx`.
 * Ném `RangeError` nếu không hợp lệ.
 */
export function normalizePhoneVn(
  input: string,
  format: PhoneVnFormat = "national"
): string {
  const compact = input.replace(/[\s().-]/g, "")
  if (!compact) {
    throw new RangeError(`Số điện thoại không được để trống: "${input}"`)
  }

  let national: string
  if (compact.startsWith("+84")) {
    national = `0${compact.slice(3)}`
  } else if (compact.startsWith("84") && compact.length === 11) {
    national = `0${compact.slice(2)}`
  } else {
    national = compact
  }

  if (!VN_MOBILE_NATIONAL.test(national)) {
    throw new RangeError(`Số điện thoại Việt Nam không hợp lệ: "${input}"`)
  }

  return format === "e164" ? `+84${national.slice(1)}` : national
}

/** Kiểm tra chuỗi có phải số điện thoại di động Việt Nam hợp lệ hay không. */
export function isValidPhoneVn(input: string): boolean {
  try {
    normalizePhoneVn(input)
    return true
  } catch {
    return false
  }
}

/** Định dạng số điện thoại VN để hiển thị (`0912 345 678` hoặc `+84 912 345 678`). */
export function formatPhoneVn(
  input: string,
  format: PhoneVnFormat = "national"
): string {
  const national = normalizePhoneVn(input, "national")
  if (format === "e164") {
    return `+84 ${national.slice(1, 4)} ${national.slice(4, 7)} ${national.slice(7)}`
  }
  return `${national.slice(0, 4)} ${national.slice(4, 7)} ${national.slice(7)}`
}
