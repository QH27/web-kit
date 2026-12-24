import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { ActionDemo, LongDemo, PromiseDemo, TypeDemo } from "./demo"

const item = getGalleryItem("toast")

export const metadata: Metadata = { title: item.title }

export default function ToastPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Mặc định và các loại"
        note="Gọi toast.add() ở bất kỳ đâu phía client. <Toaster /> đã nằm trong app/providers.tsx. F6 đưa focus tới vùng thông báo."
      >
        <TypeDemo />
      </GallerySection>
      <GallerySection
        title="Loading"
        note="toast.promise() dùng một thông báo cho cả ba bước: đang chạy, xong, lỗi."
      >
        <PromiseDemo />
      </GallerySection>
      <GallerySection
        title="Có nút hành động"
        note="Truyền props của nút qua actionProps."
      >
        <ActionDemo />
      </GallerySection>
      <GallerySection title="Dữ liệu dài">
        <LongDemo />
      </GallerySection>
      <GallerySection
        title="Disabled, rỗng"
        note="Không áp dụng: thông báo chỉ hiện khi có nội dung."
      />
    </GalleryPage>
  )
}
