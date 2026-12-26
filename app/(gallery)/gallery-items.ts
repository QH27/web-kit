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
  files?: readonly { path: string }[]
  sourceFiles?: readonly string[]
}

export type GalleryItem = {
  title: string
  description: string
  /** Trang của món trong gallery: "/<tên-món>". */
  href: string
  /** Địa chỉ để lấy món bằng `npx shadcn@latest add`. */
  address: string
  /** Đường dẫn tương đối từ gốc repo để Server Component CodePreview đọc mã nguồn thật. */
  sourceFiles: readonly string[]
}

// Món "có sẵn" trong docs/SCOPE.md: shadcn CLI cài thẳng vào components/ui nên
// không nằm trong registry.json nào.
const shadcnItems: SourceItem[] = [
  {
    name: "breadcrumb",
    title: "Breadcrumb",
    description: "Đường dẫn từ trang chủ tới trang đang xem.",
    sourceFiles: ["components/ui/breadcrumb.tsx"],
  },
  {
    name: "button-loading",
    title: "Button Loading",
    description: "Mẫu nút đang xử lý ghép Button + Spinner + disabled + focusableWhenDisabled.",
    address: "button spinner",
    sourceFiles: ["components/ui/button.tsx", "components/ui/spinner.tsx"],
  },
  {
    name: "chart",
    title: "Chart",
    description: "Biểu đồ đường, cột, miền và tròn dùng Chart của shadcn bọc Recharts.",
    sourceFiles: ["components/ui/chart.tsx"],
  },
  {
    name: "empty",
    title: "Empty",
    description: "Trạng thái rỗng: chưa có dữ liệu hoặc không tìm thấy gì.",
    sourceFiles: ["components/ui/empty.tsx"],
  },
  {
    name: "skeleton",
    title: "Skeleton",
    description: "Khung giữ chỗ trong lúc chờ dữ liệu.",
    sourceFiles: ["components/ui/skeleton.tsx"],
  },
  {
    name: "toast",
    title: "Toast",
    description: "Thông báo ngắn sau một thao tác, gọi bằng toast.add().",
    sourceFiles: ["components/ui/toast.tsx"],
  },
]

function toGroup(
  label: string,
  source: SourceItem[],
  addressPrefix: string,
  sourceDirPrefix: string
) {
  return {
    label,
    items: source.map(
      ({ name, title, description, address, files, sourceFiles }): GalleryItem => ({
        title,
        description,
        href: `/${name}`,
        address: address ?? `${addressPrefix}${name}`,
        sourceFiles:
          sourceFiles ??
          (files?.map((file) => `${sourceDirPrefix}${file.path}`) ?? []),
      })
    ),
  }
}

export const galleryGroups = [
  toGroup("Component", ui.items, "QH27/web-kit/", "registry/ui/"),
  toGroup("Animation", motion.items, "QH27/web-kit/", "registry/motion/"),
  toGroup("Hook", hooks.items, "QH27/web-kit/", "registry/hooks/"),
  toGroup("Helper", lib.items, "QH27/web-kit/", "registry/lib/"),
  toGroup("Block", blocks.items, "QH27/web-kit/", "registry/blocks/"),
  toGroup("Có sẵn của shadcn", shadcnItems, "", ""),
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
