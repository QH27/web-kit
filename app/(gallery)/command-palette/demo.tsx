"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  BarChart3Icon,
  FileSpreadsheetIcon,
  PaletteIcon,
  PlusIcon,
  SparklesIcon,
  TableIcon,
} from "lucide-react"

import { toast } from "@/components/ui/toast"
import {
  CommandPalette,
  type CommandPaletteGroup,
} from "@/registry/blocks/command-palette/command-palette"

export function CommandPaletteDemo() {
  const router = useRouter()
  const [lastAction, setLastAction] = useState<string>("Chưa chọn lệnh nào")

  const groups: CommandPaletteGroup[] = [
    {
      heading: "Điều hướng nhanh",
      items: [
        {
          id: "go-data-table",
          label: "Mở Data Table",
          keywords: ["bang", "du lieu", "table"],
          shortcut: "G T",
          icon: <TableIcon />,
          onSelect: () => {
            setLastAction("Chuyển tới /data-table")
            router.push("/data-table")
          },
        },
        {
          id: "go-chart",
          label: "Mở biểu đồ Chart",
          keywords: ["bieu do", "line", "bar", "pie"],
          shortcut: "G C",
          icon: <BarChart3Icon />,
          onSelect: () => {
            setLastAction("Chuyển tới /chart")
            router.push("/chart")
          },
        },
        {
          id: "go-theme",
          label: "Tuỳ chỉnh Theme Preset",
          keywords: ["mau sac", "radius", "theme"],
          icon: <PaletteIcon />,
          onSelect: () => {
            setLastAction("Chuyển tới /theme-preset-picker")
            router.push("/theme-preset-picker")
          },
        },
        {
          id: "go-reveal",
          label: "Xem hiệu ứng Reveal",
          keywords: ["animation", "motion"],
          icon: <SparklesIcon />,
          onSelect: () => {
            setLastAction("Chuyển tới /reveal")
            router.push("/reveal")
          },
        },
      ],
    },
    {
      heading: "Thao tác mẫu",
      items: [
        {
          id: "create-order",
          label: "Tạo đơn hàng mới",
          keywords: ["new", "order", "tao moi"],
          shortcut: "N O",
          icon: <PlusIcon />,
          onSelect: () => {
            setLastAction("Đã chạy lệnh: Tạo đơn hàng mới")
            toast.add({
              title: "Tạo đơn hàng mới",
              description: "Lệnh được kích hoạt từ Command Palette.",
              type: "success",
            })
          },
        },
        {
          id: "export-csv",
          label: "Xuất báo cáo CSV tháng 12",
          keywords: ["csv", "excel", "xuat file"],
          shortcut: "E C",
          icon: <FileSpreadsheetIcon />,
          onSelect: () => {
            setLastAction("Đã chạy lệnh: Xuất báo cáo CSV tháng 12")
            toast.add({
              title: "Đang xuất CSV",
              description: "Báo cáo tháng 12 sẵn sàng tải về.",
            })
          },
        },
      ],
    },
  ]

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <CommandPalette groups={groups} />
        <span className="text-xs text-muted-foreground">
          Hoặc nhấn <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono">Ctrl+K</kbd> /{" "}
          <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono">⌘K</kbd>
        </span>
      </div>
      <p className="text-sm text-muted-foreground">
        Kết quả gần nhất:{" "}
        <strong className="font-medium text-foreground">{lastAction}</strong>
      </p>
    </div>
  )
}

export function CommandPaletteDisabledDemo() {
  return (
    <CommandPalette
      disabled
      enableShortcut={false}
      triggerLabel="Bảng lệnh đang khoá..."
      groups={[
        {
          heading: "Chung",
          items: [{ id: "noop", label: "Mục mẫu", onSelect: () => {} }],
        },
      ]}
    />
  )
}
