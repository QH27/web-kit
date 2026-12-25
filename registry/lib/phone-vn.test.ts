import { describe, expect, it } from "vitest"

import {
  formatPhoneVn,
  isValidPhoneVn,
  normalizePhoneVn,
} from "@/registry/lib/phone-vn"

describe("normalizePhoneVn", () => {
  it("chuẩn hoá số di động hợp lệ từ dạng 0x, +84 và 84 có khoảng trắng/dấu gạch", () => {
    expect(normalizePhoneVn("0912345678")).toBe("0912345678")
    expect(normalizePhoneVn("0912 345 678")).toBe("0912345678")
    expect(normalizePhoneVn("038-123-4567")).toBe("0381234567")
    expect(normalizePhoneVn("070.123.4567")).toBe("0701234567")
    expect(normalizePhoneVn("+84 912 345 678")).toBe("0912345678")
    expect(normalizePhoneVn("(+84) 868-111-222")).toBe("0868111222")
    expect(normalizePhoneVn("84551234567")).toBe("0551234567")
  })

  it("xuất định dạng E.164 khi yêu cầu", () => {
    expect(normalizePhoneVn("0912 345 678", "e164")).toBe("+84912345678")
    expect(normalizePhoneVn("+84987654321", "e164")).toBe("+84987654321")
  })

  it("ném RangeError với chuỗi rỗng, sai độ dài, sai đầu số hoặc ký tự lạ", () => {
    expect(() => normalizePhoneVn("")).toThrow(RangeError)
    expect(() => normalizePhoneVn("   ")).toThrow(RangeError)
    expect(() => normalizePhoneVn("091234567")).toThrow(RangeError)
    expect(() => normalizePhoneVn("09123456789")).toThrow(RangeError)
    expect(() => normalizePhoneVn("0123456789")).toThrow(RangeError)
    expect(() => normalizePhoneVn("0951234567")).toThrow(RangeError)
    expect(() => normalizePhoneVn("+840912345678")).toThrow(RangeError)
    expect(() => normalizePhoneVn("0912abc678")).toThrow(RangeError)
    expect(() => normalizePhoneVn("+1912345678")).toThrow(RangeError)
  })
})

describe("isValidPhoneVn", () => {
  it("trả đúng true/false mà không ném lỗi", () => {
    expect(isValidPhoneVn("0987 654 321")).toBe(true)
    expect(isValidPhoneVn("+84 32 123 4567")).toBe(true)
    expect(isValidPhoneVn("0111 222 333")).toBe(false)
    expect(isValidPhoneVn("")).toBe(false)
  })
})

describe("formatPhoneVn", () => {
  it("định dạng dễ đọc dạng nội địa và E.164", () => {
    expect(formatPhoneVn("0912345678")).toBe("0912 345 678")
    expect(formatPhoneVn("+84912345678")).toBe("0912 345 678")
    expect(formatPhoneVn("0912345678", "e164")).toBe("+84 912 345 678")
  })

  it("ném RangeError khi số không hợp lệ", () => {
    expect(() => formatPhoneVn("12345")).toThrow(RangeError)
  })
})
