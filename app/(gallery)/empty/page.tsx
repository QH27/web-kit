import type { Metadata } from "next"
import { FolderIcon, SearchIcon, UsersIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"

const item = getGalleryItem("empty")

export const metadata: Metadata = { title: item.title }

export default function EmptyPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Mặc định"
        note="Chưa có dữ liệu: nói vì sao trống và đưa ra việc làm tiếp theo."
      >
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FolderIcon aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>Chưa có dự án nào</EmptyTitle>
            <EmptyDescription>
              Tạo dự án đầu tiên để bắt đầu giao việc cho nhóm.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent className="flex-row justify-center gap-2">
            <Button>Tạo dự án</Button>
            <Button variant="outline">Nhập từ CSV</Button>
          </EmptyContent>
        </Empty>
      </GallerySection>
      <GallerySection
        title="Không tìm thấy kết quả"
        note="Nhắc lại từ khoá để người dùng thấy mình đã gõ gì."
      >
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchIcon aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>Không có kết quả cho “hoá đơn tháng 13”</EmptyTitle>
            <EmptyDescription>
              Thử từ khoá ngắn hơn hoặc bỏ bớt bộ lọc.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </GallerySection>
      <GallerySection title="Dữ liệu dài">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <UsersIcon aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>
              Chưa có nhân viên nào của chi nhánh Buôn Ma Thuột được phân quyền
              duyệt đơn mua thiết bị văn phòng
            </EmptyTitle>
            <EmptyDescription>
              Quản trị viên của chi nhánh cần thêm ít nhất một người duyệt trước
              ngày 31/12/2026, nếu không các đơn mua mới sẽ nằm ở trạng thái chờ
              và không được chuyển sang bộ phận kế toán.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </GallerySection>
      <GallerySection
        title="Disabled, loading, lỗi"
        note="Không áp dụng: lúc chờ dùng Skeleton, tải lỗi dùng Error State."
      />
    </GalleryPage>
  )
}
