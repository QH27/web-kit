import type { Metadata } from "next"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { CommandPaletteDemo, CommandPaletteDisabledDemo } from "./demo"

const item = getGalleryItem("command-palette")

export const metadata: Metadata = { title: item.title }

export default function CommandPalettePage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Mặc định — Mở bằng Ctrl+K hoặc ⌘K"
        note="Ghép Command trong Dialog của shadcn (Base UI). Gõ từ khoá không dấu hoặc tiếng Việt để lọc, dùng phím mũi tên lên/xuống và Enter để chạy lệnh."
      >
        <CommandPaletteDemo />
      </GallerySection>

      <GallerySection
        title="Vô hiệu hoá (Disabled)"
        note="Nút kích hoạt và phím tắt được khoá hoàn toàn."
      >
        <CommandPaletteDisabledDemo />
      </GallerySection>

      <GallerySection
        title="Rỗng, loading, lỗi"
        note="Gõ chuỗi không khớp trong hộp tìm kiếm (ví dụ 'zzzz') để xem trạng thái rỗng mặc định. Khi nạp lệnh bất đồng bộ từ API, truyền danh sách đã tải từ TanStack Query và hiện Skeleton/ErrorState khi cần."
      />
    </GalleryPage>
  )
}
