"use client"

import { useTransition } from "react"
import {
  LockIcon,
  LogInIcon,
  SearchXIcon,
  TimerIcon,
  TriangleAlertIcon,
  type LucideIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Spinner } from "@/components/ui/spinner"

type View = { title: string; Icon: LucideIcon }

const sessionEnded: View = { title: "Phiên đăng nhập đã hết", Icon: LogInIcon }
const generic: View = { title: "Có lỗi xảy ra", Icon: TriangleAlertIcon }

const views = new Map<string | undefined, View>([
  ["missing_credentials", sessionEnded],
  ["invalid_token", sessionEnded],
  ["refresh_token_invalid", sessionEnded],
  ["refresh_token_expired", sessionEnded],
  ["refresh_token_reused", sessionEnded],
  ["forbidden", { title: "Bạn không có quyền xem mục này", Icon: LockIcon }],
  ["not_found", { title: "Không tìm thấy mục này", Icon: SearchXIcon }],
  ["rate_limited", { title: "Bạn thao tác quá nhanh", Icon: TimerIcon }],
])

type ErrorStateProps = {
  /** Lỗi API theo contract. Lỗi không đến từ API thì chỉ cần `message`. */
  error: { message: string; errorCode?: string; requestId?: string }
  /** Có thì hiện nút "Thử lại". Trả về promise thì nút chờ promise xong. */
  onRetry?: () => unknown
}

/** Khối báo lỗi thay cho nội dung không tải được. */
export function ErrorState({ error, onRetry }: ErrorStateProps) {
  const [isRetrying, startRetry] = useTransition()
  const { title, Icon } = views.get(error.errorCode) ?? generic

  return (
    <Empty role="alert">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icon aria-hidden="true" />
        </EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{error.message}</EmptyDescription>
      </EmptyHeader>
      {(onRetry || error.requestId) && (
        <EmptyContent>
          {onRetry && (
            <Button
              variant="outline"
              // Khoá mà vẫn giữ focus, để người dùng bàn phím bấm lại được ngay.
              disabled={isRetrying}
              focusableWhenDisabled
              className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
              onClick={() =>
                startRetry(async () => {
                  await onRetry()
                })
              }
            >
              {isRetrying && (
                <Spinner data-icon="inline-start" aria-label="Đang thử lại" />
              )}
              Thử lại
            </Button>
          )}
          {error.requestId && (
            <p className="text-xs break-all text-muted-foreground">
              Mã yêu cầu: <code translate="no">{error.requestId}</code>
            </p>
          )}
        </EmptyContent>
      )}
    </Empty>
  )
}
