/**
 * Token thời lượng và easing dùng chung cho mọi chuyển động trong `web-kit`.
 * Sửa giá trị ở đây phải sửa đồng bộ các biến `--motion-*` trong `app/globals.css`.
 */

export const motionDurationMs = {
  /** 150 ms — hover, focus, đổi màu. */
  fast: 150,
  /** 250 ms — vào/ra, mở/đóng. */
  base: 250,
  /** 400 ms — chuyển trang, layout lớn. */
  slow: 400,
} as const

/** Thời lượng tính theo giây cho thư viện `motion`. */
export const motionDuration = {
  fast: motionDurationMs.fast / 1000,
  base: motionDurationMs.base / 1000,
  slow: motionDurationMs.slow / 1000,
} as const

export const motionEase = {
  /** Phần tử đi vào (`cubic-bezier(0.22, 1, 0.36, 1)`). */
  easeOut: [0.22, 1, 0.36, 1] as const,
  /** Phần tử đổi chỗ (`cubic-bezier(0.65, 0, 0.35, 1)`). */
  easeInOut: [0.65, 0, 0.35, 1] as const,
} as const

/** Khoảng giãn nhịp (giây) cho hiệu ứng stagger. */
export const motionStagger = {
  tight: 0.03,
  base: 0.06,
  relaxed: 0.1,
} as const

/** Tham chiếu biến CSS tương ứng trong `app/globals.css`. */
export const motionCssVars = {
  fast: "var(--motion-fast)",
  base: "var(--motion-base)",
  slow: "var(--motion-slow)",
  easeOut: "var(--motion-ease-out)",
  easeInOut: "var(--motion-ease-in-out)",
} as const

/** Bộ transition định sẵn cho `motion`, tránh viết số trực tiếp. */
export const motionTransition = {
  fast: {
    duration: motionDuration.fast,
    ease: motionEase.easeOut,
  },
  base: {
    duration: motionDuration.base,
    ease: motionEase.easeOut,
  },
  slow: {
    duration: motionDuration.slow,
    ease: motionEase.easeOut,
  },
  layout: {
    duration: motionDuration.base,
    ease: motionEase.easeInOut,
  },
} as const
