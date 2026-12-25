import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { PhoneInputVnDemo } from "./demo"

const item = getGalleryItem("phone-input-vn")

export const metadata: Metadata = { title: item.title }

export default function PhoneInputVnPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Mặc định, E.164, disabled và lỗi"
        note="Thử nhập dạng 0912345678, +84 912 345 678 hoặc 84912345678 rồi blur để tự định dạng."
      >
        <PhoneInputVnDemo />
      </GallerySection>
      <GallerySection
        title="Loading, rỗng"
        note="Không áp dụng loading vì kiểm tra cục bộ bằng registry/lib/phone-vn.ts; rỗng hiện placeholder 0912 345 678."
      />
    </GalleryPage>
  )
}
