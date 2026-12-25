import { Suspense } from "react"
import type { Metadata } from "next"

import { Skeleton } from "@/components/ui/skeleton"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { SearchStateDemo } from "./demo"

const item = getGalleryItem("use-search-state")

export const metadata: Metadata = { title: item.title }

export default function UseSearchStatePage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Thử tương tác với URL"
        note="Thay đổi bộ lọc sẽ cập nhật query string trên thanh địa chỉ bằng router.replace (không cuộn trang). Thử sửa tay ?page=abc trên URL để thấy Zod tự rơi về giá trị catch."
      >
        <Suspense fallback={<Skeleton className="h-32 w-full" />}>
          <SearchStateDemo />
        </Suspense>
      </GallerySection>
      <GallerySection
        title="Disabled, loading, lỗi, rỗng"
        note="Không áp dụng trạng thái UI: đây là hook đồng bộ URL. Cần bọc component dùng hook này trong <Suspense> khi trang được prerender tĩnh."
      />
    </GalleryPage>
  )
}
