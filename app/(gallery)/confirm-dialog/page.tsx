import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { ConfirmDialogDemo } from "./demo"

const item = getGalleryItem("confirm-dialog")

export const metadata: Metadata = { title: item.title }

export default function ConfirmDialogPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Mặc định, nguy hiểm và nội dung dài"
        note="Bọc vùng dùng bằng ConfirmDialogProvider rồi gọi await confirm({ title }). Bấm Esc hoặc Huỷ đều trả false và trả focus về nút mở."
      >
        <ConfirmDialogDemo />
      </GallerySection>
      <GallerySection
        title="Disabled, loading, lỗi, rỗng"
        note="Không áp dụng: hộp thoại chỉ thu câu trả lời true/false. Sau khi nhận true, nơi gọi tự quản lý trạng thái loading và lỗi của thao tác."
      />
    </GalleryPage>
  )
}
