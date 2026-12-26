"use client"

import type { ReactNode } from "react"
import { cn } from "cn"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { motionDuration, motionEase } from "@/registry/motion/motion-tokens"

export type CollapseProps = {
  open: boolean
  children: ReactNode
  id?: string
  className?: string
}

/**
 * Mở/đóng nội dung mượt theo chiều cao tự động (`height: "auto"`).
 * Giữ Accordion và Collapsible của shadcn dùng CSS mặc định; dùng `Collapse` khi cần điều khiển đóng/mở tuỳ biến bằng state.
 */
export function Collapse({ open, children, id, className }: CollapseProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <AnimatePresence initial={false}>
      {open && (
        // Ngoại lệ đã ghi trong docs/ARCHITECTURE.md: mở/đóng cần animate `height: "auto"` cùng `opacity`.
        <motion.div
          id={id}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : {
                  duration: motionDuration.base,
                  ease: motionEase.easeInOut,
                }
          }
          className={cn("overflow-hidden", className)}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
