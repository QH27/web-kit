"use client"

import { usePathname } from "next/navigation"

import { AppHeader } from "@/registry/blocks/app-shell/app-header"

type Crumb = { title: string; href: string }

const home: Crumb = { title: "web-kit", href: "/" }

/** Layout không biết đang ở trang nào, nên breadcrumb phải dựng ở client. */
export function GalleryHeader({ items }: { items: Crumb[] }) {
  const pathname = usePathname()
  const current = items.find((item) => item.href === pathname)
  if (current) {
    return <AppHeader breadcrumbs={[home, current]} />
  }

  const parent = items.find(
    (item) => item.href !== "/" && pathname.startsWith(`${item.href}/`)
  )
  return (
    <AppHeader
      breadcrumbs={
        parent ? [home, parent, { title: "Chi tiết", href: pathname }] : [home]
      }
    />
  )
}
