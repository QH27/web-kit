import type { Metadata } from "next"

import { toCsv } from "@/registry/lib/csv"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"

const item = getGalleryItem("csv")

export const metadata: Metadata = { title: item.title }

const sampleRows = [
  { id: "ORD-01", customer: "Nguyễn Văn Đức", note: 'Đơn "VIP", giao gấp\nTầng 3' },
  { id: "ORD-02", customer: "Trần Thị Ánh", note: null },
]

const csvOutput = toCsv(sampleRows, [
  { header: "Mã đơn", value: (r) => r.id },
  { header: "Khách hàng", value: (r) => r.customer },
  { header: "Ghi chú", value: (r) => r.note },
])

export default function CsvPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Xuất CSV có BOM UTF-8 và ký tự đặc biệt"
        note="Tự động escape dấu phẩy, ngoặc kép và xuống dòng; mặc định thêm BOM UTF-8 (\\uFEFF) để Excel hiển thị đúng tiếng Việt."
      >
        <div className="flex flex-col gap-3">
          <p className="text-xs text-muted-foreground">
            Có BOM UTF-8 ở ký tự đầu:{" "}
            <code className="font-mono">
              {String(csvOutput.startsWith("\uFEFF"))}
            </code>
          </p>
          <pre className="overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs">
            <code>{csvOutput.replace("\uFEFF", "<BOM>")}</code>
          </pre>
        </div>
      </GallerySection>
      <GallerySection
        title="Danh sách rỗng"
        note="Khi mảng dòng rỗng, toCsv vẫn trả dòng tiêu đề; truyền 0 cột thì ném RangeError."
      >
        <pre className="overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs">
          <code>
            {toCsv([], [{ header: "Mã đơn", value: () => "" }], { bom: false })}
          </code>
        </pre>
      </GallerySection>
      <GallerySection
        title="Disabled, loading"
        note="Không áp dụng: đây là hàm thuần không có trạng thái giao diện."
      />
    </GalleryPage>
  )
}
