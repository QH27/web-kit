"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"

type AppSidebarProps = {
  /** Tên ứng dụng, là link về trang chủ. */
  title: string
  groups: { label: string; items: { title: string; href: string }[] }[]
}

/** Thanh bên gồm các nhóm link. Đặt trong `SidebarProvider`. */
export function AppSidebar({ title, groups }: AppSidebarProps) {
  const pathname = usePathname()
  const { setOpenMobile } = useSidebar()

  // Layout giữ nguyên khi chuyển trang, nên ngăn kéo trên điện thoại không tự đóng.
  function closeDrawer() {
    setOpenMobile(false)
  }

  return (
    <Sidebar>
      <nav aria-label={title} className="flex min-h-0 flex-1 flex-col">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                className="font-heading font-semibold"
                render={<Link href="/" onClick={closeDrawer} />}
              >
                <span>{title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          {groups.map((group) => (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu aria-label={group.label}>
                  {group.items.map((item) => (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        isActive={item.href === pathname}
                        aria-current={item.href === pathname ? "page" : undefined}
                        render={<Link href={item.href} onClick={closeDrawer} />}
                      >
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>
      </nav>
    </Sidebar>
  )
}
