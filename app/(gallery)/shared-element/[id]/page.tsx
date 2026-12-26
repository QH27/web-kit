import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowLeftIcon } from "lucide-react"
import { cn } from "cn"

import { TransitionLink } from "@/registry/motion/page-transition"
import { SharedElement } from "@/registry/motion/shared-element"

import { SHARED_DEMO_CARDS, getSharedDemoCard } from "../items"

export function generateStaticParams() {
  return SHARED_DEMO_CARDS.map((card) => ({ id: card.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const card = getSharedDemoCard(id)
  return {
    title: card ? `${card.title} — Shared Element` : "Shared Element",
  }
}

export default async function SharedElementDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const card = getSharedDemoCard(id)
  if (!card) notFound()

  return (
    <div className="flex flex-col gap-6">
      <div>
        <TransitionLink
          href="/shared-element"
          direction="back"
          className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <ArrowLeftIcon aria-hidden="true" className="size-3.5" />
          Quay về danh sách Shared Element
        </TransitionLink>
      </div>

      <article className="flex flex-col gap-5 rounded-xl border border-border bg-card p-6">
        <SharedElement name={`shared-route-card-${card.id}`}>
          <div
            className={cn(
              "flex h-40 items-end justify-between rounded-xl border p-4 font-mono text-sm font-semibold",
              card.accentClass
            )}
          >
            <span>{card.code}</span>
            <span className="text-xs opacity-75">shared-route-card-{card.id}</span>
          </div>
        </SharedElement>

        <div className="flex flex-col gap-2">
          <SharedElement name={`shared-route-title-${card.id}`} variant="text">
            <h1 className="font-heading text-2xl font-semibold text-foreground">
              {card.title}
            </h1>
          </SharedElement>
          <p className="text-sm text-muted-foreground">{card.summary}</p>
          <p className="text-sm text-foreground">{card.detail}</p>
        </div>
      </article>
    </div>
  )
}
