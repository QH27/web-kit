import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import {
  THEME_PRESETS,
  ThemePresetPicker,
  buildThemeCssBlock,
} from "@/registry/ui/theme-preset-picker"

afterEach(() => {
  document.getElementById("wk-theme-preset-override")?.remove()
  vi.restoreAllMocks()
})

describe("ThemePresetPicker", () => {
  it("sinh đúng khối CSS :root và .dark từ bộ màu và bán kính bo góc", () => {
    const ocean = THEME_PRESETS.find((preset) => preset.id === "ocean")
    expect(ocean).toBeTruthy()
    const css = buildThemeCssBlock(ocean!, "0.875rem")

    expect(css).toContain(":root {")
    expect(css).toContain("--primary: oklch(0.45 0.16 250);")
    expect(css).toContain("--radius: 0.875rem;")
    expect(css).toContain(".dark {")
    expect(css).toContain("--primary: oklch(0.76 0.13 245);")
  })

  it("áp dụng thẻ style ghi đè khi chọn preset và sao chép CSS vào clipboard", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    })

    render(<ThemePresetPicker />)

    fireEvent.click(screen.getByRole("radio", { name: "Ngọc Lục Bảo" }))
    fireEvent.click(screen.getByRole("radio", { name: /Lớn \(0\.875rem\)/ }))

    const styleTag = document.getElementById("wk-theme-preset-override")
    expect(styleTag?.textContent).toContain("--primary: oklch(0.44 0.13 160);")
    expect(styleTag?.textContent).toContain("--radius: 0.875rem;")

    fireEvent.click(screen.getByRole("button", { name: "Copy CSS" }))
    await waitFor(() => {
      expect(writeText).toHaveBeenCalledTimes(1)
    })
    expect(writeText.mock.calls[0]?.[0]).toContain("oklch(0.44 0.13 160)")

    // Khôi phục mặc định gỡ thẻ style ghi đè
    fireEvent.click(screen.getByRole("button", { name: /Khôi phục mặc định/ }))
    expect(document.getElementById("wk-theme-preset-override")).toBeNull()
  })
})
