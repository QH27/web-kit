import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest"

import { AnimatedTabs } from "@/registry/motion/animated-tabs"
import { Collapse } from "@/registry/motion/collapse"
import { Marquee } from "@/registry/motion/marquee"
import {
  PageTransition,
  TransitionLink,
} from "@/registry/motion/page-transition"
import {
  Reveal,
  RevealGroup,
  RevealItem,
} from "@/registry/motion/reveal"
import { SharedElement } from "@/registry/motion/shared-element"

let reducedMotionMock = false

vi.mock("motion/react", async () => {
  const actual = await vi.importActual<typeof import("motion/react")>(
    "motion/react"
  )
  return {
    ...actual,
    useReducedMotion: () => reducedMotionMock,
  }
})

beforeAll(() => {
  class StubIntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("IntersectionObserver", StubIntersectionObserver)
})

describe("Motion components", () => {
  beforeEach(() => {
    reducedMotionMock = false
  })

  it("Reveal và RevealGroup/RevealItem render nội dung gọn không lỗi với và không có reduced motion", () => {
    const { rerender } = render(
      <Reveal direction="up">
        <p>Khối xuất hiện</p>
      </Reveal>
    )
    expect(screen.getByText("Khối xuất hiện")).toBeTruthy()

    reducedMotionMock = true
    rerender(
      <RevealGroup>
        <RevealItem>Mục 1</RevealItem>
        <RevealItem>Mục 2</RevealItem>
      </RevealGroup>
    )
    expect(screen.getByText("Mục 1")).toBeTruthy()
    expect(screen.getByText("Mục 2")).toBeTruthy()
  })

  it("AnimatedTabs chuyển tab bằng shadcn Tabs và gắn indicator có data-slot riêng", () => {
    const onValueChange = vi.fn()
    render(
      <AnimatedTabs
        defaultValue="tong-quan"
        onValueChange={onValueChange}
        items={[
          {
            value: "tong-quan",
            label: "Tổng quan",
            content: <div>Nội dung tổng quan</div>,
          },
          {
            value: "chi-tiet",
            label: "Chi tiết",
            content: <div>Nội dung chi tiết</div>,
          },
        ]}
      />
    )

    expect(screen.getByText("Nội dung tổng quan")).toBeTruthy()
    expect(
      document.querySelector('[data-slot="animated-tabs-indicator"]')
    ).toBeTruthy()

    fireEvent.click(screen.getByRole("tab", { name: "Chi tiết" }))
    expect(onValueChange).toHaveBeenCalledWith("chi-tiet")
    expect(screen.getByText("Nội dung chi tiết")).toBeTruthy()
  })

  it("Collapse mở và đóng nội dung theo prop open (kể cả khi bật reduced motion)", async () => {
    reducedMotionMock = true
    const { rerender } = render(
      <Collapse open={false}>
        <p>Nội dung ẩn</p>
      </Collapse>
    )
    expect(screen.queryByText("Nội dung ẩn")).toBeNull()

    rerender(
      <Collapse open>
        <p>Nội dung ẩn</p>
      </Collapse>
    )
    expect(screen.getByText("Nội dung ẩn")).toBeTruthy()

    rerender(
      <Collapse open={false}>
        <p>Nội dung ẩn</p>
      </Collapse>
    )
    await waitFor(() => {
      expect(screen.queryByText("Nội dung ẩn")).toBeNull()
    })
  })

  it("Marquee dùng CSS class wk-marquee-track, nhân đôi bản sao aria-hidden và bật pauseOnHover mặc định", () => {
    const { container } = render(
      <Marquee ariaLabel="Đối tác tiêu biểu">
        <span>Đối tác A</span>
        <span>Đối tác B</span>
      </Marquee>
    )

    const region = screen.getByRole("region", { name: "Đối tác tiêu biểu" })
    expect(region.getAttribute("data-marquee-pause")).toBe("true")
    expect(container.querySelector(".wk-marquee-track")).toBeTruthy()

    const clone = container.querySelector(".wk-marquee-clone")
    expect(clone).toBeTruthy()
    expect(clone?.getAttribute("aria-hidden")).toBe("true")
  })

  it("PageTransition, TransitionLink và SharedElement bọc React ViewTransition hợp lệ", () => {
    render(
      <PageTransition>
        <div>
          <SharedElement name="demo-card-1">
            <span>Thẻ chia sẻ</span>
          </SharedElement>
          <TransitionLink href="/page-transition/chi-tiet" direction="forward">
            Xem chi tiết
          </TransitionLink>
        </div>
      </PageTransition>
    )

    expect(screen.getByText("Thẻ chia sẻ")).toBeTruthy()
    const link = screen.getByRole("link", { name: "Xem chi tiết" })
    expect(link.getAttribute("href")).toBe("/page-transition/chi-tiet")
  })
})
