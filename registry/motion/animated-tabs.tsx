"use client"

import { useId, useState, type ReactNode } from "react"
import { cn } from "cn"
import { LayoutGroup, motion, useReducedMotion } from "motion/react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { motionTransition } from "@/registry/motion/motion-tokens"

export type AnimatedTabItem = {
  value: string
  label: ReactNode
  content: ReactNode
  disabled?: boolean
}

export type AnimatedTabsProps = {
  items: readonly AnimatedTabItem[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  variant?: "pill" | "underline"
  className?: string
  listClassName?: string
  contentClassName?: string
}

/**
 * Tab có thanh chỉ báo trượt mượt bằng `motion` (`layoutId` + `LayoutGroup`) ghép trên `Tabs` của shadcn (Base UI).
 * Khi bật reduced motion, chỉ báo chuyển tức thì không trượt.
 */
export function AnimatedTabs({
  items,
  value: controlledValue,
  defaultValue,
  onValueChange,
  variant = "pill",
  className,
  listClassName,
  contentClassName,
}: AnimatedTabsProps) {
  const prefersReducedMotion = useReducedMotion()
  const groupId = useId()
  const [uncontrolledValue, setUncontrolledValue] = useState(
    () => defaultValue ?? items[0]?.value ?? ""
  )

  const activeValue = controlledValue ?? uncontrolledValue

  function handleValueChange(next: string) {
    if (controlledValue === undefined) {
      setUncontrolledValue(next)
    }
    onValueChange?.(next)
  }

  if (items.length === 0) return null

  const indicatorTransition = prefersReducedMotion
    ? { duration: 0 }
    : motionTransition.layout

  return (
    <LayoutGroup id={groupId}>
      <Tabs
        value={activeValue}
        onValueChange={(next) => {
          if (typeof next === "string") {
            handleValueChange(next)
          }
        }}
        className={cn("w-full", className)}
      >
        <TabsList
          variant={variant === "underline" ? "line" : "default"}
          className={cn(
            "relative max-w-full overflow-x-auto",
            variant === "underline" && "border-b border-border pb-1",
            listClassName
          )}
        >
          {items.map((item) => {
            const isActive = item.value === activeValue
            return (
              <TabsTrigger
                key={item.value}
                value={item.value}
                disabled={item.disabled}
                className={cn(
                  "relative z-0 px-3 data-active:bg-transparent data-active:shadow-none after:hidden dark:data-active:border-transparent dark:data-active:bg-transparent"
                )}
              >
                {isActive && (
                  <motion.span
                    data-slot="animated-tabs-indicator"
                    layoutId={`indicator-${groupId}`}
                    transition={indicatorTransition}
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute -z-10",
                      variant === "pill"
                        ? "inset-0 rounded-md bg-background shadow-sm dark:border dark:border-input dark:bg-input/40"
                        : "inset-x-1 -bottom-1 h-0.5 rounded-full bg-primary"
                    )}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </TabsTrigger>
            )
          })}
        </TabsList>

        {items.map((item) => (
          <TabsContent
            key={item.value}
            value={item.value}
            className={cn("pt-2", contentClassName)}
          >
            {item.content}
          </TabsContent>
        ))}
      </Tabs>
    </LayoutGroup>
  )
}
