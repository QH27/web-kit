import type { Metadata } from "next"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { ButtonLoadingDemo } from "./demo"

const item = getGalleryItem("button-loading")

export const metadata: Metadata = { title: item.title }

export default function ButtonLoadingPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Mặc định và đang chờ (loading)"
        note="Không tạo component LoadingButton riêng: ghép trực tiếp Button + Spinner data-icon='inline-start' + disabled + focusableWhenDisabled để không rơi focus bàn phím."
      >
        <ButtonLoadingDemo />
      </GallerySection>
      <GallerySection title="Disabled và nội dung dài">
        <div className="flex flex-wrap items-center gap-3">
          <Button type="button" disabled>
            Không thể bấm
          </Button>
          <Button
            type="button"
            variant="secondary"
            disabled
            focusableWhenDisabled
            className="max-w-full aria-disabled:pointer-events-none aria-disabled:opacity-50"
          >
            <Spinner data-icon="inline-start" aria-hidden="true" />
            <span className="truncate">
              Đang xuất báo cáo doanh thu quý IV toàn bộ chi nhánh miền Trung
            </span>
          </Button>
        </div>
      </GallerySection>
      <GallerySection
        title="Lỗi, rỗng"
        note="Không áp dụng: lỗi của thao tác hiện bằng FieldError, Alert, Toast hoặc ErrorState; nút luôn phải có nhãn."
      />
    </GalleryPage>
  )
}
