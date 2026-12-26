import { describe, expect, it } from "vitest"

import { formatFileSize } from "@/registry/lib/file-size"

describe("formatFileSize", () => {
  it("định dạng bytes nhỏ hơn ngưỡng đơn vị đầu tiên với 0 chữ số thập phân", () => {
    expect(formatFileSize(0)).toBe("0 B")
    expect(formatFileSize(512)).toBe("512 B")
    expect(formatFileSize(999, { base: 1000 })).toBe("999 B")
  })

  it("phân biệt hệ nhị phân 1024 (mặc định) và hệ thập phân SI 1000", () => {
    expect(formatFileSize(1024)).toBe("1 KB")
    expect(formatFileSize(1000, { base: 1000 })).toBe("1 KB")
    expect(formatFileSize(1500, { base: 1000 })).toBe("1,5 KB")
    expect(formatFileSize(1024, { base: 1000, decimals: 2 })).toBe("1,02 KB")
  })

  it("hỗ trợ chuẩn IEC (KiB, MiB, GiB, TiB, PiB) khi base là 1024", () => {
    expect(formatFileSize(1024, { standard: "iec" })).toBe("1 KiB")
    expect(formatFileSize(1572864, { standard: "iec" })).toBe("1,5 MiB")
    expect(formatFileSize(1024 ** 3, { standard: "iec" })).toBe("1 GiB")
    expect(formatFileSize(1024 ** 4, { standard: "iec" })).toBe("1 TiB")
    expect(formatFileSize(1024 ** 5, { standard: "iec" })).toBe("1 PiB")
  })

  it("định dạng MB, GB, TB và dấu thập phân theo locale", () => {
    expect(formatFileSize(1572864)).toBe("1,5 MB")
    expect(formatFileSize(1572864, { locale: "en-US" })).toBe("1.5 MB")
    expect(formatFileSize(1024 ** 3)).toBe("1 GB")
    expect(formatFileSize(1024 ** 4)).toBe("1 TB")
    expect(formatFileSize(1000 ** 3, { base: 1000 })).toBe("1 GB")
    expect(formatFileSize(1100, { decimals: 2 })).toBe("1,07 KB")
    expect(formatFileSize(1572864, { decimals: 0 })).toBe("2 MB")
  })

  it("ném RangeError khi bytes âm, NaN hoặc Infinity", () => {
    expect(() => formatFileSize(-1)).toThrow(RangeError)
    expect(() => formatFileSize(Number.NaN)).toThrow(RangeError)
    expect(() => formatFileSize(Number.POSITIVE_INFINITY)).toThrow(RangeError)
    expect(() => formatFileSize(Number.NEGATIVE_INFINITY)).toThrow(RangeError)
  })
})
