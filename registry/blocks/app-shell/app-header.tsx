import { Fragment } from "react"
import Link from "next/link"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { ModeToggle } from "@/registry/ui/mode-toggle"

type AppHeaderProps = {
  /** Từ ngoài vào trong. Mục cuối là trang đang xem. */
  breadcrumbs: { title: string; href: string }[]
}

/** Thanh trên của ứng dụng. Đặt trong `SidebarProvider`. */
export function AppHeader({ breadcrumbs }: AppHeaderProps) {
  const parents = breadcrumbs.slice(0, -1)
  const current = breadcrumbs.at(-1)

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
      <SidebarTrigger aria-label="Đóng hoặc mở thanh bên" />
      <Separator
        orientation="vertical"
        className="data-vertical:h-4 data-vertical:self-auto"
      />
      <Breadcrumb aria-label="Đường dẫn trang" className="min-w-0 flex-1">
        <BreadcrumbList className="flex-nowrap">
          {/* Màn hình hẹp chỉ đủ chỗ cho tên trang đang xem. */}
          {parents.map((parent) => (
            <Fragment key={parent.href}>
              <BreadcrumbItem className="hidden shrink-0 md:inline-flex">
                <BreadcrumbLink render={<Link href={parent.href} />}>
                  {parent.title}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
            </Fragment>
          ))}
          {current && (
            <BreadcrumbItem className="min-w-0">
              <BreadcrumbPage className="truncate">
                {current.title}
              </BreadcrumbPage>
            </BreadcrumbItem>
          )}
        </BreadcrumbList>
      </Breadcrumb>
      <ModeToggle />
    </header>
  )
}
