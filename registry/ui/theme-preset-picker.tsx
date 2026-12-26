"use client"

import { useEffect, useState } from "react"
import { cn } from "cn"
import { CheckIcon, CopyIcon, PaletteIcon, RotateCcwIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { useCopyToClipboard } from "@/registry/hooks/use-copy-to-clipboard"

export type ThemePresetTokens = {
  primary: string
  "primary-foreground": string
  ring: string
  "sidebar-primary": string
  "sidebar-primary-foreground": string
}

export type ThemePreset = {
  id: string
  name: string
  /** Màu mẫu hiển thị trên nút chọn (chỉ để nhận diện trực quan). */
  swatch: string
  light: ThemePresetTokens
  dark: ThemePresetTokens
}

export type RadiusOption = {
  value: string
  label: string
}

/**
 * 5 bộ màu semantic OKLCH đã cân chỉnh tỷ lệ tương phản WCAG AA (>= 4,5:1)
 * cho cả nền sáng (:root) và nền tối (.dark).
 */
export const THEME_PRESETS: readonly ThemePreset[] = [
  {
    id: "neutral",
    name: "Mặc định Neutral",
    swatch: "oklch(0.205 0 0)",
    light: {
      primary: "oklch(0.205 0 0)",
      "primary-foreground": "oklch(0.985 0 0)",
      ring: "oklch(0.708 0 0)",
      "sidebar-primary": "oklch(0.205 0 0)",
      "sidebar-primary-foreground": "oklch(0.985 0 0)",
    },
    dark: {
      primary: "oklch(0.922 0 0)",
      "primary-foreground": "oklch(0.205 0 0)",
      ring: "oklch(0.556 0 0)",
      "sidebar-primary": "oklch(0.488 0.243 264.376)",
      "sidebar-primary-foreground": "oklch(0.985 0 0)",
    },
  },
  {
    id: "ocean",
    name: "Xanh Biển",
    swatch: "oklch(0.45 0.16 250)",
    light: {
      primary: "oklch(0.45 0.16 250)",
      "primary-foreground": "oklch(0.985 0 0)",
      ring: "oklch(0.55 0.15 250)",
      "sidebar-primary": "oklch(0.45 0.16 250)",
      "sidebar-primary-foreground": "oklch(0.985 0 0)",
    },
    dark: {
      primary: "oklch(0.76 0.13 245)",
      "primary-foreground": "oklch(0.18 0.03 250)",
      ring: "oklch(0.65 0.14 245)",
      "sidebar-primary": "oklch(0.76 0.13 245)",
      "sidebar-primary-foreground": "oklch(0.18 0.03 250)",
    },
  },
  {
    id: "emerald",
    name: "Ngọc Lục Bảo",
    swatch: "oklch(0.44 0.13 160)",
    light: {
      primary: "oklch(0.44 0.13 160)",
      "primary-foreground": "oklch(0.985 0 0)",
      ring: "oklch(0.55 0.12 160)",
      "sidebar-primary": "oklch(0.44 0.13 160)",
      "sidebar-primary-foreground": "oklch(0.985 0 0)",
    },
    dark: {
      primary: "oklch(0.78 0.13 160)",
      "primary-foreground": "oklch(0.17 0.03 160)",
      ring: "oklch(0.66 0.12 160)",
      "sidebar-primary": "oklch(0.78 0.13 160)",
      "sidebar-primary-foreground": "oklch(0.17 0.03 160)",
    },
  },
  {
    id: "amber",
    name: "Hổ Phách Ấm",
    swatch: "oklch(0.47 0.15 50)",
    light: {
      primary: "oklch(0.47 0.15 50)",
      "primary-foreground": "oklch(0.985 0 0)",
      ring: "oklch(0.58 0.14 55)",
      "sidebar-primary": "oklch(0.47 0.15 50)",
      "sidebar-primary-foreground": "oklch(0.985 0 0)",
    },
    dark: {
      primary: "oklch(0.80 0.15 70)",
      "primary-foreground": "oklch(0.19 0.03 55)",
      ring: "oklch(0.68 0.14 65)",
      "sidebar-primary": "oklch(0.80 0.15 70)",
      "sidebar-primary-foreground": "oklch(0.19 0.03 55)",
    },
  },
  {
    id: "rose",
    name: "Đỏ Hồng",
    swatch: "oklch(0.49 0.20 15)",
    light: {
      primary: "oklch(0.49 0.20 15)",
      "primary-foreground": "oklch(0.985 0 0)",
      ring: "oklch(0.60 0.18 15)",
      "sidebar-primary": "oklch(0.49 0.20 15)",
      "sidebar-primary-foreground": "oklch(0.985 0 0)",
    },
    dark: {
      primary: "oklch(0.78 0.15 15)",
      "primary-foreground": "oklch(0.18 0.03 15)",
      ring: "oklch(0.66 0.16 15)",
      "sidebar-primary": "oklch(0.78 0.15 15)",
      "sidebar-primary-foreground": "oklch(0.18 0.03 15)",
    },
  },
] as const

export const RADIUS_OPTIONS: readonly RadiusOption[] = [
  { value: "0rem", label: "0" },
  { value: "0.375rem", label: "Nhỏ" },
  { value: "0.625rem", label: "Vừa" },
  { value: "0.875rem", label: "Lớn" },
  { value: "1rem", label: "Tròn" },
] as const

const STYLE_ELEMENT_ID = "wk-theme-preset-override"
const DEFAULT_PRESET_ID = "neutral"
const DEFAULT_RADIUS = "0.625rem"

/** Sinh khối CSS variables cho `:root` và `.dark` để dán trực tiếp vào `app/globals.css`. */
export function buildThemeCssBlock(
  preset: ThemePreset,
  radius: string
): string {
  const lightEntries = Object.entries(preset.light)
    .map(([key, value]) => `  --${key}: ${value};`)
    .join("\n")
  const darkEntries = Object.entries(preset.dark)
    .map(([key, value]) => `  --${key}: ${value};`)
    .join("\n")

  return `:root {\n${lightEntries}\n  --radius: ${radius};\n}\n\n.dark {\n${darkEntries}\n}`
}

function applyThemeOverride(preset: ThemePreset, radius: string) {
  if (typeof document === "undefined") return
  const existing = document.getElementById(STYLE_ELEMENT_ID)
  const isDefault =
    preset.id === DEFAULT_PRESET_ID && radius === DEFAULT_RADIUS

  if (isDefault) {
    existing?.remove()
    return
  }

  const styleEl =
    existing instanceof HTMLStyleElement
      ? existing
      : document.createElement("style")
  styleEl.id = STYLE_ELEMENT_ID
  styleEl.textContent = buildThemeCssBlock(preset, radius)
  if (!styleEl.isConnected) {
    document.head.appendChild(styleEl)
  }
}

export type ThemePresetPickerProps = {
  /** Tự động áp dụng biến CSS lên tài liệu hiện tại để xem trực tiếp. Mặc định `true`. */
  applyToDocument?: boolean
  defaultPresetId?: string
  defaultRadius?: string
  disabled?: boolean
  className?: string
}

/**
 * Bộ chọn Theme Preset (màu semantic OKLCH + bo góc `--radius`) xem trực tiếp trên trang
 * và sao chép khối CSS variables cho `app/globals.css`.
 */
export function ThemePresetPicker({
  applyToDocument = true,
  defaultPresetId = DEFAULT_PRESET_ID,
  defaultRadius = DEFAULT_RADIUS,
  disabled = false,
  className,
}: ThemePresetPickerProps) {
  const [presetId, setPresetId] = useState(defaultPresetId)
  const [radius, setRadius] = useState(defaultRadius)
  const { copied, copy } = useCopyToClipboard()

  const activePreset =
    THEME_PRESETS.find((item) => item.id === presetId) ?? THEME_PRESETS[0]
  const cssBlock = buildThemeCssBlock(activePreset, radius)
  const isModified =
    activePreset.id !== DEFAULT_PRESET_ID || radius !== DEFAULT_RADIUS

  useEffect(() => {
    if (!applyToDocument) return
    applyThemeOverride(activePreset, radius)
  }, [activePreset, applyToDocument, radius])

  async function handleCopyCss() {
    if (disabled) return
    try {
      await copy(cssBlock)
      toast.add({
        title: "Đã sao chép biến CSS",
        description: "Dán vào app/globals.css để áp dụng bộ theme này.",
        type: "success",
      })
    } catch {
      toast.add({
        title: "Không thể sao chép",
        description: "Trình duyệt chặn quyền truy cập clipboard.",
        type: "error",
      })
    }
  }

  function handleReset() {
    if (disabled) return
    setPresetId(DEFAULT_PRESET_ID)
    setRadius(DEFAULT_RADIUS)
  }

  return (
    <div className={cn("flex flex-col gap-5", className)}>
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-sm font-medium text-foreground">
            <PaletteIcon aria-hidden="true" className="size-4 text-muted-foreground" />
            Màu chủ đạo semantic (WCAG AA)
          </span>
          {isModified && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={disabled}
              onClick={handleReset}
              className="gap-1.5 text-muted-foreground"
            >
              <RotateCcwIcon aria-hidden="true" className="size-3.5" />
              Khôi phục mặc định
            </Button>
          )}
        </div>

        <div
          role="radiogroup"
          aria-label="Chọn bộ màu giao diện"
          className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3"
        >
          {THEME_PRESETS.map((preset) => {
            const isSelected = preset.id === activePreset.id
            return (
              <button
                key={preset.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={disabled}
                onClick={() => setPresetId(preset.id)}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50",
                  isSelected
                    ? "border-primary bg-primary/10 font-medium text-foreground"
                    : "border-border bg-card text-foreground hover:bg-muted/50"
                )}
              >
                <span
                  aria-hidden="true"
                  className="size-4 shrink-0 rounded-full border border-foreground/15"
                  style={{ backgroundColor: preset.swatch }}
                />
                <span className="min-w-0 flex-1 truncate">{preset.name}</span>
                {isSelected && (
                  <CheckIcon aria-hidden="true" className="size-4 shrink-0 text-primary" />
                )}
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-foreground">
          Bo góc (<code className="font-mono text-xs">--radius</code>)
        </span>
        <div
          role="radiogroup"
          aria-label="Chọn độ bo góc"
          className="flex flex-wrap gap-2"
        >
          {RADIUS_OPTIONS.map((option) => {
            const isSelected = option.value === radius
            return (
              <Button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                variant={isSelected ? "default" : "outline"}
                size="sm"
                disabled={disabled}
                onClick={() => setRadius(option.value)}
              >
                {option.label} ({option.value})
              </Button>
            )
          })}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            Khối CSS variables cho <code className="font-mono">app/globals.css</code>
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={() => void handleCopyCss()}
            className="gap-1.5"
          >
            {copied ? (
              <CheckIcon aria-hidden="true" className="size-3.5 text-primary" />
            ) : (
              <CopyIcon aria-hidden="true" className="size-3.5" />
            )}
            <span>{copied ? "Đã sao chép" : "Copy CSS"}</span>
          </Button>
        </div>

        <pre
          translate="no"
          className="overflow-x-auto rounded-lg border border-border bg-muted/60 p-3 font-mono text-xs text-foreground"
        >
          <code>{cssBlock}</code>
        </pre>
      </div>
    </div>
  )
}
