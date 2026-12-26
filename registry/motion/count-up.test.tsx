import { render, screen } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { CountUp, formatCountUpValue } from "@/registry/motion/count-up"

let reducedMotionMock = false

vi.mock("motion/react", async () => {
  const actual = await vi.importActual<typeof import("motion/react")>(
    "motion/react"
  )
  return {
    ...actual,
    useReducedMotion: () => reducedMotionMock,
    useInView: () => true,
  }
})

describe("formatCountUpValue", () => {
  it("định dạng số nguyên và thập phân theo locale vi-VN kèm prefix/suffix", () => {
    expect(formatCountUpValue(1250000)).toBe("1.250.000")
    expect(
      formatCountUpValue(98.6, { decimals: 1, suffix: "%", locale: "vi-VN" })
    ).toBe("98,6%")
    expect(
      formatCountUpValue(450, {
        prefix: "+",
        suffix: " đơn",
        locale: "vi-VN",
      })
    ).toBe("+450 đơn")
  })

  it("ưu tiên formatter tuỳ biến khi được truyền vào", () => {
    expect(
      formatCountUpValue(150000, {
        formatter: (value) => `${Math.round(value)} đ`,
      })
    ).toBe("150000 đ")
  })
})

describe("CountUp", () => {
  beforeEach(() => {
    reducedMotionMock = false
  })

  it("hiện ngay số cuối khi bật prefers-reduced-motion", () => {
    reducedMotionMock = true
    render(<CountUp from={0} to={1250} suffix="+" />)

    // Cả giá trị hiển thị lẫn phần giữ chỗ chống CLS đều hiện số cuối ngay lập tức
    const matches = screen.getAllByText("1.250+")
    expect(matches.length).toBeGreaterThanOrEqual(1)
    expect(screen.queryByText("0+")).toBeNull()
  })

  it("giữ chỗ kích thước số cuối bằng tabular-nums để không nhảy layout (0 CLS)", () => {
    reducedMotionMock = false
    const { container } = render(<CountUp from={0} to={99999} />)

    const wrapper = container.firstElementChild
    expect(wrapper?.className).toContain("tabular-nums")
    // Phần tử invisible giữ bề rộng cuối cùng
    const placeholder = container.querySelector(".invisible")
    expect(placeholder?.textContent).toBe("99.999")
  })
})
