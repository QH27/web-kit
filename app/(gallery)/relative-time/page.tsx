import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { RelativeTimeDemo } from "./demo"

const item = getGalleryItem("relative-time")

export const metadata: Metadata = { title: item.title }

export default function RelativeTimePage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Thử tương tác"
        note="Chọn mốc thời gian quá khứ/tương lai hoặc nhập chuỗi ISO để xem kết quả từ Intl.RelativeTimeFormat theo locale, numeric và style."
      >
        <RelativeTimeDemo />
      </GallerySection>
      <GallerySection
        title="Disabled, loading, lỗi, rỗng"
        note="Không áp dụng trạng thái UI (disabled, loading, rỗng): đây là hàm thuần. Chuỗi ngày không hợp lệ, chuỗi rỗng, Invalid Date hoặc NaN ở input/now sẽ ném RangeError."
      />
    </GalleryPage>
  )
}
