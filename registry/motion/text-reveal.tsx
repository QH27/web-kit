"use client"

import { cn } from "cn"
import { stagger } from "motion"
import { motion, useReducedMotion } from "motion/react"

import {
  motionDuration,
  motionEase,
  motionStagger,
} from "@/registry/motion/motion-tokens"

export type TextRevealUnit = "word" | "char"

/**
 * Tách chuỗi theo từ hoặc theo cụm ký tự tiếng Việt chuẩn grapheme (`Intl.Segmenter`)
 * để không tách rời dấu khỏi chữ cái.
 */
export function splitTextTokens(text: string, by: TextRevealUnit): string[] {
  const trimmed = text.trim()
  if (!trimmed) return []

  if (by === "word") {
    return trimmed.split(/\s+/)
  }

  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter("vi", { granularity: "grapheme" })
    return Array.from(segmenter.segment(text), (entry) => entry.segment)
  }

  return Array.from(text)
}

export type TextRevealProps = {
  text: string
  by?: TextRevealUnit
  delay?: number
  once?: boolean
  className?: string
}

/**
 * Hiệu ứng hiện chữ từng từ hoặc từng ký tự dùng `motion` (tự tách chữ, không dùng Motion+ `splitText`).
 * Giữ nguyên câu đầy đủ qua `sr-only` cho trình đọc màn hình.
 */
export function TextReveal({
  text,
  by = "word",
  delay = 0,
  once = true,
  className,
}: TextRevealProps) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return (
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once, amount: "some" }}
        transition={{
          duration: motionDuration.fast,
          ease: motionEase.easeOut,
        }}
        className={cn("inline-block", className)}
      >
        {text}
      </motion.span>
    )
  }

  const tokens = splitTextTokens(text, by)
  const step = by === "char" ? motionStagger.tight : motionStagger.base

  return (
    <span className={cn("inline-block", className)}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount: "some" }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              delayChildren: stagger(step, { startDelay: delay }),
            },
          },
        }}
        className="inline"
      >
        {tokens.map((token, index) => (
          <span
            key={`${index}-${token}`}
            className={cn(
              "inline-block overflow-hidden align-bottom",
              by === "word" && index < tokens.length - 1 && "mr-[0.25em]"
            )}
          >
            <motion.span
              variants={{
                hidden: { opacity: 0, y: "0.4em" },
                visible: {
                  opacity: 1,
                  y: "0em",
                  transition: {
                    duration: motionDuration.base,
                    ease: motionEase.easeOut,
                  },
                },
              }}
              className="inline-block whitespace-pre"
            >
              {token}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </span>
  )
}
