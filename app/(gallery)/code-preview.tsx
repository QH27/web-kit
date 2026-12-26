import { readFile } from "node:fs/promises"
import path from "node:path"

import { CodePreviewPanel, type LoadedSourceFile } from "./code-preview-panel"

function resolveScopedPath(relativePath: string): string | null {
  const normalized = relativePath.replaceAll("\\", "/")
  if (normalized.includes("..") || path.isAbsolute(normalized)) return null
  if (normalized.startsWith("registry/")) {
    return path.join(
      process.cwd(),
      "registry",
      normalized.slice("registry/".length)
    )
  }
  if (normalized.startsWith("components/ui/")) {
    return path.join(
      process.cwd(),
      "components",
      "ui",
      normalized.slice("components/ui/".length)
    )
  }
  return null
}

/**
 * Server Component đọc mã nguồn thật ngay trên server lúc build/render
 * để giữ bundle client tối giản và luôn khớp 100% file trong repo.
 */
export async function CodePreview({
  files,
}: {
  files: readonly string[]
}) {
  const loaded: LoadedSourceFile[] = []

  for (const relativePath of files) {
    const fullPath = resolveScopedPath(relativePath)
    if (!fullPath) continue
    try {
      const content = await readFile(fullPath, "utf8")
      loaded.push({ path: relativePath, content })
    } catch {
      // Bỏ qua file không tồn tại để không làm sập trang gallery.
    }
  }

  return <CodePreviewPanel files={loaded} />
}
