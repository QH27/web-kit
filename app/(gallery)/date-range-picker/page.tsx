import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { DateRangePickerDemo } from "./demo"

const item = getGalleryItem("date-range-picker")

export const metadata: Metadata = { title: item.title }

export default function DateRangePickerPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Mặc định, rỗng, disabled và lỗi"
        note="Lịch bắt đầu từ Thứ Hai, tính các mẫu tuần/tháng/quý theo múi giờ Asia/Ho_Chi_Minh và trả chuỗi YYYY-MM-DD."
      >
        <DateRangePickerDemo />
      </GallerySection>
      <GallerySection
        title="Loading"
        note="Không áp dụng: chọn khoảng ngày hoàn toàn cục bộ, không gọi API."
      />
    </GalleryPage>
  )
}
