# Tiến độ giai đoạn 1

Việc lấy từ giai đoạn 1 trong `docs/ROADMAP.md`. Mỗi mục kết thúc ở DONE hoặc BLOCKED, kèm bằng chứng hoặc lý do. Cập nhật sau mỗi mục.

Máy: Node v24.21.0, npm 11.19.0, git 2.55.0.

## Đã xong

- DONE · Bước 1 · `npx --yes create-next-app@16 web-kit --ts --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm --skip-install --disable-git --yes --no-react-compiler --no-cache-components --no-agent-feedback`, create-next-app 16.5.3, exit 0. Ba cờ `--no-*` cuối là thêm vào lệnh của ROADMAP: bản 16.5.3 có các tuỳ chọn này, và `--yes` sẽ lấy lựa chọn đã lưu trên máy nếu không ghi rõ. React Compiler và Cache Components nằm ngoài stack; agent feedback tắt để giữ riêng tư. Kết quả: `next.config.ts` không bật `reactCompiler` hay `cacheComponents`. Tailwind 4.3.3 chạy qua loader `@tailwindcss/turbopack` trong `next.config.ts`, không có `postcss.config.mjs`.
- DONE · Bước 2 · `web-kit/` có `.gitignore`, `AGENTS.md`, `README.md`, `app/` (`favicon.ico`, `globals.css`, `layout.tsx`, `page.tsx`), `eslint.config.mjs`, `next-env.d.ts`, `next.config.ts`, `package.json`, `public/` (5 file svg), `tsconfig.json`. Không tên nào trùng với thư mục gốc. Không có `CLAUDE.md` sinh ra.

- DONE · Bước 3 · `mv -n` (không ghi đè) chuyển mọi file kể cả file ẩn ra gốc. `web-kit/` rỗng nên xoá bằng `rmdir`. `.gitignore`: thêm `!.env.example` ngay sau `.env*`, thêm `.claude/settings.local.json`. `git check-ignore -v`: `.env.example` khớp `!.env.example` nên vẫn vào được git; `.env`, `.env.local`, `.claude/settings.local.json`, `node_modules` bị bỏ qua. `.next` chưa có nên kiểm lại ở "Xong khi 7" (mẫu `/.next/` chỉ khớp thư mục).

- DONE · Bước 4 · `npm install`: exit 0, 349 gói, 0 lỗ hổng. Có 3 cảnh báo ERESOLVE: create-next-app 16.5.3 cài `eslint@10.17.0`, còn `eslint-plugin-import@2.32.0`, `eslint-plugin-jsx-a11y@6.10.2`, `eslint-plugin-react@7.37.5` (đi kèm `eslint-config-next@16.5.3`) khai peer `eslint` tới ^9. npm vẫn cài; "Xong khi 3" sẽ cho biết `npm run lint` có chạy được không.
- DONE · Bước 5 · Dòng 1 của `CLAUDE.md` là `@AGENTS.md`. `AGENTS.md` có khối `nextjs-agent-upgrade` dặn làm theo lời nhắc nâng cấp của Next.js "trừ khi người dùng từ chối". Stack khoá ở 16.5.x nên thêm vào "Quy tắc riêng của repo" một dòng: không tự nâng phiên bản gói trong stack, ghi lại lời nhắc và báo chủ repo.

- DONE · Bước 6 · `npx shadcn@latest init --base base --preset nova` (shadcn 4.24.1): exit 0, CLI không hỏi câu nào. Skill `shadcn` xác nhận `--base base --preset <tên>` là cách viết đúng khi không có mã preset. `components.json`: `style: base-nova`, `baseColor: neutral`, `cssVariables: true`, `iconLibrary: lucide`, `rtl: false`. CLI tạo `lib/utils.ts`, sửa `app/globals.css`, cài `@base-ui/react@^1.10.0`, `class-variance-authority`, `cn`, `lucide-react`, `shadcn`, `tw-animate-css`. `lib/utils.ts` chỉ có `export { cn } from "cn"`: bản này dùng gói `cn` (MIT, repo `github.com/shadcn-ui/cn`, người đăng `shadcn`) thay cho `clsx` + `tailwind-merge`.

- DONE · Bước 7 · Theo `node_modules/next/dist/docs/app/guides/testing/vitest.md` (đúng bản Next 16.5.3). Hướng dẫn cài thêm `@types/node@24` thay cho `@types/node@20` của create-next-app, để khớp Node 24 và peer dependency của Vitest 5; ROADMAP chưa liệt kê gói này. Lệnh chạy được: `npm install -D vitest@5 @vitejs/plugin-react@5 jsdom @testing-library/react @testing-library/dom vite-tsconfig-paths @types/node@24`, exit 0, thêm 80 gói, 0 lỗ hổng. Bản cài: vitest 5.1.2 (kéo theo vite 8.4.5), @vitejs/plugin-react 5.2.0, jsdom 31.3.0, @testing-library/react 16.3.3, @testing-library/dom 10.4.2, vite-tsconfig-paths 6.1.1, @types/node 24.19.5. `vitest.config.mts` đúng mẫu của hướng dẫn. Lần cài đầu lỗi:
  - **Phát hiện**: lệnh của hướng dẫn, với `@vitejs/plugin-react` không ghim bản, dừng ở `ERESOLVE`, exit 1, không cài gì. Mong đợi: cài được như hướng dẫn.
  - **Bằng chứng**: báo cáo ERESOLVE của npm cho thấy chuỗi `@vitejs/plugin-react@6.4.0` → peer tuỳ chọn `@rolldown/plugin-babel@0.3.2` → peer tuỳ chọn `@babel/plugin-transform-runtime@8.1.6` → peer `@babel/core@^8.0.0`. Cây đang có `@babel/core@7.29.21`; `npm ls` cho thấy do `shadcn@4.24.1` và `eslint-plugin-react-hooks@7.1.1` kéo vào. Chạy thử `--dry-run` bỏ plugin-react: qua. `--dry-run` với `@vitejs/plugin-react@5`: qua (bản 5.2.0 khai `vite` tới `^8`).
  - **Nguyên nhân gốc**: plugin-react 6 kéo chuỗi peer tuỳ chọn đòi Babel 8, còn gói `shadcn` (dependency của project từ bước 6) dùng Babel 7. Hai major của `@babel/core` không cùng nằm ở gốc được.
  - **Cách sửa**: ghim `@vitejs/plugin-react@5`, các gói khác giữ như hướng dẫn. Không dùng `--legacy-peer-deps`, `--force` hay `overrides`, vì đó là che xung đột.
  - **Kiểm chứng**: lệnh cài exit 0; `npm test` 2 test xanh.
- DONE · Bước 8 · `package.json` có `"typecheck": "next typegen && tsc --noEmit"` và `"test": "vitest run"`. `typecheck` ban đầu là `tsc --noEmit` như ROADMAP; chủ repo đồng ý đổi ngày 2026-12-23. Lý do:
  - **Phát hiện**: ở clone mới (chưa có `.next/` và `next-env.d.ts`), `tsc --noEmit` báo `app/layout.tsx(20,50): error TS2304: Cannot find name 'LayoutProps'`, exit 2. Mong đợi: exit 0.
  - **Bằng chứng**: sau `npm run build` thì cùng lệnh đó exit 0. Cất `.next/` và `next-env.d.ts` đi, không sửa dòng code nào, thì exit 2 trở lại.
  - **Nguyên nhân gốc**: `LayoutProps` là kiểu toàn cục Next sinh vào `.next/types`. Thư mục này không nằm trong git, chỉ có sau `next dev`, `next build` hoặc `next typegen`.
  - **Cách sửa**: chạy `next typegen` trước `tsc`, đúng lệnh trong `node_modules/next/dist/docs/app/api-reference/cli/next.md`.
  - **Kiểm chứng**: cùng trạng thái giống clone mới, `npm run typecheck` in "Types generated successfully", exit 0.
- DONE · Bước 9 · `lib/utils.test.ts` có 2 ca cho `cn()`. `npm test`: `Test Files 1 passed (1)`, `Tests 2 passed (2)`. Vitest có in lời khuyên: Vite đã tự đọc `paths` của tsconfig qua `resolve.tsconfigPaths`, có thể bỏ `vite-tsconfig-paths`. npm cũng báo `tsconfck@3.1.6` (gói con của nó) ngừng bảo trì. Giữ như hướng dẫn và ROADMAP; bỏ hay không để chủ repo quyết.

- DONE · Bước 10 · Đã xem `app/page.tsx` đúng là trang mẫu (dùng `next.svg`, `vercel`) rồi xoá. Tạo `app/(gallery)/layout.tsx` (thanh trên ghi `web-kit`, vùng `main`) và `app/(gallery)/page.tsx` (tiêu đề "Các món", dòng "Chưa có món nào."). Cả hai là Server Component, chỉ dùng màu theo token. `app/layout.tsx`: `lang="vi"`, `title: "web-kit"`, mô tả tiếng Việt.
- DONE · Bước 11 · `npm ls`: next 16.5.3, react 19.3.1, react-dom 19.3.1, tailwindcss 4.3.3, vitest 5.1.2. Khớp mục Stack.
- DONE · Bước 12 · `CLAUDE.md` bỏ nhãn `(chưa kiểm chứng)` ở 7 lệnh đã chạy được: `dev`, `build`, `typecheck`, `lint`, `test`, `shadcn search` (tìm "button" ra 4 món, exit 0), `shadcn docs button` (ra link bản Base UI, exit 0). Giữ nhãn ở `shadcn add` và `registry validate`, vì chưa cài component nào và chưa có `registry.json`.
- DONE · Bước 13 · Thư mục con `web-kit/` không còn nên không có `.git` lồng. Chủ repo đồng ý commit và push lên `origin/main` ngày 2026-12-23.
- DONE · Xong khi 1 · `npm run build`: exit 0, "Compiled successfully", route `/` và `/_not-found` là static.
- DONE · Xong khi 2 · Chạy `npm run dev` qua `.claude/launch.json`, mở `http://localhost:3000/` bằng trình duyệt trong app: HTTP 200, thanh trên ghi `web-kit`, tiêu đề "Các món", dòng "Chưa có món nào.", console của trang không có lỗi. Ở lần mở đầu tiên, socket HMR của Next dev nối lại khoảng 50 lần; tải lại trang và khởi động lại server thì không lặp lại. Lần mở này lộ ra lỗi font, đã sửa:
  - **Phát hiện**: `font-family` đo được ở `html`, `body`, `h1` là "Times New Roman". Mong đợi: Geist, font khai trong `app/layout.tsx`.
  - **Bằng chứng**: trên `html`, `--font-sans` rỗng, còn `--font-geist-sans` là `"Geist", "Geist Fallback"`. File font Geist vẫn tải xong, nên không phải lỗi tải font.
  - **Nguyên nhân gốc**: `app/layout.tsx:6` đặt tên biến `--font-geist-sans` theo mẫu của create-next-app, còn `app/globals.css` do `shadcn init` viết lại dùng `--font-sans`. Không chỗ nào định nghĩa `--font-sans`, nên `html { font-family: var(--font-sans) }` không có giá trị và chữ rơi về font mặc định của trình duyệt.
  - **Cách sửa**: đổi `variable` của Geist thành `--font-sans`, một dòng ở `app/layout.tsx`. CLI của shadcn cũng quản lý font bằng tên biến này.
  - **Kiểm chứng**: đo lại cùng chỗ ra `Geist, "Geist Fallback"`. Chữ "Các món" rộng 100,26 px, khớp Geist (Times New Roman là 91,32 px). CSS của bản build có `--font-sans: "Geist", "Geist Fallback"`.
- DONE · Xong khi 3 · Chạy sau lần sửa code cuối, lúc `next dev` đang mở: `npm run typecheck` exit 0, `npm run lint` exit 0, `npm test` exit 0 (2/2), `npm run build` exit 0. Lint xanh là thật: đưa vào một đoạn code cố ý sai thì ESLint 10 báo đủ lỗi của các nhóm luật TypeScript, React Hooks, React, jsx-a11y và Next, nên các cảnh báo peer ở Bước 4 không làm hỏng lint.
- DONE · Xong khi 4 · `npx shadcn@latest info --json`: `"base": "base"`, `"style": "base-nova"`.
- DONE · Xong khi 5 · Dòng 1 của `CLAUDE.md` là `@AGENTS.md`; file 109 dòng.
- DONE · Xong khi 6 · `ls web-kit`: không có.
- DONE · Xong khi 7 · Sau khi build, `git status --short` không có `node_modules/`, `.next/` hay file `.env`.

- DONE · Tài liệu · `docs/ROADMAP.md`: dòng trạng thái và script `typecheck` ở bước 8. `docs/ARCHITECTURE.md`: bỏ `postcss.config.mjs` khỏi danh sách file sinh ra, thêm 4 dòng vào bảng quyết định (ba cờ của create-next-app, ghim plugin-react 5, `typecheck`, biến font).

## Đang làm

Không có.

## Tiếp theo

Giai đoạn 1 không còn việc. Chờ chủ repo cho lệnh bắt đầu giai đoạn 2.

## Lỗi đang điều tra

Không có.

## Ghi lại, hiện giữ nguyên

- `vite-tsconfig-paths`: Vite 8 tự đọc được `paths` của tsconfig nên có thể bỏ gói này. Giữ vì hướng dẫn Vitest của Next 16.5.3 vẫn dùng và test chạy đúng.
- Geist chỉ preload subset `latin`. Chữ như ạ, ế, ộ nằm ở subset `vietnamese`, vẫn hiện đúng nhưng chỉ tải khi cần. Muốn preload thì thêm vào `subsets` trong `app/layout.tsx`.
- `README.md` và 5 file `public/*.svg` là mẫu của create-next-app.

# Tiến độ giai đoạn 2

Chủ repo cho lệnh bắt đầu ngày 2026-12-24. Cách ghi như giai đoạn 1.

Phần đăng nhập được thử với một nest-kit giả viết theo `docs/API_CONTRACT.md`: server nhỏ trên máy, nằm ngoài repo, ghi lại mọi request nó nhận. Kịch bản đăng nhập chạy trên cả `next dev` và `next start`.

## Đã xong

- DONE · Cài công cụ · `npm i -g agent-browser@latest`: bản 0.45.1 (tối thiểu 0.31.1). npm không chạy script `postinstall` của gói này vì máy chưa cho phép; `agent-browser --version` vẫn chạy.
- DONE · Cài gói · `npm install zod@4 @tanstack/react-query@5 react-hook-form@7 @hookform/resolvers next-themes`: exit 0, 0 lỗ hổng. zod 4.6.7, @tanstack/react-query 5.108.9, react-hook-form 7.94.0, @hookform/resolvers 7.0.27, next-themes 0.4.6. Vẫn 3 cảnh báo peer của ESLint 10 như giai đoạn 1.
- DONE · Component shadcn · `npx shadcn@latest add sidebar breadcrumb dropdown-menu toast empty skeleton spinner field input card alert`: 17 file mới, không ghi đè file nào, không thêm gói. Sau đó thêm `item` cho trang chủ gallery. Không sửa file nào trong `components/ui`. CLI tạo thêm `hooks/use-mobile.ts` ở gốc (Sidebar cần); file này đã viết lại vì bản gốc vi phạm luật lint `react-hooks/set-state-in-effect`.
- DONE · Theme sáng/tối · `app/providers.tsx`, `registry/ui/mode-toggle.tsx`, theo hướng dẫn dark mode Next.js của shadcn.
- DONE · Registry · `registry.json` ở gốc, 5 registry con, 4 món: `mode-toggle`, `error-state`, `app-sidebar`, `app-header`.
- DONE · Layout gallery · `registry/blocks/app-shell/`. Thanh bên và trang chủ đọc danh sách món từ `registry/*/registry.json`.
- DONE · API client · `lib/api/*`, `.env.example`. Thiếu `NEST_API_URL` thì gallery, `/login` và `npm run build` vẫn chạy; gọi API thì trả 500 và log ghi rõ tên biến.
- DONE · Đăng nhập và refresh · `app/api/auth/*`, `app/api/v1/[...path]`, `proxy.ts`. Kết quả với nest-kit giả nằm ở "Xong khi 4" và "Xong khi 5". Ngoài ra:
  - 14 cách viết `/api/v1/auth/...` (chữ hoa, mã hoá, `..`, `//`) không chạm tới nhóm đăng nhập của nest-kit.
  - Request đổi dữ liệu có `Origin` khác hoặc thiếu `Origin`: 403.
  - Refresh hỏng: trang chuyển về `/login`, API trả 401, cả hai cookie bị xoá.
  - Đăng xuất: cookie luôn bị xoá khi nest-kit trả 204, 401, 500 hoặc không chạy.
  - Cố ý làm hỏng 9 chỗ trong code (bỏ gộp refresh, để token lọt vào body, bỏ `HttpOnly`, bỏ kiểm `Origin`...): test bắt được cả 9. Đã trả code về như cũ.
- DONE · Trang login · `app/(examples)/login/`. Ô trống báo lỗi dưới từng ô và đưa focus về ô đầu tiên; sai mật khẩu hiện thông báo trên đầu form; đúng thì về trang chủ kèm toast.
- DONE · Trang gallery · 8 trang: `mode-toggle`, `error-state`, `app-sidebar`, `app-header`, `toast`, `skeleton`, `empty`, `breadcrumb`. Trạng thái không áp dụng thì trang ghi lý do.
- DONE · 404 và trang lỗi · `app/not-found.tsx` (trả đúng status 404), `app/error.tsx` (nút "Thử lại" dựng lại được trang), `app/global-error.tsx`.
- DONE · Cách CLI viết lại import · `add --dry-run --view` lấy `app-header` từ một server trên máy: import `@/registry/ui/mode-toggle` thành `@/components/mode-toggle`, CLI kéo theo `mode-toggle` và 10 file shadcn. Lần cài thật ở "Xong khi 2" cho cùng kết quả.
- DONE · Truy cập được · Quét bằng axe 11 URL ở chế độ sáng, tối và 375 px, thêm các trạng thái lỗi form, menu mở, toast, ngăn kéo. Phần của repo chỉ còn `landmark-unique` ở `/app-header`, vì trang thử đặt nhiều thanh trên cùng lúc. Phần đến từ shadcn nằm ở "Cần chủ repo quyết". Đã review bằng skill `web-design-guidelines`.
- DONE · Reduced motion · Bật `prefers-reduced-motion`: toast, skeleton, menu, thanh bên còn 0,01 ms. Vòng quay vẫn quay vì nó báo đang tải.
- DONE · Xong khi 1 · `npx shadcn@latest registry validate ./registry.json`: "Registry is valid", 6 file, 4 món.
- DONE · Xong khi 2 · Chủ repo đồng ý push và dùng thư mục tạm ngày 2026-12-24. Sau khi push `e8d3f1c`, trong một project trống (create-next-app 16.5.3, `shadcn init --base base --preset nova`), `npx shadcn@latest add QH27/web-kit/app-header` tạo 12 file: `app-header`, `mode-toggle` và 10 file shadcn, cài thêm `next-themes`. Import trỏ đúng `@/components/...`, không còn `@/registry`. Cài thêm `app-sidebar` và `error-state` rồi dùng cả bốn món trong một trang: `npm run build` exit 0. Mở bằng trình duyệt: đổi sáng/tối, đóng thanh bên, ngăn kéo ở 375 px đều chạy, console không có lỗi.
- DONE · Xong khi 3 · `lib/api/refresh.test.ts` đủ 3 ca, chạy với HTTP server thật.
- BLOCKED · Xong khi 4 · Đăng nhập với nest-kit thật. Cần nest-kit đang chạy và `NEST_API_URL` trong `.env` do chủ repo tạo. Với nest-kit giả: hai cookie có `HttpOnly; SameSite=lax` (thêm `Secure` ở `next start`); `document.cookie` rỗng; 37 response mỗi chế độ, không token nào nằm ngoài `Set-Cookie`.
- BLOCKED · Xong khi 5 · Đếm refresh với nest-kit thật, lý do như trên. Với nest-kit giả: 7 request song song thì đúng 1 lần refresh; `wk_access` hết hạn rồi tải lại trang kèm 3 lời gọi API cũng đúng 1 lần.
- DONE · Xong khi 6 · `next start`, 8 lần tải trang (lưu tối trên máy sáng, lưu sáng trên máy tối, theo hệ thống): khoảng 210 khung hình mỗi lần, không khung nào sai màu. Ở 375 px thanh bên thành ngăn kéo, đóng khi chọn một mục, Esc đóng và trả focus về nút mở; không trang nào cuộn ngang.
- DONE · Xong khi 7 · Tick đủ 13 dòng GĐ 2 trong `docs/SCOPE.md`.
- DONE · Lệnh kiểm tra · Chạy sau lần sửa code cuối: `npm run typecheck`, `npm run lint`, `npm test` (9 file, 57 test) và `npm run build` đều exit 0. Bản build này không cần `NEST_API_URL`.
- DONE · Tài liệu · `docs/ARCHITECTURE.md` (cây thư mục, luồng đăng nhập, reduced motion, 8 quyết định mới), `docs/ROADMAP.md`, `docs/SCOPE.md`, `CLAUDE.md`.

## Đang làm

Không có.

## Tiếp theo

1. Xong khi 4 và 5: chủ repo chạy nest-kit, chép `.env.example` thành `.env`, điền `NEST_API_URL`, chạy `npm run dev` và đăng nhập ở `/login`. Trong DevTools xem cờ của hai cookie. Sau đó xoá `wk_access`, chạy trong Console `await Promise.all([1, 2, 3].map(() => fetch("/api/auth/me")))` và đếm `POST /api/v1/auth/refresh` trong log của nest-kit. Dùng Console vì chưa trang nào gọi 3 request.
2. Giai đoạn 3, chờ chủ repo cho lệnh.

## Lỗi đang điều tra

Không có.

## Cần chủ repo quyết

1. **nest-kit tắt sau khi đã đăng nhập.** Khi `wk_access` hết hạn, mọi trang trả 500, kể cả trang gallery tĩnh, cho tới khi nest-kit chạy lại. Đang giữ vậy để không che lỗi. Đề xuất: ghi log rồi cho trang đi tiếp, trang nào cần API thì tự hiện lỗi.
2. **Màu đỏ ở chế độ sáng hơi nhạt.** Token `--destructive` của shadcn cho tương phản 4,0:1 ở nút đỏ và 4,49:1 ở dòng mô tả của `Alert`; WCAG AA cần 4,5:1. Đề xuất: đổi thành `oklch(0.55 0.22 27.325)` trong `app/globals.css`, tính ra từ 4,57:1 trở lên.
3. **`user` có những field nào.** Contract v1 chưa định nghĩa nên code nhận mọi object. Chốt ở nest-kit.

## Lỗi đã sửa

- Thiếu `NEST_API_URL` làm hỏng gallery và bản build:
  - **Phát hiện**: `GET /mode-toggle` trong `next dev` trả 500, `npm run build` exit 1. Mong đợi: hai việc này không cần nest-kit.
  - **Bằng chứng**: build dừng ở "Failed to collect page data for /api/auth/login" kèm lỗi Zod của `NEST_API_URL`.
  - **Nguyên nhân gốc**: `lib/api/env.ts` validate lúc import, đúng như `docs/ARCHITECTURE.md` khi đó. `proxy.ts` import file này ở mọi request, còn `next build` nạp mọi route handler.
  - **Cách sửa**: validate trong `nestUrl()`, lúc cần gọi nest-kit. Sửa câu tương ứng trong `docs/ARCHITECTURE.md`.
  - **Kiểm chứng**: không có biến, build exit 0, `/`, `/mode-toggle`, `/login` trả 200.
- Bấm nút bằng bàn phím thì mất focus:
  - **Phát hiện**: bấm "Thử lại" bằng Enter, focus rơi về `<body>` khi nút bị khoá. Mong đợi: focus ở lại nút.
  - **Bằng chứng**: `document.activeElement` đo trong trình duyệt lúc đang chờ.
  - **Nguyên nhân gốc**: trình duyệt bỏ focus khỏi phần tử có thuộc tính `disabled`.
  - **Cách sửa**: `focusableWhenDisabled` của Base UI ở `registry/ui/error-state.tsx`, `login-form.tsx` và trang skeleton.
  - **Kiểm chứng**: đo lại ở `/error-state` và `/skeleton`, focus ở nguyên nút cả trong lúc chờ lẫn khi xong.
- Đăng xuất lúc nest-kit tắt thì phiên còn nguyên trong trình duyệt:
  - **Phát hiện**: `POST /api/auth/logout` trả 500, không có `Set-Cookie`. Mong đợi theo `docs/ARCHITECTURE.md`: vẫn xoá cookie rồi trả lỗi.
  - **Bằng chứng**: `next start` với `NEST_API_URL` trỏ tới cổng không ai nghe, log ghi `ECONNREFUSED`. Test mới trong `lib/api/handler.test.ts` đỏ.
  - **Nguyên nhân gốc**: `signOut` trong `lib/api/handler.ts` để lỗi của `fetch` ném tiếp. Next chỉ gửi cookie kèm response mà handler trả về.
  - **Cách sửa**: bắt lỗi của lời gọi thu hồi, ghi log, trả `internal_error` kèm lệnh xoá cookie.
  - **Kiểm chứng**: chạy lại, `logout` và `logout-all` đều xoá hai cookie. Test xanh, kịch bản đăng nhập đạt hết.
- Lỗi nhỏ, sửa ngay khi thấy: `global-error.tsx` hiện bằng Times New Roman (biến font nằm ở root layout); `app/error.tsx` ghi log hai lần (Next.js đã tự ghi); tên ứng dụng ở thanh bên nằm ngoài landmark; hai `<main>` lồng nhau ở `/app-sidebar`; `aria-describedby` ở `/login` trỏ tới id chưa có; lệnh cài phải cuộn ngang ở 375 px; đường dẫn dài đẩy mất tên trang ở `app-header` trên điện thoại.

## Ghi lại, hiện giữ nguyên

- `components/ui` còn vài chữ tiếng Anh chỉ trình đọc màn hình đọc: "Close toast", "Close", "Toggle Sidebar", "More". Sửa thì phải sửa file gốc của shadcn.
- `app-header` với đường dẫn 5 tầng trong khung rộng 414 px vẫn đẩy mất tên trang đang xem. App có đường dẫn sâu thì rút gọn trước khi truyền vào.
- URL mã hoá sai như `/api/v1/%zz` trả 400 ở `next dev` và 500 ở `next start`. Lỗi đến từ Next.js, trước khi tới code của repo.

# Tiến độ giai đoạn 3 (Milestone 0 → Milestone 3)

Chủ repo đã duyệt kế hoạch milestone ([docs/MILESTONES.md](docs/MILESTONES.md)) và thiết lập lịch chạy tự động trên nhánh `feat/milestones` ngày 2026-12-25.

## Đã xong

- DONE · Cài skill · Cài bộ `ponytail` (7 skill), `ui-ux-pro-max` + `design-system`, `graphify` (`skills/graphify` + CLI `graphify` v0.9.133), `superpowers` (15 skill), `find-skills`, `frontend-design`, `skill-creator` cho cả `.claude/skills/` và `.agents/skills/` (39 skill đồng bộ 1:1), thêm `.claude/**` và `.agents/**` vào `eslint.config.mjs`, cập nhật `docs/SKILLS.md`.
- DONE · M0 · Chỉnh `--destructive` light mode thành `oklch(0.55 0.22 27.325)` (WCAG AA ≥ 4,5:1); `proxy.ts` ghi log và cho request trang đi tiếp khi refresh lỗi không phải 401 (API vẫn ném lỗi); thêm `/graphify-out/` vào `.gitignore` và `.graphifyignore`; bổ sung Theme Presets & Xem/Copy code gallery vào `docs/SCOPE.md` (GĐ 5).
- DONE · M1 · Hoàn thành 6 helper & hook lõi theo TDD: `registry/lib/money.ts`, `registry/lib/phone-vn.ts`, `registry/lib/date-range.ts`, `registry/lib/csv.ts`, `registry/hooks/use-debounced-value.ts`, `registry/hooks/use-search-state.ts`, khai báo `registry/lib/registry.json` & `registry/hooks/registry.json`, kèm 6 trang gallery.
- DONE · M1 Gate (2026-12-25) · `npm test` (15 file, 96 test pass), `npm run typecheck` (exit 0), `npm run lint` (exit 0), `npm run build` (24/24 static routes, exit 0), `npx shadcn@latest registry validate ./registry.json` (6 file, 10 món hợp lệ), `graphify extract . --code-only` (589 nodes, 1374 edges).
- DONE · M2 · Cài 7 primitive shadcn Base UI (`input-group`, `badge`, `combobox`, `popover`, `calendar`, `toggle-group`, `alert-dialog`). Xây theo TDD 7 component `registry/ui/` (`password-input`, `currency-input`, `phone-input-vn`, `tag-input`, `async-combobox`, `date-range-picker`, `confirm-dialog`), khai báo `registry/ui/registry.json`, kèm 8 trang gallery (gồm mẫu `button-loading`). Đã sửa ca biên `ConfirmDialogProvider` giải quyết hàng đợi idempotent khi huỷ hộp thoại đầu trong lúc có 2 lời gọi xếp hàng.
- DONE · M2 Gate (2026-12-25) · `npm test` (22 file, 114 test pass), `npm run typecheck` (exit 0), `npm run lint` (exit 0), `npm run build` (32/32 static routes, exit 0), `npx shadcn@latest registry validate ./registry.json` (6 file, 17 món hợp lệ).
- DONE · M3 · Cài 3 primitive shadcn Base UI (`table`, `checkbox`, `select`) và `@tanstack/react-table` v9 (`9.3.8`). Xây theo TDD 2 block hoàn tất GĐ 3: `registry/blocks/multi-step-form/` (mỗi bước một schema Zod 4, giữ giá trị khi quay lại, ánh xạ `400 validation_failed` `fieldErrors` và tự lùi về bước chứa field lỗi, dùng `form.subscribe` tương thích React Compiler) và `registry/blocks/data-table/` (5 file dùng `useTable` + `tableFeatures`: `manualSorting` với `?sort=-createdAt,name` và multi-sort Shift+Click, `manualFiltering`, `manualPagination` giới hạn `pageSize ≤ 100`, `rowSelectionFeature` với `getRowId` dạng string, `columnVisibilityFeature` + Base UI DropdownMenu, xuất CSV UTF-8 BOM qua `registry/lib/csv.ts`, skeleton/empty/error states). Khai báo `registry/blocks/registry.json` và tạo 2 trang gallery `/multi-step-form` và `/data-table` (bọc `<Suspense>` với dữ liệu mock cục bộ khớp `docs/API_CONTRACT.md`).
- DONE · M3 Gate (2026-12-26) · `npm test` (24 file, 127 test pass, 0 failed), `npm run typecheck` (exit 0), `npm run lint` (exit 0, 0 warnings), `npm run build` (34/34 static routes, exit 0), `npx shadcn@latest registry validate ./registry.json` (6 file, 19 món hợp lệ), `graphify extract . --code-only` (911 nodes, 2423 edges, 45 communities).
- DONE · M3 Live Browser (2026-12-26) · Kiểm thử trực tiếp trên trình duyệt thật (`http://localhost:3000`, `/multi-step-form`, `/data-table`, desktop `1280×800` + mobile `375×812` + dark/light mode): 0 lỗi console/page/hydration. Bắt được và sửa 1 lỗi tràn ngang 375px ở cụm `ToggleGroup` chọn kịch bản trên `app/(gallery)/multi-step-form/demo.tsx` (`max-w-full flex-wrap`); kiểm lại trên trình duyệt thật đạt 0px tràn ngang (`right <= 327px <= 360px`).
- DONE · M4 · Cài `motion` `15.0.3` và `tabs` (shadcn Base UI); bọc `<MotionConfig reducedMotion="user">` trong `app/providers.tsx`; thêm biến `--motion-*`, keyframes `wk-marquee`, ViewTransition recipes và khối `@media (prefers-reduced-motion: reduce)` trong `app/globals.css`. Xây theo TDD đủ 9 món trong `registry/motion/` (`motion-tokens`, `reveal`, `count-up`, `animated-tabs`, `text-reveal`, `collapse`, `marquee`, `page-transition`, `shared-element` — không dùng Motion+), khai báo `registry/motion/registry.json` (kèm `cssVars`/`css`), và tạo 9 trang gallery (mỗi trang có nút "Chạy lại" + mô tả reduced motion, kèm route thật `/page-transition/chi-tiet` và SSG `/shared-element/[id]`).
- DONE · M4 Gate (2026-12-26) · `npm test` (28 file, 142 test pass, 0 failed), `npm run typecheck` (exit 0), `npm run lint` (exit 0, 0 warnings), `npm run build` (47/47 static/SSG routes, exit 0), `npx shadcn@latest registry validate ./registry.json` (6 file, 28 món hợp lệ).
- DONE · M4 Live Browser (2026-12-26) · Kiểm thử bản production (`npm run start`) trên trình duyệt thật cho toàn bộ 9 trang Animation + 2 sub-route (`/page-transition/chi-tiet`, `/shared-element/don-hang`): 0 lỗi console/page/hydration, 0 tràn ngang tại `375×812`, dark/light mode rõ nét, mọi nút `Chạy lại` và chuyển route hoạt động sạch. (Ghi chú: sandbox trình duyệt không hỗ trợ `emulateMedia` nên nhánh `prefers-reduced-motion: reduce` được kiểm chứng qua unit test Vitest và quy tắc CSS trong `app/globals.css`.)
- DONE · M5 · Cài `chart` (`recharts@3.8.0`), `command` (`cmdk`), `dialog` (shadcn Base UI). Xây theo TDD 6 helper/hook (`relative-time`, `slug-vi`, `file-size`, `use-countdown`, `use-copy-to-clipboard`, `use-media-query` qua subagent `flash` — 28 test), 4 UI/block (`timeline`, `stat-card` dùng `money.ts`, gallery `chart` đủ 4 loại Line/Bar/Area/Pie, `command-palette` mở bằng `Ctrl+K`/`⌘K`), `theme-preset-picker` (5 preset OKLCH chuẩn WCAG AA + radius, chèn `<style>` giữ nguyên chuyển sáng/tối + Copy CSS), và Server Component `app/(gallery)/code-preview.tsx` + `copy-button.tsx` tích hợp thẳng vào mọi trang gallery cạnh lệnh `npx shadcn@latest add`.
- DONE · M5 Gate (2026-12-26) · `npm test` (38 file, 177 test pass, 0 failed), `npm run typecheck` (exit 0), `npm run lint` (exit 0, 0 warnings), `npm run build` (58/58 static/SSG routes, 0 warnings), `npx shadcn@latest registry validate ./registry.json` (6 file, 38 món hợp lệ).
- DONE · M5 Live Browser (2026-12-26) · Kiểm thử bản production (`npm run start`) trên trình duyệt thật cho toàn bộ tính năng M5 (`CodePreview` 5 tab trên `/data-table` & 1 file trên `/timeline`, `ThemePresetPicker` + Dark mode + Reset, `Chart` đủ 4 SVG Line/Bar/Area/Pie, `CommandPalette` `Ctrl+K`, `Timeline`, `StatCard`, 6 trang helper/hook): 0 lỗi console/page/hydration, 0 tràn ngang tại `375×812`, dark/light mode sạch.

## Tiếp theo

- **Milestone 6 (GĐ 5B — tier `pro` / effort cao):** 3 block nâng cao có thư viện đã duyệt: `virtual-list` (`@tanstack/react-virtual` v3), `kanban` (`dnd-kit`), `rich-text-editor` (`@tiptap/react`).




