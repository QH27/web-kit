import type { Metadata } from "next"
import {
  CheckIcon,
  CircleAlertIcon,
  PackageIcon,
  TruckIcon,
} from "lucide-react"

import {
  Timeline,
  TimelineDescription,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from "@/registry/ui/timeline"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"

const item = getGalleryItem("timeline")

export const metadata: Metadata = { title: item.title }

export default function TimelinePage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Mặc định — Tiến trình đơn hàng (đủ trạng thái)"
        note="Chỉ dùng token màu semantic (primary, muted, destructive, border) nên tự thích ứng chế độ sáng và tối."
      >
        <Timeline aria-label="Tiến trình giao hàng">
          <TimelineItem status="completed" icon={<CheckIcon />}>
            <TimelineTitle>Đã xác nhận thanh toán</TimelineTitle>
            <TimelineTime dateTime="2026-12-25T08:15:00.000Z">
              25/12/2026 · 15:15
            </TimelineTime>
            <TimelineDescription>
              Đơn hàng DH-2026-019 đã được thanh toán qua chuyển khoản ngân hàng.
            </TimelineDescription>
          </TimelineItem>

          <TimelineItem status="completed" icon={<PackageIcon />}>
            <TimelineTitle>Đã đóng gói tại kho TP. Hồ Chí Minh</TimelineTitle>
            <TimelineTime dateTime="2026-12-25T10:40:00.000Z">
              25/12/2026 · 17:40
            </TimelineTime>
            <TimelineDescription>
              Kiện hàng đã bàn giao đơn vị vận chuyển nhanh.
            </TimelineDescription>
          </TimelineItem>

          <TimelineItem status="active" icon={<TruckIcon />}>
            <TimelineTitle>Đang trên đường giao đến người nhận</TimelineTitle>
            <TimelineTime dateTime="2026-12-26T02:00:00.000Z">
              26/12/2026 · 09:00
            </TimelineTime>
            <TimelineDescription>
              Tài xế dự kiến giao trong khung giờ 09:30 – 11:30.
            </TimelineDescription>
          </TimelineItem>

          <TimelineItem status="destructive" icon={<CircleAlertIcon />}>
            <TimelineTitle>Cảnh báo địa chỉ giao chưa đầy đủ</TimelineTitle>
            <TimelineTime dateTime="2026-12-26T02:20:00.000Z">
              26/12/2026 · 09:20
            </TimelineTime>
            <TimelineDescription>
              Cần xác nhận lại số tầng toà nhà với khách hàng Nguyễn Thị Minh Anh.
            </TimelineDescription>
          </TimelineItem>

          <TimelineItem status="default">
            <TimelineTitle>Hoàn tất &amp; xuất hoá đơn VAT</TimelineTitle>
            <TimelineDescription>
              Chờ người nhận xác nhận đã nhận đủ kiện hàng.
            </TimelineDescription>
          </TimelineItem>
        </Timeline>
      </GallerySection>

      <GallerySection
        title="Dữ liệu tiếng Việt dài"
        note="Tiêu đề và mô tả dài tự xuống dòng trong cột nội dung mà không phá hàng dọc ở 375px."
      >
        <Timeline aria-label="Nhật ký kiểm duyệt dài">
          <TimelineItem status="active">
            <TimelineTitle>
              Phê duyệt hồ sơ triển khai hệ thống hoạch định nguồn lực doanh nghiệp khu vực Đồng bằng Sông Cửu Long
            </TimelineTitle>
            <TimelineTime>26/12/2026 · 10:05</TimelineTime>
            <TimelineDescription>
              Đã đối chiếu toàn bộ chứng từ pháp lý, phụ lục hợp đồng điện tử và lịch đào tạo nhân sự vận hành tại 12 chi nhánh trực thuộc.
            </TimelineDescription>
          </TimelineItem>
        </Timeline>
      </GallerySection>

      <GallerySection
        title="Disabled, loading, lỗi, rỗng"
        note="Timeline là component hiển thị danh sách tĩnh (không nhận tương tác nhập liệu). Khi tải dữ liệu hãy ghép Skeleton; khi lỗi ghép ErrorState; khi chưa có sự kiện ghép Empty của shadcn."
      />
    </GalleryPage>
  )
}
