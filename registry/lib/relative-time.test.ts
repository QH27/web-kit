import { describe, expect, it } from "vitest"

import { formatRelativeTime } from "@/registry/lib/relative-time"

const BASE_NOW = new Date("2026-12-26T10:00:00.000Z").getTime()
const SECOND = 1000
const MINUTE = 60 * SECOND
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR
const WEEK = 7 * DAY
const MONTH = 30 * DAY
const YEAR = 365 * DAY

describe("formatRelativeTime", () => {
  it("định dạng mốc hiện tại (0 giây) ở vi-VN và en-US", () => {
    expect(formatRelativeTime(BASE_NOW, { now: BASE_NOW })).toBe("bây giờ")
    expect(
      formatRelativeTime(BASE_NOW + 200, { now: BASE_NOW, locale: "en-US" })
    ).toBe("now")
    expect(
      formatRelativeTime(BASE_NOW - 200, { now: BASE_NOW, locale: "en-US" })
    ).toBe("now")
  })

  it("định dạng đúng các mốc quá khứ và tương lai theo giây, phút, giờ", () => {
    expect(formatRelativeTime(BASE_NOW - 5 * SECOND, { now: BASE_NOW })).toBe(
      "5 giây trước"
    )
    expect(formatRelativeTime(BASE_NOW + 5 * SECOND, { now: BASE_NOW })).toBe(
      "sau 5 giây nữa"
    )
    expect(formatRelativeTime(BASE_NOW - 3 * MINUTE, { now: BASE_NOW })).toBe(
      "3 phút trước"
    )
    expect(formatRelativeTime(BASE_NOW + 3 * MINUTE, { now: BASE_NOW })).toBe(
      "sau 3 phút nữa"
    )
    expect(formatRelativeTime(BASE_NOW - 2 * HOUR, { now: BASE_NOW })).toBe(
      "2 giờ trước"
    )
    expect(formatRelativeTime(BASE_NOW + 2 * HOUR, { now: BASE_NOW })).toBe(
      "sau 2 giờ nữa"
    )
  })

  it("định dạng hôm qua, ngày mai, tuần, tháng, năm", () => {
    expect(formatRelativeTime(BASE_NOW - DAY, { now: BASE_NOW })).toBe(
      "Hôm qua"
    )
    expect(formatRelativeTime(BASE_NOW + DAY, { now: BASE_NOW })).toBe(
      "Ngày mai"
    )
    expect(formatRelativeTime(BASE_NOW - 2 * WEEK, { now: BASE_NOW })).toBe(
      "2 tuần trước"
    )
    expect(formatRelativeTime(BASE_NOW + 2 * WEEK, { now: BASE_NOW })).toBe(
      "sau 2 tuần nữa"
    )
    expect(formatRelativeTime(BASE_NOW - 3 * MONTH, { now: BASE_NOW })).toBe(
      "3 tháng trước"
    )
    expect(formatRelativeTime(BASE_NOW + 3 * MONTH, { now: BASE_NOW })).toBe(
      "sau 3 tháng nữa"
    )
    expect(formatRelativeTime(BASE_NOW - YEAR, { now: BASE_NOW })).toBe(
      "năm ngoái"
    )
    expect(formatRelativeTime(BASE_NOW + 2 * YEAR, { now: BASE_NOW })).toBe(
      "sau 2 năm nữa"
    )
  })

  it("chấp nhận Date, timestamp ms, chuỗi ISO và tuỳ chọn locale/style/numeric", () => {
    const nowDate = new Date(BASE_NOW)
    const pastIso = new Date(BASE_NOW - DAY).toISOString()

    expect(formatRelativeTime(pastIso, { now: nowDate })).toBe("Hôm qua")
    expect(
      formatRelativeTime(new Date(BASE_NOW - DAY), {
        now: BASE_NOW,
        locale: "en-US",
      })
    ).toBe("yesterday")
    expect(
      formatRelativeTime(BASE_NOW - DAY, {
        now: BASE_NOW,
        locale: "en-US",
        numeric: "always",
        style: "short",
      })
    ).toBe("1 day ago")
  })

  it("ném RangeError khi input hoặc now không hợp lệ", () => {
    expect(() => formatRelativeTime("not-a-date", { now: BASE_NOW })).toThrow(
      RangeError
    )
    expect(() => formatRelativeTime("", { now: BASE_NOW })).toThrow(RangeError)
    expect(() =>
      formatRelativeTime(new Date("invalid"), { now: BASE_NOW })
    ).toThrow(RangeError)
    expect(() => formatRelativeTime(Number.NaN, { now: BASE_NOW })).toThrow(
      RangeError
    )
    expect(() =>
      formatRelativeTime(Number.POSITIVE_INFINITY, { now: BASE_NOW })
    ).toThrow(RangeError)
    expect(() =>
      formatRelativeTime(BASE_NOW, { now: Number.NaN })
    ).toThrow(RangeError)
    expect(() =>
      formatRelativeTime(BASE_NOW, { now: new Date("invalid") })
    ).toThrow(RangeError)
  })
})
