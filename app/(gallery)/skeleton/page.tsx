import type { Metadata } from "next"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { LoadDemo } from "./demo"

const item = getGalleryItem("skeleton")

export const metadata: Metadata = { title: item.title }

export default function SkeletonPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Mặc định"
        note="Khung có kích thước bằng nội dung thật để trang không bị xô khi dữ liệu về."
      >
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </GallerySection>
      <GallerySection title="Thẻ">
        <Card className="w-full max-w-xs">
          <CardHeader>
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </CardHeader>
          <CardContent>
            <Skeleton className="aspect-video w-full" />
          </CardContent>
        </Card>
      </GallerySection>
      <GallerySection
        title="Loading rồi có dữ liệu"
        note="Vùng đang tải có aria-busy để trình đọc màn hình biết nội dung chưa sẵn sàng."
      >
        <LoadDemo />
      </GallerySection>
      <GallerySection
        title="Disabled, lỗi, rỗng"
        note="Không áp dụng: Skeleton chỉ dùng lúc chờ. Tải lỗi thì thay bằng Error State, không có dữ liệu thì thay bằng Empty."
      />
    </GalleryPage>
  )
}
