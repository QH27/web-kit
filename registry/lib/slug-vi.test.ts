import { describe, expect, it } from "vitest"

import { toSlugVi } from "@/registry/lib/slug-vi"

describe("toSlugVi", () => {
  it("chuyển đúng dấu tiếng Việt và chữ đ/Đ sang ASCII thường", () => {
    expect(toSlugVi("Đắk Lắk")).toBe("dak-lak")
    expect(toSlugVi("Thừa Thiên Huế")).toBe("thua-thien-hue")
    expect(toSlugVi("phở bò tái nạm")).toBe("pho-bo-tai-nam")
    expect(toSlugVi("ĐỒNG HỒ 24/7")).toBe("dong-ho-24-7")
    expect(toSlugVi("Quảng Ngãi - Nghệ An - Vũng Tàu")).toBe(
      "quang-ngai-nghe-an-vung-tau"
    )
  })

  it("gom nhiều khoảng trắng, dấu câu và bỏ dấu phân cách ở hai đầu", () => {
    expect(toSlugVi("  Xin   chào, Việt Nam!!! -- 2026  ")).toBe(
      "xin-chao-viet-nam-2026"
    )
    expect(toSlugVi("---Hà Nội---")).toBe("ha-noi")
    expect(toSlugVi("...")).toBe("")
    expect(toSlugVi("")).toBe("")
    expect(toSlugVi("   ")).toBe("")
  })

  it("hỗ trợ separator tuỳ chỉnh", () => {
    expect(toSlugVi("Thừa Thiên Huế", { separator: "_" })).toBe(
      "thua_thien_hue"
    )
    expect(toSlugVi("ĐỒNG HỒ 24/7", { separator: "" })).toBe("dongho247")
  })

  it("cắt độ dài theo maxLength và bỏ separator dư ở cuối", () => {
    expect(toSlugVi("Thừa Thiên Huế", { maxLength: 11 })).toBe("thua-thien")
    expect(toSlugVi("Thừa Thiên Huế", { maxLength: 10 })).toBe("thua-thien")
    expect(toSlugVi("Thừa Thiên Huế", { maxLength: 5 })).toBe("thua")
    expect(toSlugVi("Thừa Thiên Huế", { maxLength: 0 })).toBe("")
    expect(
      toSlugVi("Thừa Thiên Huế", { separator: "_", maxLength: 11 })
    ).toBe("thua_thien")
  })
})
