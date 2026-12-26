import type { ReactNode } from "react"
import { cn } from "cn"
import { MinusIcon, TrendingDownIcon, TrendingUpIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { formatMoney, type Money } from "@/registry/lib/money"

export type StatCardTrend = {
  label: string
  direction: "up" | "down" | "neutral"
}

export type StatCardProps = {
  title: string
  /** Số liệu hiển thị; truyền `{ amount, currency }` để tự định dạng bằng `registry/lib/money.ts`. */
  value: string | number | Money
  locale?: string
  description?: string
  trend?: StatCardTrend
  icon?: ReactNode
  footer?: ReactNode
  isLoading?: boolean
  className?: string
}

function isMoney(value: string | number | Money): value is Money {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof value.amount === "number" &&
    typeof value.currency === "string"
  )
}

function formatStatValue(
  value: string | number | Money,
  locale: string
): string {
  if (isMoney(value)) {
    return formatMoney(value, locale)
  }
  if (typeof value === "number") {
    return new Intl.NumberFormat(locale).format(value)
  }
  return value
}

/** Thẻ chỉ số ghép `Card` + `Badge`, tự định dạng tiền tệ qua `registry/lib/money.ts`. */
export function StatCard({
  title,
  value,
  locale = "vi-VN",
  description,
  trend,
  icon,
  footer,
  isLoading = false,
  className,
}: StatCardProps) {
  const formattedValue = isLoading ? "" : formatStatValue(value, locale)

  return (
    <Card className={cn("gap-3", className)}>
      <CardHeader className="flex flex-row items-center justify-between gap-2 pb-0">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {icon && (
          <span
            aria-hidden="true"
            className="text-muted-foreground [&>svg]:size-4"
          >
            {icon}
          </span>
        )}
      </CardHeader>

      <CardContent className="flex flex-col gap-2">
        {isLoading ? (
          <>
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-4 w-44" />
          </>
        ) : (
          <>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-heading text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                {formattedValue}
              </span>
              {trend && (
                <Badge
                  variant={
                    trend.direction === "down" ? "destructive" : "secondary"
                  }
                  className="gap-1 tabular-nums"
                >
                  {trend.direction === "up" ? (
                    <TrendingUpIcon aria-hidden="true" className="size-3" />
                  ) : trend.direction === "down" ? (
                    <TrendingDownIcon aria-hidden="true" className="size-3" />
                  ) : (
                    <MinusIcon aria-hidden="true" className="size-3" />
                  )}
                  <span>{trend.label}</span>
                </Badge>
              )}
            </div>
            {description && (
              <p className="text-xs text-muted-foreground">{description}</p>
            )}
          </>
        )}
      </CardContent>

      {footer && !isLoading && (
        <CardFooter className="border-t border-border pt-3 text-xs text-muted-foreground">
          {footer}
        </CardFooter>
      )}
    </Card>
  )
}
