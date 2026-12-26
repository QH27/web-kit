import { ViewTransition, type ComponentProps, type ReactNode } from "react"
import Link from "next/link"

export type PageTransitionMode = "directional" | "fade"

export type PageTransitionProps = {
  children: ReactNode
  mode?: PageTransitionMode
}

/**
 * Boundary `<ViewTransition>` đặt trực tiếp trong page (không đặt trong layout).
 * Chế độ `directional` trượt theo `transitionTypes` (`nav-forward` / `nav-back`) gắn trên `TransitionLink`.
 * Lưu ý: `router.back()` và nút Back của trình duyệt không mang transition type nên sẽ rơi về `default: "none"`.
 */
export function PageTransition({
  children,
  mode = "directional",
}: PageTransitionProps) {
  if (mode === "fade") {
    return (
      <ViewTransition
        enter="wk-vt-fade-in"
        exit="wk-vt-fade-out"
        default="none"
      >
        {children}
      </ViewTransition>
    )
  }

  return (
    <ViewTransition
      enter={{
        "nav-forward": "wk-vt-nav-forward",
        "nav-back": "wk-vt-nav-back",
        default: "none",
      }}
      exit={{
        "nav-forward": "wk-vt-nav-forward",
        "nav-back": "wk-vt-nav-back",
        default: "none",
      }}
      default="none"
    >
      {children}
    </ViewTransition>
  )
}

export type TransitionLinkProps = Omit<
  ComponentProps<typeof Link>,
  "transitionTypes"
> & {
  direction?: "forward" | "back"
  transitionTypes?: string[]
}

/** `next/link` gắn sẵn `transitionTypes` để kích hoạt hướng trượt trên `PageTransition`. */
export function TransitionLink({
  direction = "forward",
  transitionTypes,
  ...props
}: TransitionLinkProps) {
  const types = transitionTypes ?? [
    direction === "back" ? "nav-back" : "nav-forward",
  ]
  return <Link transitionTypes={types} {...props} />
}
