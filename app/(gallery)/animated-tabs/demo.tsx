"use client"

import { useState } from "react"
import { RotateCcwIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  AnimatedTabs,
  type AnimatedTabItem,
} from "@/registry/motion/animated-tabs"

const tabItems: readonly AnimatedTabItem[] = [
  {
    value: "tong-quan",
    label: "Tổng quan",
    content: (
      <div className="rounded-lg border border-border bg-card p-4 text-sm text-muted-foreground">
        Báo cáo doanh thu, tỷ lệ chuyển đổi và trạng thái đơn hàng theo tuần hiện tại.
      </div>
    ),
  },
  {
    value: "giao-dich",
    label: "Giao dịch",
    content: (
      <div className="rounded-lg border border-border bg-card p-4 text-sm text-muted-foreground">
        Danh sách thanh toán gần nhất, đối soát tự động và xuất tệp CSV UTF-8.
      </div>
    ),
  },
  {
    value: "cau-hinh",
    label: "Cấu hình",
    content: (
      <div className="rounded-lg border border-border bg-card p-4 text-sm text-muted-foreground">
        Thiết lập thông báo, múi giờ Asia/Ho_Chi_Minh và phân quyền quản trị viên.
      </div>
    ),
  },
]

export function AnimatedTabsDemo() {
  const [runKey, setRunKey] = useState(0)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">
          Bấm qua lại giữa các tab hoặc dùng phím mũi tên trái/phải.
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setRunKey((k) => k + 1)}
          className="gap-1.5"
        >
          <RotateCcwIcon aria-hidden="true" className="size-3.5" />
          Chạy lại
        </Button>
      </div>

      <div key={runKey} className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            Kiểu Pill (mặc định)
          </span>
          <AnimatedTabs items={tabItems} defaultValue="tong-quan" variant="pill" />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            Kiểu Underline
          </span>
          <AnimatedTabs
            items={tabItems}
            defaultValue="giao-dich"
            variant="underline"
          />
        </div>
      </div>
    </div>
  )
}
