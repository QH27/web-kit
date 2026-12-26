import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { TextRevealDemo } from "./demo"

const item = getGalleryItem("text-reveal")

export const metadata: Metadata = { title: item.title }

export default function TextRevealPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Hiện chữ theo từ và theo ký tự"
        note="Tự tách bằng Intl.Segmenter('vi', { granularity: 'grapheme' }) thay vì Motion+ splitText; trình đọc màn hình đọc một câu liên tục qua sr-only."
      >
        <TextRevealDemo />
      </GallerySection>

      <GallerySection
        title="Hành vi khi bật Reduced Motion"
        note="Khi bật prefers-reduced-motion: reduce, chữ không tách mảnh và không trượt lên — cả câu hiện thẳng với fade opacity nhanh (150ms)."
      />
    </GalleryPage>
  )
}
