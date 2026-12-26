"use client"

import { useState } from "react"
import { Controller } from "react-hook-form"
import * as z from "zod"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { ApiError } from "@/lib/api/errors"
import {
  MultiStepForm,
  type MultiStepDefinition,
} from "@/registry/blocks/multi-step-form/multi-step-form"

const step1Schema = z.object({
  fullName: z.string().trim().min(2, "Họ tên cần tối thiểu 2 ký tự"),
  email: z.email("Email chưa đúng định dạng"),
})

const step2Schema = z.object({
  company: z.string().trim().min(2, "Tên tổ chức cần tối thiểu 2 ký tự"),
  taxCode: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || /^[0-9]{10}(-[0-9]{3})?$/.test(value),
      "Mã số thuế gồm 10 chữ số (hoặc 10-3 chữ số)"
    ),
})

const step3Schema = z.object({
  note: z.string().trim().min(5, "Ghi chú cần tối thiểu 5 ký tự"),
})

type OnboardingValues = {
  fullName: string
  email: string
  company: string
  taxCode: string
  note: string
}

function buildSteps(prefix: string): readonly MultiStepDefinition<OnboardingValues>[] {
  return [
    {
      id: "personal",
      title: "Thông tin liên hệ",
      description: "Thông tin người đại diện nhận tài khoản quản trị.",
      fields: ["fullName", "email"],
      schema: step1Schema,
      render: ({ form, disabled }) => (
        <>
          <Controller
            name="fullName"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${prefix}-fullName`}>Họ và tên</FieldLabel>
                <Input
                  {...field}
                  id={`${prefix}-fullName`}
                  placeholder="Nguyễn Văn An"
                  disabled={disabled}
                  aria-invalid={fieldState.invalid}
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${prefix}-email`}>Email công việc</FieldLabel>
                <Input
                  {...field}
                  id={`${prefix}-email`}
                  type="email"
                  spellCheck={false}
                  placeholder="an.nguyen@congty.vn"
                  disabled={disabled}
                  aria-invalid={fieldState.invalid}
                />
                <FieldDescription>
                  Dùng làm tài khoản đăng nhập chính.
                </FieldDescription>
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        </>
      ),
    },
    {
      id: "organization",
      title: "Doanh nghiệp",
      description: "Thông tin xuất hoá đơn điện tử và định danh tổ chức.",
      fields: ["company", "taxCode"],
      schema: step2Schema,
      render: ({ form, disabled }) => (
        <>
          <Controller
            name="company"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${prefix}-company`}>Tên công ty</FieldLabel>
                <Input
                  {...field}
                  id={`${prefix}-company`}
                  placeholder="Công ty TNHH Giải pháp Số Phương Nam"
                  disabled={disabled}
                  aria-invalid={fieldState.invalid}
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="taxCode"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${prefix}-taxCode`}>
                  Mã số thuế (không bắt buộc)
                </FieldLabel>
                <Input
                  {...field}
                  id={`${prefix}-taxCode`}
                  inputMode="numeric"
                  placeholder="0312345678"
                  disabled={disabled}
                  aria-invalid={fieldState.invalid}
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        </>
      ),
    },
    {
      id: "confirm",
      title: "Xác nhận yêu cầu",
      description: "Ghi chú thêm cho đội triển khai trước khi hoàn tất.",
      fields: ["note"],
      schema: step3Schema,
      render: ({ form, disabled }) => (
        <Controller
          name="note"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`${prefix}-note`}>Ghi chú triển khai</FieldLabel>
              <Textarea
                {...field}
                id={`${prefix}-note`}
                rows={3}
                placeholder="Cần kích hoạt phân quyền kế toán và xuất báo cáo CSV..."
                disabled={disabled}
                aria-invalid={fieldState.invalid}
              />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
      ),
    },
  ]
}

const interactiveSteps = buildSteps("interactive")
const loadingSteps = buildSteps("loading")
const disabledSteps = buildSteps("disabled")

const longTitleSteps: readonly MultiStepDefinition<OnboardingValues>[] = [
  {
    ...interactiveSteps[0],
    id: "long-1",
    title: "Thông tin người đại diện pháp luật và tài khoản quản trị hệ thống",
    description:
      "Kiểm tra khả năng xuống dòng, cắt gọn tiêu đề bước và hiển thị đầy đủ tiếng Việt có dấu trên màn hình 375px.",
  },
  {
    ...interactiveSteps[1],
    id: "long-2",
    title: "Hồ sơ doanh nghiệp, địa chỉ xuất hoá đơn giá trị gia tăng điện tử",
  },
  {
    ...interactiveSteps[2],
    id: "long-3",
    title: "Kiểm tra lại toàn bộ cam kết bảo mật và xác nhận khởi tạo không gian làm việc",
  },
]

type SubmitMode = "success" | "validation_failed" | "conflict"

export function MultiStepFormInteractiveDemo() {
  const [mode, setMode] = useState<SubmitMode>("success")
  const [submitted, setSubmitted] = useState<OnboardingValues | null>(null)

  async function handleSubmit(values: OnboardingValues) {
    setSubmitted(null)
    await new Promise((resolve) => setTimeout(resolve, 400))

    if (mode === "validation_failed") {
      throw new ApiError({
        statusCode: 400,
        errorCode: "validation_failed",
        message: "Dữ liệu không hợp lệ",
        fieldErrors: [
          {
            field: "email",
            message: "Email này đã tồn tại trên hệ thống — form tự lùi về bước 1.",
          },
        ],
        requestId: "req_demo_400",
      })
    }

    if (mode === "conflict") {
      throw new ApiError({
        statusCode: 409,
        errorCode: "conflict",
        message: "Hồ sơ doanh nghiệp này đang chờ duyệt, vui lòng thử lại sau.",
        requestId: "req_demo_409",
      })
    }

    setSubmitted(values)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-muted-foreground">
          Kịch bản khi bấm Hoàn tất:
        </span>
        <ToggleGroup
          value={[mode]}
          className="max-w-full flex-wrap"
          onValueChange={(next) => {
            const picked = next[0]
            if (
              picked === "success" ||
              picked === "validation_failed" ||
              picked === "conflict"
            ) {
              setMode(picked)
            }
          }}
        >
          <ToggleGroupItem value="success" size="sm">
            Thành công (201)
          </ToggleGroupItem>
          <ToggleGroupItem value="validation_failed" size="sm">
            Lỗi 400 fieldErrors
          </ToggleGroupItem>
          <ToggleGroupItem value="conflict" size="sm">
            Lỗi 409 chung
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <MultiStepForm
        steps={interactiveSteps}
        defaultValues={{
          fullName: "Nguyễn Minh Khôi",
          email: "khoi.nguyen@phuongnam.vn",
          company: "Công ty TNHH Giải pháp Số Phương Nam",
          taxCode: "0312345678",
          note: "Kích hoạt dùng thử cho đội vận hành 15 nhân sự.",
        }}
        onSubmit={handleSubmit}
      />

      {submitted && (
        <pre className="overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs text-foreground">
          {JSON.stringify(submitted, null, 2)}
        </pre>
      )}
    </div>
  )
}

export function MultiStepFormLoadingDemo() {
  return (
    <MultiStepForm
      steps={loadingSteps}
      initialStep={2}
      isLoading
      defaultValues={{
        fullName: "Trần Thị Lan",
        email: "lan@congty.vn",
        company: "Công ty Cổ phần Thương mại Hoàng Hà",
        taxCode: "0109876543",
        note: "Đang gửi dữ liệu lên máy chủ...",
      }}
      onSubmit={() => {}}
    />
  )
}

export function MultiStepFormDisabledDemo() {
  return (
    <MultiStepForm
      steps={disabledSteps}
      initialStep={1}
      disabled
      defaultValues={{
        fullName: "Lê Hoàng Nam",
        email: "nam@congty.vn",
        company: "TNHH Tư vấn Tài chính Việt",
        taxCode: "0314455667",
        note: "Chỉ xem, không cho chỉnh sửa.",
      }}
      onSubmit={() => {}}
    />
  )
}

export function MultiStepFormLongTextDemo() {
  return (
    <MultiStepForm
      steps={longTitleSteps}
      defaultValues={{
        fullName: "Nguyễn Thị Hoàng Oanh — Trưởng phòng Kế hoạch Đầu tư",
        email: "hoang.oanh.ke.hoach@tapdoancongnghephuongnam.com.vn",
        company:
          "Tổng Công ty Cổ phần Phát triển Hạ tầng Công nghệ Thông tin và Chuyển đổi số Miền Nam",
        taxCode: "0312345678-001",
        note: "Cần hỗ trợ di chuyển toàn bộ dữ liệu hoá đơn từ hệ thống cũ sang chuẩn API v1.",
      }}
      onSubmit={() => {}}
    />
  )
}
