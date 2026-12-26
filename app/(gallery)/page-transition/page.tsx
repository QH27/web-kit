import type { Metadata } from "next"

import { PageTransition } from "@/registry/motion/page-transition"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { PageTransitionDemo } from "./demo"

const item = getGalleryItem("page-transition")

export const metadata: Metadata = { title: item.title }

export default function PageTransitionPage() {
  return (
    <PageTransition>
      <GalleryPage item={item}>
        <GallerySection
          title="Chuyển trang có hướng với React <ViewTransition>"
          note="Boundary <PageTransition> đặt trực tiếp trong từng page (không đặt trong layout). Bấm nút mở trang chi tiết để xem hiệu ứng trượt nav-forward / nav-back thật giữa hai route Next.js, hoặc bấm Chạy lại để xem fade tại chỗ."
        >
          <PageTransitionDemo />
        </GallerySection>

        <GallerySection
          title="Hành vi khi bật Reduced Motion"
          note="Khối @media (prefers-reduced-motion: reduce) trong app/globals.css đặt animation-duration và animation-delay của mọi ::view-transition-* về 0s — đổi trang tức thì không trượt."
        />
      </GalleryPage>
    </PageTransition>
  )
}
