import type { Metadata } from "next"

import {
  addMonths,
  getMonthRange,
  getPresetDateRange,
  getQuarterRange,
  getWeekRange,
  toIsoDateInTimeZone,
} from "@/registry/lib/date-range"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"

const item = getGalleryItem("date-range")

export const metadata: Metadata = { title: item.title }

const edgeCases = [
  {
    label: "23:30 UTC sang ngày hôm sau ở Asia/Ho_Chi_Minh",
    input: 'toIsoDateInTimeZone("2026-01-31T23:30:00Z", "Asia/Ho_Chi_Minh")',
    output: toIsoDateInTimeZone("2026-01-31T23:30:00Z", "Asia/Ho_Chi_Minh"),
  },
  {
    label: "Cuối tháng 31/01 + 1 tháng (năm thường)",
    input: 'addMonths("2026-01-31", 1)',
    output: addMonths("2026-01-31", 1),
  },
  {
    label: "Tháng 2 năm nhuận 2024",
    input: 'getMonthRange("2024-02-10")',
    output: JSON.stringify(getMonthRange("2024-02-10")),
  },
  {
    label: "Tháng 2 năm không nhuận 2100",
    input: 'getMonthRange("2100-02-10")',
    output: JSON.stringify(getMonthRange("2100-02-10")),
  },
  {
    label: "Tuần bắt đầu Thứ Hai vắt qua 2 năm (Chủ nhật thuộc tuần trước)",
    input: 'getWeekRange("2026-01-04")',
    output: JSON.stringify(getWeekRange("2026-01-04")),
  },
  {
    label: "Quý 2",
    input: 'getQuarterRange("2026-05-01")',
    output: JSON.stringify(getQuarterRange("2026-05-01")),
  },
  {
    label: "Mẫu tuần trước tại 2026-01-31T23:30:00Z (VN)",
    input: 'getPresetDateRange("last-week", "2026-01-31T23:30:00Z", "Asia/Ho_Chi_Minh")',
    output: JSON.stringify(
      getPresetDateRange("last-week", "2026-01-31T23:30:00Z", "Asia/Ho_Chi_Minh")
    ),
  },
]

export default function DateRangePage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Các ca tiêu biểu và ca biên"
        note="Nhận rõ thời điểm now và múi giờ IANA. Tuần bắt đầu từ Thứ Hai, khoảng ngày tính cả hai đầu."
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-muted-foreground">
                <th className="py-2 pr-4 font-medium">Ca</th>
                <th className="py-2 pr-4 font-medium">Lời gọi</th>
                <th className="py-2 font-medium">Output</th>
              </tr>
            </thead>
            <tbody>
              {edgeCases.map((row) => (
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
        title="Disabled, loading, lỗi, rỗng"
        note="Không áp dụng trạng thái UI: đây là hàm thuần. Ngày không hợp lệ (ví dụ 2100-02-29) ném RangeError."
      />
    </GalleryPage>
  )
}
