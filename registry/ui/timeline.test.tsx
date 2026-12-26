import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  Timeline,
  TimelineDescription,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from "@/registry/ui/timeline"

describe("Timeline", () => {
  it("render danh sách mốc thời gian ngữ nghĩa với đúng trạng thái active/completed/destructive", () => {
    const { container } = render(
      <Timeline aria-label="Lịch sử đơn hàng">
        <TimelineItem status="completed">
          <TimelineTitle>Đã tạo đơn hàng</TimelineTitle>
          <TimelineTime dateTime="2026-12-25T08:00:00.000Z">
            25/12/2026 15:00
          </TimelineTime>
          <TimelineDescription>Khách đặt trực tuyến.</TimelineDescription>
        </TimelineItem>
        <TimelineItem status="active">
          <TimelineTitle>Đang giao hàng</TimelineTitle>
          <TimelineTime>Hôm nay</TimelineTime>
        </TimelineItem>
        <TimelineItem status="destructive">
          <TimelineTitle>Giao thất bại lần 1</TimelineTitle>
          <TimelineDescription>Không liên lạc được người nhận.</TimelineDescription>
        </TimelineItem>
      </Timeline>
    )

    const list = screen.getByRole("list", { name: "Lịch sử đơn hàng" })
    expect(list.tagName).toBe("OL")
    expect(screen.getAllByRole("listitem").length).toBe(3)
    expect(screen.getByText("Đã tạo đơn hàng")).toBeTruthy()
    expect(screen.getByText("Đang giao hàng")).toBeTruthy()
    expect(screen.getByText("Giao thất bại lần 1")).toBeTruthy()
    expect(container.querySelector('[data-status="active"]')).toBeTruthy()
    expect(container.querySelector('[data-status="destructive"]')).toBeTruthy()
  })
})
