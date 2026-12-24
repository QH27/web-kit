import type { Metadata } from "next"

import { ErrorState } from "@/registry/ui/error-state"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"
import { CrashDemo, RetryDemo } from "./demo"

const item = getGalleryItem("error-state")

export const metadata: Metadata = { title: item.title }

export default function ErrorStatePage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Mặc định và loading"
        note="Nút Thử lại chỉ chạy khi người dùng bấm. Trong lúc chờ, nút bị khoá và hiện vòng quay."
      >
        <RetryDemo />
      </GallerySection>
      <GallerySection
        title="Rẽ nhánh theo errorCode"
        note="Tiêu đề và icon đổi theo errorCode, còn dòng mô tả là message của API. Không truyền onRetry thì không có nút."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <ErrorState
            error={{
              errorCode: "forbidden",
              message: "Chỉ quản trị viên xem được báo cáo này.",
              requestId: "req_7f3a",
            }}
          />
          <ErrorState
            error={{
              errorCode: "not_found",
              message: "Đơn hàng này đã bị xoá hoặc chưa từng tồn tại.",
              requestId: "req_7f3b",
            }}
          />
          <ErrorState
            error={{
              errorCode: "rate_limited",
              message: "Chờ 30 giây rồi gửi lại.",
              requestId: "req_7f3c",
            }}
          />
          <ErrorState
            error={{
              errorCode: "refresh_token_expired",
              message: "Đăng nhập lại để tiếp tục.",
              requestId: "req_7f3d",
            }}
          />
        </div>
      </GallerySection>
      <GallerySection
        title="Lỗi không đến từ API"
        note="Chỉ có message, không có errorCode và requestId."
      >
        <ErrorState
          error={{ message: "Không kết nối được máy chủ. Kiểm tra mạng." }}
        />
      </GallerySection>
      <GallerySection title="Dữ liệu dài">
        <ErrorState
          error={{
            errorCode: "internal_error",
            message:
              "Hệ thống không tổng hợp được báo cáo doanh thu quý IV của toàn bộ chi nhánh khu vực miền Trung và Tây Nguyên vì dữ liệu đối soát của ba chi nhánh chưa được chốt.",
            requestId:
              "4bf92f3577b34da6a3ce929d0e0e47364bf92f3577b34da6a3ce929d0e0e4736",
          }}
        />
      </GallerySection>
      <GallerySection
        title="Trang lỗi thật"
        note="Bấm để ném lỗi khi render. Next.js thay cả trang bằng app/error.tsx, trang này cũng dùng Error State."
      >
        <CrashDemo />
      </GallerySection>
      <GallerySection
        title="Disabled, rỗng"
        note="Không áp dụng: khối này chỉ hiện khi đã có lỗi. Danh sách rỗng dùng Empty."
      />
    </GalleryPage>
  )
}
