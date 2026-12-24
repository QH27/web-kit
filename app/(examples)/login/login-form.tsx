"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { CircleAlertIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import { Controller, useForm } from "react-hook-form"
import type * as z from "zod"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "@/components/ui/toast"
import { loginSchema, userSchema } from "@/lib/api/auth-schemas"
import { browserApi } from "@/lib/api/browser"
import { ApiError } from "@/lib/api/errors"

type LoginValues = z.infer<typeof loginSchema>

const fieldNameSchema = loginSchema.keyof()

export function LoginForm() {
  const router = useRouter()
  const queryClient = useQueryClient()
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  })

  const login = useMutation({
    mutationFn: (values: LoginValues) =>
      browserApi("/api/auth/login", userSchema, {
        method: "POST",
        body: values,
      }),
    onSuccess() {
      // Dữ liệu của phiên trước không được ở lại trong cache.
      queryClient.removeQueries()
      toast.add({ title: "Đã đăng nhập", type: "success" })
      router.replace("/")
    },
    onError(error) {
      if (!(error instanceof ApiError)) {
        form.setError("root", {
          message: "Máy chủ chưa phản hồi đúng. Kiểm tra mạng rồi thử lại.",
        })
        return
      }
      if (error.fieldErrors.length === 0) {
        form.setError("root", { message: error.message })
      }
      // Đi từ dưới lên để focus dừng ở ô lỗi đầu tiên. Lỗi của field không có
      // trong form thì hiện trên đầu form.
      for (const { field, message } of [...error.fieldErrors].reverse()) {
        const name = fieldNameSchema.safeParse(field)
        form.setError(
          name.success ? name.data : "root",
          { message },
          { shouldFocus: true }
        )
      }
    },
  })

  const rootError = form.formState.errors.root

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit((values) => login.mutate(values))}
    >
      <FieldGroup>
        {rootError && (
          <Alert variant="destructive">
            <CircleAlertIcon aria-hidden="true" />
            <AlertTitle>Chưa đăng nhập được</AlertTitle>
            <AlertDescription>{rootError.message}</AlertDescription>
          </Alert>
        )}
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                {...field}
                id="email"
                type="email"
                autoComplete="username"
                spellCheck={false}
                aria-invalid={fieldState.invalid}
                aria-describedby={fieldState.invalid ? "email-error" : undefined}
              />
              <FieldError id="email-error" errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="password">Mật khẩu</FieldLabel>
              <Input
                {...field}
                id="password"
                type="password"
                autoComplete="current-password"
                aria-invalid={fieldState.invalid}
                aria-describedby={
                  fieldState.invalid ? "password-error" : undefined
                }
              />
              <FieldError id="password-error" errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Button
          type="submit"
          // Khoá mà vẫn giữ focus, để người dùng bàn phím gửi lại được ngay.
          disabled={login.isPending}
          focusableWhenDisabled
          className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
        >
          {login.isPending && (
            <Spinner data-icon="inline-start" aria-label="Đang gửi" />
          )}
          Đăng nhập
        </Button>
      </FieldGroup>
    </form>
  )
}
