import type { Metadata } from "next"
import { ArrowUpRightIcon } from "lucide-react"
import { cn } from "cn"

import { TransitionLink } from "@/registry/motion/page-transition"
import { SharedElement } from "@/registry/motion/shared-element"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { SharedElementInlineReplay } from "./demo"
import { SHARED_DEMO_CARDS } from "./items"

const item = getGalleryItem("shared-element")

export const metadata: Metadata = { title: item.title }

export default function SharedElementPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Morph phần tử chung giữa hai trang"
        note="Bấm vào một thẻ bất kỳ để mở trang /shared-element/[id]. Cả khung thẻ lẫn tiêu đề dùng chung view-transition-name duy nhất theo id."
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {SHARED_DEMO_CARDS.map((card) => (
            <TransitionLink
              key={card.id}
              href={`/shared-element/${card.id}`}
              direction="forward"
              className="group flex flex-col gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:bg-muted/40 focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <SharedElement name={`shared-route-card-${card.id}`}>
                <div
                  className={cn(
                    "flex h-20 items-center justify-between rounded-lg border px-3 font-mono text-xs font-semibold",
                    card.accentClass
                  )}
                >
                  <span>{card.code}</span>
                  <ArrowUpRightIcon
                    aria-hidden="true"
                    className="size-4 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                  />
                </div>
              </SharedElement>

              <div className="flex flex-col gap-1">
                <SharedElement
                  name={`shared-route-title-${card.id}`}
                  variant="text"
                >
                  <span className="font-heading text-sm font-semibold text-foreground">
                    {card.title}
                  </span>
                </SharedElement>
                <p className="text-xs text-muted-foreground">{card.summary}</p>
              </div>
            </TransitionLink>
          ))}
        </div>
      </GallerySection>

      <GallerySection
        title="Chạy lại tại chỗ"
        note="Dùng nút Chạy lại để kiểm chứng morph tức thì không cần đổi trang."
      >
        <SharedElementInlineReplay />
      </GallerySection>

      <GallerySection
        title="Hành vi khi bật Reduced Motion"
        note="Khi bật prefers-reduced-motion: reduce, CSS đặt animation-duration và animation-delay của mọi ::view-transition-* về 0s — chuyển trang tức thì không morph."
      />
    </GalleryPage>
  )
}
