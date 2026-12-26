import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { CollapseDemo } from "./demo"

const item = getGalleryItem("collapse")

export const metadata: Metadata = { title: item.title }

export default function CollapsePage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Mở/đóng theo chiều cao tự động"
        note="Dùng motion AnimatePresence với height: 'auto' (ngoại lệ có ghi rõ trong docs/ARCHITECTURE.md). Accordion và Collapsible gốc của shadcn vẫn giữ nguyên animation CSS có sẵn."
      >
        <CollapseDemo />
      </GallerySection>

      <GallerySection
        title="Hành vi khi bật Reduced Motion"
        note="Khi bật prefers-reduced-motion: reduce, thời lượng chuyển động đặt về 0s — nội dung mở ra hoặc thu gọn ngay lập tức mà không co giãn chiều cao."
      />
    </GalleryPage>
  )
}
