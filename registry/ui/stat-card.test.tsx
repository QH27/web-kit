import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { StatCard } from "@/registry/ui/stat-card"

describe("StatCard", () => {
  it("định dạng giá trị tiền tệ qua registry/lib/money.ts và hiện badge xu hướng", () => {
    render(
      <StatCard
        title="Doanh thu tháng này"
        value={{ amount: 12500000, currency: "VND" }}
        trend={{ label: "+14,2%", direction: "up" }}
        description="So với cùng kỳ tháng trước"
      />
    )

    expect(screen.getByText("Doanh thu tháng này")).toBeTruthy()
    // Intl vi-VN VND có thể dùng dấu cách không ngắt nên kiểm tra theo số đã định dạng
    expect(screen.getByText(/12\.500\.000/)).toBeTruthy()
    expect(screen.getByText("+14,2%")).toBeTruthy()
    expect(screen.getByText("So với cùng kỳ tháng trước")).toBeTruthy()
  })

  it("hỗ trợ giá trị USD, chuỗi thường và trạng thái loading bằng Skeleton", () => {
    const { rerender } = render(
      <StatCard
        title="Doanh thu USD"
        value={{ amount: 19995, currency: "USD" }}
        locale="en-US"
        trend={{ label: "-3.1%", direction: "down" }}
      />
    )
    expect(screen.getByText("$199.95")).toBeTruthy()
    expect(screen.getByText("-3.1%")).toBeTruthy()

    rerender(
      <StatCard
        title="Đơn chờ duyệt"
        value="42 đơn"
        isLoading
      />
    )
    expect(document.querySelectorAll('[data-slot="skeleton"]').length).toBeGreaterThan(0)
    expect(screen.queryByText("42 đơn")).toBeNull()
  })
})
