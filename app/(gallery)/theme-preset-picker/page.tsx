import type { Metadata } from "next"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ThemePresetPicker } from "@/registry/ui/theme-preset-picker"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"

const item = getGalleryItem("theme-preset-picker")

export const metadata: Metadata = { title: item.title }

export default function ThemePresetPickerPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Xem trực tiếp trên gallery & Copy biến CSS"
        note="Chọn bộ màu và bo góc bên dưới để đổi giao diện trực tiếp (cả chế độ sáng lẫn tối đều giữ tương phản WCAG AA ≥ 4,5:1), sau đó bấm Copy CSS để dán vào app/globals.css của dự án bạn."
      >
        <div className="flex flex-col gap-6">
          <ThemePresetPicker />

          <div className="flex flex-col gap-3 rounded-lg border border-border bg-muted/30 p-4">
            <span className="text-xs font-medium text-muted-foreground">
              Xem nhanh phản hồi trên component thật:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <Button type="button">Nút chính (Primary)</Button>
              <Button type="button" variant="outline">
                Nút viền (Outline)
              </Button>
              <Badge>Nhãn chính</Badge>
              <Badge variant="secondary">Nhãn phụ</Badge>
            </div>
            <Input
              aria-label="Ô nhập xem thử bo góc và màu focus"
              placeholder="Bấm vào đây để xem vòng focus và độ bo góc..."
              className="max-w-sm"
            />
          </div>
        </div>
      </GallerySection>

      <GallerySection
        title="Vô hiệu hoá (Disabled)"
        note="Khoá toàn bộ nút chọn màu, bo góc và sao chép."
      >
        <ThemePresetPicker applyToDocument={false} disabled />
      </GallerySection>

      <GallerySection
        title="Loading, lỗi, rỗng"
        note="Danh sách preset là hằng số cục bộ nên không có trạng thái tải hoặc rỗng. Khi trình duyệt chặn clipboard lúc bấm Copy CSS, lỗi được báo rõ bằng toast."
      />
    </GalleryPage>
  )
}
