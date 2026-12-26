"use client"

import {
  environmentManager,
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query"
import { MotionConfig } from "motion/react"
import { ThemeProvider } from "next-themes"

import { Toaster } from "@/components/ui/toast"
import { ApiError } from "@/lib/api/errors"

function handleError(error: Error) {
  // Mất mạng hoặc phản hồi sai contract. Giao diện chỉ báo chung và TanStack
  // Query không tự ghi log, nên chi tiết phải nằm ở đây.
  if (!(error instanceof ApiError)) {
    console.error(error)
    return
  }
  // Chỗ duy nhất xử lý 401 ở trình duyệt. `invalid_credentials` là gõ sai mật
  // khẩu, phiên không hỏng, nên để form login tự hiện.
  if (error.statusCode === 401 && error.errorCode !== "invalid_credentials") {
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- cố ý tải lại cả trang: dữ liệu của phiên cũ không được ở lại trong cache
    window.location.assign("/login")
  }
}

function makeQueryClient() {
  return new QueryClient({
    queryCache: new QueryCache({ onError: handleError }),
    mutationCache: new MutationCache({ onError: handleError }),
    defaultOptions: { queries: { retry: false } },
  })
}

let browserQueryClient: QueryClient | undefined

// Theo hướng dẫn App Router của TanStack Query: server tạo client mới cho mỗi
// request, trình duyệt giữ một client kể cả khi React bỏ lần render đầu.
function getQueryClient() {
  if (environmentManager.isServer()) return makeQueryClient()
  browserQueryClient ??= makeQueryClient()
  return browserQueryClient
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <QueryClientProvider client={getQueryClient()}>
          {children}
          <Toaster />
        </QueryClientProvider>
      </ThemeProvider>
    </MotionConfig>
  )
}
