# Roadmap `web-kit`

**Giai đoạn 1 đã xong ngày 2026-12-23. Giai đoạn 2: code xong ngày 2026-12-24, các quyết định mở đã chốt ngày 2026-12-25 (còn 2 bước xác nhận với nest-kit thật khi backend sẵn sàng, xem `PROGRESS.md`). Giai đoạn 3 (M1–M3), Giai đoạn 4 (M4) và Giai đoạn 5A (M5) đã xong ngày 2026-12-26 trên nhánh `feat/milestones` theo `docs/MILESTONES.md`, sẵn sàng sang Giai đoạn 5B (M6).** Không sang giai đoạn tiếp theo khi chủ repo chưa đồng ý. Xong một giai đoạn thì sửa dòng này.

Mỗi giai đoạn có việc cần làm và điều kiện hoàn thành. Điều kiện nào cũng phải kiểm tra được bằng lệnh hoặc bằng thao tác cụ thể. Món cụ thể của từng giai đoạn nằm trong `docs/SCOPE.md` (cột GĐ).

## Giai đoạn 0. Chuẩn bị cho agent

Việc:

- Cài 7 skill ngoài, viết 4 skill riêng trong `.claude/skills/`.
- Viết `CLAUDE.md` và `docs/`.
- Khởi tạo git ở thư mục gốc, nhánh `main`, nối `origin` tới `https://github.com/QH27/web-kit.git`.

Xong khi:

- `npx -y skills@1.12.2 list` liệt kê đủ 7 skill ngoài.
- Chưa có `package.json` và chưa có file code nào.
- `git remote -v` trỏ tới `https://github.com/QH27/web-kit.git`.
- Chủ repo trả lời các câu hỏi trong báo cáo giai đoạn 0.

## Giai đoạn 1. Khởi tạo

`create-next-app` từ chối chạy khi thư mục đã có `CLAUDE.md` (đã thử với bản 16.5.3), nên phải tạo project trong thư mục con rồi chuyển ra.

Việc:

1. Trong thư mục gốc của repo, chạy:

   ```bash
   npx create-next-app@16 web-kit --ts --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm --skip-install --disable-git --yes
   ```

2. Liệt kê mọi file trong `web-kit/`, kể cả file ẩn. Tên nào đã có ở thư mục gốc thì dừng lại so sánh, không ghi đè. Nếu `web-kit/` có `CLAUDE.md` thì giữ bản ở gốc.
3. Chuyển toàn bộ file trong `web-kit/` ra thư mục gốc, kể cả file ẩn. Kiểm tra `web-kit/` đã rỗng rồi xoá. Mở `.gitignore` vừa chuyển ra: thêm dòng `.claude/settings.local.json`; nếu có dòng `.env*` thì thêm `!.env.example` ngay sau để `.env.example` vẫn vào được git.
4. Chạy `npm install`.
5. Lệnh trên sinh ra `AGENTS.md`. Thêm dòng `@AGENTS.md` vào đầu `CLAUDE.md`, vì khi đã có `CLAUDE.md` thì Claude Code không tự đọc `AGENTS.md`.
6. Chạy `npx shadcn@latest init --base base --preset nova`. CLI hỏi gì khác thì dừng và hỏi chủ repo.
7. Cài Vitest theo hướng dẫn Vitest của Next.js đúng phiên bản: `vitest`, `@vitejs/plugin-react`, `jsdom`, `@testing-library/react`, `@testing-library/dom`, `vite-tsconfig-paths`. Tạo `vitest.config.mts` với `environment: "jsdom"`.
8. Thêm script vào `package.json`: `"typecheck": "next typegen && tsc --noEmit"`, `"test": "vitest run"`.
9. Viết một test cho `cn()` trong `lib/utils.ts` để chắc Vitest chạy được.
10. Bỏ trang mẫu `app/page.tsx` do `create-next-app` sinh ra, tạo `app/(gallery)/layout.tsx` và `app/(gallery)/page.tsx` với danh sách món còn rỗng.
11. Đối chiếu phiên bản thật với mục Stack trong `CLAUDE.md` bằng `npm ls next react react-dom tailwindcss vitest`. Lệch thì báo, không tự đổi.
12. Bỏ nhãn `(chưa kiểm chứng)` ở lệnh nào trong `CLAUDE.md` đã chạy được.
13. Repo git đã có ở gốc từ giai đoạn 0, nên giữ cờ `--disable-git` ở bước 1 để không tạo repo lồng trong `web-kit/`. Commit và push chỉ làm khi chủ repo đồng ý.

Xong khi:

- `npm run build` chạy qua.
- `npm run dev` rồi mở `http://localhost:3000/` thấy trang chủ gallery.
- `npm run typecheck`, `npm run lint`, `npm test` đều chạy qua.
- `npx shadcn@latest info --json` cho `"base": "base"`.
- Dòng đầu `CLAUDE.md` là `@AGENTS.md` và file vẫn dưới 150 dòng.
- Thư mục con `web-kit/` không còn.
- `git status` không liệt kê `node_modules/`, `.next/` hay file `.env` nào.

## Giai đoạn 2. Nền

Việc:

- Cài `agent-browser` bằng `npm i -g agent-browser@latest` (chủ repo đã duyệt ngày 2026-12-22). Kiểm `agent-browser --version` từ 0.31.1 trở lên. Từ đây kiểm tra trong `next dev` bằng skill `next-dev-loop`.
- Cài `zod`, `@tanstack/react-query`, `react-hook-form`, `@hookform/resolvers`, `next-themes`. Đọc docs đúng phiên bản trước khi viết. `QueryClient` trong `app/providers.tsx` đặt `retry: false`.
- Theme sáng/tối: `app/providers.tsx`, `registry/ui/mode-toggle.tsx`, theo hướng dẫn dark mode Next.js của shadcn.
- Layout gallery: `registry/blocks/app-shell/app-sidebar.tsx`, `registry/blocks/app-shell/app-header.tsx`. Sidebar đọc danh sách món từ các file `registry/*/registry.json`, không chép tay.
- `registry.json` ở gốc và 5 file `registry/*/registry.json` theo mục Registry trong `docs/ARCHITECTURE.md`.
- API client: `lib/api/env.ts`, `lib/api/errors.ts`, `lib/api/server.ts`, `lib/api/session.ts`, `lib/api/refresh.ts`, `lib/api/browser.ts`. Tạo `.env.example` liệt kê `NEST_API_URL`.
- Luồng đăng nhập: `app/api/auth/*`, `app/api/v1/[...path]/route.ts`, `proxy.ts`, trang `app/(examples)/login/page.tsx`, theo mục Đăng nhập trong `docs/ARCHITECTURE.md`.
- Các món GĐ 2 còn lại trong `docs/SCOPE.md`: toast, skeleton, trạng thái rỗng, trạng thái lỗi, breadcrumb, `app/not-found.tsx`, `app/error.tsx`.
- Kiểm chứng cách shadcn CLI viết lại import `@/registry/...` ở project nhận, bằng `app-header` (import `mode-toggle`).

Xong khi:

- `npx shadcn@latest registry validate ./registry.json` chạy qua.
- Sau khi push lên `QH27/web-kit` (push phải hỏi chủ repo): trong một project Next.js trống ở thư mục tạm (hỏi trước vì nằm ngoài repo), `npx shadcn@latest add QH27/web-kit/app-header` cài được cả `app-header`, `mode-toggle` và component shadcn chúng cần; import trỏ đúng alias của project đó; `npm run build` ở đó chạy qua.
- Test Vitest của `lib/api/refresh.ts` chạy qua đủ 3 ca trong `docs/ARCHITECTURE.md`.
- Chạy cùng nest-kit: đăng nhập ở `/login` xong thì DevTools thấy `wk_access` và `wk_refresh` có cờ `HttpOnly`; `document.cookie` không chứa token; không response nào gửi về trình duyệt có token.
- Xoá cookie `wk_access` rồi tải lại một trang bắn ít nhất 3 request song song: log của nest-kit ghi đúng 1 lần `POST /api/v1/auth/refresh`.
- Đổi sáng/tối không nháy màu khi tải lại trang; ở bề rộng 375 px sidebar thu lại được.
- Mọi món GĐ 2 trong `docs/SCOPE.md` đã tick.

## Giai đoạn 3. Form và bảng

Việc:

- Cài `@tanstack/react-table` khi bắt đầu DataTable. Đọc docs đúng phiên bản trước khi viết.
- Helper và hook cho form và bảng: `registry/lib/money.ts`, `registry/lib/date-range.ts`, `registry/lib/csv.ts`, `registry/lib/phone-vn.ts`, `registry/hooks/use-debounced-value.ts`, `registry/hooks/use-search-state.ts`.
- Các input GĐ 3, confirm dialog, button loading.
- DataTable theo hướng dẫn Data Table của shadcn (TanStack Table v9): sort, filter, phân trang server, chọn nhiều, ẩn cột, export CSV.
- Form nhiều bước.
- Dữ liệu demo cho DataTable: dùng endpoint danh sách của nest-kit nếu có. Chưa có thì hỏi chủ repo trước khi tạo route demo.

Xong khi:

- Mọi món GĐ 3 trong `docs/SCOPE.md` đã tick.
- Test của `money`, `date-range`, `csv`, `phone-vn` có ca VND, USD, cuối tháng, năm nhuận, tuần bắt đầu thứ Hai khi liên quan.
- DataTable trên gallery đổi trang, sort, lọc thì URL đổi theo, request gửi đúng `page`, `pageSize`, `sort` của contract (xem ở tab Network).
- Form trên gallery hiện `fieldErrors` từ một response 400 `validation_failed` dưới đúng ô.

## Giai đoạn 4. Animation

Việc:

- Cài `motion`. Đọc docs đúng phiên bản.
- `registry/motion/motion-tokens.ts` và biến CSS tương ứng trong `app/globals.css`.
- `<MotionConfig reducedMotion="user">` trong `app/providers.tsx`; CSS reduced motion cho `<ViewTransition>` trong `app/globals.css`.
- Các món GĐ 4 trong `docs/SCOPE.md`, theo skill `add-animation`.

Xong khi:

- Mọi món GĐ 4 trong `docs/SCOPE.md` đã tick.
- Trang gallery của từng món có nút chạy lại.
- Bật giả lập `prefers-reduced-motion: reduce` trong DevTools (Rendering), từng món chạy đúng hành vi reduced motion ghi trong trang gallery của nó.
- Ghi lại bằng tab Performance khi chạy từng demo: không có layout shift.

## Giai đoạn 5. Phần còn lại của SCOPE

Thêm khi có project thật cần tới.

Việc:

- Chọn món GĐ 5 trong `docs/SCOPE.md` theo nhu cầu của project đó.
- Món cần thư viện riêng (rich text, kanban, virtual list, crop ảnh): cài thư viện đã duyệt trong `docs/ARCHITECTURE.md`, đọc docs đúng phiên bản trước khi viết.
- Món cần contract chưa chốt (upload, phân quyền): chờ nest-kit chốt và cập nhật `docs/API_CONTRACT.md` trước.

Xong khi:

- Món được làm đã tick trong `docs/SCOPE.md`.
- Project thật đã lấy được món đó bằng `npx shadcn@latest add QH27/web-kit/<tên>` và build qua.
