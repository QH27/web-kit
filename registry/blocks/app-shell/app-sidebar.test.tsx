import { render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/registry/blocks/app-shell/app-sidebar"

vi.mock("next/navigation", () => ({ usePathname: () => "/don-hang" }))

beforeEach(() => {
  // jsdom không có matchMedia. Màn hình rộng thì `matches` là false.
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
  }))
})

afterEach(() => vi.unstubAllGlobals())

it("chỉ đánh dấu mục trùng đường dẫn, không đánh dấu mục cùng tiền tố", () => {
  render(
    <SidebarProvider>
      <AppSidebar
        title="Cửa hàng"
        groups={[
          {
            label: "Bán hàng",
            items: [
              { title: "Đơn hàng", href: "/don-hang" },
              { title: "Đơn nháp", href: "/don-hang/nhap" },
              { title: "Tổng quan", href: "/" },
            ],
          },
        ]}
      />
    </SidebarProvider>
  )

  const current = screen
    .getAllByRole("link")
    .filter((link) => link.getAttribute("aria-current") === "page")
  expect(current.map((link) => link.textContent)).toEqual(["Đơn hàng"])
})
