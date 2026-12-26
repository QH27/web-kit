import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { Controller } from "react-hook-form"
import { describe, expect, it, vi } from "vitest"
import * as z from "zod"

import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { ApiError } from "@/lib/api/errors"
import {
  MultiStepForm,
  type MultiStepDefinition,
} from "@/registry/blocks/multi-step-form/multi-step-form"

const accountSchema = z.object({
  fullName: z.string().trim().min(2, "Họ tên tối thiểu 2 ký tự"),
  email: z.email("Email không đúng định dạng"),
})

const companySchema = z.object({
  company: z.string().trim().min(2, "Tên công ty tối thiểu 2 ký tự"),
})

const confirmSchema = z.object({
  note: z.string().trim().min(3, "Ghi chú tối thiểu 3 ký tự"),
})

type DemoValues = {
  fullName: string
  email: string
  company: string
  note: string
}

const defaultValues: DemoValues = {
  fullName: "",
  email: "",
  company: "",
  note: "",
}

const steps: readonly MultiStepDefinition<DemoValues>[] = [
  {
    id: "account",
    title: "Thông tin cá nhân",
    description: "Nhập họ tên và email nhận thông báo.",
    fields: ["fullName", "email"],
    schema: accountSchema,
    render: ({ form, disabled }) => (
      <>
        <Controller
          name="fullName"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="msf-fullName">Họ tên</FieldLabel>
              <Input
                {...field}
                id="msf-fullName"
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
              <FieldLabel htmlFor="msf-email">Email</FieldLabel>
              <Input
                {...field}
                id="msf-email"
                type="email"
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
    id: "company",
    title: "Tổ chức",
    fields: ["company"],
    schema: companySchema,
    render: ({ form, disabled }) => (
      <Controller
        name="company"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="msf-company">Tên công ty</FieldLabel>
            <Input
              {...field}
              id="msf-company"
              disabled={disabled}
              aria-invalid={fieldState.invalid}
            />
            <FieldError errors={[fieldState.error]} />
          </Field>
        )}
      />
    ),
  },
  {
    id: "confirm",
    title: "Xác nhận",
    fields: ["note"],
    schema: confirmSchema,
    render: ({ form, disabled }) => (
      <Controller
        name="note"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="msf-note">Ghi chú</FieldLabel>
            <Input
              {...field}
              id="msf-note"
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

describe("MultiStepForm", () => {
  it("chỉ validate bước đang mở, chặn đi tiếp khi sai và giữ dữ liệu khi quay lại", async () => {
    const onSubmit = vi.fn()
    render(
      <MultiStepForm
        steps={steps}
        defaultValues={defaultValues}
        onSubmit={onSubmit}
      />
    )

    // Bấm Tiếp tục khi bước 1 chưa nhập -> báo lỗi bước 1, không báo lỗi bước 2
    fireEvent.click(screen.getByRole("button", { name: "Tiếp tục" }))

    expect(await screen.findByText("Họ tên tối thiểu 2 ký tự")).toBeTruthy()
    expect(screen.getByText("Email không đúng định dạng")).toBeTruthy()
    expect(screen.queryByText("Tên công ty tối thiểu 2 ký tự")).toBeNull()
    expect(onSubmit).not.toHaveBeenCalled()

    // Nhập hợp lệ bước 1 rồi sang bước 2
    fireEvent.change(screen.getByLabelText("Họ tên"), {
      target: { value: "Nguyễn Văn An" },
    })
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "an@example.com" },
    })
    fireEvent.click(screen.getByRole("button", { name: "Tiếp tục" }))

    expect(await screen.findByLabelText("Tên công ty")).toBeTruthy()
    // Bước 2 vừa mở chưa bị báo lỗi sẵn
    expect(screen.queryByText("Tên công ty tối thiểu 2 ký tự")).toBeNull()

    // Nhập dở bước 2, bấm Quay lại (không bị chặn validate), giá trị bước 1 vẫn còn
    fireEvent.change(screen.getByLabelText("Tên công ty"), {
      target: { value: "Công ty Minh An" },
    })
    fireEvent.click(screen.getByRole("button", { name: "Quay lại" }))

    const fullNameInput = (await screen.findByLabelText(
      "Họ tên"
    )) as HTMLInputElement
    expect(fullNameInput.value).toBe("Nguyễn Văn An")

    // Đi tiếp lại sang bước 2 -> giá trị bước 2 vẫn được giữ
    fireEvent.click(screen.getByRole("button", { name: "Tiếp tục" }))
    const companyInput = (await screen.findByLabelText(
      "Tên công ty"
    )) as HTMLInputElement
    expect(companyInput.value).toBe("Công ty Minh An")

    // Sang bước 3 và hoàn tất
    fireEvent.click(screen.getByRole("button", { name: "Tiếp tục" }))
    fireEvent.change(await screen.findByLabelText("Ghi chú"), {
      target: { value: "Giao giờ hành chính" },
    })
    fireEvent.click(screen.getByRole("button", { name: "Hoàn tất" }))

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1)
    })
    expect(onSubmit.mock.calls[0]?.[0]).toEqual({
      fullName: "Nguyễn Văn An",
      email: "an@example.com",
      company: "Công ty Minh An",
      note: "Giao giờ hành chính",
    })
  })

  it("đổ fieldErrors của lỗi 400 validation_failed xuống đúng field và quay về bước chứa field đó", async () => {
    const onSubmit = vi.fn().mockRejectedValue(
      new ApiError({
        statusCode: 400,
        errorCode: "validation_failed",
        message: "Dữ liệu không hợp lệ",
        fieldErrors: [
          { field: "email", message: "Email đã tồn tại trong hệ thống" },
          { field: "note", message: "Ghi chú chứa từ không hợp lệ" },
        ],
        requestId: "req-400-test",
      })
    )

    render(
      <MultiStepForm
        steps={steps}
        defaultValues={{
          fullName: "Trần Thị Bích",
          email: "bich@example.com",
          company: "TNHH Bích Ngọc",
          note: "Yêu cầu xuất hoá đơn đỏ",
        }}
        initialStep={2}
        onSubmit={onSubmit}
      />
    )

    fireEvent.click(screen.getByRole("button", { name: "Hoàn tất" }))

    // Phải tự lùi về bước 1 (nơi chứa field "email") và hiện lỗi ngay dưới ô email
    expect(
      await screen.findByText("Email đã tồn tại trong hệ thống")
    ).toBeTruthy()
    const emailInput = screen.getByLabelText("Email") as HTMLInputElement
    expect(emailInput.value).toBe("bich@example.com")
    expect(emailInput.getAttribute("aria-invalid")).toBe("true")
  })

  it("hiện Alert lỗi chung khi server trả lỗi không có fieldErrors hoặc field lạ", async () => {
    const onSubmit = vi.fn().mockRejectedValue(
      new ApiError({
        statusCode: 409,
        errorCode: "conflict",
        message: "Hồ sơ đã được gửi trước đó",
        requestId: "req-409-test",
      })
    )

    render(
      <MultiStepForm
        steps={steps}
        defaultValues={{
          fullName: "Lê Minh",
          email: "minh@example.com",
          company: "Minh Studio",
          note: "Xác nhận đăng ký",
        }}
        initialStep={2}
        onSubmit={onSubmit}
      />
    )

    fireEvent.click(screen.getByRole("button", { name: "Hoàn tất" }))

    const alert = await screen.findByRole("alert")
    expect(alert.textContent).toContain("Hồ sơ đã được gửi trước đó")
  })

  it("chặn gửi trùng và giữ focus nút Hoàn tất (focusableWhenDisabled) khi đang xử lý", async () => {
    let resolveSubmit: (() => void) | undefined
    const onSubmit = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveSubmit = resolve
        })
    )

    render(
      <MultiStepForm
        steps={steps}
        defaultValues={{
          fullName: "Phạm Anh",
          email: "anh@example.com",
          company: "Anh Corp",
          note: "Kiểm thử trạng thái tải",
        }}
        initialStep={2}
        onSubmit={onSubmit}
      />
    )

    const submitButton = screen.getByRole("button", { name: "Hoàn tất" })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(submitButton.getAttribute("aria-disabled")).toBe("true")
    })
    expect(screen.getByLabelText("Đang gửi")).toBeTruthy()

    // Bấm lần 2 khi promise chưa xong -> không gọi onSubmit thêm
    fireEvent.click(submitButton)
    expect(onSubmit).toHaveBeenCalledTimes(1)

    resolveSubmit?.()
    await waitFor(() => {
      expect(submitButton.getAttribute("aria-disabled")).toBe("false")
    })
    expect(screen.queryByLabelText("Đang gửi")).toBeNull()
  })

  it("cho phép bấm bước đã hoàn thành trên thanh tiến độ để quay lại và đổ field lạ lên Alert chung", async () => {
    const onSubmit = vi.fn().mockRejectedValue({
      statusCode: 400,
      errorCode: "validation_failed",
      message: "Lỗi kiểm tra máy chủ",
      fieldErrors: [{ field: "unknownField", message: "Trường hệ thống không hợp lệ" }],
    })

    render(
      <MultiStepForm
        steps={steps}
        defaultValues={{
          fullName: "Đỗ Lan Anh",
          email: "lananh@example.com",
          company: "Lan Anh Media",
          note: "Kiểm tra thanh bước",
        }}
        initialStep={2}
        onSubmit={onSubmit}
      />
    )

    // Bấm vào bước 1 đã hoàn thành trên thanh tiến độ
    fireEvent.click(screen.getByRole("button", { name: /Thông tin cá nhân/ }))
    expect(await screen.findByLabelText("Họ tên")).toBeTruthy()

    // Đi tiếp lại tới bước 3 và submit nhận field lạ -> rơi về Alert chung
    fireEvent.click(screen.getByRole("button", { name: "Tiếp tục" }))
    await screen.findByLabelText("Tên công ty")
    fireEvent.click(screen.getByRole("button", { name: "Tiếp tục" }))
    await screen.findByLabelText("Ghi chú")
    fireEvent.click(screen.getByRole("button", { name: "Hoàn tất" }))

    const alert = await screen.findByRole("alert")
    expect(alert.textContent).toContain("Trường hệ thống không hợp lệ")
  })
})
