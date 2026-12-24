import type { Metadata } from "next"

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/registry/blocks/app-shell/app-sidebar"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"

const item = getGalleryItem("app-sidebar")

export const metadata: Metadata = { title: item.title }

export default function AppSidebarPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Mặc định"
        note="Đây cũng là thanh bên của gallery. Mục trùng với URL hiện tại được đánh dấu. Ctrl+B hoặc nút bấm để đóng mở. Màn hình hẹp hơn 768 px thì thành ngăn kéo và tự đóng khi chọn một mục."
      >
        <SidebarFrame
          title="Cửa hàng"
          groups={[
            {
              label: "Bán hàng",
              items: [
                { title: "App Sidebar", href: "/app-sidebar" },
                { title: "App Header", href: "/app-header" },
              ],
            },
            {
              label: "Hệ thống",
              items: [{ title: "Trang chủ gallery", href: "/" }],
            },
          ]}
        />
      </GallerySection>
      <GallerySection title="Rỗng" note="Không có nhóm nào thì chỉ còn tên ứng dụng.">
        <SidebarFrame title="Kho hàng" groups={[]} />
      </GallerySection>
      <GallerySection title="Tên dài" note="Tên mục bị cắt bằng dấu ba chấm.">
        <SidebarFrame
          title="Kế toán"
          groups={[
            {
              label: "Báo cáo",
              items: [
                {
                  title: "Doanh thu quý IV theo chi nhánh và nhóm sản phẩm",
                  href: "/app-sidebar",
                },
              ],
            },
          ]}
        />
      </GallerySection>
      <GallerySection
        title="Disabled, loading, lỗi"
        note="Không áp dụng: danh sách link đi vào qua props, thanh bên không gọi API."
      />
    </GalleryPage>
  )
}

/** Sidebar của shadcn dùng `position: fixed`. `contain-layout` giữ nó nằm trong khung thử. */
function SidebarFrame(props: React.ComponentProps<typeof AppSidebar>) {
  return (
    <div className="h-72 overflow-hidden rounded-lg border contain-layout">
      <SidebarProvider className="h-full min-h-0">
        <AppSidebar {...props} />
        <div className="flex-1 bg-background p-2">
          <SidebarTrigger aria-label={`Đóng hoặc mở thanh bên ${props.title}`} />
        </div>
      </SidebarProvider>
    </div>
  )
}
