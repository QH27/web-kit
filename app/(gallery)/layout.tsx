import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/registry/blocks/app-shell/app-sidebar"

import { GalleryHeader } from "./gallery-header"
import { examplePages, galleryGroups } from "./gallery-items"

const groups = [...galleryGroups, examplePages].map((group) => ({
  label: group.label,
  items: group.items.map(({ title, href }) => ({ title, href })),
}))

export default function GalleryLayout({ children }: LayoutProps<"/">) {
  return (
    <SidebarProvider>
      <a
        href="#noi-dung"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:ring-3 focus:ring-ring"
      >
        Tới nội dung chính
      </a>
      <AppSidebar title="web-kit" groups={groups} />
      <SidebarInset className="min-w-0">
        <GalleryHeader items={groups.flatMap((group) => group.items)} />
        <div
          id="noi-dung"
          tabIndex={-1}
          className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 outline-none md:px-6"
        >
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
