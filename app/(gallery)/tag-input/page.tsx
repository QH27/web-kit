import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { TagInputDemo } from "./demo"

const item = getGalleryItem("tag-input")

export const metadata: Metadata = { title: item.title }

export default function TagInputPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Mặc định, giới hạn, rỗng, disabled, lỗi và dữ liệu dài"
        note="Nhấn Enter hoặc gõ dấu phẩy để thêm thẻ, dán nhiều thẻ cách nhau bằng dấu phẩy, nhấn Backspace khi ô trống để xoá thẻ cuối."
      >
        <TagInputDemo />
      </GallerySection>
      <GallerySection
        title="Loading"
        note="Không áp dụng: nhập thẻ cục bộ, không gọi API. Cần tìm kiếm từ API dùng Async Combobox."
      />
    </GalleryPage>
  )
}
