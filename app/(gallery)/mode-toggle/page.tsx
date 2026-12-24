import type { Metadata } from "next"

import { ModeToggle } from "@/registry/ui/mode-toggle"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"

const item = getGalleryItem("mode-toggle")

export const metadata: Metadata = { title: item.title }

export default function ModeTogglePage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Mặc định"
        note="Menu đánh dấu lựa chọn hiện tại. Trình duyệt nhớ lựa chọn này và giữ nguyên khi tải lại trang."
      >
        <ModeToggle />
      </GallerySection>
      <GallerySection
        title="Disabled, loading, lỗi, rỗng"
        note="Không áp dụng: nút đổi giao diện ngay trong trình duyệt, không gọi API và không hiện dữ liệu."
      />
    </GalleryPage>
  )
}
