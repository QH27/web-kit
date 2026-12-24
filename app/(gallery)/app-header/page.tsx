import type { Metadata } from "next"

import { AppHeader } from "@/registry/blocks/app-shell/app-header"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"

const item = getGalleryItem("app-header")

export const metadata: Metadata = { title: item.title }

const home = { title: "Trang chủ", href: "/" }
const orders = { title: "Đơn hàng", href: "/app-header" }

export default function AppHeaderPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Mặc định"
        note="Đây cũng là thanh trên của gallery. Nút bên trái đóng mở thanh bên của chính trang này. Màn hình hẹp hơn 768 px chỉ hiện tên trang đang xem."
      >
        <AppHeader
          breadcrumbs={[home, orders, { title: "DH-1024", href: "/app-header/1024" }]}
        />
      </GallerySection>
      <GallerySection
        title="Trang chủ"
        note="Chỉ có một mục thì mục đó là trang đang xem, không phải link."
      >
        <AppHeader breadcrumbs={[home]} />
      </GallerySection>
      <GallerySection
        title="Tên dài"
        note="Tên trang đang xem bị cắt bằng dấu ba chấm, các mục cha giữ nguyên."
      >
        <AppHeader
          breadcrumbs={[
            home,
            orders,
            {
              title:
                "Đơn hàng thiết bị văn phòng quý IV cho chi nhánh Buôn Ma Thuột và các văn phòng đại diện khu vực Tây Nguyên",
              href: "/app-header/1025",
            },
          ]}
        />
      </GallerySection>
      <GallerySection
        title="Disabled, loading, lỗi, rỗng"
        note="Không áp dụng: thanh trên chỉ hiện dữ liệu truyền vào qua props, không gọi API."
      />
    </GalleryPage>
  )
}
