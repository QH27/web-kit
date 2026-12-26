"use client"

import type { ReactNode } from "react"
import { cn } from "cn"
import { stagger } from "motion"
import { motion, useReducedMotion } from "motion/react"

import {
  motionDuration,
  motionEase,
  motionStagger,
} from "@/registry/motion/motion-tokens"

export type RevealDirection = "up" | "down" | "left" | "right" | "none"

export type RevealProps = {
  children: ReactNode
  direction?: RevealDirection
  distance?: number
  delay?: number
  duration?: keyof typeof motionDuration
  once?: boolean
  amount?: number | "some" | "all"
  className?: string
}

function getOffset(direction: RevealDirection, distance: number) {
  switch (direction) {
    case "up":
      return { x: 0, y: distance }
    case "down":
      return { x: 0, y: -distance }
    case "left":
      return { x: distance, y: 0 }
    case "right":
      return { x: -distance, y: 0 }
    case "none":
      return { x: 0, y: 0 }
  }
}

/** Hiện phần tử mượt bằng `opacity` và `transform` khi cuộn vào khung nhìn (0 CLS). */
export function Reveal({
  children,
  direction = "up",
  distance = 16,
  delay = 0,
  duration = "base",
  once = true,
  amount = "some",
  className,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion()
  const offset = prefersReducedMotion
    ? { x: 0, y: 0 }
    : getOffset(direction, distance)

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{
        duration: motionDuration[duration],
        delay,
        ease: motionEase.easeOut,
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}

export type RevealGroupProps = {
  children: ReactNode
  staggerBy?: keyof typeof motionStagger
  delay?: number
  once?: boolean
  amount?: number | "some" | "all"
  className?: string
}

/** Khung chứa các `RevealItem` xuất hiện nối tiếp nhau theo nhịp stagger khi cuộn tới. */
export function RevealGroup({
  children,
  staggerBy = "base",
  delay = 0,
  once = true,
  amount = "some",
  className,
}: RevealGroupProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: prefersReducedMotion
              ? 0
              : stagger(motionStagger[staggerBy], { startDelay: delay }),
          },
        },
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}

export type RevealItemProps = {
  children: ReactNode
  direction?: RevealDirection
  distance?: number
  duration?: keyof typeof motionDuration
  className?: string
}

/** Mục con đặt bên trong `RevealGroup`. */
export function RevealItem({
  children,
  direction = "up",
  distance = 14,
  duration = "base",
  className,
}: RevealItemProps) {
  const prefersReducedMotion = useReducedMotion()
  const offset = prefersReducedMotion
    ? { x: 0, y: 0 }
    : getOffset(direction, distance)

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, x: offset.x, y: offset.y },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: {
            duration: motionDuration[duration],
            ease: motionEase.easeOut,
          },
        },
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}
