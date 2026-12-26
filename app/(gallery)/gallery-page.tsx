import { CodePreview } from "./code-preview"
import { CopyButton } from "./copy-button"
import type { GalleryItem } from "./gallery-items"

/** Khung chung của trang một món: tên, mô tả, lệnh cài kèm nút Copy, xem mã nguồn thật, rồi tới các trạng thái. */
export function GalleryPage({
  item,
  children,
}: {
  item: GalleryItem
  children: React.ReactNode
}) {
  const installCommand = `npx shadcn@latest add ${item.address}`

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col gap-3">
        <h1 className="font-heading text-2xl font-semibold text-balance">
          {item.title}
        </h1>
        <p className="text-muted-foreground">{item.description}</p>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted px-3 py-2">
          <pre
            translate="no"
            className="min-w-0 flex-1 font-mono text-sm wrap-anywhere whitespace-pre-wrap"
          >
            <code>{installCommand}</code>
          </pre>
          <CopyButton
            text={installCommand}
            ariaLabel={`Sao chép lệnh cài ${item.title}`}
          />
        </div>
        {item.sourceFiles.length > 0 && (
          <CodePreview files={item.sourceFiles} />
        )}
      </header>
      {children}
    </div>
  )
}

/** Một trạng thái của món. Không có `children` thì mục chỉ là ghi chú. */
export function GallerySection({
  title,
  note,
  children,
}: {
  title: string
  note?: string
  children?: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <h2 className="font-heading font-medium">{title}</h2>
        {note && <p className="text-sm text-muted-foreground">{note}</p>}
      </div>
      {children && <div className="rounded-xl border p-4 md:p-6">{children}</div>}
    </section>
  )
}
