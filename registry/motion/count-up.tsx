"use client"

import { useEffect, useRef } from "react"
import { cn } from "cn"
import {
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "motion/react"

import { motionDuration, motionEase } from "@/registry/motion/motion-tokens"

export type CountUpFormatOptions = {
  decimals?: number
  locale?: string
  prefix?: string
  suffix?: string
  formatter?: (value: number) => string
}

/** Định dạng số hiển thị cho `CountUp` bằng `Intl.NumberFormat` hoặc hàm tuỳ biến. */
export function formatCountUpValue(
  value: number,
  options?: CountUpFormatOptions
): string {
  const prefix = options?.prefix ?? ""
  const suffix = options?.suffix ?? ""
  if (options?.formatter) {
    return `${prefix}${options.formatter(value)}${suffix}`
  }

  const decimals = Math.max(0, Math.trunc(options?.decimals ?? 0))
  const locale = options?.locale ?? "vi-VN"
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(decimals === 0 ? Math.round(value) : value)

  return `${prefix}${formatted}${suffix}`
}

export type CountUpProps = CountUpFormatOptions & {
  from?: number
  to: number
  duration?: keyof typeof motionDuration
  once?: boolean
  className?: string
}

/**
 * Hiệu ứng số chạy dùng `motion` bản miễn phí (`useMotionValue` + `animate`).
 * Giữ sẵn bề rộng số cuối (`tabular-nums`) để 0 CLS; khi bật reduced motion hiện ngay số cuối.
 */
export function CountUp({
  from = 0,
  to,
  duration = "slow",
  decimals = 0,
  locale = "vi-VN",
  prefix,
  suffix,
  formatter,
  once = true,
  className,
}: CountUpProps) {
  const containerRef = useRef<HTMLSpanElement>(null)
  const displayRef = useRef<HTMLSpanElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const isInView = useInView(containerRef, { once, amount: "some" })
  const motionValue = useMotionValue(from)

  const finalText = formatCountUpValue(to, {
    decimals,
    locale,
    prefix,
    suffix,
    formatter,
  })
  const initialText =
    prefersReducedMotion || from === to
      ? finalText
      : formatCountUpValue(from, {
          decimals,
          locale,
          prefix,
          suffix,
          formatter,
        })

  useEffect(() => {
    const node = displayRef.current
    if (!node) return

    if (prefersReducedMotion || from === to) {
      node.textContent = finalText
      return
    }

    if (!isInView) return

    motionValue.set(from)
    const controls = animate(motionValue, to, {
      duration: motionDuration[duration],
      ease: motionEase.easeOut,
      onUpdate(latest) {
        node.textContent = formatCountUpValue(latest, {
          decimals,
          locale,
          prefix,
          suffix,
          formatter,
        })
      },
      onComplete() {
        node.textContent = finalText
      },
    })

    return () => {
      controls.stop()
    }
  }, [
    decimals,
    duration,
    finalText,
    formatter,
    from,
    isInView,
    locale,
    motionValue,
    prefersReducedMotion,
    prefix,
    suffix,
    to,
  ])

  return (
    <span
      ref={containerRef}
      className={cn("inline-grid tabular-nums", className)}
    >
      <span className="sr-only">{finalText}</span>
      {/* Giữ sẵn bề rộng của số cuối để tránh layout shift khi chữ số thay đổi. */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {finalText}
      </span>
      <span
        ref={displayRef}
        aria-hidden="true"
        className="col-start-1 row-start-1"
      >
        {initialText}
      </span>
    </span>
  )
}
