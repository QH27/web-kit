import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import {
  MultiStepFormDisabledDemo,
  MultiStepFormInteractiveDemo,
  MultiStepFormLoadingDemo,
  MultiStepFormLongTextDemo,
} from "./demo"

const item = getGalleryItem("multi-step-form")

export const metadata: Metadata = { title: item.title }

export default function MultiStepFormPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Mặc định và giả lập lỗi 400 validation_failed"
        note="Mỗi bước có schema Zod 4 riêng và chỉ validate bước đang mở. Chọn kịch bản Lỗi 400 fieldErrors rồi đi tới bước 3 và bấm Hoàn tất để thấy form tự lùi về bước 1 kèm lỗi ngay dưới ô Email."
      >
        <MultiStepFormInteractiveDemo />
      </GallerySection>

      <GallerySection
        title="Đang tải (Loading)"
        note="Nút Hoàn tất hiển thị Spinner inline-start, giữ focus cho người dùng bàn phím (focusableWhenDisabled) và chặn bấm gửi trùng."
      >
        <MultiStepFormLoadingDemo />
      </GallerySection>

      <GallerySection
        title="Vô hiệu hoá (Disabled)"
        note="Khoá toàn bộ ô nhập, nút điều hướng và thanh bước."
      >
        <MultiStepFormDisabledDemo />
      </GallerySection>

      <GallerySection
        title="Dữ liệu dài và tiếng Việt có dấu"
        note="Tiêu đề bước dài tự cắt gọn có kiểm soát trên thanh tiến độ, không làm tràn ngang khung ở 375px."
      >
        <MultiStepFormLongTextDemo />
      </GallerySection>

      <GallerySection
        title="Trạng thái rỗng"
        note="Không áp dụng trạng thái rỗng: form nhiều bước luôn cần ít nhất 1 bước được khai báo trong prop steps (nếu truyền mảng rỗng, component trả về null)."
      />
    </GalleryPage>
  )
}
