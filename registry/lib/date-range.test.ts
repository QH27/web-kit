import { describe, expect, it } from "vitest"

import {
  addDays,
  addMonths,
  getDayRange,
  getMonthRange,
  getPresetDateRange,
  getQuarterRange,
  getWeekRange,
  parseIsoDate,
  toIsoDateInTimeZone,
} from "@/registry/lib/date-range"

describe("parseIsoDate", () => {
  it("parse ngày hợp lệ kể cả năm nhuận 2024", () => {
    expect(parseIsoDate("2024-02-29")).toEqual({ year: 2024, month: 2, day: 29 })
    expect(parseIsoDate("2026-12-31")).toEqual({ year: 2026, month: 12, day: 31 })
  })

  it("ném RangeError cho ngày không tồn tại (29/02/2100, 31/04, sai định dạng)", () => {
    expect(() => parseIsoDate("2100-02-29")).toThrow(RangeError)
    expect(() => parseIsoDate("2025-02-29")).toThrow(RangeError)
    expect(() => parseIsoDate("2026-04-31")).toThrow(RangeError)
    expect(() => parseIsoDate("2026-13-01")).toThrow(RangeError)
    expect(() => parseIsoDate("25-12-2026")).toThrow(RangeError)
    expect(() => parseIsoDate("")).toThrow(RangeError)
  })
})

describe("toIsoDateInTimeZone", () => {
  it("23:30 UTC sang ngày hôm sau ở Asia/Ho_Chi_Minh nhưng giữ ngày cũ ở UTC", () => {
    const instant = "2026-01-31T23:30:00.000Z"
    expect(toIsoDateInTimeZone(instant, "UTC")).toBe("2026-01-31")
    expect(toIsoDateInTimeZone(instant, "Asia/Ho_Chi_Minh")).toBe("2026-02-01")
    expect(toIsoDateInTimeZone(new Date(instant), "America/New_York")).toBe(
      "2026-01-31"
    )
  })

  it("ném RangeError khi thời điểm hoặc múi giờ không hợp lệ", () => {
    expect(() => toIsoDateInTimeZone("not-a-date", "Asia/Ho_Chi_Minh")).toThrow(
      RangeError
    )
    expect(() =>
      toIsoDateInTimeZone("2026-01-01T00:00:00Z", "Mars/Olympus")
    ).toThrow(RangeError)
  })
})

describe("addDays và addMonths", () => {
  it("cộng/trừ ngày qua cuối tháng, năm nhuận và giao thừa", () => {
    expect(addDays("2024-02-28", 1)).toBe("2024-02-29")
    expect(addDays("2024-02-29", 1)).toBe("2024-03-01")
    expect(addDays("2100-02-28", 1)).toBe("2100-03-01")
    expect(addDays("2026-01-01", -1)).toBe("2025-12-31")
  })

  it("cộng/trừ tháng kẹp về ngày cuối tháng hợp lệ (31/01 sang tháng 2)", () => {
    expect(addMonths("2026-01-31", 1)).toBe("2026-02-28")
    expect(addMonths("2024-01-31", 1)).toBe("2024-02-29")
    expect(addMonths("2100-01-31", 1)).toBe("2100-02-28")
    expect(addMonths("2026-03-31", -1)).toBe("2026-02-28")
    expect(addMonths("2026-01-15", -2)).toBe("2025-11-15")
  })

  it("ném RangeError khi số bước không phải số nguyên", () => {
    expect(() => addDays("2026-01-01", 1.5)).toThrow(RangeError)
    expect(() => addMonths("2026-01-01", Number.NaN)).toThrow(RangeError)
  })
})

describe("getDayRange, getWeekRange, getMonthRange, getQuarterRange", () => {
  it("getDayRange trả cùng ngày ở hai đầu", () => {
    expect(getDayRange("2026-05-10")).toEqual({
      from: "2026-05-10",
      to: "2026-05-10",
    })
  })

  it("getWeekRange bắt đầu từ Thứ Hai, Chủ nhật thuộc tuần trước, xử lý vắt tháng và vắt năm", () => {
    // 2026-01-01 là Thứ Năm -> tuần vắt 2 năm: 2025-12-29 (T2) .. 2026-01-04 (CN)
    expect(getWeekRange("2026-01-01")).toEqual({
      from: "2025-12-29",
      to: "2026-01-04",
    })
    // 2026-01-04 là Chủ nhật -> vẫn thuộc tuần bắt đầu 2025-12-29
    expect(getWeekRange("2026-01-04")).toEqual({
      from: "2025-12-29",
      to: "2026-01-04",
    })
    // 2026-01-05 là Thứ Hai -> sang tuần mới
    expect(getWeekRange("2026-01-05")).toEqual({
      from: "2026-01-05",
      to: "2026-01-11",
    })
    // Tuần vắt qua hai tháng (cuối tháng 1 sang tháng 2)
    expect(getWeekRange("2026-01-31")).toEqual({
      from: "2026-01-26",
      to: "2026-02-01",
    })
  })

  it("getMonthRange đúng tháng 2 năm nhuận 2024 và năm không nhuận 2100", () => {
    expect(getMonthRange("2024-02-10")).toEqual({
      from: "2024-02-01",
      to: "2024-02-29",
    })
    expect(getMonthRange("2100-02-10")).toEqual({
      from: "2100-02-01",
      to: "2100-02-28",
    })
  })

  it("getQuarterRange đúng đủ 4 quý Q1-Q4", () => {
    expect(getQuarterRange("2026-02-14")).toEqual({
      from: "2026-01-01",
      to: "2026-03-31",
    })
    expect(getQuarterRange("2026-05-01")).toEqual({
      from: "2026-04-01",
      to: "2026-06-30",
    })
    expect(getQuarterRange("2026-09-30")).toEqual({
      from: "2026-07-01",
      to: "2026-09-30",
    })
    expect(getQuarterRange("2026-10-01")).toEqual({
      from: "2026-10-01",
      to: "2026-12-31",
    })
  })
})

describe("getPresetDateRange", () => {
  it("tính đúng các mẫu theo múi giờ Asia/Ho_Chi_Minh tại mốc 23:30 UTC cuối tháng 1", () => {
    // 2026-01-31T23:30:00Z = 2026-02-01 06:30+07:00 (Chủ nhật)
    const now = "2026-01-31T23:30:00.000Z"
    const tz = "Asia/Ho_Chi_Minh"

    expect(getPresetDateRange("today", now, tz)).toEqual({
      from: "2026-02-01",
      to: "2026-02-01",
    })
    expect(getPresetDateRange("this-week", now, tz)).toEqual({
      from: "2026-01-26",
      to: "2026-02-01",
    })
    expect(getPresetDateRange("last-week", now, tz)).toEqual({
      from: "2026-01-19",
      to: "2026-01-25",
    })
    expect(getPresetDateRange("this-month", now, tz)).toEqual({
      from: "2026-02-01",
      to: "2026-02-28",
    })
    expect(getPresetDateRange("last-month", now, tz)).toEqual({
      from: "2026-01-01",
      to: "2026-01-31",
    })
    expect(getPresetDateRange("this-quarter", now, tz)).toEqual({
      from: "2026-01-01",
      to: "2026-03-31",
    })
    expect(getPresetDateRange("last-quarter", now, tz)).toEqual({
      from: "2025-10-01",
      to: "2025-12-31",
    })
  })
})
