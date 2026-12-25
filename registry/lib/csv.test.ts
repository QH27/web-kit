import { describe, expect, it } from "vitest"

import { toCsv } from "@/registry/lib/csv"

describe("toCsv", () => {
  it("xuất CSV có BOM UTF-8 mặc định và giữ nguyên tiếng Việt có dấu", () => {
    const csv = toCsv(
      [{ name: "Nguyễn Văn Đức", total: 150000, active: true }],
      [
        { header: "Họ tên", value: (r) => r.name },
        { header: "Tổng tiền", value: (r) => r.total },
        { header: "Hoạt động", value: (r) => r.active },
      ]
    )

    expect(csv.startsWith("\uFEFF")).toBe(true)
    expect(csv).toBe(
      "\uFEFFHọ tên,Tổng tiền,Hoạt động\r\nNguyễn Văn Đức,150000,true"
    )
  })

  it("escape dấu phẩy, ngoặc kép và xuống dòng trong cả header lẫn ô dữ liệu", () => {
    const csv = toCsv(
      [
        {
          note: 'Đơn "VIP", giao gấp\nTầng 3',
          empty: null as string | null,
          undef: undefined as string | undefined,
        },
      ],
      [
        { header: 'Ghi chú, "chi tiết"', value: (r) => r.note },
        { header: "Null", value: (r) => r.empty },
        { header: "Undefined", value: (r) => r.undef },
      ],
      { bom: false }
    )

    expect(csv).toBe(
      '"Ghi chú, ""chi tiết""",Null,Undefined\r\n"Đơn ""VIP"", giao gấp\nTầng 3",,'
    )
  })

  it("trả dòng tiêu đề khi danh sách dòng rỗng", () => {
    const csv = toCsv([], [{ header: "ID", value: () => "" }], { bom: false })
    expect(csv).toBe("ID")
  })

  it("ném RangeError khi không có cột nào", () => {
    expect(() => toCsv([], [])).toThrow(RangeError)
  })
})
