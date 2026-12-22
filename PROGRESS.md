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
