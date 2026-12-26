import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { MotionTokensDemo } from "./demo"

const item = getGalleryItem("motion-tokens")

export const metadata: Metadata = { title: item.title }

export default function MotionTokensPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Trực quan thời lượng & đường cong easing"
        note="Mọi chuyển động dùng chung nguồn token: fast (150ms), base (250ms), slow (400ms), easeOut cubic-bezier(0.22, 1, 0.36, 1) và easeInOut cubic-bezier(0.65, 0, 0.35, 1)."
      >
        <MotionTokensDemo />
      </GallerySection>

      <GallerySection
        title="Hành vi khi bật Reduced Motion"
        note="Ứng dụng bọc <MotionConfig reducedMotion='user'> trong app/providers.tsx: khi bật prefers-reduced-motion: reduce, chuyển động transform/scale bị tắt và chỉ giữ fade opacity nhẹ; CSS ViewTransition và Marquee cũng dừng tương ứng."
      />
    </GalleryPage>
  )
}
