import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { CountUpDemo } from "./demo"

const item = getGalleryItem("count-up")

export const metadata: Metadata = { title: item.title }

export default function CountUpPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Số chạy giữ ổn định bề rộng"
        note="Dùng motion value (useMotionValue + animate) bản miễn phí, không dùng AnimateNumber của Motion+. Trình đọc màn hình nhận thẳng giá trị cuối qua sr-only."
      >
        <CountUpDemo />
      </GallerySection>

      <GallerySection
        title="Hành vi khi bật Reduced Motion"
        note="Khi bật prefers-reduced-motion: reduce, CountUp bỏ qua hiệu ứng đếm và hiển thị ngay giá trị cuối cùng ngay lần render đầu tiên."
      />
    </GalleryPage>
  )
}
