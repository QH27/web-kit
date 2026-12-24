import { FileQuestionMarkIcon } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

export const metadata: Metadata = { title: "Không tìm thấy trang" }

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col">
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <FileQuestionMarkIcon aria-hidden="true" />
          </EmptyMedia>
          <EmptyTitle>
            <h1>Không tìm thấy trang</h1>
          </EmptyTitle>
          <EmptyDescription>
            Trang đã bị xoá, hoặc địa chỉ gõ chưa đúng.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Link href="/" className={buttonVariants({ variant: "outline" })}>
            Về trang chủ
          </Link>
        </EmptyContent>
      </Empty>
    </main>
  )
}
