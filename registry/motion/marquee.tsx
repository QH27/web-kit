import type { CSSProperties, ReactNode } from "react"
import { cn } from "cn"

type MarqueeTrackStyle = CSSProperties & {
  "--marquee-duration": string
  "--marquee-direction": "normal" | "reverse"
  "--marquee-gap": string
}

export type MarqueeProps = {
  children: ReactNode
  /** Thời gian chạy hết một vòng (giây). Mặc định `24`. */
  durationSeconds?: number
  reverse?: boolean
  pauseOnHover?: boolean
  gap?: string
  ariaLabel?: string
  className?: string
}

/**
 * Dải chạy ngang lặp vô hạn bằng CSS keyframes (`transform`), không dùng Motion+ `Ticker`.
 * Tự dừng khi hover / focus bên trong và dừng hẳn (ẩn bản sao) khi bật `prefers-reduced-motion`.
 */
export function Marquee({
  children,
  durationSeconds = 24,
  reverse = false,
  pauseOnHover = true,
  gap = "1rem",
  ariaLabel = "Danh sách chạy ngang",
  className,
}: MarqueeProps) {
  const safeDuration = Math.max(4, durationSeconds)
  const trackStyle: MarqueeTrackStyle = {
    "--marquee-duration": `${safeDuration}s`,
    "--marquee-direction": reverse ? "reverse" : "normal",
    "--marquee-gap": gap,
    gap,
  }

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      data-marquee-pause={pauseOnHover ? "true" : "false"}
      className={cn(
        "relative w-full overflow-hidden motion-reduce:overflow-x-auto",
        className
      )}
    >
      <div
        className="wk-marquee-track flex w-max items-center"
        style={trackStyle}
      >
        <div className="flex shrink-0 items-center" style={{ gap }}>
          {children}
        </div>
        <div
          aria-hidden="true"
          inert
          className="wk-marquee-clone flex shrink-0 items-center"
          style={{ gap }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
