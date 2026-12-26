import { Suspense } from "react"
import type { Metadata } from "next"

import { Skeleton } from "@/components/ui/skeleton"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import {
  DataTableDisabledLongDemo,
  DataTableEmptyDemo,
  DataTableErrorDemo,
  DataTableInteractiveDemo,
  DataTableLoadingDemo,
} from "./demo"

const item = getGalleryItem("data-table")

export const metadata: Metadata = { title: item.title }

export default function DataTablePage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Mặc định (Đồng bộ URL, sort, filter, chọn nhiều, ẩn cột, xuất CSV)"
        note="Dữ liệu mô phỏng cục bộ theo API contract offset (?page, ?pageSize tối đa 100, ?sort=-createdAt,name và từng bộ lọc một query param). Component dùng useSearchState nên được bọc trong <Suspense>."
      >
        <Suspense fallback={<Skeleton className="h-96 w-full" />}>
          <DataTableInteractiveDemo />
        </Suspense>
      </GallerySection>

      <GallerySection
        title="Đang tải (Loading)"
        note="Giữ nguyên khung tiêu đề cột và hiển thị Skeleton theo số dòng dự kiến."
      >
        <DataTableLoadingDemo />
      </GallerySection>

      <GallerySection
        title="Rỗng (Empty)"
        note="Dùng Empty của shadcn khi danh sách trả về 0 bản ghi."
      >
        <DataTableEmptyDemo />
      </GallerySection>

      <GallerySection
        title="Lỗi (Error)"
        note="Tái sử dụng ErrorState để hiện message, mã yêu cầu và nút Thử lại."
      >
        <DataTableErrorDemo />
      </GallerySection>

      <GallerySection
        title="Vô hiệu hoá (Disabled) và dữ liệu tiếng Việt dài"
        note="Khung bảng tự cuộn ngang gọn trong thẻ chứa khi màn hình hẹp 375px; checkbox và phân trang được khoá."
      >
        <DataTableDisabledLongDemo />
      </GallerySection>
    </GalleryPage>
  )
}
