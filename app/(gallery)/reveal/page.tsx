import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { RevealDemo } from "./demo"

const item = getGalleryItem("reveal")

export const metadata: Metadata = { title: item.title }

export default function RevealPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Fade đơn và Stagger theo nhóm"
        note="Dùng whileInView + viewport={{ once: true }} và stagger() từ motion."
      >
        <RevealDemo />
      </GallerySection>

      <GallerySection
        title="Hành vi khi bật Reduced Motion"
        note="Khi bật prefers-reduced-motion: reduce, toàn bộ độ lệch dịch chuyển x/y và trễ stagger bằng 0 — phần tử chỉ fade opacity nhẹ tại đúng vị trí tĩnh."
      />
    </GalleryPage>
  )
}
