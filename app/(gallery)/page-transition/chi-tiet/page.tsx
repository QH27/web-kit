import type { Metadata } from "next"
import { ArrowLeftIcon } from "lucide-react"

import {
  PageTransition,
  TransitionLink,
} from "@/registry/motion/page-transition"

export const metadata: Metadata = {
  title: "Chi tiết chuyển trang — Page Transition",
}

export default function PageTransitionDetailPage() {
  return (
    <PageTransition>
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between gap-2">
          <TransitionLink
            href="/page-transition"
            direction="back"
            className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <ArrowLeftIcon aria-hidden="true" className="size-3.5" />
            Quay về Page Transition (nav-back)
          </TransitionLink>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h1 className="font-heading text-xl font-semibold text-foreground">
            Trang chi tiết minh hoạ chuyển trang
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Link tới trang này mang <code>transitionTypes={[`"nav-forward"`]}</code> và nút quay lại mang{" "}
            <code>transitionTypes={[`"nav-back"`]}</code>. Khi người dùng bấm nút Back của trình duyệt, không có transition type nên hiệu ứng tự rơi về{" "}
            <code>default=&quot;none&quot;</code>.
          </p>
        </div>
      </div>
    </PageTransition>
  )
}
