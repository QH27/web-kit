import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { CurrencyInputDemo } from "./demo"

const item = getGalleryItem("currency-input")

export const metadata: Metadata = { title: item.title }

export default function CurrencyInputPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Mặc định, số lớn, disabled, lỗi và rỗng"
        note="Giá trị ra luôn là { amount, currency } (hoặc null khi xoá trắng). Rời ô nhập sẽ tự định dạng theo locale."
      >
        <CurrencyInputDemo />
      </GallerySection>
      <GallerySection
        title="Loading"
        note="Không áp dụng: ô nhập xử lý cục bộ bằng registry/lib/money.ts, không gọi API."
      />
    </GalleryPage>
  )
}
