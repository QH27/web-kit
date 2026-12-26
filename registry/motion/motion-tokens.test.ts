import { describe, expect, it } from "vitest"

import {
  motionCssVars,
  motionDuration,
  motionDurationMs,
  motionEase,
  motionTransition,
} from "@/registry/motion/motion-tokens"

describe("motion-tokens", () => {
  it("khớp chính xác bảng token trong docs/ARCHITECTURE.md", () => {
    expect(motionDurationMs).toEqual({ fast: 150, base: 250, slow: 400 })
    expect(motionDuration).toEqual({ fast: 0.15, base: 0.25, slow: 0.4 })
    expect(motionEase.easeOut).toEqual([0.22, 1, 0.36, 1])
    expect(motionEase.easeInOut).toEqual([0.65, 0, 0.35, 1])
    expect(motionCssVars).toEqual({
      fast: "var(--motion-fast)",
      base: "var(--motion-base)",
      slow: "var(--motion-slow)",
      easeOut: "var(--motion-ease-out)",
      easeInOut: "var(--motion-ease-in-out)",
    })
  })

  it("tạo preset transition từ token mà không lệch giá trị", () => {
    expect(motionTransition.fast).toEqual({
      duration: 0.15,
      ease: [0.22, 1, 0.36, 1],
    })
    expect(motionTransition.base).toEqual({
      duration: 0.25,
      ease: [0.22, 1, 0.36, 1],
    })
    expect(motionTransition.slow).toEqual({
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    })
    expect(motionTransition.layout).toEqual({
      duration: 0.25,
      ease: [0.65, 0, 0.35, 1],
    })
  })
})
