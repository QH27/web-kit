import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { CountdownDemo } from "./demo"

const item = getGalleryItem("use-countdown")

export const metadata: Metadata = { title: item.title }

export default function UseCountdownPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Thử tương tác"
        note="Bấm một mốc để bắt đầu đếm ngược. Mỗi tick tính lại từ targetMs - Date.now() nên không trôi giờ khi tab nền ngủ đông; khi chạm 0 sẽ dừng interval và gọi onComplete một lần."
      >
        <CountdownDemo />
      </GallerySection>
      <GallerySection
        title="Disabled, loading, lỗi, rỗng"
        note="Không áp dụng trạng thái UI (disabled, loading): đây là hook thuần. Khi targetTime là null hoặc mốc quá khứ, hook trả về isFinished: true và mọi số đếm bằng 0; intervalMs <= 0 ném RangeError."
      />
    </GalleryPage>
  )
}
