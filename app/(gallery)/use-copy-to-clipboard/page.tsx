import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { CopyToClipboardDemo } from "./demo"

const item = getGalleryItem("use-copy-to-clipboard")

export const metadata: Metadata = { title: item.title }

export default function UseCopyToClipboardPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Thử tương tác"
        note="Gọi navigator.clipboard.writeText, tự đặt lại copied sau 2000 ms và ném lại lỗi để component gọi tự hiển thị thông báo."
      >
        <CopyToClipboardDemo />
      </GallerySection>
      <GallerySection
        title="Disabled, loading, lỗi, rỗng"
        note="Không áp dụng disabled, loading hay rỗng: hook luôn nhận chuỗi bất kỳ và trả về { copied, copy, reset }. Khi thiếu Clipboard API hoặc người dùng từ chối quyền, copied đặt về false và lỗi được ném ra (xem nút Thử lỗi Clipboard ở trên)."
      />
    </GalleryPage>
  )
}
