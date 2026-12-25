export type CsvCellValue = string | number | boolean | null | undefined

export type CsvColumn<Row> = {
  header: string
  value: (row: Row) => CsvCellValue
}

export type CsvOptions = {
  /** Thêm BOM UTF-8 đầu chuỗi để Excel mở đúng tiếng Việt có dấu. Mặc định `true`. */
  bom?: boolean
}

function escapeCsvCell(raw: CsvCellValue): string {
  if (raw === null || raw === undefined) return ""
  const text = String(raw)
  if (/[",\n\r]/.test(text)) {
    return `"${text.replaceAll('"', '""')}"`
  }
  return text
}

/** Chuyển danh sách đối tượng thành chuỗi CSV chuẩn RFC 4180, mặc định có BOM UTF-8. */
export function toCsv<Row>(
  rows: readonly Row[],
  columns: readonly CsvColumn<Row>[],
  options?: CsvOptions
): string {
  if (columns.length === 0) {
    throw new RangeError("toCsv cần ít nhất 1 cột")
  }

  const lines: string[] = [
    columns.map((column) => escapeCsvCell(column.header)).join(","),
  ]

  for (const row of rows) {
    lines.push(columns.map((column) => escapeCsvCell(column.value(row))).join(","))
  }

  const prefix = options?.bom === false ? "" : "\uFEFF"
  return `${prefix}${lines.join("\r\n")}`
}
