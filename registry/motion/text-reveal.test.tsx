import { render, screen } from "@testing-library/react"
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest"

import {
  TextReveal,
  splitTextTokens,
} from "@/registry/motion/text-reveal"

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

describe("splitTextTokens", () => {
  it("tách theo từ giữ nguyên dấu tiếng Việt", () => {
    expect(splitTextTokens("Xin chào Việt Nam", "word")).toEqual([
      "Xin",
      "chào",
      "Việt",
      "Nam",
    ])
    expect(splitTextTokens("   ", "word")).toEqual([])
  })

  it("tách theo ký tự bằng Intl.Segmenter giữ nguyên cụm dấu tiếng Việt", () => {
    const tokens = splitTextTokens("Việt", "char")
    expect(tokens).toEqual(["V", "i", "ệ", "t"])
  })
})

describe("TextReveal", () => {
  beforeEach(() => {
    reducedMotionMock = false
  })

  it("giữ nguyên câu đầy đủ cho trình đọc màn hình (sr-only) và gắn aria-hidden cho các mảnh animation", () => {
    const { container } = render(
      <TextReveal text="Thư viện chuyển động mượt mà" by="word" />
    )

    const srOnly = container.querySelector(".sr-only")
    expect(srOnly?.textContent).toBe("Thư viện chuyển động mượt mà")

    const visualTrack = container.querySelector('[aria-hidden="true"]')
    expect(visualTrack).toBeTruthy()
    expect(visualTrack?.textContent).toContain("Thư")
    expect(visualTrack?.textContent).toContain("mà")
  })

  it("hiện thẳng câu hoàn chỉnh khi bật prefers-reduced-motion", () => {
    reducedMotionMock = true
    render(<TextReveal text="Tiếng Việt có dấu" by="char" />)

    expect(screen.getByText("Tiếng Việt có dấu")).toBeTruthy()
  })
})
