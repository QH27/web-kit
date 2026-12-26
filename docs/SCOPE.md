# Phạm vi `web-kit`

Danh mục mọi món sẽ có trong repo, lấy từ Phụ lục A của bản giao việc giai đoạn 0. Chỉ làm món có trong file này. Muốn thêm món mới thì thêm dòng ở đây trước.

## Cách đọc một dòng

```text
- [ ] Tên món · `đường dẫn file dự kiến` · nguồn · GĐ n · ghi chú
```

- **Đường dẫn**: file chính của món. Mỗi món còn có trang gallery ở `app/(gallery)/<tên-món>/page.tsx`, trừ trang mẫu và trang hệ thống (`app/not-found.tsx`, `app/error.tsx`).
- **Nguồn**, đúng một trong ba giá trị:
  - **có sẵn**: shadcn đã có. Cài bằng `npx shadcn@latest add <tên>` vào `components/ui/`, chỉ làm trang gallery, không tạo file trong `registry/`.
  - **ghép lại**: món mới trong `registry/`, dựng từ component có sẵn trong `components/ui/` và thư viện trong stack hoặc đã duyệt trong `docs/ARCHITECTURE.md`.
  - **tự viết**: logic viết từ đầu vì shadcn và stack chưa có. Vẫn dùng `Intl`, API của trình duyệt và thư viện trong stack trước.
- **GĐ**: giai đoạn trong `docs/ROADMAP.md` dự kiến làm món đó.
- Tick `[x]` khi món đạt mục "Thế nào là xong một việc" trong `CLAUDE.md`.

Thư viện cho rich text, kanban, virtual list và crop ảnh đã được chủ repo duyệt, xem mục tương ứng trong `docs/ARCHITECTURE.md`. Cài khi bắt đầu món cần tới.

## Input

- [x] Password · `registry/ui/password-input.tsx` · ghép lại · GĐ 3 · InputGroup + InputGroupInput + nút hiện/ẩn trong InputGroupAddon
- [x] Tiền VND · `registry/ui/currency-input.tsx` · ghép lại · GĐ 3 · InputGroup; giá trị ra là `{ amount, currency }` theo contract, format và parse bằng `registry/lib/money.ts`
- [x] Số điện thoại VN · `registry/ui/phone-input-vn.tsx` · ghép lại · GĐ 3 · InputGroup; chuẩn hoá và kiểm tra số bằng hàm thuần `registry/lib/phone-vn.ts` (tự viết, có test)
- [x] Tag · `registry/ui/tag-input.tsx` · ghép lại · GĐ 3 · xem Combobox chọn nhiều của shadcn (Base UI) trước; không đủ thì InputGroup + Badge
- [x] Combobox tìm qua API · `registry/ui/async-combobox.tsx` · ghép lại · GĐ 3 · Combobox + `useQuery` của TanStack Query + `registry/hooks/use-debounced-value.ts`
- [x] Chọn khoảng ngày có mẫu tuần/tháng/quý · `registry/ui/date-range-picker.tsx` · ghép lại · GĐ 3 · Popover + Calendar + ToggleGroup cho các mẫu; tính khoảng bằng `registry/lib/date-range.ts`
- [ ] Upload có crop và progress · `registry/ui/image-upload.tsx` · ghép lại · GĐ 5 · crop bằng react-easy-crop; chờ nest-kit chốt contract upload; progress phải dùng `XMLHttpRequest` vì `fetch` không báo tiến độ upload
- [ ] Rich text · `registry/ui/rich-text-editor.tsx` · ghép lại · GĐ 5 · Tiptap, style bằng token của shadcn
- [x] Form nhiều bước · `registry/blocks/multi-step-form/multi-step-form.tsx` · ghép lại · GĐ 3 · React Hook Form + Zod 4 + Field/FieldGroup; mỗi bước một schema, chỉ validate bước đang mở

## Dữ liệu

- [x] DataTable · `registry/blocks/data-table/data-table.tsx` · ghép lại · GĐ 3 · theo hướng dẫn Data Table của shadcn, viết cho TanStack Table v9 (`useTable`, `tableFeatures`); phân trang server theo dạng offset của contract
  - [x] Sort · `registry/blocks/data-table/data-table-column-header.tsx` · ghép lại · GĐ 3 · `manualSorting`, gửi `?sort=-createdAt,name`
  - [x] Filter · `registry/blocks/data-table/data-table-toolbar.tsx` · ghép lại · GĐ 3 · `manualFiltering`, mỗi bộ lọc một query param
  - [x] Phân trang server · `registry/blocks/data-table/data-table-pagination.tsx` · ghép lại · GĐ 3 · `manualPagination` + `rowCount` lấy từ `total`; `pageSize` tối đa 100
  - [x] Chọn nhiều · `registry/blocks/data-table/data-table.tsx` · ghép lại · GĐ 3 · `rowSelectionFeature`, `getRowId` trả `id` dạng string
  - [x] Ẩn cột · `registry/blocks/data-table/data-table-view-options.tsx` · ghép lại · GĐ 3 · `columnVisibilityFeature` + DropdownMenu
  - [x] Export CSV · `registry/lib/csv.ts` · tự viết · GĐ 3 · TanStack Table không có sẵn export; hàm thuần, escape dấu phẩy, ngoặc kép, xuống dòng; thêm BOM UTF-8 để Excel đọc đúng tiếng Việt
- [ ] Infinite list · `registry/blocks/infinite-list/infinite-list.tsx` · ghép lại · GĐ 5 · `useInfiniteQuery` + cursor theo contract (`nextCursor` là `null` thì dừng)
- [ ] Virtual list · `registry/blocks/virtual-list/virtual-list.tsx` · ghép lại · GĐ 5 · TanStack Virtual v3
- [ ] Kanban · `registry/blocks/kanban/kanban.tsx` · ghép lại · GĐ 5 · Card + dnd-kit, lo cả kéo thả lẫn chuyển động; kéo thả được bằng bàn phím
- [ ] Timeline · `registry/ui/timeline.tsx` · tự viết · GĐ 5 · shadcn chưa có; chỉ dùng token màu
- [ ] Stat card · `registry/ui/stat-card.tsx` · ghép lại · GĐ 5 · Card + Badge; số tiền qua `registry/lib/money.ts`
- [ ] Chart · `components/ui/chart.tsx` · có sẵn · GĐ 5 · Chart của shadcn (bọc Recharts); gallery có line, bar, area, pie

## Phản hồi

- [x] Confirm dialog dạng promise · `registry/ui/confirm-dialog.tsx` · ghép lại · GĐ 3 · AlertDialog; `await confirm({ title })` trả `true` hoặc `false`
- [x] Button loading · `components/ui/button.tsx` · có sẵn · GĐ 3 · không tạo component mới: `Button` + `Spinner data-icon="inline-start"` + `disabled`, theo skill `shadcn`
- [x] Toast · `components/ui/toast.tsx` · có sẵn · GĐ 2 · toast của Base UI, gọi `toast.add()`; không cài sonner
- [x] Skeleton · `components/ui/skeleton.tsx` · có sẵn · GĐ 2 · không tự viết div `animate-pulse`
- [x] Trạng thái rỗng · `components/ui/empty.tsx` · có sẵn · GĐ 2 · Empty + EmptyHeader + EmptyTitle + EmptyDescription
- [x] Trạng thái lỗi · `registry/ui/error-state.tsx` · ghép lại · GĐ 2 · Empty hoặc Alert; nhận lỗi API, hiện `message`, rẽ nhánh theo `errorCode`, hiện `requestId`; nút "Thử lại" chỉ chạy khi người dùng bấm

## Layout

- [x] Sidebar · `registry/blocks/app-shell/app-sidebar.tsx` · ghép lại · GĐ 2 · Sidebar của shadcn; dùng luôn cho layout gallery
- [x] Header · `registry/blocks/app-shell/app-header.tsx` · ghép lại · GĐ 2 · SidebarTrigger + Breadcrumb + nút đổi sáng/tối
- [x] Breadcrumb · `components/ui/breadcrumb.tsx` · có sẵn · GĐ 2 · link dùng `render`, không dùng `asChild`
- [ ] Command palette · `registry/blocks/command-palette/command-palette.tsx` · ghép lại · GĐ 5 · Command trong Dialog, mở bằng Ctrl+K hoặc ⌘K
- [x] Dark mode · `registry/ui/mode-toggle.tsx` · ghép lại · GĐ 2 · theo hướng dẫn dark mode Next.js của shadcn, dùng `next-themes`
- [ ] Theme presets · `registry/ui/theme-preset-picker.tsx` · tự viết · GĐ 5 · chọn bộ màu semantic + bo góc xem trực tiếp trên gallery và copy block CSS variables `globals.css`
- [ ] Xem và copy code trên gallery · `app/(gallery)/code-preview.tsx` · tự viết · GĐ 5 · hiện mã nguồn thật và nút Copy ngay trên trang gallery cạnh lệnh `npx shadcn@latest add`

## Animation

Công cụ cho từng món lấy theo bảng animation trong `docs/ARCHITECTURE.md`.

- [ ] Token thời lượng và easing · `registry/motion/motion-tokens.ts` · tự viết · GĐ 4 · nguồn chung cho mọi món bên dưới
- [ ] Fade và stagger khi scroll · `registry/motion/reveal.tsx` · tự viết · GĐ 4 · `motion`: `whileInView` + `viewport={{ once: true }}` + `stagger()`
- [ ] Chuyển trang · `registry/motion/page-transition.tsx` · tự viết · GĐ 4 · `<ViewTransition>` + `transitionTypes` trên `next/link`
- [ ] Shared element · `registry/motion/shared-element.tsx` · tự viết · GĐ 4 · `<ViewTransition name share>` giữa hai trang
- [ ] Số chạy · `registry/motion/count-up.tsx` · tự viết · GĐ 4 · `motion` bản miễn phí (motion value); không dùng `AnimateNumber` vì thuộc Motion+ trả phí
- [ ] Tab indicator · `registry/motion/animated-tabs.tsx` · ghép lại · GĐ 4 · xem Tabs của shadcn (Base UI) đã có indicator chưa; chưa có thì Tabs + `layoutId` của `motion`
- [ ] Marquee · `registry/motion/marquee.tsx` · tự viết · GĐ 4 · CSS keyframes chạy `transform`; không dùng `Ticker` vì thuộc Motion+ trả phí; dừng khi hover và khi reduced motion
- [ ] Text reveal · `registry/motion/text-reveal.tsx` · tự viết · GĐ 4 · `motion` + tự tách chữ; không dùng `splitText` vì thuộc Motion+ trả phí; giữ nguyên câu cho trình đọc màn hình
- [ ] Mở/đóng theo chiều cao · `registry/motion/collapse.tsx` · tự viết · GĐ 4 · `motion` với `height: "auto"`; Accordion và Collapsible của shadcn giữ animation CSS có sẵn

## Logic

- [x] API client · `lib/api/server.ts` · tự viết · GĐ 2 · phía server, theo `docs/API_CONTRACT.md`; kèm `lib/api/errors.ts` và `lib/api/browser.ts`
- [x] Đăng nhập và refresh · `app/api/auth/` · tự viết · GĐ 2 · route handler + cookie `HttpOnly` + refresh một lần trong `proxy.ts`, theo `docs/ARCHITECTURE.md`
- [ ] Optimistic update · `app/(examples)/crud/page.tsx` · có sẵn · GĐ 5 · dùng cơ chế optimistic của TanStack Query, trình bày trong trang mẫu CRUD; không tạo hook bọc
- [x] State trên URL · `registry/hooks/use-search-state.ts` · tự viết · GĐ 3 · `useSearchParams` + `router.replace`; parse bằng schema Zod vì URL là input
- [ ] Phân quyền · `registry/lib/permissions.ts` · tự viết · GĐ 5 · chờ nest-kit chốt shape `user` và vai trò; client chỉ ẩn UI, chặn thật ở nest-kit (403 `forbidden`)
- [x] Debounce · `registry/hooks/use-debounced-value.ts` · tự viết · GĐ 3
- [ ] Countdown · `registry/hooks/use-countdown.ts` · tự viết · GĐ 5 · tính theo mốc thời gian đích, không cộng dồn `setInterval`
- [ ] Copy · `registry/hooks/use-copy-to-clipboard.ts` · tự viết · GĐ 5 · `navigator.clipboard.writeText`; lỗi thì ném ra, không nuốt
- [ ] Media query · `registry/hooks/use-media-query.ts` · tự viết · GĐ 5 · xem hook `use-mobile` shadcn cài kèm Sidebar trước; dùng `useSyncExternalStore`

## Helper

- [x] Format và parse tiền · `registry/lib/money.ts` · tự viết · GĐ 3 · `Intl.NumberFormat`; `{ amount, currency }`, `amount` là số nguyên theo đơn vị nhỏ nhất
- [x] Ngày/tuần/tháng/quý · `registry/lib/date-range.ts` · tự viết · GĐ 3 · nhận rõ múi giờ; tuần bắt đầu từ thứ Hai; ngày không giờ là chuỗi `YYYY-MM-DD`
- [ ] Thời gian tương đối · `registry/lib/relative-time.ts` · tự viết · GĐ 5 · `Intl.RelativeTimeFormat`
- [ ] Slug tiếng Việt · `registry/lib/slug-vi.ts` · tự viết · GĐ 5 · bỏ dấu bằng `normalize("NFD")`, đổi riêng `đ`/`Đ` thành `d`
- [ ] Dung lượng file · `registry/lib/file-size.ts` · tự viết · GĐ 5 · `Intl.NumberFormat`; ghi rõ dùng hệ 1024 hay 1000

## Trang mẫu

- [x] Login · `app/(examples)/login/page.tsx` · ghép lại · GĐ 2 · form RHF + Zod gọi `POST /api/auth/login`; hiện `fieldErrors` dưới từng ô
- [ ] Register · `app/(examples)/register/page.tsx` · ghép lại · GĐ 5 · gọi `POST /api/auth/register`
- [ ] CRUD: list · `app/(examples)/crud/page.tsx` · ghép lại · GĐ 5 · DataTable; tài nguyên mẫu chờ nest-kit có endpoint
- [ ] CRUD: detail · `app/(examples)/crud/[id]/page.tsx` · ghép lại · GĐ 5
- [ ] CRUD: form · `app/(examples)/crud/[id]/edit/page.tsx` · ghép lại · GĐ 5 · dùng chung form với `app/(examples)/crud/new/page.tsx`
- [ ] Dashboard · `app/(examples)/dashboard/page.tsx` · ghép lại · GĐ 5 · Stat card + Chart + DataTable
- [ ] Profile · `app/(examples)/profile/page.tsx` · ghép lại · GĐ 5 · `GET /auth/me`; nút đăng xuất mọi thiết bị gọi `logout-all`
- [x] 404 · `app/not-found.tsx` · ghép lại · GĐ 2 · Empty
- [x] Error · `app/error.tsx` · ghép lại · GĐ 2 · dùng `registry/ui/error-state.tsx`; thêm `app/global-error.tsx` cho lỗi ở root layout

## Ngoài phạm vi

CI/CD, Docker, deploy, đa ngôn ngữ, test trình duyệt tự động (Playwright, Cypress và tương tự). Gặp việc thuộc nhóm này thì dừng và hỏi.
