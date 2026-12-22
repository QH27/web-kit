---
name: add-helper
description: Thêm hàm thuần trong registry/lib/ hoặc hook trong registry/hooks/ của web-kit, kèm test ca biên và khai báo registry.json. Dùng khi cần format hay parse tiền, ngày, tuần, tháng, quý, thời gian tương đối, slug, dung lượng file, số điện thoại, CSV, hoặc hook như debounce, countdown, copy, media query, state trên URL.
---

# add-helper

Đường dẫn và quy tắc lấy từ `docs/ARCHITECTURE.md`.

## 1. Xem phạm vi

- Tìm dòng của hàm hoặc hook trong `docs/SCOPE.md`. Không có dòng nào thì dừng và hỏi chủ repo.

## 2. Kiểm tra cái đã có

Trước khi viết, xem cái sẵn có làm được chưa:

- `Intl`: `NumberFormat`, `DateTimeFormat`, `RelativeTimeFormat`, `PluralRules`, `Segmenter`.
- API của trình duyệt và React 19.3: `useSyncExternalStore`, `useEffectEvent`, `navigator.clipboard`, `matchMedia`.
- Gói đã có trong `package.json`. Không thêm gói mới khi chưa hỏi chủ repo.
- File trong `registry/lib/` và `registry/hooks/`: có hàm gần giống thì dùng hoặc mở rộng nó.

## 3. Viết

**Hàm thuần**: `registry/lib/<tên>.ts`

- Không import React, không đụng DOM, không đọc biến môi trường.
- Không đọc giờ hệ thống ngầm. Hàm cần "bây giờ" thì nhận `now` qua tham số.
- Không có giá trị mặc định ngầm cho locale hay múi giờ: nhận qua tham số.
- Input sai là tiền đề sai: ném `RangeError` hoặc `TypeError` với message nói rõ giá trị nào sai. Không trả `null`, `NaN` hay chuỗi rỗng.

**Hook**: `registry/hooks/use-<việc>.ts`

- Phần tính toán tách ra hàm thuần trong `registry/lib/` nếu dùng lại được hoặc cần test riêng.
- Nguồn dữ liệu bên ngoài (media query, storage, online) dùng `useSyncExternalStore`.
- Callback dùng trong effect bọc bằng `useEffectEvent`, không lưu vào ref.
- Effect nào cũng dọn dẹp: timer, listener, observer.
- Lỗi (ví dụ clipboard bị từ chối) thì ném ra hoặc trả về cho nơi gọi xử lý, không nuốt.

## 4. Quy ước theo loại dữ liệu

**Tiền**

- Kiểu `{ amount: number; currency: string }` như `docs/API_CONTRACT.md`. `amount` là số nguyên theo đơn vị nhỏ nhất: VND là đồng, USD là cent.
- `Number.isSafeInteger(amount)` sai thì ném lỗi.
- Số chữ số thập phân lấy từ `Intl.NumberFormat(locale, { style: "currency", currency }).resolvedOptions().maximumFractionDigits`. Không viết bảng tay.
- Parse chuỗi người dùng nhập ra số nguyên đơn vị nhỏ nhất bằng xử lý chuỗi. Không qua số thực (`parseFloat(x) * 100` sai với nhiều giá trị).

**Ngày giờ**

- Thời điểm từ API là ISO 8601 giờ UTC. Hiển thị theo múi giờ IANA truyền vào, ví dụ `"Asia/Ho_Chi_Minh"`.
- Ngày không kèm giờ là chuỗi `YYYY-MM-DD`. Không dùng `new Date("YYYY-MM-DD")` để lấy ngày địa phương, vì chuỗi đó bị hiểu là nửa đêm UTC.
- Tuần bắt đầu từ thứ Hai.
- Quý: Q1 là tháng 1 đến 3, Q2 là 4 đến 6, Q3 là 7 đến 9, Q4 là 10 đến 12.
- Khoảng ngày trả `{ from, to }` dạng `YYYY-MM-DD`, cả hai đầu đều tính.

## 5. Test

Viết `registry/lib/<tên>.test.ts` hoặc `registry/hooks/use-<việc>.test.ts`. Tuỳ hàm, phải có các ca:

- Tiền: VND, USD, 0, số âm, số rất lớn, chuỗi nhập có dấu chấm và dấu phẩy, input không hợp lệ phải ném lỗi.
- Ngày: cuối tháng (31/01 sang tháng 2), năm nhuận (29/02/2024 có, 29/02/2100 không), tuần vắt qua hai tháng và hai năm, Chủ nhật thuộc tuần trước, thời điểm 23:30 UTC đã sang ngày hôm sau ở `Asia/Ho_Chi_Minh`.
- Chuỗi: tiếng Việt có dấu, `đ` và `Đ`, khoảng trắng thừa, chuỗi rỗng.
- Hook: dùng `renderHook` của Testing Library; timer dùng fake timer của Vitest; kiểm tra dọn dẹp khi unmount.

## 6. Khai báo registry

- Hàm: item trong `registry/lib/registry.json`, `"type": "registry:lib"` cho item và file.
- Hook: item trong `registry/hooks/registry.json`, `"type": "registry:hook"` cho item và file.
- `dependencies`: gói npm mà file import. `registryDependencies`: món cùng repo ghi `QH27/web-kit/<tên>`.
- Chạy `npx shadcn@latest registry validate ./registry.json`.

## 7. Trang gallery

`app/(gallery)/<tên>/page.tsx`: bảng input và output của các ca tiêu biểu, gồm cả ca biên ở bước 5. Hook thì có demo tương tác nhỏ ở file client cạnh trang.

## 8. Kiểm tra

- `npm run typecheck`, `npm run lint`, `npm test`.

## Xong khi

- Test phủ các ca biên ở bước 5 và chạy qua.
- Đã khai báo trong `registry/lib/registry.json` hoặc `registry/hooks/registry.json`.
- Đạt mục "Thế nào là xong một việc" trong `CLAUDE.md` và đã tick `docs/SCOPE.md`.
