import type { Metadata } from "next"

import { formatMoney, parseMoney } from "@/registry/lib/money"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"

const item = getGalleryItem("money")

export const metadata: Metadata = { title: item.title }

const formatCases = [
  {
    label: "VND thông thường",
    input: '{ amount: 150000, currency: "VND" }, "vi-VN"',
    output: formatMoney({ amount: 150000, currency: "VND" }, "vi-VN"),
  },
  {
    label: "VND bằng 0",
    input: '{ amount: 0, currency: "VND" }, "vi-VN"',
    output: formatMoney({ amount: 0, currency: "VND" }, "vi-VN"),
  },
  {
    label: "VND số âm",
    input: '{ amount: -250000, currency: "VND" }, "vi-VN"',
    output: formatMoney({ amount: -250000, currency: "VND" }, "vi-VN"),
  },
  {
    label: "USD theo cent",
    input: '{ amount: 1999, currency: "USD" }, "en-US"',
    output: formatMoney({ amount: 1999, currency: "USD" }, "en-US"),
  },
  {
    label: "Số rất lớn (MAX_SAFE_INTEGER)",
    input: '{ amount: 9007199254740991, currency: "USD" }, "en-US"',
    output: formatMoney(
      { amount: 9007199254740991, currency: "USD" },
      "en-US"
    ),
  },
]

const parseCases = [
  {
    label: "VND có dấu chấm và ký hiệu",
    input: '"150.000 ₫", "VND", "vi-VN"',
    output: JSON.stringify(parseMoney("150.000 ₫", "VND", "vi-VN")),
  },
  {
    label: "USD không lệch số thực",
    input: '"$19.99", "USD", "en-US"',
    output: JSON.stringify(parseMoney("$19.99", "USD", "en-US")),
  },
  {
    label: "USD nhập kiểu dấu phẩy thập phân",
    input: '"1.234,56", "USD", "vi-VN"',
    output: JSON.stringify(parseMoney("1.234,56", "USD", "vi-VN")),
  },
  {
    label: "Input sai (VND có số lẻ)",
    input: '"150,5", "VND", "vi-VN"',
    output: (() => {
      try {
        return JSON.stringify(parseMoney("150,5", "VND", "vi-VN"))
      } catch (error) {
        return error instanceof Error ? `Ném ${error.name}: ${error.message}` : "Lỗi"
      }
    })(),
  },
]

export default function MoneyPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="formatMoney"
        note="Nhận { amount, currency } với amount là số nguyên theo đơn vị nhỏ nhất và locale truyền rõ."
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-muted-foreground">
                <th className="py-2 pr-4 font-medium">Ca</th>
                <th className="py-2 pr-4 font-medium">Input</th>
                <th className="py-2 font-medium">Output</th>
              </tr>
            </thead>
            <tbody>
              {formatCases.map((row) => (
                <tr key={row.label} className="border-b last:border-b-0">
                  <td className="py-2 pr-4">{row.label}</td>
                  <td className="py-2 pr-4 font-mono text-xs">{row.input}</td>
                  <td className="py-2 font-mono text-xs">{row.output}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GallerySection>
      <GallerySection
        title="parseMoney và ca lỗi"
        note="Parse bằng xử lý chuỗi, không qua số thực. Input không hợp lệ ném RangeError."
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-muted-foreground">
                <th className="py-2 pr-4 font-medium">Ca</th>
                <th className="py-2 pr-4 font-medium">Input</th>
                <th className="py-2 font-medium">Output</th>
              </tr>
            </thead>
            <tbody>
              {parseCases.map((row) => (
                <tr key={row.label} className="border-b last:border-b-0">
                  <td className="py-2 pr-4">{row.label}</td>
                  <td className="py-2 pr-4 font-mono text-xs">{row.input}</td>
                  <td className="py-2 font-mono text-xs">{row.output}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GallerySection>
      <GallerySection
        title="Disabled, loading, rỗng"
        note="Không áp dụng: đây là hàm thuần không có giao diện tương tác."
      />
    </GalleryPage>
  )
}
