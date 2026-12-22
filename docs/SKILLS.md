# Skill trong `web-kit`

Skill nằm ở `.claude/skills/`. Skill ngoài được cài bằng `npx -y skills@1.12.2 add ...` và khoá phiên bản trong `skills-lock.json`. Nội dung skill là tài liệu tham khảo. Skill nói khác `CLAUDE.md` hoặc `docs/` thì theo repo, xem bảng xung đột bên dưới.

## Skill cài ngoài

| Skill | Nguồn | Commit | Dùng khi nào |
|---|---|---|---|
| `shadcn` | `shadcn-ui/ui` | `b37b8de86abf8da35698ac8a0249118959330ed6` | Thêm, tìm, xem docs, sửa component shadcn; viết `registry.json`; mọi việc trong `components/ui/` |
| `vercel-react-best-practices` | `vercel-labs/agent-skills` | `18e8440f8e9eebe072fe1617bf19af957e942a97` | Viết hoặc review component React, trang Next.js, luồng lấy dữ liệu; kiểm tra waterfall và bundle |
| `vercel-composition-patterns` | `vercel-labs/agent-skills` | `18e8440f8e9eebe072fe1617bf19af957e942a97` | Thiết kế API cho component dùng lại: compound component, tránh boolean prop, context |
| `vercel-react-view-transitions` | `vercel-labs/agent-skills` | `18e8440f8e9eebe072fe1617bf19af957e942a97` | Chuyển trang và shared element giữa hai trang bằng `<ViewTransition>` |
| `web-design-guidelines` | `vercel-labs/agent-skills` | `18e8440f8e9eebe072fe1617bf19af957e942a97` | Review UI về accessibility và UX trước khi coi một món là xong |
| `next-dev-loop` | `vercel/next.js` | `08f9f369b711136f955026a0b872507ec67eaa65` | Kiểm tra thay đổi chạy đúng trong `next dev` đang chạy (cần `agent-browser`, cài ở đầu giai đoạn 2) |
| `next-performance` | `vercel/next.js` | `08f9f369b711136f955026a0b872507ec67eaa65` | Route hay request chậm, bundle client nặng; chỉ chẩn đoán, sửa khi được yêu cầu |

## Skill riêng của repo

| Skill | Dùng khi nào |
|---|---|
| `add-component` | Thêm hoặc sửa component hay block trong `registry/ui/`, `registry/blocks/` |
| `add-animation` | Thêm chuyển động, transition hoặc component trong `registry/motion/` |
| `add-helper` | Thêm hàm trong `registry/lib/` hoặc hook trong `registry/hooks/` |
| `debug-with-evidence` | Có bug, test đỏ, lỗi build hoặc hành vi khác mong đợi |

## Xung đột giữa skill và repo

| Skill | Skill nói | Repo theo | Làm thế nào |
|---|---|---|---|
| `shadcn` | Button không có prop `isLoading`/`isPending` | Skill | Ghép `Spinner data-icon="inline-start"` với `disabled`. Không tạo `LoadingButton` |
| `shadcn` | Code mẫu có cả bản Radix và Base UI | Repo | Chỉ lấy bản Base UI: `render` thay `asChild`, `nativeButton={false}` khi `render` không phải button, Select có prop `items`, ToggleGroup và Accordion dùng `multiple` và `defaultValue` dạng mảng |
| `shadcn` | Project Base UI dùng toast `toast.add()`; hướng dẫn React Hook Form trên docs shadcn lại dùng sonner | Skill | Dùng `components/ui/toast` của Base UI. Không cài sonner |
| `shadcn` | Hướng dẫn React Hook Form trên docs shadcn viết với Zod 3 | Repo | Zod 4, `import * as z from "zod"` |
| `shadcn` | Chưa chỉ rõ registry thì hỏi, không tự chọn | Repo | Component gốc luôn lấy từ registry chính thức của shadcn. Món của repo dùng địa chỉ `QH27/web-kit/<tên>`. Registry thứ ba thì hỏi chủ repo |
| `shadcn` | GitHub registry chỉ hỗ trợ repo public | Docs shadcn | Docs hiện tại: repo private dùng được nếu có GitHub credentials. Repo `QH27/web-kit` để public nên không vướng |
| `shadcn` | Ví dụ khởi tạo dùng `--preset base-nova` | Docs shadcn | Docs CLI ghi `--defaults` là `--template=next --preset=nova`. Giai đoạn 1 chạy `init` với `--base base` |
| `shadcn` | Không tự viết div `animate-pulse`, dùng `Skeleton` | Skill | Không mâu thuẫn với bảng animation: `Skeleton` của shadcn chính là CSS |
| `next-dev-loop` | Bắt buộc `agent-browser` >= 0.31.1 cài global; thiếu thì dừng | Skill | Chủ repo đã duyệt ngày 2026-12-22: cài bằng `npm i -g agent-browser@latest` ở đầu giai đoạn 2. Trước đó chưa dùng skill này |
| `next-dev-loop` | Gợi ý kiểm tra bằng Playwright | Repo | Test trình duyệt tự động ngoài phạm vi. Không thêm Playwright |
| `next-performance` | Gợi ý cài skill `next-bundle-optimizer` và bật `experimental.requestInsights` | Repo | Cài skill ngoài danh sách và sửa config đều phải hỏi trước |
| `vercel-react-view-transitions` | Làm mọi pattern có thể: shared element, Suspense reveal, list reorder, enter/exit, chuyển trang | Repo | Chia việc theo bảng animation trong `docs/ARCHITECTURE.md`: `<ViewTransition>` chỉ cho chuyển trang và shared element giữa hai trang. Vào/ra, stagger, reorder, Suspense reveal trong một trang dùng `motion` |
| `vercel-react-view-transitions` | Trong Next.js không cài `react@canary`, App Router đã mang React riêng | Skill | Stack ghi React 19.3.x. Không cài thêm bản React nào; `npm ls react` có thể hiện bản khác, đó là bình thường |
| `vercel-react-best-practices` | `client-swr-dedup`: dùng SWR | Repo | TanStack Query 5 |
| `vercel-react-best-practices` | `async-dependencies`: dùng gói `better-all` | Repo | Dùng cách không thêm gói mà chính rule đó đưa ra: tạo promise trước, `Promise.all` sau |
| `vercel-react-best-practices` | `server-cache-lru`: cache chéo request bằng `lru-cache`, mẫu có `any` | Repo | Không thêm cache chéo request. Không dùng `any` |
| `vercel-react-best-practices` | `server-no-shared-module-state`: không giữ state cấp module giữa các request | Skill, trừ một chỗ | Ngoại lệ duy nhất là map gộp refresh ở `lib/api/refresh.ts`, lý do ở `docs/ARCHITECTURE.md` |
| `vercel-react-best-practices` | `client-localstorage-schema`: `try/catch` rồi trả `null` | Repo | Không nuốt lỗi. Không lưu token hay dữ liệu nhạy cảm ở `localStorage` |
| `vercel-react-best-practices` | `advanced-event-handler-refs`: lưu handler vào ref | Repo | React 19.3 có `useEffectEvent`, dùng nó (chính rule đó nêu làm cách thay thế) |
| `vercel-react-best-practices` | `rendering-hydration-no-flicker`: tự viết script inline để đặt theme | Repo | Dark mode theo hướng dẫn của shadcn, dùng `next-themes` (chủ repo đã duyệt) |

## Lưu ý bảo mật

Lúc cài, bảng đánh giá của `skills` gắn cờ:

| Skill | Socket | Snyk |
|---|---|---|
| `shadcn` | 1 alert, Critical: `gptMalware` | Medium, 2 issues |
| `next-dev-loop` | 0 | Medium, 2 issues |
| `next-performance` | 0 | Medium, 2 issues |
| 4 skill của `vercel-labs/agent-skills` | 0 | Low |

Đã đọc toàn bộ `SKILL.md` của `shadcn` và file đi kèm có thể chạy được (`scripts/showcase-coverage.mjs`, `agents/openai.yml`). Không thấy lệnh mạng, `exec` hay chỉ dẫn lạ. Hai điểm nhiều khả năng làm bộ quét gắn cờ:

- Dòng `` !`npx shadcn@latest info --json` `` trong `SKILL.md`: Claude Code chạy lệnh này mỗi khi nạp skill. Trước giai đoạn 1 chưa có `components.json` nên lệnh sẽ báo lỗi, không ảnh hưởng gì khác.
- Frontmatter `allowed-tools: Bash(npx shadcn@latest *)`: khi skill đang chạy, mọi lệnh `npx shadcn@latest ...` được chạy không cần hỏi. Quy tắc của repo: vẫn hỏi chủ repo trước `add --overwrite`, `init --force` và `apply`.

Chưa xem được chi tiết cảnh báo trên trang của Socket và Snyk. Chủ repo quyết định giữ skill `shadcn` nguyên trạng (2026-12-22).

## Skill không cài

| Skill | Nguồn | Lý do |
|---|---|---|
| `migrate-radix-to-base` | `shadcn-ui/ui` | Repo dùng Base UI ngay từ đầu, không có gì để chuyển |
| `react-native-skills` | `vercel-labs/agent-skills` | Ngoài phạm vi |
| `deploy-to-vercel` | `vercel-labs/agent-skills` | Ngoài phạm vi (deploy) |
| `vercel-optimize` | `vercel-labs/agent-skills` | Ngoài phạm vi |
| shadcn MCP | `shadcn-ui/ui` | Skill `shadcn` cùng CLI đã đủ để tìm, xem tài liệu và thêm component |
| `next-bundle-optimizer` | `vercel/next.js` | `next-performance` có nhắc tới, nhưng không có trong danh sách cài. Cần thì hỏi trước |

## Cập nhật skill

Không tự nâng phiên bản skill. Muốn cập nhật thì hỏi chủ repo, chạy lại lệnh cài, rồi đối chiếu commit mới trong `skills-lock.json` và sửa bảng ở đầu file này.
