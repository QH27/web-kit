import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { DebouncedValueDemo } from "./demo"

const item = getGalleryItem("use-debounced-value")

export const metadata: Metadata = { title: item.title }

export default function UseDebouncedValuePage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Thử tương tác"
        note="Giá trị sau debounce chỉ đổi khi ngừng gõ đủ 400 ms; bộ đếm tự dọn khi unmount."
      >
        <DebouncedValueDemo />
      </GallerySection>
      <GallerySection
        title="Disabled, loading, lỗi, rỗng"
        note="Không áp dụng trạng thái UI: đây là hook thuần. Truyền delayMs âm hoặc NaN sẽ ném RangeError."
      />
    </GalleryPage>
  )
}
