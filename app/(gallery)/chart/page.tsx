import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import {
  AreaChartDemo,
  BarChartDemo,
  LineChartDemo,
  PieChartDemo,
} from "./demo"

const item = getGalleryItem("chart")

export const metadata: Metadata = { title: item.title }

export default function ChartPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Biểu đồ đường (Line)"
        note="Dùng biến màu --chart-1, --chart-2 của shadcn; tự đổi màu theo theme sáng/tối."
      >
        <LineChartDemo />
      </GallerySection>

      <GallerySection
        title="Biểu đồ cột (Bar)"
        note="So sánh doanh thu và số lượng đơn hàng theo từng tháng."
      >
        <BarChartDemo />
      </GallerySection>

      <GallerySection
        title="Biểu đồ miền (Area)"
        note="Thể hiện xu hướng tăng trưởng tích luỹ với vùng tô trong suốt."
      >
        <AreaChartDemo />
      </GallerySection>

      <GallerySection
        title="Biểu đồ tròn (Pie / Donut)"
        note="Phân bổ tỷ trọng kênh bán hàng kèm chú giải và tooltip tiếng Việt."
      >
        <PieChartDemo />
      </GallerySection>

      <GallerySection
        title="Disabled, loading, lỗi, rỗng"
        note="Chart là thành phần vẽ từ Recharts. Khi tải dữ liệu hiển thị Skeleton cùng tỷ lệ aspect-video để giữ 0 CLS; khi lỗi/rỗng thay thế bằng ErrorState hoặc Empty."
      />
    </GalleryPage>
  )
}
