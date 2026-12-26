import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { AnimatedTabsDemo } from "./demo"

const item = getGalleryItem("animated-tabs")

export const metadata: Metadata = { title: item.title }

export default function AnimatedTabsPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Tab indicator trượt bằng layoutId"
        note="Tabs mặc định của shadcn (Base UI) chưa có thanh trượt indicator, nên ghép thêm motion.span với layoutId trong LayoutGroup và token easeInOut (250ms)."
      >
        <AnimatedTabsDemo />
      </GallerySection>

      <GallerySection
        title="Hành vi khi bật Reduced Motion"
        note="Khi bật prefers-reduced-motion: reduce, duration của thanh indicator đặt về 0s — tab đang chọn đổi nền/gạch chân ngay lập tức mà không trượt."
      />
    </GalleryPage>
  )
}
