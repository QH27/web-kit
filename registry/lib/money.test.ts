import { describe, expect, it } from "vitest"

import {
  formatMoney,
  getCurrencyFractionDigits,
  parseMoney,
} from "@/registry/lib/money"

describe("getCurrencyFractionDigits", () => {
  it("trả đúng số chữ số thập phân theo chuẩn ISO 4217", () => {
    expect(getCurrencyFractionDigits("VND", "vi-VN")).toBe(0)
    expect(getCurrencyFractionDigits("USD", "en-US")).toBe(2)
    expect(getCurrencyFractionDigits("JPY", "ja-JP")).toBe(0)
    expect(getCurrencyFractionDigits("KWD", "en-US")).toBe(3)
  })

  it("ném lỗi khi mã tiền tệ không hợp lệ", () => {
    expect(() => getCurrencyFractionDigits("INVALID", "vi-VN")).toThrow(
      RangeError
    )
    expect(() => getCurrencyFractionDigits("", "vi-VN")).toThrow(RangeError)
  })
})

describe("formatMoney", () => {
  it("định dạng đúng VND và USD cho số dương, 0, số âm và số lớn", () => {
    expect(formatMoney({ amount: 150000, currency: "VND" }, "vi-VN")).toBe(
      new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(150000)
    )
    expect(formatMoney({ amount: 0, currency: "VND" }, "vi-VN")).toBe(
      new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(0)
    )
    expect(formatMoney({ amount: -250000, currency: "VND" }, "vi-VN")).toBe(
      new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(-250000)
    )
    expect(formatMoney({ amount: 1999, currency: "USD" }, "en-US")).toBe(
      "$19.99"
    )
    expect(formatMoney({ amount: -5, currency: "USD" }, "en-US")).toBe("-$0.05")
    expect(formatMoney({ amount: 0, currency: "USD" }, "en-US")).toBe("$0.00")
  })

  it("giữ chính xác từng xu với số lớn gần MAX_SAFE_INTEGER", () => {
    expect(
      formatMoney({ amount: 9007199254740991, currency: "USD" }, "en-US")
    ).toBe("$90,071,992,547,409.91")
    expect(
      formatMoney({ amount: 9007199254740991, currency: "VND" }, "vi-VN")
    ).toBe(
      new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(9007199254740991)
    )
  })

  it("ném RangeError khi amount không phải số nguyên an toàn", () => {
    expect(() =>
      formatMoney({ amount: 12.5, currency: "VND" }, "vi-VN")
    ).toThrow(RangeError)
    expect(() =>
      formatMoney({ amount: Number.NaN, currency: "USD" }, "en-US")
    ).toThrow(RangeError)
    expect(() =>
      formatMoney({ amount: Number.POSITIVE_INFINITY, currency: "USD" }, "en-US")
    ).toThrow(RangeError)
    expect(() =>
      formatMoney(
        { amount: Number.MAX_SAFE_INTEGER + 1, currency: "VND" },
        "vi-VN"
      )
    ).toThrow(RangeError)
  })
})

describe("parseMoney", () => {
  it("parse chuỗi VND tiếng Việt có dấu chấm phân cách, ký hiệu ₫, số âm và 0", () => {
    expect(parseMoney("150.000", "VND", "vi-VN")).toEqual({
      amount: 150000,
      currency: "VND",
    })
    expect(parseMoney("150.000 ₫", "VND", "vi-VN")).toEqual({
      amount: 150000,
      currency: "VND",
    })
    expect(parseMoney("0", "VND", "vi-VN")).toEqual({
      amount: 0,
      currency: "VND",
    })
    expect(parseMoney("-1.250.000", "VND", "vi-VN")).toEqual({
      amount: -1250000,
      currency: "VND",
    })
    expect(parseMoney("9.007.199.254.740.991", "VND", "vi-VN")).toEqual({
      amount: 9007199254740991,
      currency: "VND",
    })
  })

  it("parse chuỗi USD không dính sai số số thực (19.99, 0.1 + 0.2, 1.005)", () => {
    expect(parseMoney("19.99", "USD", "en-US")).toEqual({
      amount: 1999,
      currency: "USD",
    })
    expect(parseMoney("$1,234.56", "USD", "en-US")).toEqual({
      amount: 123456,
      currency: "USD",
    })
    expect(parseMoney("19.9", "USD", "en-US")).toEqual({
      amount: 1990,
      currency: "USD",
    })
    expect(parseMoney("19", "USD", "en-US")).toEqual({
      amount: 1900,
      currency: "USD",
    })
    expect(parseMoney("-0.05", "USD", "en-US")).toEqual({
      amount: -5,
      currency: "USD",
    })
    expect(parseMoney("1.234,56", "USD", "vi-VN")).toEqual({
      amount: 123456,
      currency: "USD",
    })
    expect(parseMoney("90,071,992,547,409.91", "USD", "en-US")).toEqual({
      amount: 9007199254740991,
      currency: "USD",
    })
  })

  it("ném RangeError với chuỗi rỗng, chữ cái, quá nhiều số lẻ, dấu ngăn sai hoặc tràn số", () => {
    expect(() => parseMoney("", "VND", "vi-VN")).toThrow(RangeError)
    expect(() => parseMoney("   ", "USD", "en-US")).toThrow(RangeError)
    expect(() => parseMoney("abc", "VND", "vi-VN")).toThrow(RangeError)
    expect(() => parseMoney("150,5", "VND", "vi-VN")).toThrow(RangeError)
    expect(() => parseMoney("19.999", "USD", "en-US")).toThrow(RangeError)
    expect(() => parseMoney("12.34.56", "USD", "en-US")).toThrow(RangeError)
    expect(() => parseMoney("12.", "USD", "en-US")).toThrow(RangeError)
    expect(() => parseMoney("1..000", "VND", "vi-VN")).toThrow(RangeError)
    expect(() => parseMoney(".100", "VND", "vi-VN")).toThrow(RangeError)
    expect(() => parseMoney("1.234,56", "USD", "en-US")).toThrow(RangeError)
    expect(() => parseMoney("--100", "VND", "vi-VN")).toThrow(RangeError)
    expect(() => parseMoney("99999999999999999999", "VND", "vi-VN")).toThrow(
      RangeError
    )
  })
})
