"use client"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

const types = [
  { label: "Mặc định", type: undefined, title: "Đã lưu bản nháp" },
  { label: "Thành công", type: "success", title: "Đã tạo đơn hàng DH-1024" },
  { label: "Thông tin", type: "info", title: "Có phiên bản mới" },
  { label: "Cảnh báo", type: "warning", title: "Phiên đăng nhập sắp hết" },
  { label: "Lỗi", type: "error", title: "Chưa lưu được đơn hàng" },
]

export function TypeDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      {types.map(({ label, type, title }) => (
        <Button
          key={label}
          variant="outline"
          onClick={() => toast.add({ title, type })}
        >
          {label}
        </Button>
      ))}
    </div>
  )
}

export function PromiseDemo() {
  function run(succeeds: boolean) {
    const upload = new Promise<number>((resolve, reject) => {
      setTimeout(
        () => (succeeds ? resolve(12) : reject(new Error("Mất kết nối"))),
        1500
      )
    })
    toast.promise(upload, {
      loading: "Đang nhập danh sách khách hàng…",
      success: (count) => `Đã nhập ${count} khách hàng.`,
      error: (error: Error) => `Chưa nhập được: ${error.message}.`,
    })
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => run(true)}>
        Chạy xong
      </Button>
      <Button variant="outline" onClick={() => run(false)}>
        Chạy lỗi
      </Button>
    </div>
  )
}

export function ActionDemo() {
  function remove() {
    const id = toast.add({
      title: "Đã chuyển đơn DH-1024 vào thùng rác",
      actionProps: {
        children: "Hoàn tác",
        onClick() {
          toast.close(id)
          toast.add({ title: "Đã khôi phục đơn DH-1024", type: "success" })
        },
      },
    })
  }

  return (
    <Button variant="outline" onClick={remove}>
      Xoá đơn hàng
    </Button>
  )
}

export function LongDemo() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.add({
          title:
            "Chưa đồng bộ được đơn hàng của chi nhánh Buôn Ma Thuột và các văn phòng đại diện khu vực Tây Nguyên",
          description:
            "Máy chủ kho đang bảo trì tới 23:59 ngày 31/12/2026. Đơn mới vẫn được lưu và sẽ tự đồng bộ khi máy chủ hoạt động lại.",
          type: "warning",
        })
      }
    >
      Nội dung dài
    </Button>
  )
}
