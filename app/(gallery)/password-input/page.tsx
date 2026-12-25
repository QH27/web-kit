import type { Metadata } from "next"

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { PasswordInput } from "@/registry/ui/password-input"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"

const item = getGalleryItem("password-input")

export const metadata: Metadata = { title: item.title }

export default function PasswordInputPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Mặc định"
        note="Bấm biểu tượng mắt hoặc điều hướng bằng Tab + Enter/Space để đổi hiện và ẩn mật khẩu."
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="pw-default">Mật khẩu</FieldLabel>
            <PasswordInput
              id="pw-default"
              defaultValue="MatKhauAnToan!2026"
              autoComplete="current-password"
            />
          </Field>
        </FieldGroup>
      </GallerySection>
      <GallerySection title="Disabled">
        <Field>
          <FieldLabel htmlFor="pw-disabled">Mật khẩu đã khoá</FieldLabel>
          <PasswordInput id="pw-disabled" defaultValue="12345678" disabled />
        </Field>
      </GallerySection>
      <GallerySection title="Lỗi">
        <Field data-invalid>
          <FieldLabel htmlFor="pw-error">Mật khẩu mới</FieldLabel>
          <PasswordInput
            id="pw-error"
            defaultValue="123"
            aria-invalid
            aria-describedby="pw-error-msg"
          />
          <FieldError id="pw-error-msg">
            Mật khẩu phải có ít nhất 8 ký tự.
          </FieldError>
        </Field>
      </GallerySection>
      <GallerySection title="Dữ liệu dài">
        <Field>
          <FieldLabel htmlFor="pw-long">Mật khẩu dài có tiếng Việt</FieldLabel>
          <PasswordInput
            id="pw-long"
            defaultValue="MatKhauRatDaiTiengVietCoDau_NguyễnVănĐức_2026_!@#$%^&*()"
          />
        </Field>
      </GallerySection>
      <GallerySection
        title="Loading, rỗng"
        note="Không áp dụng: đây là ô nhập đơn lẻ, không tải dữ liệu hay hiện danh sách."
      />
    </GalleryPage>
  )
}
