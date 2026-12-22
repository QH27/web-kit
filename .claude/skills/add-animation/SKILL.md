---
name: add-animation
description: Thêm chuyển động cho web-kit theo đúng một công cụ cho mỗi loại (CSS/Tailwind, ViewTransition hoặc motion), dùng token chung, có bản reduced motion và demo chạy lại. Dùng khi thêm hoặc sửa transition, hiệu ứng vào/ra, stagger, chuyển trang, shared element, số chạy, marquee, mở/đóng, hay bất kỳ component nào trong registry/motion/.
---

# add-animation

Đường dẫn và quy tắc lấy từ mục Animation trong `docs/ARCHITECTURE.md`.

## 1. Xem phạm vi

- Món nằm trong `registry/motion/` thì tìm dòng của nó ở mục Animation trong `docs/SCOPE.md`. Không có dòng nào thì dừng và hỏi chủ repo.
- Thêm chuyển động cho một món ở nhóm khác thì vẫn làm theo các bước dưới, file nằm ở nhóm của món đó.

## 2. Chọn công cụ

| Loại | Công cụ |
|---|---|
| Hover, focus, đổi màu, skeleton | CSS/Tailwind |
| Chuyển trang, shared element giữa hai trang | `<ViewTransition>` |
| Vào/ra, stagger, kéo thả, số chạy, layout trong một trang | `motion` |

- Marquee dùng CSS. Kanban dùng thư viện kéo thả riêng. Chi tiết ở `docs/ARCHITECTURE.md`.
- Component của shadcn đã có animation sẵn (Dialog, Sheet, Popover, Accordion, Collapsible, Skeleton) thì giữ nguyên, không animate lại.
- Không dùng Motion+ (`AnimateNumber`, `Ticker`, `splitText`, mọi thứ import từ `motion-plus`).
- Không chắc API thì đọc docs đúng phiên bản: motion.dev cho `motion`, skill `vercel-react-view-transitions` cho `<ViewTransition>`.

## 3. Chọn thuộc tính

- Chỉ animate `transform` và `opacity`.
- Cần thuộc tính khác (ví dụ `height` khi mở/đóng) thì ghi lý do bằng một comment ngay chỗ đó.
- Giữ chỗ trước cho phần tử sẽ hiện ra (kích thước cố định, `min-h-*`, `aspect-*`) để layout không nhảy.

## 4. Lấy token

Không viết số thời lượng hay easing trực tiếp.

| Token | Giá trị | Dùng cho |
|---|---|---|
| `fast` | 150 ms | hover, focus, đổi màu |
| `base` | 250 ms | vào/ra, mở/đóng |
| `slow` | 400 ms | chuyển trang, layout lớn |
| `easeOut` | `cubic-bezier(0.22, 1, 0.36, 1)` | phần tử đi vào |
| `easeInOut` | `cubic-bezier(0.65, 0, 0.35, 1)` | phần tử đổi chỗ |

- `motion`: import từ `@/registry/motion/motion-tokens`. `motion` nhận thời lượng bằng giây.
- CSS: dùng biến `--motion-fast`, `--motion-base`, `--motion-slow`, `--motion-ease-out`, `--motion-ease-in-out` trong `app/globals.css`. Cú pháp gọi biến CSS trong class Tailwind 4 thì đọc docs Tailwind đúng phiên bản.
- Cần token mới thì thêm vào cả `registry/motion/motion-tokens.ts` và `app/globals.css` trong cùng thay đổi.

## 5. Viết theo công cụ

**CSS/Tailwind**

- Class `transition-*` cùng biến token. Bọc chuyển động bằng biến thể `motion-safe:` hoặc tắt bằng `motion-reduce:`.
- Keyframes mới khai báo trong `app/globals.css`, kèm khối `@media (prefers-reduced-motion: reduce)`.

**`<ViewTransition>`**

- `import { ViewTransition } from "react"`. Không bật cờ `experimental.viewTransition`, không cài `react@canary`.
- Đặt boundary trong page, không đặt trong layout.
- Link gắn `transitionTypes`, ví dụ `transitionTypes={['nav-forward']}`. `router.back()` và nút back của trình duyệt không mang type.
- Shared element: cùng `name` ở hai trang, tên duy nhất theo id (`photo-${id}`).
- CSS của từng class lấy từ `references/css-recipes.md` của skill `vercel-react-view-transitions`, đặt trong `app/globals.css`.
- Chỉ dùng cho chuyển trang và shared element giữa hai trang. Vào/ra, list reorder, Suspense reveal trong một trang dùng `motion`.

**`motion`**

- File có `"use client"`, import từ `motion/react`.
- Vào/ra: `AnimatePresence`, chọn `mode` (`sync`, `wait`, `popLayout`) có lý do.
- Khi scroll: `whileInView` + `viewport={{ once: true }}`. Stagger: `delayChildren: stagger(...)`, `stagger` import từ `motion`.
- Layout trong một trang: `layout`, `layoutId`, `LayoutGroup`. Kéo thả trong một danh sách: `Reorder`.
- Số chạy: motion value của bản miễn phí, không dùng `AnimateNumber`.

## 6. Làm bản reduced motion

- `app/providers.tsx` có `<MotionConfig reducedMotion="user">`: animation `transform` và layout tắt, `opacity` vẫn chạy.
- Món cần hành vi khác thì dùng `useReducedMotion()` từ `motion/react`. Marquee dừng hẳn. Số chạy hiện ngay số cuối.
- Ghi rõ hành vi reduced motion của món trên trang gallery của nó.

## 7. Khai báo registry

Thêm item vào `registry/motion/registry.json`:

- `"type": "registry:component"` cho item và từng file.
- `dependencies`: `["motion"]` nếu file import `motion`.
- `registryDependencies`: `QH27/web-kit/motion-tokens` nếu dùng token, cộng component shadcn nếu có.
- Chạy `npx shadcn@latest registry validate ./registry.json`.

## 8. Làm demo

- Trang `app/(gallery)/<tên>/page.tsx`, phần tương tác ở file client nhỏ cạnh nó.
- Có nút "Chạy lại": đổi `key` của phần demo để mount lại.
- Có đoạn mô tả hành vi khi bật reduced motion.
- Phần có logic (tính số cuối, nhánh reduced motion) có test cạnh file.

## 9. Kiểm tra

- `npm run typecheck`, `npm run lint`, `npm test`.
- DevTools, tab Rendering: bật giả lập `prefers-reduced-motion: reduce`, xem món chạy đúng như đã ghi.
- DevTools, tab Performance: ghi lại lúc bấm "Chạy lại", không có layout shift.
- Xem ở sáng, tối và bề rộng 375 px.

## Xong khi

- Không làm nhảy layout.
- Có hành vi reduced motion rõ ràng, ghi trên trang gallery và đã thử bằng giả lập.
- Đạt mục "Thế nào là xong một việc" trong `CLAUDE.md` và đã tick `docs/SCOPE.md`.
