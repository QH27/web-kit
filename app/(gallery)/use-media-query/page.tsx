import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { MediaQueryDemo } from "./demo"

const item = getGalleryItem("use-media-query")

export const metadata: Metadata = { title: item.title }

export default function UseMediaQueryPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Thử tương tác"
        note="Dùng useSyncExternalStore lắng nghe sự kiện change của window.matchMedia(query), tự huỷ đăng ký khi đổi query hoặc unmount."
      >
        <MediaQueryDemo />
      </GallerySection>
      <GallerySection
        title="Disabled, loading, lỗi, rỗng"
        note="Không áp dụng trạng thái UI (disabled, loading, lỗi, rỗng): đây là hook thuần. Trên server hoặc môi trường thiếu window.matchMedia, hook trả về tham số serverSnapshot (mặc định false)."
      />
    </GalleryPage>
  )
}
