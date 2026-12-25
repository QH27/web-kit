import blocks from "@/registry/blocks/registry.json"
import hooks from "@/registry/hooks/registry.json"
import lib from "@/registry/lib/registry.json"
import motion from "@/registry/motion/registry.json"
import ui from "@/registry/ui/registry.json"

type SourceItem = {
  name: string
  title: string
  description: string
  address?: string
}

export type GalleryItem = {
  title: string
  description: string
  /** Trang của món trong gallery: "/<tên-món>". */
  href: string
  /** Địa chỉ để lấy món bằng `npx shadcn@latest add`. */
  address: string
}

// Món "có sẵn" trong docs/SCOPE.md: shadcn CLI cài thẳng vào components/ui nên
// không nằm trong registry.json nào.
const shadcnItems: SourceItem[] = [
  {
    name: "breadcrumb",
    title: "Breadcrumb",
    description: "Đường dẫn từ trang chủ tới trang đang xem.",
  },
  {
    name: "button-loading",
    title: "Button Loading",
    description: "Mẫu nút đang xử lý ghép Button + Spinner + disabled + focusableWhenDisabled.",
    address: "button spinner",
  },
  {
    name: "empty",
    title: "Empty",
    description: "Trạng thái rỗng: chưa có dữ liệu hoặc không tìm thấy gì.",
  },
  {
    name: "skeleton",
    title: "Skeleton",
    description: "Khung giữ chỗ trong lúc chờ dữ liệu.",
  },
  {
    name: "toast",
    title: "Toast",
    description: "Thông báo ngắn sau một thao tác, gọi bằng toast.add().",
  },
]

function toGroup(label: string, source: SourceItem[], addressPrefix: string) {
  return {
    label,
    items: source.map(
      ({ name, title, description, address }): GalleryItem => ({
        title,
        description,
        href: `/${name}`,
        address: address ?? `${addressPrefix}${name}`,
      })
    ),
  }
}

export const galleryGroups = [
  toGroup("Component", ui.items, "QH27/web-kit/"),
  toGroup("Animation", motion.items, "QH27/web-kit/"),
  toGroup("Hook", hooks.items, "QH27/web-kit/"),
  toGroup("Helper", lib.items, "QH27/web-kit/"),
  toGroup("Block", blocks.items, "QH27/web-kit/"),
  toGroup("Có sẵn của shadcn", shadcnItems, ""),
].filter((group) => group.items.length > 0)

/** Trang mẫu nằm ở app/(examples), không phải món để lấy riêng. */
export const examplePages = {
  label: "Trang mẫu",
  items: [
    {
      title: "Đăng nhập",
      description: "Form React Hook Form và Zod, gọi POST /api/auth/login.",
      href: "/login",
    },
  ],
}

export function getGalleryItem(name: string): GalleryItem {
  const item = galleryGroups
    .flatMap((group) => group.items)
    .find((item) => item.href === `/${name}`)
  if (!item) throw new Error(`Không có món "${name}" trong registry.`)
  return item
}
