# Kiến trúc `web-kit`

`web-kit` là kho mẫu cho Next.js. Mỗi món trong `registry/` phải lấy riêng được sang project khác bằng shadcn CLI, ví dụ `npx shadcn@latest add QH27/web-kit/currency-input`.

Repo nằm ở `https://github.com/QH27/web-kit`, nhánh `main`, để public nên project khác lấy món không cần đăng nhập GitHub. Địa chỉ registry của một món là `QH27/web-kit/<tên>`.

## Cây thư mục đích

```text
app/
  (gallery)/          trang xem thử, mỗi món một trang
  (examples)/         trang mẫu: login, crud, dashboard, profile
  api/                route handler: đăng nhập và proxy tới nest-kit
components/ui/        component gốc do shadcn CLI cài, hạn chế sửa
hooks/                hook do shadcn CLI cài kèm component
registry/
  ui/                 component của mình + registry.json
  motion/             component animation + registry.json
  hooks/              hook + registry.json
  lib/                helper thuần, không import React + registry.json
  blocks/             khối lớn: data table, form nhiều bước + registry.json
lib/api/              API client phía server, theo docs/API_CONTRACT.md
registry.json         file gốc, chỉ dùng include tới các registry con
```

Chi tiết từng file đã biết trước. File do `create-next-app` và `shadcn init` sinh ra (`package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `public/`) không liệt kê lại. Tailwind chạy qua `@tailwindcss/turbopack` khai trong `next.config.ts` nên không có `postcss.config.mjs`.

```text
app/
  layout.tsx                    root layout: font, globals.css, <Providers>
  providers.tsx                 "use client": QueryClientProvider, theme, toast, MotionConfig
  globals.css                   Tailwind 4, biến màu của shadcn, biến animation
  not-found.tsx                 trang 404
  error.tsx                     trang lỗi của segment
  global-error.tsx              trang lỗi khi root layout hỏng
  (gallery)/
    layout.tsx                  app shell: sidebar liệt kê các món
    page.tsx                    trang chủ gallery, URL "/"
    gallery-items.ts            danh sách món, đọc từ registry/*/registry.json
    gallery-page.tsx            khung chung của trang một món
    gallery-header.tsx          "use client": breadcrumb theo trang đang xem
    <tên-món>/page.tsx          trang của một món, URL "/<tên-món>"
    <tên-món>/demo.tsx          "use client": phần tương tác của trang đó, nếu cần
  (examples)/
    login/page.tsx
    login/login-form.tsx        "use client": form đăng nhập
    register/page.tsx
    crud/page.tsx               list
    crud/new/page.tsx           form tạo
    crud/[id]/page.tsx          detail
    crud/[id]/edit/page.tsx     form sửa
    dashboard/page.tsx
    profile/page.tsx
  api/
    auth/login/route.ts         POST: gọi nest-kit, đặt cookie, trả user
    auth/register/route.ts      POST: như login
    auth/logout/route.ts        POST: thu hồi refresh token, xoá cookie
    auth/logout-all/route.ts    POST: thu hồi mọi phiên, xoá cookie
    auth/me/route.ts            GET: trả user hiện tại
    v1/[...path]/route.ts       proxy: /api/v1/* của Next tới /api/v1/* của nest-kit, gắn Bearer
components/ui/                  do shadcn CLI cài
hooks/use-mobile.ts             do shadcn CLI cài kèm sidebar, đã viết lại (xem bảng quyết định)
lib/
  utils.ts                      cn(), do shadcn init tạo
  api/
    env.ts                      "server-only": validate NEST_API_URL, dựng URL của nest-kit
    server.ts                   "server-only": gọi nest-kit kèm Bearer, validate response bằng Zod
    session.ts                  "server-only": đọc, ghi, xoá cookie token
    refresh.ts                  "server-only": gộp các lần refresh thành một
    errors.ts                   ApiError và hàm parse body lỗi theo contract, dùng được ở cả hai phía
    handler.ts                  "server-only": phần chung của route handler: đăng nhập, đăng xuất, kiểm Origin, chuyển response
    auth-schemas.ts             schema Zod của form đăng nhập, đăng ký và của user, dùng được ở cả hai phía
    browser.ts                  fetch tới route handler /api/... của Next, dùng cho TanStack Query
registry/
  ui/registry.json
  motion/registry.json
  motion/motion-tokens.ts       token thời lượng và easing
  hooks/registry.json
  lib/registry.json
  blocks/registry.json
  blocks/<tên-block>/...        mỗi block một thư mục; app-shell/ có app-sidebar và app-header
proxy.ts                        Next.js 16 (tên cũ là middleware): làm mới token trước khi render
registry.json
components.json                 cấu hình shadcn, do shadcn init tạo
.env.example                    liệt kê biến môi trường, không chứa giá trị thật
vitest.setup.ts                 dọn DOM sau mỗi test
```

## Trách nhiệm từng thư mục

| Thư mục | Làm gì | Không làm gì |
|---|---|---|
| `app/(gallery)/` | Mỗi món một trang, đủ trạng thái, có điều khiển để thử | Không chứa logic mà món cần để chạy |
| `app/(examples)/` | Trang mẫu ghép nhiều món, gọi API thật qua `lib/api` | Không định nghĩa component dùng lại; cần dùng lại thì đưa vào `registry/` |
| `app/api/` | Route handler: đăng nhập, cookie, proxy tới nest-kit | Không trả token cho trình duyệt |
| `components/ui/` | Component gốc của shadcn | Không sửa trừ khi bắt buộc; sửa thì ghi lý do ở bảng quyết định |
| `registry/ui/` | Component ghép lại hoặc tự viết | Không import `app/`, `lib/api/` |
| `registry/motion/` | Component animation và token animation | Như trên |
| `registry/hooks/` | Hook React | Không chứa JSX |
| `registry/lib/` | Hàm thuần | Không import React, không đụng DOM |
| `registry/blocks/` | Khối lớn ghép từ nhiều món | Không gọi `lib/api/`; dữ liệu đi vào qua props hoặc hàm truyền vào |
| `lib/api/` | Nói chuyện với nest-kit theo `docs/API_CONTRACT.md` | Không phải món registry |

## Chiều phụ thuộc

```text
app  →  registry  →  components/ui
 ↓
lib/api
```

- `app` được import `registry`, `components/ui`, `lib`.
- Code trong `registry/` không import từ `app/` hay `lib/api/`, để project khác lấy riêng từng món được.
- Trong `registry/`: `lib` ← `hooks` ← `ui`, `motion` ← `blocks`. Mũi tên chỉ hướng được import. `registry/lib` không import nhóm nào khác.
- `components/ui` không import `registry`.
- Không có vòng import. Không có file barrel (`index.ts` chỉ để re-export).

### Cách viết import

| Import cái gì | Viết thế nào |
|---|---|
| Component gốc của shadcn | `@/components/ui/<tên>` |
| `cn()` | `@/lib/utils` |
| Món khác trong repo | `@/registry/<nhóm>/<file>`, ví dụ `@/registry/lib/money` |

Docs registry của shadcn yêu cầu import giữa các món dùng đường dẫn `@/registry`. Khi cài, CLI viết lại import đó thành alias của project nhận: `@/registry/ui/mode-toggle` trong `app-header.tsx` thành `@/components/mode-toggle`, đúng chỗ CLI ghi file. Đã kiểm ngày 2026-12-24 với shadcn 4.24.1: cài cả bốn món từ `QH27/web-kit/<tên>` vào một project trống, build và chạy được. Chưa kiểm import tới món nhóm `lib` và `hooks` vì chưa có món nào; kiểm khi làm món đầu tiên của hai nhóm đó.

## Registry

- `registry.json` ở gốc có `$schema`, `name: "web-kit"`, `homepage` và `include` tới đúng 5 file: `registry/ui/registry.json`, `registry/motion/registry.json`, `registry/hooks/registry.json`, `registry/lib/registry.json`, `registry/blocks/registry.json`. Gốc không có `items`.
- File con chỉ có `items`. Đường dẫn trong `files[].path` tính từ thư mục của file con đó.
- Mỗi item khai báo đủ:
  - `name`: kebab-case, trùng tên file chính, duy nhất trong cả repo, trùng slug trang gallery.
  - `type`: `registry:component` cho `ui/` và `motion/`, `registry:hook` cho `hooks/`, `registry:lib` cho `lib/`, `registry:block` cho `blocks/`.
  - `title`, `description`.
  - `dependencies`: mọi gói npm mà file import, ví dụ `motion`, `@tanstack/react-table`, `react-hook-form`.
  - `registryDependencies`: component shadcn ghi tên trần (`button`, `input-group`); món của repo này ghi địa chỉ đầy đủ `QH27/web-kit/<tên>`. Tên trần luôn trỏ tới món chính thức của shadcn, không bao giờ trỏ tới món cùng repo.
  - `cssVars` hoặc `css` khi món cần biến CSS.
- Chưa pin ref (`#v1`) trong `registryDependencies` nội bộ cho tới khi repo có bản phát hành. Ref không được kế thừa, nên khi bắt đầu pin thì pin mọi dòng.
- GitHub repo chính là source registry: không cần `npx shadcn@latest build`, không cần `public/r`.
- Kiểm tra: `npx shadcn@latest registry validate ./registry.json`, rồi `npx shadcn@latest add QH27/web-kit/<tên> --dry-run` ở project trống.

## Quy tắc đặt tên

- File và thư mục: kebab-case. Component export PascalCase, hàm và hook export camelCase.
- Hook: `use-<việc>.ts`, export `use<Việc>`.
- Test nằm cạnh file: `money.ts` đi với `money.test.ts`.
- Tên món không trùng `api` và tên trang mẫu (`login`, `register`, `crud`, `dashboard`, `profile`), vì gallery và trang mẫu cùng nằm ở URL gốc.

## Đăng nhập

Trình duyệt chỉ gọi route handler của Next.js. Server Next.js giữ cả hai token trong cookie `HttpOnly`. JavaScript trên trình duyệt không bao giờ thấy token.

### Cookie

| Cookie | Giá trị | Thuộc tính |
|---|---|---|
| `wk_access` | access token | `HttpOnly`, `SameSite=Lax`, `Path=/`, `Max-Age` = `expiresIn` − 30 giây |
| `wk_refresh` | refresh token | `HttpOnly`, `SameSite=Lax`, `Path=/`. Contract chưa nêu thời hạn refresh token nên đây là cookie phiên; nest-kit chốt thời hạn thì đặt `Max-Age` theo đó |

- `Secure` bật ở production. Dev chạy `http://localhost` nên tắt.
- `wk_access` hết hạn sớm 30 giây so với token thật. Không còn `wk_access` nghĩa là phải refresh. Không cần đọc nội dung JWT.
- `expiresIn` không lớn hơn 60 giây là tiền đề sai: ném lỗi.

### Luồng

1. **Đăng nhập, đăng ký**: form gọi `POST /api/auth/login`. Route handler validate body bằng Zod, gọi nest-kit `POST /api/v1/auth/login`, đặt hai cookie, trả `user`. Lỗi từ nest-kit thì trả nguyên status và body lỗi theo contract.
2. **Trình duyệt gọi API**: TanStack Query gọi `lib/api/browser.ts`, hàm này gọi `/api/v1/...` của Next. Route handler `app/api/v1/[...path]/route.ts` đọc `wk_access`, gọi nest-kit kèm `Authorization: Bearer`, trả nguyên status và body.
   - Chỉ chuyển `Content-Type` của request. Cookie và `Authorization` của trình duyệt không đi tiếp. Response chỉ giữ `Content-Type` và `Retry-After`.
   - `/api/v1/auth/*` trả 404 `not_found`, vì nest-kit trả token trong body của nhóm này. Đăng nhập chỉ đi qua `/api/auth/*`.
3. **Server Component gọi API**: `lib/api/server.ts` đọc `wk_access` qua `cookies()` rồi gọi thẳng nest-kit.
4. **Làm mới token**: `proxy.ts` chạy trước mọi request trang và `/api/*` (trừ asset tĩnh và `/api/auth/login`, `/api/auth/register`).
   - Có `wk_access`: cho đi tiếp.
   - Không có `wk_access` nhưng có `wk_refresh`: gọi `refreshOnce()` ở `lib/api/refresh.ts`. Thành công thì ghi cookie mới lên response, và ghi đè cookie trong request chuyển tiếp để route handler và Server Component phía sau thấy token mới ngay trong request này. Đọc docs `proxy` đúng phiên bản trước khi viết phần này.
   - Refresh trả 401 bất kỳ (`refresh_token_invalid`, `refresh_token_expired`, `refresh_token_reused`): xoá cả hai cookie. Request trang thì chuyển về `/login`. Request `/api/*` thì trả 401 kèm body lỗi.
   - Refresh hỏng vì lý do khác (nest-kit tắt, trả 500, trả sai contract): cookie giữ nguyên. Request trang thì ghi log rồi cho đi tiếp (trang gallery tĩnh vẫn xem được, trang cần API tự hiện lỗi); request `/api/*` vẫn ném lỗi 500.
   - Không có cookie nào: cho đi tiếp. Trang cần đăng nhập tự chuyển về `/login` trong layout phía server.
5. **Đăng xuất**: `POST /api/auth/logout` gọi nest-kit với `{ refreshToken }` rồi xoá cookie. nest-kit trả 401 nghĩa là phiên đã chết, vẫn xoá cookie. Lỗi khác, kể cả không gọi được nest-kit, thì xoá cookie và trả lỗi cho trình duyệt. Riêng khi `wk_access` cũng đã hết hạn thì `proxy.ts` báo lỗi trước (bước 4) nên cookie còn nguyên.
6. **Trình duyệt nhận 401**: `lib/api/browser.ts` ném `ApiError`. Xử lý 401 ở một chỗ duy nhất là `QueryCache`/`MutationCache` trong `app/providers.tsx`: tải lại cả trang tới `/login`. Trừ `invalid_credentials`: đó là gõ sai mật khẩu, form login tự hiện lỗi.

Vì sao làm mới trong `proxy.ts`: Server Component không ghi được cookie, chỉ route handler và Server Function ghi được. Token phải được làm mới trước khi render.

### Gộp nhiều request refresh thành một

Refresh token chỉ dùng được một lần. Trang mở ra thường bắn nhiều request song song, tất cả mang cùng refresh token cũ. Nếu mỗi request tự refresh, request thứ hai nhận `refresh_token_reused` và nest-kit thu hồi cả phiên.

`lib/api/refresh.ts` giữ một `Map` trong bộ nhớ của tiến trình:

- Khoá là SHA-256 của refresh token, không dùng token gốc làm khoá.
- Request đầu tiên mang token R tạo promise gọi nest-kit `POST /api/v1/auth/refresh` và cất vào map. Mọi request khác mang R trong lúc đó nhận đúng promise ấy.
- Promise thành công thì giữ kết quả thêm 30 giây. Request đến muộn vẫn mang R (gửi đi trước khi trình duyệt nhận cookie mới) sẽ nhận cặp token mới, không gọi refresh lần hai.
- Promise lỗi thì xoá khỏi map ngay. Mọi request đang chờ cùng nhận lỗi đó. Không thử lại.
- Mục quá 30 giây được xoá khi truy cập map. Không cần timer.

Test bằng Vitest với nest-kit giả: 5 lời gọi `refreshOnce(R)` đồng thời thì nest-kit nhận đúng 1 request; gọi lại với R trong 30 giây thì không có request mới; nest-kit trả lỗi thì cả 5 lời gọi cùng nhận lỗi.

Giới hạn: map chỉ sống trong một tiến trình Node. Đúng với `next dev` và một tiến trình `next start`. Chạy nhiều instance thì các instance không thấy nhau và vẫn có thể refresh hai lần, khi đó cần khoá dùng chung như Redis. Deploy nằm ngoài phạm vi nên chưa làm, nhưng không coi là đã giải quyết.

Đây là state dùng chung giữa các request duy nhất trong repo, ngoại lệ có chủ đích của rule `server-no-shared-module-state` trong skill `vercel-react-best-practices`.

### Bảo vệ thêm

- Route handler đổi dữ liệu (`POST`, `PATCH`, `DELETE`) kiểm tra header `Origin` trùng host. Sai hoặc thiếu thì trả 403 `forbidden`.
- `NEST_API_URL` chỉ có ở server, không có tiền tố `NEXT_PUBLIC_`. `lib/api/env.ts` validate bằng Zod mỗi lần gọi nest-kit, thiếu thì ném lỗi. Không validate lúc import, lý do ở bảng quyết định.
- Body lỗi từ nest-kit không khớp contract thì ném lỗi "phản hồi không đúng contract". Không tự dựng `errorCode`.

## Dữ liệu server

- Server Component lấy dữ liệu qua `lib/api/server.ts`. Mỗi lời gọi truyền schema Zod của response, vì API là ranh giới.
- Client Component dùng TanStack Query 5 với `lib/api/browser.ts`. Ghi dữ liệu dùng `useMutation` gọi route handler.
- Không dùng Server Function (Server Action) để gọi nest-kit. Mọi lời gọi từ trình duyệt đi một đường qua `app/api/`, nên `proxy.ts` và refresh chỉ phải lo một đường.
- `QueryClient` đặt `retry: false`. Mặc định TanStack Query thử lại 3 lần, trái quy tắc không retry để che lỗi.
- Optimistic update dùng cơ chế sẵn có của TanStack Query. Không bọc thêm hook.

## Form

- React Hook Form 7 + `zodResolver` của `@hookform/resolvers` + Zod 4 (`import * as z from "zod"`).
- Bố cục form dùng `FieldGroup`, `Field`, `FieldLabel`, `FieldError` của shadcn. Lỗi: `data-invalid` trên `Field`, `aria-invalid` trên control.
- `fieldErrors` từ API được đổ vào `form.setError(field, { message })`. Lỗi không gắn với field nào thì hiện trên đầu form.
- Hướng dẫn React Hook Form của shadcn viết với Zod 3 và dùng sonner. Repo này dùng Zod 4 và toast của Base UI.

## Animation

Mỗi loại đúng một công cụ:

| Loại | Công cụ |
|---|---|
| Hover, focus, đổi màu, skeleton | CSS/Tailwind |
| Chuyển trang, shared element giữa hai trang | `<ViewTransition>` |
| Vào/ra, stagger, kéo thả, số chạy, layout trong một trang | `motion` |

Xếp các món trong `docs/SCOPE.md` vào bảng:

| Món | Công cụ | Lý do |
|---|---|---|
| Fade và stagger khi scroll, text reveal | `motion` | vào/ra + stagger |
| Số chạy | `motion` | số chạy |
| Tab indicator, mở/đóng theo chiều cao | `motion` | layout trong một trang |
| Marquee | CSS | vòng lặp trang trí, cùng nhóm với skeleton; `Ticker` của Motion+ là bản trả phí |
| Chuyển trang, shared element | `<ViewTransition>` | giữa hai trang |
| Kanban | dnd-kit | kéo giữa nhiều cột, ngoài phạm vi `Reorder` của `motion`; chủ repo đã duyệt ngoại lệ này |

Quy tắc:

- Component của shadcn đã có animation sẵn (Dialog, Sheet, Popover, Accordion, Collapsible, Skeleton) thì giữ nguyên. Không animate lại bằng `motion`.
- Chỉ animate `transform` và `opacity`, trừ khi có lý do ghi trong code. Ngoại lệ đã biết: mở/đóng theo chiều cao.
- Thời lượng và easing lấy từ token, không viết số trực tiếp:

  | Token | Giá trị | Dùng cho |
  |---|---|---|
  | `fast` | 150 ms | hover, focus, đổi màu |
  | `base` | 250 ms | vào/ra, mở/đóng |
  | `slow` | 400 ms | chuyển trang, layout lớn |
  | `easeOut` | `cubic-bezier(0.22, 1, 0.36, 1)` | phần tử đi vào |
  | `easeInOut` | `cubic-bezier(0.65, 0, 0.35, 1)` | phần tử đổi chỗ |

  Nguồn là `registry/motion/motion-tokens.ts`. CSS dùng biến cùng giá trị `--motion-fast`, `--motion-base`, `--motion-slow`, `--motion-ease-out`, `--motion-ease-in-out` trong `app/globals.css`. Món `motion-tokens` trong registry mang cả hai. Sửa một nơi thì sửa nơi kia trong cùng thay đổi.
- `prefers-reduced-motion`:
  - Component trong `components/ui`: shadcn không tự xử lý. Một quy tắc chung ở cuối `app/globals.css` tắt chuyển động của mọi `[data-slot]`, trừ `Spinner`. Component mới không phải làm gì thêm.
  - CSS: dùng biến thể `motion-safe:` và `motion-reduce:` của Tailwind, hoặc `@media (prefers-reduced-motion: reduce)`.
  - `motion`: `<MotionConfig reducedMotion="user">` ở `app/providers.tsx`. Chế độ này tắt animation `transform` và layout, vẫn giữ `opacity`. Món cần hành vi khác thì dùng `useReducedMotion()`.
  - `<ViewTransition>`: thêm đoạn CSS reduced motion trong `references/css-recipes.md` của skill `vercel-react-view-transitions` vào `app/globals.css`.
  - Marquee dừng hẳn. Số chạy hiện ngay số cuối.
- Component trong `registry/motion/` là Client Component: `"use client"` và import từ `motion/react`. Chưa dùng `LazyMotion` cho tới khi đo thấy bundle là vấn đề (skill `next-performance`).
- Không dùng component của Motion+ (`AnimateNumber`, `Ticker`, `splitText` và các món khác import từ `motion-plus`). Đó là bản trả phí, ngoài stack.
- `<ViewTransition>`: không bật cờ `experimental.viewTransition` (đã bỏ từ Next.js 16.3), không cài `react@canary`. Đặt boundary trong page, không đặt trong layout.

## Thư viện cho rich text, kanban, virtual list, crop ảnh

Chủ repo đã duyệt ngày 2026-12-22, mỗi việc đúng một thư viện. Chưa cài: cài khi bắt đầu món cần tới ở giai đoạn 5, không cần hỏi lại. Phiên bản và tên gói chính xác đọc ở docs chính thức lúc cài.

| Việc | Thư viện | Lý do | Đã cân nhắc |
|---|---|---|---|
| Rich text | Tiptap (`@tiptap/react`) | Headless nên style được bằng token của shadcn. Lưu dạng JSON hoặc HTML. Extension có sẵn cho hầu hết nhu cầu | Lexical: API thấp hơn, phải ghép nhiều hơn. Slate: phải tự làm nhiều |
| Kéo thả kanban | dnd-kit | Kéo giữa nhiều cột. Có sẵn cảm biến bàn phím và thông báo cho trình đọc màn hình. Headless | `Reorder` của `motion`: chỉ một danh sách. pragmatic-drag-and-drop: phải tự làm phần bàn phím |
| Virtual list | TanStack Virtual v3 (`@tanstack/react-virtual`) | Cùng họ với TanStack Query và Table đang dùng. Headless, ghép được với DataTable | react-window, react-virtuoso |
| Crop ảnh | react-easy-crop | Nhỏ, làm đúng một việc. Hỗ trợ chạm và zoom. Trả vùng crop để tự vẽ ra canvas | react-image-crop, cropperjs |

Kanban dùng dnd-kit cho cả logic lẫn chuyển động kéo, không trộn `motion` vào. Dòng "kéo thả → `motion`" của bảng animation áp dụng cho kéo trong một danh sách và cử chỉ kéo đơn lẻ.

## Bảng quyết định

| Quyết định | Lý do | Ngày |
|---|---|---|
| Stack như mục Stack trong `CLAUDE.md` | Chủ repo chốt | 2026-12-22 |
| shadcn dùng base Base UI, chỉ lấy code mẫu bản Base UI | Chủ repo chốt; shadcn mặc định Base UI cho project mới từ 07/2026 | 2026-12-22 |
| Chiều phụ thuộc `app` → `registry` → `components/ui` | Project khác lấy được riêng từng món | 2026-12-22 |
| Phát hành qua GitHub registry, không `shadcn build` | Docs shadcn: repo GitHub có `registry.json` ở gốc là source registry | 2026-12-22 |
| Repo `QH27/web-kit`, public, nhánh `main` | Chủ repo tạo; public để project khác lấy món không cần đăng nhập GitHub | 2026-12-22 |
| Import giữa các món dùng `@/registry/...` | Docs registry của shadcn yêu cầu; CLI viết lại thành alias của project nhận | 2026-12-22 |
| `registryDependencies` nội bộ ghi `QH27/web-kit/<tên>` | Tên trần luôn là món chính thức của shadcn | 2026-12-22 |
| Kiểu item: `registry:component`, `registry:hook`, `registry:lib`, `registry:block` | `components/ui` của project nhận chỉ chứa component gốc shadcn | 2026-12-22 |
| Token chỉ ở server, trong cookie `HttpOnly` | `docs/API_CONTRACT.md` | 2026-12-22 |
| Làm mới token trong `proxy.ts`, trước khi render | Server Component không ghi được cookie | 2026-12-22 |
| Gộp refresh bằng map trong bộ nhớ, giữ kết quả 30 giây | Refresh token dùng một lần; dùng lại thì cả phiên bị thu hồi | 2026-12-22 |
| Trình duyệt gọi nest-kit qua `app/api/v1/[...path]`, không dùng Server Function | Một đường đi cho mọi lời gọi từ trình duyệt | 2026-12-22 |
| `QueryClient` đặt `retry: false` | Không retry để che lỗi | 2026-12-22 |
| Toast của Base UI, không cài sonner | Skill `shadcn`: project Base UI dùng `toast.add()` | 2026-12-22 |
| Bảng animation ở trên, marquee dùng CSS | Mỗi loại một công cụ; Motion+ trả phí | 2026-12-22 |
| Component animation là Client Component, import `motion/react`, chưa dùng `LazyMotion` | Một cách làm; tối ưu khi có số đo | 2026-12-22 |
| Dark mode dùng `next-themes` theo hướng dẫn của shadcn | Chủ repo duyệt; không có trong stack gốc nhưng là cách docs shadcn dùng cho Next.js | 2026-12-22 |
| Test: Vitest + Testing Library + jsdom theo hướng dẫn Vitest của Next.js | Stack chốt. Vitest chưa hỗ trợ async Server Component; test trình duyệt tự động ngoài phạm vi | 2026-12-22 |
| Không có file barrel | Skill `vercel-react-best-practices` (`bundle-barrel-imports`); mỗi món là file độc lập | 2026-12-22 |
| Chưa pin ref trong `registryDependencies` nội bộ | Chưa có bản phát hành | 2026-12-22 |
| Rich text dùng Tiptap, kanban dùng dnd-kit, virtual list dùng TanStack Virtual v3, crop ảnh dùng react-easy-crop | Chủ repo duyệt đề xuất; cài khi tới món ở giai đoạn 5 | 2026-12-22 |
| Kanban dùng dnd-kit cho cả kéo thả lẫn chuyển động, không dùng `motion` | Chủ repo duyệt ngoại lệ với bảng animation | 2026-12-22 |
| create-next-app chạy thêm `--no-react-compiler --no-cache-components --no-agent-feedback` | React Compiler và Cache Components ngoài stack; agent feedback tắt để giữ riêng tư. Không ghi rõ thì `--yes` lấy lựa chọn đã lưu trên máy | 2026-12-22 |
| Ghim `@vitejs/plugin-react` ở major 5 | Bản 6 kéo chuỗi peer cần Babel 8, gói `shadcn` dùng Babel 7 nên npm báo ERESOLVE. Gỡ ghim khi `npm install -D @vitejs/plugin-react@latest --dry-run` chạy qua | 2026-12-22 |
| `typecheck` là `next typegen && tsc --noEmit` | Kiểu route như `LayoutProps` do Next sinh vào `.next/types`, không nằm trong git; thiếu `next typegen` thì clone mới báo lỗi. Chủ repo duyệt | 2026-12-23 |
| Geist đặt biến `--font-sans` trong `app/layout.tsx` | Đúng tên biến mà `globals.css` của shadcn dùng. Tên gốc `--font-geist-sans` làm cả trang hiện bằng font mặc định của trình duyệt | 2026-12-23 |
| Viết lại `hooks/use-mobile.ts` bằng `useSyncExternalStore` | Bản gốc của shadcn vi phạm luật lint `react-hooks/set-state-in-effect`. `shadcn add` món nào cần `sidebar` sẽ hỏi ghi đè file này: chọn không | 2026-12-24 |
| Validate `NEST_API_URL` khi gọi nest-kit, không phải lúc import | `proxy.ts` chạy ở mọi request và `next build` nạp mọi route handler. Validate lúc import thì thiếu biến là cả gallery và bản build cùng hỏng | 2026-12-24 |
| Chặn `/api/v1/auth/*` | nest-kit trả token trong body của nhóm này, để lọt thì token tới trình duyệt | 2026-12-24 |
| 401 thì tải lại cả trang tới `/login`; đăng nhập xong thì xoá cache của TanStack Query | Dữ liệu của phiên cũ không được ở lại trong bộ nhớ | 2026-12-24 |
| Nút đang chờ dùng `disabled` kèm `focusableWhenDisabled` của Base UI | Chỉ `disabled` thì focus rơi về `<body>`, người dùng bàn phím mất chỗ đang đứng | 2026-12-24 |
| `app-header` ẩn các mục cha khi màn hình hẹp hơn 768 px | Chỉ đủ chỗ cho tên trang đang xem | 2026-12-24 |
| Không nhớ trạng thái đóng của thanh bên sau khi tải lại trang | Muốn nhớ thì layout phải đọc cookie ở server, mọi trang gallery sẽ không còn là trang tĩnh | 2026-12-24 |
| `app/global-error.tsx` dùng font của máy và luôn sáng | Font và theme do root layout đặt, mà trang này chỉ hiện khi root layout đã hỏng | 2026-12-24 |
| Chỉnh `--destructive` chế độ sáng thành `oklch(0.55 0.22 27.325)` | Đạt tỷ lệ tương phản WCAG AA ≥ 4,5:1 cho nút đỏ và mô tả `Alert` | 2026-12-25 |
| `proxy.ts` ghi log và cho request trang đi tiếp khi refresh lỗi không phải 401 | Trang gallery tĩnh không bị trả 500 khi `nest-kit` tắt; request `/api/*` vẫn ném lỗi | 2026-12-25 |
