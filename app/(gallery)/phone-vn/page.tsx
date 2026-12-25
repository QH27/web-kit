import type { Metadata } from "next"

import {
  formatPhoneVn,
  isValidPhoneVn,
  normalizePhoneVn,
} from "@/registry/lib/phone-vn"

import { getGalleryItem } from "../gallery-items"
import { GalleryPage, GallerySection } from "../gallery-page"

const item = getGalleryItem("phone-vn")

export const metadata: Metadata = { title: item.title }

const cases = [
  { label: "Nội địa có khoảng trắng", input: "0912 345 678" },
  { label: "Quốc tế +84", input: "+84 912-345-678" },
  { label: "Tiền tố 84 không dấu +", input: "84381234567" },
  { label: "Đầu số không tồn tại (095)", input: "0951234567" },
  { label: "Dư số 0 sau +84", input: "+840912345678" },
  { label: "Chuỗi rỗng", input: "" },
]

export default function PhoneVnPage() {
  return (
    <GalleryPage item={item}>
      <GallerySection
        title="Các ca chuẩn hoá, định dạng và lỗi"
        note="Hỗ trợ đầu số di động 10 chữ số Việt Nam hiện hành. Input sai ném RangeError ở normalizePhoneVn/formatPhoneVn."
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-muted-foreground">
                <th className="py-2 pr-4 font-medium">Ca</th>
                <th className="py-2 pr-4 font-medium">Input</th>
                <th className="py-2 pr-4 font-medium">Hợp lệ</th>
                <th className="py-2 pr-4 font-medium">Nội địa</th>
                <th className="py-2 font-medium">E.164</th>
              </tr>
            </thead>
            <tbody>
              {cases.map((row) => {
                const valid = isValidPhoneVn(row.input)
                return (
                  <tr key={row.label} className="border-b last:border-b-0">
                    <td className="py-2 pr-4">{row.label}</td>
                    <td className="py-2 pr-4 font-mono text-xs">
                      {JSON.stringify(row.input)}
                    </td>
                    <td className="py-2 pr-4 font-mono text-xs">
                      {String(valid)}
                    </td>
                    <td className="py-2 pr-4 font-mono text-xs">
                      {valid ? formatPhoneVn(row.input, "national") : "RangeError"}
                    </td>
                    <td className="py-2 font-mono text-xs">
                      {valid ? normalizePhoneVn(row.input, "e164") : "RangeError"}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </GallerySection>
      <GallerySection
        title="Disabled, loading, rỗng"
        note="Không áp dụng: đây là hàm thuần. Giao diện nhập số điện thoại nằm ở phone-input-vn."
      />
    </GalleryPage>
  )
}
