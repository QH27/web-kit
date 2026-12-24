import type { GalleryItem } from "./gallery-items"

/** Khung chung của trang một món: tên, mô tả, lệnh cài, rồi tới các trạng thái. */
export function GalleryPage({
  item,
  children,
}: {
  item: GalleryItem
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col gap-3">
        <h1 className="font-heading text-2xl font-semibold text-balance">
          {item.title}
        </h1>
        <p className="text-muted-foreground">{item.description}</p>
        <pre
          translate="no"
          className="rounded-lg bg-muted px-3 py-2 font-mono text-sm wrap-anywhere whitespace-pre-wrap"
        >
          <code>npx shadcn@latest add {item.address}</code>
        </pre>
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
