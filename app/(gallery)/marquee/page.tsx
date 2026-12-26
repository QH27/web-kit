import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { MarqueeDemo } from "./demo"

const item = getGalleryItem("marquee")

export const metadata: Metadata = { title: item.title }

export default function MarqueePage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Dải chạy ngang bằng CSS keyframes"
        note="Chỉ animate transform translate3d (0 CLS), không dùng Motion+ Ticker và không tải thêm JavaScript animation."
      >
        <MarqueeDemo />
      </GallerySection>

      <GallerySection
        title="Hành vi khi bật Reduced Motion"
        note="Khi bật prefers-reduced-motion: reduce, animation dừng hẳn (animation: none), bản sao nhân đôi được ẩn đi để tránh lặp nội dung và vùng chứa cho phép cuộn ngang thủ công nếu cần."
      />
    </GalleryPage>
  )
}
