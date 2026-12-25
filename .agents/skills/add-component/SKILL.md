---
name: add-component
description: Thêm hoặc sửa một component hay block trong registry/ui/ hoặc registry/blocks/ của web-kit, từ bước tra docs/SCOPE.md và shadcn tới khi có trang gallery, khai báo registry.json và test. Dùng khi được yêu cầu tạo, ghép hoặc sửa input, dialog, layout, data table, form nhiều bước hay bất kỳ component, block nào trong registry/. Không dùng cho animation (dùng add-animation) hay hàm, hook (dùng add-helper).
---

# add-component

Làm đúng thứ tự. Đường dẫn và quy tắc lấy từ `docs/ARCHITECTURE.md`.

## 1. Xem phạm vi

- Mở `docs/SCOPE.md`, tìm dòng của món. Không có dòng nào thì dừng và hỏi chủ repo có thêm vào không.
- Đọc cột nguồn và ghi chú của dòng đó.
- Nguồn **có sẵn**: chỉ cài component (bước 3) rồi làm trang gallery (bước 6). Không tạo file trong `registry/`.

## 2. Tìm trong shadcn

```bash
npx shadcn@latest search @shadcn -q "<từ khoá>"
npx shadcn@latest docs <component>
```

- Mở các URL mà `docs` trả về và đọc phần Base UI. Không viết API theo trí nhớ.
- Có component hoặc block làm được việc thì ghép lại, không viết lại.
- Kiểm tra `components/ui/` đã có component cần dùng chưa. Có rồi thì không `add` lại.

## 3. Cài component gốc còn thiếu

```bash
npx shadcn@latest add <tên>
```

- Đọc lại file vừa cài trong `components/ui/`.
- Hạn chế sửa `components/ui/`. Bắt buộc phải sửa thì ghi lý do vào bảng quyết định trong `docs/ARCHITECTURE.md`.
- Không dùng `--overwrite` khi chủ repo chưa đồng ý.

## 4. Viết file

- Component: `registry/ui/<tên>.tsx`.
- Block: `registry/blocks/<tên>/<tên>.tsx`, file phụ để cùng thư mục.

Khi viết:

- Import theo `docs/ARCHITECTURE.md`: `@/components/ui/<tên>`, `@/lib/utils`, `@/registry/<nhóm>/<file>`. Không import từ `app/` hay `lib/api/`.
- Dữ liệu từ server đi vào qua props hoặc hàm truyền vào (ví dụ `queryFn`). Món không tự gọi URL cứng.
- Chỉ bản Base UI: `render` thay `asChild`; thêm `nativeButton={false}` khi `render` không phải `<button>`.
- Màu theo token (`bg-primary`, `text-muted-foreground`). Không dùng `dark:` để đổi màu.
- `flex gap-*`, không `space-x-*`/`space-y-*`. `size-*` khi rộng bằng cao. Class có điều kiện dùng `cn()`.
- Form: `FieldGroup` + `Field`. Lỗi: `data-invalid` trên `Field`, `aria-invalid` trên control.
- Nút đang tải: `Spinner data-icon="inline-start"` + `disabled`. Button không có `isLoading`.
- Icon trong Button dùng `data-icon`, không thêm class kích thước.
- Dialog, Sheet, Drawer luôn có Title (dùng `sr-only` nếu cần ẩn).
- Mặc định Server Component. `"use client"` chỉ ở file nhỏ nhất cần state, effect, event handler hoặc API trình duyệt.
- API của component: tránh boolean prop để đổi hành vi, dùng variant hoặc compound component (skill `vercel-composition-patterns`). React 19: không `forwardRef`, `ref` là prop thường.
- Không `any`, `as unknown as`, `@ts-ignore`.

## 5. Khai báo registry

Thêm item vào `registry/ui/registry.json` (component) hoặc `registry/blocks/registry.json` (block):

```json
{
  "name": "currency-input",
  "type": "registry:component",
  "title": "Currency Input",
  "description": "Ô nhập tiền, giá trị ra là { amount, currency }.",
  "dependencies": [],
  "registryDependencies": ["input-group", "QH27/web-kit/money"],
  "files": [{ "path": "currency-input.tsx", "type": "registry:component" }]
}
```

- Block dùng `"type": "registry:block"` cho item và cho từng file.
- `dependencies`: mọi gói npm mà file import, trừ `react`, `next`.
- `registryDependencies`: component shadcn ghi tên trần; món cùng repo ghi `QH27/web-kit/<tên>`.
- `files[].path` tính từ thư mục chứa `registry.json` con.
- Chạy `npx shadcn@latest registry validate ./registry.json`.

## 6. Trang gallery

Tạo `app/(gallery)/<tên>/page.tsx`. Page là Server Component; phần cần tương tác để ở file client nhỏ cạnh nó, ví dụ `app/(gallery)/<tên>/demo.tsx`.

Trang có mục cho từng trạng thái áp dụng được:

- Mặc định.
- Disabled.
- Loading.
- Lỗi (ví dụ lỗi validate, lỗi API có `errorCode`).
- Rỗng (danh sách không có gì, kết quả tìm kiếm trống).
- Dữ liệu dài: chữ dài, số lớn, tiếng Việt có dấu.

Trạng thái nào không áp dụng thì ghi một dòng trên trang vì sao.

## 7. Test

- Phần có logic thì viết test cạnh file: `registry/ui/<tên>.test.tsx` hoặc `registry/blocks/<tên>/<tên>.test.tsx`.
- Dùng Testing Library: thao tác như người dùng (gõ, Tab, Enter, Esc), kiểm tra giá trị ra và callback.
- Phần chỉ hiển thị không cần test.

## 8. Kiểm tra

- `npm run typecheck`, `npm run lint`, `npm test`.
- Mở trang gallery ở chế độ sáng, tối và bề rộng 375 px.
- Chỉ dùng bàn phím: Tab tới được mọi control, thấy rõ vòng focus, phím Enter, Space, Esc, mũi tên chạy như component gốc. Dialog giữ focus bên trong và trả focus về chỗ cũ khi đóng.
- Review file vừa viết bằng skill `web-design-guidelines`.
- Nếu chủ repo đã cài `agent-browser`: kiểm tra trong `next dev` bằng skill `next-dev-loop`.

## Xong khi

- Gallery có đủ trạng thái mặc định, disabled, loading, lỗi, rỗng nếu áp dụng.
- Xem được ở sáng, tối và màn hình điện thoại.
- Dùng được bằng bàn phím.
- Đạt mục "Thế nào là xong một việc" trong `CLAUDE.md` và đã tick dòng của món trong `docs/SCOPE.md`.
