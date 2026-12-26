import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { SlugViDemo } from "./demo"

const item = getGalleryItem("slug-vi")

export const metadata: Metadata = { title: item.title }

export default function SlugViPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Thử tương tác"
        note="Nhập chuỗi tiếng Việt có dấu (bao gồm đ/Đ) và thử đổi separator hoặc maxLength."
      >
        <SlugViDemo />
      </GallerySection>
      <GallerySection
        title="Disabled, loading, lỗi, rỗng"
        note="Không áp dụng trạng thái UI (disabled, loading): đây là hàm thuần. Chuỗi rỗng hoặc chỉ chứa dấu câu trả về chuỗi rỗng; maxLength âm hoặc không nguyên ném RangeError."
      />
    </GalleryPage>
  )
}
