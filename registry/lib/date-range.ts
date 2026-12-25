export type DateRange = {
  /** Ngày bắt đầu dạng `YYYY-MM-DD`, có tính ngày này. */
  from: string
  /** Ngày kết thúc dạng `YYYY-MM-DD`, có tính ngày này. */
  to: string
}

export type DateRangePreset =
  | "today"
  | "this-week"
  | "last-week"
  | "this-month"
  | "last-month"
  | "this-quarter"
  | "last-quarter"

type DateParts = { year: number; month: number; day: number }

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/

function pad2(value: number) {
  return String(value).padStart(2, "0")
}

function pad4(value: number) {
  return String(value).padStart(4, "0")
}

function formatParts({ year, month, day }: DateParts): string {
  return `${pad4(year)}-${pad2(month)}-${pad2(day)}`
}

function daysInMonth(year: number, month: number): number {
  // Ngày 0 của tháng kế tiếp chính là ngày cuối tháng hiện tại.
  return new Date(Date.UTC(year, month, 0)).getUTCDate()
}

/** Parse và kiểm tra nghiêm ngặt chuỗi ngày `YYYY-MM-DD` (không dùng `new Date("YYYY-MM-DD")` theo giờ máy). */
export function parseIsoDate(date: string): DateParts {
  const match = ISO_DATE.exec(date)
  if (!match) {
    throw new RangeError(`Ngày phải có dạng YYYY-MM-DD, nhận được: "${date}"`)
  }
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])

  if (month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) {
    throw new RangeError(`Ngày lịch không tồn tại: "${date}"`)
  }
  return { year, month, day }
}

/** Đổi thời điểm UTC (ISO 8601 hoặc `Date`) sang chuỗi ngày `YYYY-MM-DD` theo múi giờ IANA. */
export function toIsoDateInTimeZone(
  instant: Date | string,
  timeZone: string
): string {
  const date = instant instanceof Date ? instant : new Date(instant)
  if (Number.isNaN(date.getTime())) {
    throw new RangeError(`Thời điểm không hợp lệ: "${String(instant)}"`)
  }

  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date)

  const year = parts.find((p) => p.type === "year")?.value
  const month = parts.find((p) => p.type === "month")?.value
  const day = parts.find((p) => p.type === "day")?.value
  if (!year || !month || !day) {
    throw new RangeError(`Không thể định dạng ngày ở múi giờ "${timeZone}"`)
  }
  return `${year}-${month}-${day}`
}

/** Cộng hoặc trừ số ngày nguyên trên chuỗi `YYYY-MM-DD`. */
export function addDays(date: string, days: number): string {
  if (!Number.isSafeInteger(days)) {
    throw new RangeError(`Số ngày phải là số nguyên, nhận được: ${String(days)}`)
  }
  const { year, month, day } = parseIsoDate(date)
  const next = new Date(Date.UTC(year, month - 1, day + days))
  return formatParts({
    year: next.getUTCFullYear(),
    month: next.getUTCMonth() + 1,
    day: next.getUTCDate(),
  })
}

/** Cộng hoặc trừ số tháng nguyên; nếu vượt ngày cuối tháng đích thì kẹp về ngày cuối tháng đó. */
export function addMonths(date: string, months: number): string {
  if (!Number.isSafeInteger(months)) {
    throw new RangeError(
      `Số tháng phải là số nguyên, nhận được: ${String(months)}`
    )
  }
  const { year, month, day } = parseIsoDate(date)
  const totalMonths = year * 12 + (month - 1) + months
  const targetYear = Math.floor(totalMonths / 12)
  const targetMonth = ((totalMonths % 12) + 12) % 12 + 1
  const clampedDay = Math.min(day, daysInMonth(targetYear, targetMonth))
  return formatParts({ year: targetYear, month: targetMonth, day: clampedDay })
}

export function getDayRange(date: string): DateRange {
  parseIsoDate(date)
  return { from: date, to: date }
}

/** Khoảng tuần bắt đầu từ Thứ Hai đến Chủ Nhật chứa `date`. */
export function getWeekRange(date: string): DateRange {
  const { year, month, day } = parseIsoDate(date)
  // getUTCDay(): 0 = Chủ Nhật .. 6 = Thứ Bảy -> đổi về 0 = Thứ Hai .. 6 = Chủ Nhật.
  const utcDay = new Date(Date.UTC(year, month - 1, day)).getUTCDay()
  const offsetFromMonday = (utcDay + 6) % 7
  const from = addDays(date, -offsetFromMonday)
  const to = addDays(from, 6)
  return { from, to }
}

export function getMonthRange(date: string): DateRange {
  const { year, month } = parseIsoDate(date)
  return {
    from: formatParts({ year, month, day: 1 }),
    to: formatParts({ year, month, day: daysInMonth(year, month) }),
  }
}

/** Khoảng quý Q1 (1–3), Q2 (4–6), Q3 (7–9), Q4 (10–12) chứa `date`. */
export function getQuarterRange(date: string): DateRange {
  const { year, month } = parseIsoDate(date)
  const startMonth = Math.floor((month - 1) / 3) * 3 + 1
  const endMonth = startMonth + 2
  return {
    from: formatParts({ year, month: startMonth, day: 1 }),
    to: formatParts({
      year,
      month: endMonth,
      day: daysInMonth(year, endMonth),
    }),
  }
}

/** Tính khoảng ngày theo mẫu dựng sẵn, neo theo `now` tại múi giờ IANA `timeZone`. */
export function getPresetDateRange(
  preset: DateRangePreset,
  now: Date | string,
  timeZone: string
): DateRange {
  const today = toIsoDateInTimeZone(now, timeZone)
  switch (preset) {
    case "today":
      return getDayRange(today)
    case "this-week":
      return getWeekRange(today)
    case "last-week":
      return getWeekRange(addDays(today, -7))
    case "this-month":
      return getMonthRange(today)
    case "last-month":
      return getMonthRange(addMonths(getMonthRange(today).from, -1))
    case "this-quarter":
      return getQuarterRange(today)
    case "last-quarter":
      return getQuarterRange(addMonths(getQuarterRange(today).from, -3))
  }
}
