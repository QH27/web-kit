export type SharedDemoCard = {
  id: string
  code: string
  title: string
  summary: string
  detail: string
  accentClass: string
}

export const SHARED_DEMO_CARDS: readonly SharedDemoCard[] = [
  {
    id: "don-hang",
    code: "MOD-01",
    title: "Quản lý đơn hàng",
    summary: "Theo dõi trạng thái thanh toán, vận chuyển và đối soát tự động.",
    detail:
      "Thẻ này chia sẻ cùng view-transition-name giữa trang danh sách và trang chi tiết, giúp người dùng giữ định hướng không gian khi đi sâu vào bản ghi.",
    accentClass: "bg-primary/15 text-primary border-primary/25",
  },
  {
    id: "khach-hang",
    code: "MOD-02",
    title: "Hồ sơ khách hàng",
    summary: "Lịch sử giao dịch, gắn thẻ phân nhóm và xuất báo cáo CSV tiếng Việt.",
    detail:
      "Tên phần tử được gắn duy nhất theo id (shared-route-card-khach-hang) để chỉ có đúng một phần tử cùng tên được mount ở mỗi thời điểm.",
    accentClass: "bg-secondary text-secondary-foreground border-border",
  },
  {
    id: "bao-cao",
    code: "MOD-03",
    title: "Báo cáo doanh thu",
    summary: "Tổng hợp theo tuần, tháng, quý chuẩn múi giờ Asia/Ho_Chi_Minh.",
    detail:
      "Tiêu đề dùng variant='text' (wk-vt-text-morph) để tránh hiện tượng bóng mờ raster khi cỡ chữ phóng to giữa hai trang.",
    accentClass: "bg-accent text-accent-foreground border-border",
  },
] as const

export function getSharedDemoCard(id: string): SharedDemoCard | undefined {
  return SHARED_DEMO_CARDS.find((card) => card.id === id)
}
