import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { AsyncComboboxDemo } from "./demo"

const item = getGalleryItem("async-combobox")

export const metadata: Metadata = { title: item.title }

export default function AsyncComboboxPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Mặc định, loading, rỗng, disabled, lỗi và dữ liệu dài"
        note="Chỉ gọi queryFn khi danh sách mở; debounce từ khoá bằng useDebouncedValue và huỷ request cũ bằng AbortSignal."
      >
        <AsyncComboboxDemo />
      </GallerySection>
    </GalleryPage>
  )
}
