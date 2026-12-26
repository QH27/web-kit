import { ViewTransition, type ReactNode } from "react"

export type SharedElementProps = {
  /** Tên duy nhất gắn chung cho phần tử ở hai trang (ví dụ `photo-${id}`). */
  name: string
  /** Dùng `text` cho tiêu đề thay đổi cỡ chữ giữa hai trang để tránh bóng mờ raster. */
  variant?: "morph" | "text"
  children: ReactNode
}

/**
 * Bọc phần tử chung giữa hai trang bằng `<ViewTransition name share>`.
 * Chỉ một `SharedElement` cùng `name` được mount tại cùng một thời điểm.
 */
export function SharedElement({
  name,
  variant = "morph",
  children,
}: SharedElementProps) {
  return (
    <ViewTransition
      name={name}
      share={variant === "text" ? "wk-vt-text-morph" : "wk-vt-morph"}
      default="none"
    >
      {children}
    </ViewTransition>
  )
}
