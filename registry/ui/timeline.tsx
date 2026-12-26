import type { ComponentProps, ReactNode } from "react"
import { cn } from "cn"

export type TimelineStatus = "default" | "active" | "completed" | "destructive"

/** Danh sách mốc thời gian theo chiều dọc, chỉ dùng token màu semantic của shadcn. */
export function Timeline({ className, ...props }: ComponentProps<"ol">) {
  return (
    <ol
      data-slot="timeline"
      className={cn("relative flex flex-col gap-6", className)}
      {...props}
    />
  )
}

export type TimelineItemProps = ComponentProps<"li"> & {
  status?: TimelineStatus
  icon?: ReactNode
}

const dotStyles: Record<TimelineStatus, string> = {
  default: "border-border bg-background text-muted-foreground",
  active: "border-primary bg-primary text-primary-foreground ring-4 ring-primary/15",
  completed: "border-primary/40 bg-primary/15 text-primary",
  destructive: "border-destructive/40 bg-destructive/15 text-destructive",
}

/** Một mốc sự kiện trong `Timeline`. */
export function TimelineItem({
  status = "default",
  icon,
  className,
  children,
  ...props
}: TimelineItemProps) {
  return (
    <li
      data-slot="timeline-item"
      data-status={status}
      className={cn("group/timeline-item relative flex gap-4 pb-1", className)}
      {...props}
    >
      <div className="relative flex flex-col items-center">
        <span
          aria-hidden="true"
          className={cn(
            "relative z-10 mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border [&>svg]:size-3.5",
            dotStyles[status]
          )}
        >
          {icon ?? <span className="size-2 rounded-full bg-current" />}
        </span>
        <span
          aria-hidden="true"
          className="mt-1 w-px flex-1 bg-border group-last/timeline-item:hidden"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1 pb-2">{children}</div>
    </li>
  )
}

export function TimelineTitle({ className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      data-slot="timeline-title"
      className={cn("text-sm font-medium leading-snug text-foreground", className)}
      {...props}
    />
  )
}

export function TimelineTime({ className, ...props }: ComponentProps<"time">) {
  return (
    <time
      data-slot="timeline-time"
      className={cn("text-xs text-muted-foreground tabular-nums", className)}
      {...props}
    />
  )
}

export function TimelineDescription({
  className,
  ...props
}: ComponentProps<"p">) {
  return (
    <p
      data-slot="timeline-description"
      className={cn("text-sm text-muted-foreground break-words", className)}
      {...props}
    />
  )
}
