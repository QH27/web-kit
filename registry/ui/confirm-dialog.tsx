"use client"

import * as React from "react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

export type ConfirmOptions = {
  title: string
  description?: string
  confirmLabel?: string
  cancelLabel?: string
  variant?: "default" | "destructive"
}

type ConfirmFn = (options: ConfirmOptions) => Promise<boolean>

type PendingRequest = {
  options: ConfirmOptions
  resolve: (confirmed: boolean) => void
}

const ConfirmContext = React.createContext<ConfirmFn | null>(null)

/** Provider dựng hộp thoại xác nhận dạng promise (`await confirm({ title })`). */
export function ConfirmDialogProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [queue, setQueue] = React.useState<PendingRequest[]>([])
  const queueRef = React.useRef<PendingRequest[]>([])

  React.useEffect(() => {
    queueRef.current = queue
  }, [queue])

  // Dọn các promise đang chờ khi provider unmount để tránh treo người gọi.
  React.useEffect(() => {
    return () => {
      for (const pending of queueRef.current) {
        pending.resolve(false)
      }
    }
  }, [])

  const confirm = React.useCallback<ConfirmFn>((options) => {
    return new Promise<boolean>((resolve) => {
      setQueue((prev) => [...prev, { options, resolve }])
    })
  }, [])

  const current = queue[0]

  function settleRequest(target: PendingRequest | undefined, confirmed: boolean) {
    if (!target) return
    setQueue((prev) => {
      if (!prev.includes(target)) return prev
      target.resolve(confirmed)
      return prev.filter((item) => item !== target)
    })
  }

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      <AlertDialog
        open={Boolean(current)}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) settleRequest(current, false)
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{current?.options.title ?? ""}</AlertDialogTitle>
            {current?.options.description && (
              <AlertDialogDescription>
                {current.options.description}
              </AlertDialogDescription>
            )}
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>
              {current?.options.cancelLabel ?? "Huỷ"}
            </AlertDialogCancel>
            <AlertDialogAction
              variant={current?.options.variant ?? "default"}
              onClick={() => settleRequest(current, true)}
            >
              {current?.options.confirmLabel ?? "Xác nhận"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </ConfirmContext.Provider>
  )
}

/** Trả về hàm `confirm(options) => Promise<boolean>`. Phải dùng trong `ConfirmDialogProvider`. */
export function useConfirm(): ConfirmFn {
  const confirm = React.useContext(ConfirmContext)
  if (!confirm) {
    throw new Error("useConfirm phải được gọi bên trong ConfirmDialogProvider.")
  }
  return confirm
}
