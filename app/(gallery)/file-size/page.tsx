import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { FileSizeDemo } from "./demo"

const item = getGalleryItem("file-size")

export const metadata: Metadata = { title: item.title }

export default function FileSizePage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Thử tương tác"
        note="Chuyển đổi giữa hệ nhị phân 1024 (KB hoặc chuẩn IEC KiB) và hệ thập phân SI 1000 để thấy rõ sự khác biệt trên cùng một số byte."
      >
        <FileSizeDemo />
      </GallerySection>
      <GallerySection
        title="Disabled, loading, lỗi, rỗng"
        note="Không áp dụng trạng thái UI (disabled, loading, rỗng): đây là hàm thuần. Giá trị 0 trả về 0 B; bytes âm, NaN hoặc Infinity sẽ ném RangeError."
      />
    </GalleryPage>
  )
}
