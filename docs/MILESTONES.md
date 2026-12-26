# Kế hoạch Milestone — `web-kit`

File này là nguồn tham chiếu chính thức cho các phiên tự động (remote automation trên nhánh `feat/milestones`) và làm việc thủ công. Kế hoạch đã được chủ repo duyệt ngày 2026-12-25.

## Quyền thực thi cho phiên tự động trên nhánh `feat/milestones`

Chủ repo đã duyệt các quyền sau **riêng cho nhánh `feat/milestones`** (tuyệt đối không push trực tiếp lên `main`):

- Mỗi lượt chạy tự động (09:00, 14:00, 19:00 giờ `Asia/Ho_Chi_Minh`) hoàn thành **1 milestone** kế tiếp trong khoảng **M0 → M6**, rồi dừng.
- Được phép cài các thư viện đã chốt trong `CLAUDE.md` và `docs/ARCHITECTURE.md` đúng lúc bắt đầu milestone cần tới (`@tanstack/react-table` ở M3, `motion` ở M4, `@tanstack/react-virtual`, `dnd-kit`, `@tiptap/react` ở M6) và chạy `npx shadcn@latest add <component>` (bản Base UI, không dùng `--overwrite`).
- Được phép chuyển tiếp qua các giai đoạn GĐ 3 → GĐ 4 → GĐ 5A → GĐ 5B trên nhánh `feat/milestones` khi milestone trước đã **pass 100% Gate**.
- Được phép `git commit` và `git push origin feat/milestones` **chỉ sau khi toàn bộ Milestone Gate pass 100%**.
- **Dừng ở Milestone 7** (cần `nest-kit` và chốt contract upload/phân quyền) hoặc dừng ngay nếu Gate vẫn fail sau khi debug.
- Không đọc/ghi `.env`, không sửa `.claude/settings.json`, không nâng phiên bản gói có sẵn trong stack.

## Cổng kiểm chứng bắt buộc sau MỖI Milestone (Milestone Gate)

Không chuyển sang milestone tiếp theo và không commit/push nếu bất kỳ bước nào chưa pass 100%. Nếu có fail, dùng skill `debug-with-evidence` sửa tận gốc rồi chạy lại toàn bộ Gate từ đầu:

1. `npm test` — 100% toàn bộ test suite (test cũ + mới) pass, 0 failed.
2. `npm run typecheck` — exit 0 (không `any`, `as unknown as`, `@ts-ignore`).
3. `npm run lint` — exit 0.
4. `npm run build` — exit 0 (không cần `NEST_API_URL`).
5. `npx shadcn@latest registry validate ./registry.json` — `"Registry is valid"`.
6. Trang gallery đủ trạng thái (mặc định, disabled, loading, lỗi, rỗng, dữ liệu dài/tiếng Việt có dấu; ghi rõ lý do nếu không áp dụng), tương thích sáng/tối/375px và điều hướng bàn phím; review bằng `ponytail-review` + `web-design-guidelines`.
7. Cập nhật tick `[x]` trong `docs/SCOPE.md`, bảng trạng thái bên dưới và `PROGRESS.md`.

## Chiến lược dùng Skill (tối ưu token & chuẩn logic nghiệp vụ)

- **Chọn model & effort theo độ phức tạp:** áp dụng `.agents/rules/model-effort-routing.md` (`flash_lite` / effort thấp cho tra cứu & sửa nhỏ; `flash` / effort vừa cho component/helper/gallery chuẩn; `pro` / effort cao cho block phức tạp, animation khó, debug đa lớp). Sau khi hoàn thành 1 milestone, cập nhật `model_tier` của lịch chạy tự động cho khớp milestone kế tiếp (nâng lên `pro` nếu milestone `flash` bị kẹt Gate cần lượt +5h tiếp tục).
- **Giảm token đọc repo:** chạy `graphify extract . --code-only` (0 LLM token) và dùng `graphify query/def/callers/importers` thay vì grep/đọc lặp lại toàn bộ codebase.
- **Tối giản code:** `ponytail` + `vercel-composition-patterns` (ưu tiên shadcn Base UI có sẵn, tránh abstraction thừa).
- **Logic & TDD:** `add-helper` / `add-component` / `add-animation` + `test-driven-development` (viết test ca biên trước).
- **UI/UX & A11y:** `shadcn` (chỉ bản Base UI, `render` không `asChild`) + `ui-ux-pro-max` (`scripts/search.py` theo đúng 1 domain) + `design-system` + `web-design-guidelines`.
- **Debug & Chốt Gate:** `debug-with-evidence` + `ponytail-review` + `verification-before-completion`.

## Trạng thái các Milestone

| Milestone | Giai đoạn | Model / Effort | Phạm vi chính | Trạng thái |
|---|---|---|---|---|
| **M0** | Chốt nền GĐ 2 | `flash` / vừa | `--destructive` WCAG AA, `proxy.ts` cho trang tĩnh đi tiếp khi `nest-kit` tắt, `.graphifyignore` + `graphify-out/`, bổ sung Theme Presets & Copy Code vào `SCOPE.md` | `[x]` Xong (2026-12-25) |
| **M1** | GĐ 3A | `flash` / vừa | 6 helper & hook lõi: `money`, `phone-vn`, `date-range`, `csv`, `use-debounced-value`, `use-search-state` + TDD + registry + gallery | `[x]` Xong (2026-12-25) |
| **M2** | GĐ 3B | `flash` / vừa | 8 món Input & Phản hồi: `password-input`, `currency-input`, `phone-input-vn`, `tag-input`, `async-combobox`, `date-range-picker`, `confirm-dialog`, gallery `button-loading` | `[x]` Xong (2026-12-25) |
| **M3** | GĐ 3C | `pro` / cao | 2 block lớn (hoàn tất GĐ 3): `multi-step-form` + `data-table` (cài `@tanstack/react-table` v9; sort, filter, phân trang server, chọn nhiều, ẩn cột, Export CSV, đồng bộ URL qua `use-search-state`, dùng dữ liệu mock trong `app/(gallery)/data-table/demo.tsx` khớp `docs/API_CONTRACT.md`) | `[x]` Xong (2026-12-26) |
| **M4** | GĐ 4 | `pro` / cao | Cài `motion` 15.x + `<MotionConfig reducedMotion="user">` + 9 món Animation: `motion-tokens`, `reveal`, `count-up`, `animated-tabs`, `text-reveal`, `collapse`, `marquee`, `page-transition`, `shared-element` (0 CLS, reduced motion, nút Chạy lại) | `[x]` Xong (2026-12-26) |
| **M5** | GĐ 5A | `flash` / vừa | `theme-preset-picker`, `code-preview` + nút Copy trên gallery; 6 helper/hook (`relative-time`, `slug-vi`, `file-size`, `use-countdown`, `use-copy-to-clipboard`, `use-media-query`); 4 UI/block (`timeline`, `stat-card`, `chart`, `command-palette`) | `[x]` Xong (2026-12-26) |
| **M6** | GĐ 5B | `pro` / cao | 3 block nâng cao có thư viện đã duyệt: `virtual-list` (`@tanstack/react-virtual` v3), `kanban` (`dnd-kit`), `rich-text-editor` (`@tiptap/react`) | `[ ]` Chờ |
| **M7** | GĐ 5C | `pro` / cao | Tích hợp `nest-kit` & trang mẫu (`register`, `profile`, `dashboard`, `infinite-list`, `image-upload`, `permissions`, `crud/*`) — **Dừng chờ chủ repo & `nest-kit`** | `[ ]` Chờ `nest-kit` |

## Ghi chú triển khai từng Milestone

- **M2 (`tag-input`, `async-combobox`, `date-range-picker`, `confirm-dialog`):** Tra `npx shadcn@latest docs <component>` bản Base UI trước khi viết; dùng `focusableWhenDisabled` cho nút đang tải; dữ liệu tìm kiếm của `async-combobox` truyền qua prop `queryFn`, không gọi URL cứng.
- **M3 (`data-table`, `multi-step-form`):** Đọc docs TanStack Table v9 (`useTable`, `tableFeatures`) trước khi viết; `multi-step-form` test rõ ca response `400 validation_failed` đổ `fieldErrors` xuống đúng field; `data-table` test rõ URL đổi theo `page`, `pageSize` (tối đa 100), `sort` (`-createdAt,name`), filter và Export CSV.
- **M4 (`motion` + `<ViewTransition>`):** Không dùng Motion+ (`motion-plus`); `<ViewTransition>` đặt boundary trong page, không đặt trong layout; `marquee` dùng CSS keyframes và dừng khi hover / `prefers-reduced-motion`; `count-up` hiện ngay số cuối khi reduced motion.
- **M5 (`theme-preset-picker`, `code-preview`):** Đảm bảo các preset chỉ ghi đè biến CSS token semantic (`:root` / `.dark`), không phá tương phản WCAG AA; `code-preview` đọc file nguồn ở Server Component để giữ bundle client tối giản.
- **M6 (`virtual-list`, `kanban`, `rich-text-editor`):** Chỉ cài thư viện đúng lúc làm từng món; `kanban` dùng `dnd-kit` cho cả kéo thả lẫn chuyển động (không trộn `motion`), phải kéo được bằng bàn phím.
