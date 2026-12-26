import type { Metadata } from "next"
import {
  CreditCardIcon,
  ShoppingBagIcon,
  UsersIcon,
  WalletIcon,
} from "lucide-react"

import { StatCard } from "@/registry/ui/stat-card"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"

const item = getGalleryItem("stat-card")

export const metadata: Metadata = { title: item.title }

export default function StatCardPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Mặc định — Tiền tệ (money.ts) & chỉ số vận hành"
        note="Truyền đối tượng { amount, currency } để tự định dạng bằng registry/lib/money.ts, số căn cột gọn bằng tabular-nums."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <StatCard
            title="Doanh thu tháng 12"
            value={{ amount: 428_500_000, currency: "VND" }}
            trend={{ label: "+18,4%", direction: "up" }}
            description="So với tháng 11/2026"
            icon={<WalletIcon />}
          />
          <StatCard
            title="Doanh thu quốc tế"
            value={{ amount: 1842500, currency: "USD" }}
            locale="en-US"
            trend={{ label: "+6.2%", direction: "up" }}
            description="Thanh toán qua cổng thẻ quốc tế"
            icon={<CreditCardIcon />}
          />
          <StatCard
            title="Tỷ lệ huỷ đơn"
            value="2,4%"
            trend={{ label: "-0,8%", direction: "down" }}
            description="Cần kiểm tra nhóm giao hàng liên tỉnh"
            icon={<ShoppingBagIcon />}
          />
          <StatCard
            title="Khách hàng hoạt động"
            value={3420}
            trend={{ label: "0,0%", direction: "neutral" }}
            description="Ổn định trong 7 ngày gần nhất"
            icon={<UsersIcon />}
            footer="Cập nhật lúc 09:30 (Asia/Ho_Chi_Minh)"
          />
        </div>
      </GallerySection>

      <GallerySection
        title="Đang tải (Loading)"
        note="Hiển thị khung Skeleton bên trong Card giữ nguyên bố cục thẻ."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <StatCard title="Doanh thu hôm nay" value={0} isLoading />
          <StatCard title="Đơn chờ xử lý" value={0} isLoading />
        </div>
      </GallerySection>

      <GallerySection
        title="Dữ liệu dài & tiếng Việt có dấu"
        note="Giá trị lớn và mô tả dài tự co giãn sạch ở 375px."
      >
        <StatCard
          title="Tổng giá trị giải ngân quý IV khu vực phía Nam"
          value={{ amount: 12_850_750_000, currency: "VND" }}
          trend={{ label: "+24,5% so với quý III", direction: "up" }}
          description="Bao gồm toàn bộ hợp đồng doanh nghiệp và kênh bán lẻ đã đối soát thành công."
        />
      </GallerySection>

      <GallerySection
        title="Disabled, lỗi, rỗng"
        note="Thẻ chỉ số chỉ hiển thị dữ liệu đọc; trạng thái lỗi hoặc rỗng xử lý ở cấp lưới dashboard bằng ErrorState hoặc Empty."
      />
    </GalleryPage>
  )
}
