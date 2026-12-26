"use client"

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import { cn } from "cn"
import { CheckIcon, CircleAlertIcon } from "lucide-react"
import {
  useForm,
  type DefaultValues,
  type FieldPath,
  type FieldValues,
  type UseFormReturn,
} from "react-hook-form"
import type * as z from "zod"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"

export type FormFieldError = {
  field: string
  message: string
}

export type MultiStepServerError = {
  message: string
  errorCode?: string
  fieldErrors?: readonly FormFieldError[]
}

export type MultiStepRenderContext<TValues extends FieldValues> = {
  form: UseFormReturn<TValues>
  stepIndex: number
  totalSteps: number
  disabled: boolean
}

export type MultiStepDefinition<TValues extends FieldValues> = {
  id: string
  title: string
  description?: string
  /** Danh sách field thuộc bước này để kiểm tra bước hiện tại và tự lùi bước khi server trả `fieldErrors`. */
  fields: readonly FieldPath<TValues>[]
  /** Schema Zod 4 riêng cho bước này — chỉ chạy trên bước đang mở khi bấm Tiếp tục. */
  schema: z.ZodType<unknown>
  render: (context: MultiStepRenderContext<TValues>) => ReactNode
}

export type MultiStepFormProps<TValues extends FieldValues> = {
  steps: readonly MultiStepDefinition<TValues>[]
  defaultValues: DefaultValues<TValues>
  onSubmit: (values: TValues, form: UseFormReturn<TValues>) => unknown
  initialStep?: number
  disabled?: boolean
  isLoading?: boolean
  allowStepNavigation?: boolean
  backLabel?: string
  nextLabel?: string
  submitLabel?: string
  errorTitle?: string
  onStepChange?: (stepIndex: number) => void
  className?: string
}

function clampStep(step: number, total: number): number {
  if (total <= 0) return 0
  return Math.min(Math.max(step, 0), total - 1)
}

function findFieldLocation<TValues extends FieldValues>(
  steps: readonly MultiStepDefinition<TValues>[],
  rawField: string
): { stepIndex: number; field: FieldPath<TValues> } | null {
  for (let stepIndex = 0; stepIndex < steps.length; stepIndex++) {
    for (const field of steps[stepIndex].fields) {
      if (field === rawField) {
        return { stepIndex, field }
      }
    }
  }
  return null
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function parseFieldErrors(value: unknown): FormFieldError[] {
  if (!Array.isArray(value)) return []
  const parsed: FormFieldError[] = []
  for (const item of value) {
    if (
      isPlainRecord(item) &&
      typeof item.field === "string" &&
      typeof item.message === "string"
    ) {
      parsed.push({ field: item.field, message: item.message })
    }
  }
  return parsed
}

function extractServerError(error: unknown): MultiStepServerError {
  if (isPlainRecord(error)) {
    const fieldErrors = parseFieldErrors(error.fieldErrors)
    const message =
      typeof error.message === "string" && error.message.trim() !== ""
        ? error.message
        : "Có lỗi xảy ra. Vui lòng thử lại."
    const errorCode =
      typeof error.errorCode === "string" ? error.errorCode : undefined
    return { message, errorCode, fieldErrors }
  }
  return { message: "Có lỗi xảy ra. Vui lòng thử lại.", fieldErrors: [] }
}

/**
 * Form nhiều bước dùng React Hook Form + Zod 4 + FieldGroup.
 * Mỗi bước có schema riêng, chỉ validate bước đang mở khi đi tiếp, giữ nguyên giá trị khi quay lại
 * và tự ánh xạ `400 validation_failed` (`fieldErrors`) về đúng bước chứa ô bị lỗi.
 */
export function MultiStepForm<TValues extends FieldValues>({
  steps,
  defaultValues,
  onSubmit,
  initialStep = 0,
  disabled = false,
  isLoading = false,
  allowStepNavigation = true,
  backLabel = "Quay lại",
  nextLabel = "Tiếp tục",
  submitLabel = "Hoàn tất",
  errorTitle = "Không thể gửi biểu mẫu",
  onStepChange,
  className,
}: MultiStepFormProps<TValues>) {
  const [stepIndex, setStepIndex] = useState(() =>
    clampStep(initialStep, steps.length)
  )
  const [isSubmitting, setIsSubmitting] = useState(false)
  const submittingRef = useRef(false)
  const pendingFocusRef = useRef<FieldPath<TValues> | null>(null)
  const hasRootErrorRef = useRef(false)
  const stepsRef = useRef(steps)

  const form = useForm<TValues>({
    defaultValues,
    shouldUnregister: false,
  })

  const rootError = form.formState.errors.root

  useEffect(() => {
    stepsRef.current = steps
    hasRootErrorRef.current = Boolean(rootError)
  }, [steps, rootError])

  useEffect(() => {
    return form.subscribe({
      formState: { values: true },
      callback: ({ name }) => {
        if (!name) return
        const location = findFieldLocation(stepsRef.current, name)
        if (location && form.getFieldState(location.field).error) {
          form.clearErrors(location.field)
        }
        if (hasRootErrorRef.current) {
          form.clearErrors("root")
        }
      },
    })
  }, [form])

  useEffect(() => {
    if (!pendingFocusRef.current) return
    const targetField = pendingFocusRef.current
    pendingFocusRef.current = null
    form.setFocus(targetField)
  }, [form, stepIndex])

  if (steps.length === 0) return null

  const safeIndex = clampStep(stepIndex, steps.length)
  const activeStep = steps[safeIndex]
  const isFirstStep = safeIndex === 0
  const isLastStep = safeIndex === steps.length - 1
  const isBusy = isSubmitting || isLoading

  function goToStep(nextIndex: number) {
    const clamped = clampStep(nextIndex, steps.length)
    setStepIndex(clamped)
    onStepChange?.(clamped)
  }

  async function validateStep(
    index: number,
    values: TValues,
    shouldFocusErrors: boolean
  ): Promise<{ ok: true; data: unknown } | { ok: false; firstField: FieldPath<TValues> | null }> {
    const step = steps[index]
    form.clearErrors(step.fields)
    const parsed = await step.schema.safeParseAsync(values)
    if (parsed.success) {
      return { ok: true, data: parsed.data }
    }

    const seenFields = new Set<FieldPath<TValues>>()
    const matchedIssues: Array<{ field: FieldPath<TValues>; message: string }> = []
    let fallbackRootMessage: string | null = null

    for (const issue of parsed.error.issues) {
      const rawPath = issue.path.map(String).join(".")
      const location = findFieldLocation([step], rawPath)
      if (location) {
        if (!seenFields.has(location.field)) {
          seenFields.add(location.field)
          matchedIssues.push({ field: location.field, message: issue.message })
        }
      } else if (fallbackRootMessage === null) {
        fallbackRootMessage = issue.message
      }
    }

    // Đặt lỗi từ dưới lên để focus dừng ở ô sai đầu tiên trên bước hiện tại.
    for (const issue of [...matchedIssues].reverse()) {
      form.setError(
        issue.field,
        { type: "validation", message: issue.message },
        { shouldFocus: shouldFocusErrors }
      )
    }

    if (fallbackRootMessage !== null) {
      form.setError("root", {
        type: "validation",
        message: fallbackRootMessage,
      })
    }

    return { ok: false, firstField: matchedIssues[0]?.field ?? null }
  }

  async function handleNext() {
    if (isBusy || disabled) return
    form.clearErrors("root")
    const result = await validateStep(safeIndex, form.getValues(), true)
    if (!result.ok) return
    goToStep(safeIndex + 1)
  }

  async function handleFinalSubmit() {
    if (isBusy || disabled || submittingRef.current) return
    form.clearErrors("root")

    const rawValues = form.getValues()
    const currentValidation = await validateStep(safeIndex, rawValues, true)
    if (!currentValidation.ok) return

    const merged: TValues = { ...rawValues }
    for (let i = 0; i < steps.length; i++) {
      const validation =
        i === safeIndex
          ? currentValidation
          : await validateStep(i, rawValues, false)
      if (!validation.ok) {
        pendingFocusRef.current = validation.firstField
        goToStep(i)
        return
      }
      if (isPlainRecord(validation.data)) {
        Object.assign(merged, validation.data)
      }
    }

    submittingRef.current = true
    setIsSubmitting(true)
    try {
      await onSubmit(merged, form)
    } catch (error) {
      const serverError = extractServerError(error)
      const fieldErrors = serverError.fieldErrors ?? []

      if (fieldErrors.length === 0) {
        form.setError("root", { type: "server", message: serverError.message })
      } else {
        const matched: Array<{
          stepIndex: number
          field: FieldPath<TValues>
          message: string
        }> = []
        let unmatchedMessage: string | null = null

        for (const item of fieldErrors) {
          const location = findFieldLocation(steps, item.field)
          if (location) {
            matched.push({ ...location, message: item.message })
          } else if (unmatchedMessage === null) {
            unmatchedMessage = item.message
          }
        }

        if (matched.length > 0) {
          let earliestStep = matched[0].stepIndex
          for (const item of matched) {
            if (item.stepIndex < earliestStep) {
              earliestStep = item.stepIndex
            }
          }

          const switchingStep = earliestStep !== safeIndex
          const firstFieldInTargetStep =
            matched.find((item) => item.stepIndex === earliestStep)?.field ??
            null

          for (const item of [...matched].reverse()) {
            form.setError(
              item.field,
              { type: "server", message: item.message },
              {
                shouldFocus:
                  !switchingStep && item.stepIndex === earliestStep,
              }
            )
          }

          if (switchingStep) {
            pendingFocusRef.current = firstFieldInTargetStep
            goToStep(earliestStep)
          }
        }

        if (unmatchedMessage !== null || matched.length === 0) {
          form.setError("root", {
            type: "server",
            message: unmatchedMessage ?? serverError.message,
          })
        }
      }
    } finally {
      submittingRef.current = false
      setIsSubmitting(false)
    }
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isLastStep) {
      void handleFinalSubmit()
    } else {
      void handleNext()
    }
  }

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <nav aria-label="Tiến độ các bước" className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">
            {activeStep.title}
          </span>
          <span className="shrink-0 tabular-nums">
            Bước {safeIndex + 1} / {steps.length}
          </span>
        </div>
        <ol className="grid grid-cols-1 gap-2 sm:grid-cols-[repeat(auto-fit,minmax(140px,1fr))]">
          {steps.map((step, index) => {
            const isActive = index === safeIndex
            const isCompleted = index < safeIndex
            const canJump =
              allowStepNavigation && isCompleted && !isBusy && !disabled

            return (
              <li key={step.id} className="min-w-0">
                <button
                  type="button"
                  disabled={!canJump}
                  aria-current={isActive ? "step" : undefined}
                  onClick={() => {
                    if (canJump) goToStep(index)
                  }}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
                    isActive &&
                      "border-primary bg-primary/5 font-medium text-foreground",
                    isCompleted &&
                      "border-border bg-card text-foreground hover:bg-muted/60",
                    !isActive &&
                      !isCompleted &&
                      "border-border/70 bg-muted/30 text-muted-foreground",
                    !canJump && !isActive && "cursor-default"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-medium tabular-nums",
                      isActive && "bg-primary text-primary-foreground",
                      isCompleted &&
                        "border border-primary/30 bg-primary/15 text-primary",
                      !isActive &&
                        !isCompleted &&
                        "bg-muted text-muted-foreground"
                    )}
                  >
                    {isCompleted ? (
                      <CheckIcon className="size-3.5" />
                    ) : (
                      index + 1
                    )}
                  </span>
                  <span className="min-w-0 truncate">{step.title}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </nav>

      <form noValidate onSubmit={handleFormSubmit} className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h3 className="text-base font-medium text-foreground">
            {activeStep.title}
          </h3>
          {activeStep.description && (
            <p className="text-sm text-muted-foreground">
              {activeStep.description}
            </p>
          )}
        </div>

        <FieldGroup>
          {rootError && (
            <Alert variant="destructive" role="alert">
              <CircleAlertIcon aria-hidden="true" />
              <AlertTitle>{errorTitle}</AlertTitle>
              <AlertDescription>{rootError.message}</AlertDescription>
            </Alert>
          )}
          {activeStep.render({
            form,
            stepIndex: safeIndex,
            totalSteps: steps.length,
            disabled: isBusy || disabled,
          })}
        </FieldGroup>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
          {!isFirstStep ? (
            <Button
              type="button"
              variant="outline"
              disabled={isBusy || disabled}
              onClick={() => {
                if (isBusy || disabled) return
                form.clearErrors("root")
                goToStep(safeIndex - 1)
              }}
            >
              {backLabel}
            </Button>
          ) : (
            <span />
          )}

          {isLastStep ? (
            <Button
              type="submit"
              disabled={isBusy || disabled}
              focusableWhenDisabled
              className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
            >
              {isBusy && (
                <Spinner data-icon="inline-start" aria-label="Đang gửi" />
              )}
              {submitLabel}
            </Button>
          ) : (
            <Button
              type="submit"
              disabled={isBusy || disabled}
              focusableWhenDisabled
              className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
            >
              {nextLabel}
            </Button>
          )}
        </div>
      </form>
    </div>
  )
}
