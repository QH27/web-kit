@AGENTS.md

# web-kit

## Repo này là gì

Kho mẫu cá nhân cho Next.js: component, animation, hook, helper và trang mẫu. Project khác lấy từng món từ repo `github.com/QH27/web-kit` bằng shadcn CLI, ví dụ `npx shadcn@latest add QH27/web-kit/currency-input`.

## Stack

| Phần | Chọn |
|---|---|
| Framework | Next.js 16.5.x, App Router, React 19.3.x |
| CSS | Tailwind CSS 4.x |
| UI nền | shadcn/ui, base là Base UI |
| Theme sáng/tối | `next-themes`, theo hướng dẫn dark mode của shadcn |
| Animation | CSS/Tailwind, `<ViewTransition>` của React, `motion` 15.x |
| Form | React Hook Form 7 + Zod 4 |
| Dữ liệu server | TanStack Query 5 |
| Bảng | TanStack Table 9 |
| Test | Vitest 5 + Testing Library |
| Package manager | npm |

Node 22.20 trở lên. Không đổi stack. Thấy lý do mạnh để đổi thì hỏi chủ repo.

## Tài liệu

| File | Đọc khi nào |
|---|---|
| `docs/ROADMAP.md` | Đầu mỗi phiên: giai đoạn hiện tại, việc tiếp theo, điều kiện hoàn thành |
| `docs/SCOPE.md` | Trước khi làm một món; tick khi món xong |
| `docs/ARCHITECTURE.md` | Trước khi tạo file, thêm thư viện, đụng tới đăng nhập, gọi API, form hay animation |
| `docs/API_CONTRACT.md` | Mọi việc với nest-kit. Không sửa ở repo này; muốn đổi thì báo chủ repo |
| `docs/SKILLS.md` | Khi một skill khuyên khác quy tắc của repo |

Skill riêng trong `.claude/skills/`: `add-component`, `add-animation`, `add-helper`, `debug-with-evidence`.

## Lệnh thường dùng

```bash
npm run dev
npm run build
npm run typecheck
npm run lint
npm test
npx shadcn@latest search @shadcn -q "<từ khoá>"
npx shadcn@latest docs <component>
npx shadcn@latest add <component>
npx shadcn@latest registry validate ./registry.json
npx -y skills@1.12.2 list                             # liệt kê skill đã cài
```

## Cấu trúc thư mục

```text
app/(gallery)/      trang xem thử, mỗi món một trang: /<tên-món>
app/(examples)/     trang mẫu: login, register, crud, dashboard, profile
app/api/            route handler: đăng nhập và proxy tới nest-kit
components/ui/      component gốc do shadcn CLI cài, hạn chế sửa
hooks/              hook do shadcn CLI cài kèm component
registry/ui/        component của mình
registry/motion/    component animation
registry/hooks/     hook
registry/lib/       helper thuần, không import React
registry/blocks/    khối lớn: data table, form nhiều bước
lib/api/            API client phía server, theo docs/API_CONTRACT.md
registry.json       file gốc, chỉ include tới registry/*/registry.json
```

Chiều phụ thuộc: `app` → `registry` → `components/ui`. Code trong `registry/` không import từ `app/` hay `lib/api/`.

Đặt tên:

- File và thư mục kebab-case. Component export PascalCase, hàm và hook camelCase.
- Tên món = tên file chính = `name` trong `registry.json` = slug trang gallery.
- Hook đặt tên `use-<việc>.ts`. Test nằm cạnh file: `money.test.ts`.
- Import món khác trong repo bằng `@/registry/<nhóm>/<file>`. Không có file barrel.

## Quy tắc riêng của repo

- Kiểm tra shadcn đã có component đó chưa trước khi tự viết. Có rồi thì ghép, không viết lại.
- Dùng màu theo token (`bg-primary`), không dùng màu cứng (`bg-blue-500`).
- Mặc định là Server Component. Chỉ thêm `"use client"` ở component nhỏ nhất cần tới nó.
- Animation nào cũng phải tôn trọng `prefers-reduced-motion`.
- Token đăng nhập không bao giờ xuống trình duyệt.
- Chỉ lấy code mẫu bản Base UI của shadcn (`render`, không `asChild`).
- Mỗi món trong `registry/` khai báo đủ `dependencies` và `registryDependencies`. Món cùng repo ghi `QH27/web-kit/<tên>`.
- Không tự sang giai đoạn mới trong `docs/ROADMAP.md` khi chủ repo chưa duyệt.
- Không tự nâng phiên bản gói trong stack, kể cả khi `next dev` hay `next build` nhắc nâng cấp theo khối `nextjs-agent-upgrade` trong `AGENTS.md`. Ghi lại lời nhắc và báo chủ repo.
- Hỏi chủ repo trước khi: cài gói ngoài stack và ngoài danh sách đã duyệt trong `docs/ARCHITECTURE.md`, cài skill, plugin hay MCP ngoài danh sách, `npm install -g` (riêng `agent-browser` đã được duyệt cho giai đoạn 2), `git commit`, `git push`, sửa `.claude/settings.json`.
- Không đọc, không ghi file `.env`. Biến môi trường mới thì thêm vào `.env.example`.

## Quy tắc làm việc

- Chọn cách đơn giản nhất giải quyết trọn vấn đề. Không thêm lớp trừu tượng, helper hay thư viện khi chưa thật sự cần.
- Mỗi việc có một cách làm. Tìm pattern có sẵn trong repo trước khi viết mới.
- Không thêm fallback, retry, nhánh tương thích ngược hay giá trị mặc định chỉ để che lỗi.
- Tiền đề sai thì báo lỗi rõ ràng ngay. Không bắt lỗi rồi trả về `null` hay danh sách rỗng.
- Validate ở ranh giới: input người dùng, API, biến môi trường, dịch vụ ngoài. Bên trong thì tin vào type.
- Không dùng `any`, `as unknown as`, `@ts-ignore` để dập lỗi TypeScript. Sửa quan hệ type.
- Sửa ít nhất có thể. Không refactor, đổi tên hay format lại phần không liên quan. Thấy lỗi khác thì báo, không tự sửa.
- Chưa có bằng chứng thì chưa sửa bug. Dùng skill `debug-with-evidence`.
- Không chắc về API của thư viện thì đọc tài liệu đúng phiên bản đang cài, không viết theo trí nhớ.
- Trước mỗi task, đánh giá độ phức tạp và chọn model agent + mức effort phù hợp để tối ưu token theo `.agents/rules/model-effort-routing.md` (nhẹ: `flash_lite`/Haiku, vừa: `flash`/Sonnet, nặng: `pro`/Opus; chỉ nâng tầng khi thật sự cần hoặc khi Gate fail).

## Thế nào là xong một việc

- `npm run typecheck`, `npm run lint`, `npm test` đều chạy qua.
- Có trang gallery `app/(gallery)/<tên-món>/page.tsx` đủ trạng thái: mặc định, disabled, loading, lỗi, rỗng nếu áp dụng.
- Có trong `registry/*/registry.json` (trừ món nguồn "có sẵn" và trang mẫu).
- Đã tick trong `docs/SCOPE.md`.
