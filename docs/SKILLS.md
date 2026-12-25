# Skill trong `web-kit`

Skill nằm ở `.claude/skills/` (Claude Code) và `.agents/skills/` (Antigravity, Cursor, Codex, Gemini CLI và các agent theo chuẩn Agent Skills). Skill ngoài được cài bằng `npx -y skills@1.12.2 add ... -a claude-code antigravity --copy --no-gitignore -y` và khoá phiên bản trong `skills-lock.json`. Nội dung skill là tài liệu tham khảo. Skill nói khác `CLAUDE.md` hoặc `docs/` thì theo repo, xem bảng xung đột bên dưới.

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
| `find-skills` | `vercel-labs/skills` | `cf40f6eb937e8ec9212250622e95d59b276f6802` | Tìm và kiểm tra chất lượng skill trên `skills.sh` khi cần bổ sung năng lực cho agent |
| `frontend-design` | `anthropics/skills` | `719bc4d770751e89b8937629f83a2f87bcdef070` | Định hướng thẩm mỹ, typography, layout và tránh giao diện rập khuôn khi thiết kế theme, gallery hoặc trang mẫu |
| `skill-creator` | `anthropics/skills` | `719bc4d770751e89b8937629f83a2f87bcdef070` | Viết mới, tối ưu hoặc đánh giá skill nội bộ của repo |
| `ui-ux-pro-max` | `nextlevelbuilder/ui-ux-pro-max-skill` | `5d580c32798bb449a667760551e4aeec8c257093` | Tra cứu design intelligence cục bộ (80 style, 194 bảng màu, 74 cặp font, 141 luật UX, hướng dẫn Next.js & shadcn) qua `scripts/search.py` |
| `design-system` | `nextlevelbuilder/ui-ux-pro-max-skill` | `5d580c32798bb449a667760551e4aeec8c257093` | Thiết kế kiến trúc token 3 tầng (primitive → semantic → component), bảng trạng thái và đặc tả component |
| `graphify` | `Graphify-Labs/graphify` (`skills/graphify`) | `93060102f482ff4c757344187fe51b0192bdc3ad` | Dựng và truy vấn knowledge graph từ codebase/docs qua CLI `graphify` (`uv tool install graphifyy`) |
| `ponytail` (+ 6 skill: `ponytail-review`, `ponytail-audit`, `ponytail-debt`, `ponytail-gain`, `ponytail-help`, `ponytail-task-to-pr`) | `DietrichGebert/ponytail` | `c01848810e995f356b91dfcf5d1d24fa8c5dda67` | Viết thay đổi nhỏ nhất giải quyết trọn vấn đề (YAGNI), review diff, audit toàn repo, quản lý `shortcut:` |
| Bộ `superpowers` (15 skill: `using-superpowers`, `brainstorming`, `writing-plans`, `executing-plans`, `subagent-driven-development`, `dispatching-parallel-agents`, `test-driven-development`, `systematic-debugging`, `verification-before-completion`, `requesting-code-review`, `receiving-code-review`, `using-git-worktrees`, `finishing-a-development-branch`, `writing-skills`, `diagnosing-superpowers`) | `obra/superpowers` | `522986dabe61efd8bee711a6ffe30df679cf6195` | Quy trình làm việc bài bản cho agent: brainstorm → lập kế hoạch → TDD → chạy subagent song song → review → xác minh trước khi kết luận |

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
| `ui-ux-pro-max` | Gợi ý preset GSAP (`--domain gsap`, `--motion`), bảng màu hex và hướng dẫn shadcn có thể là bản Radix | Repo | Animation theo bảng trong `docs/ARCHITECTURE.md` (CSS/Tailwind, `<ViewTransition>`, `motion`), không cài GSAP. Component trong `registry/` dùng màu theo token semantic (`bg-primary`...) và chỉ dùng Base UI (`render`, không `asChild`). Chỉ dùng bảng màu/font riêng khi làm theme preset hoặc trang mẫu theo yêu cầu |
| `design-system` | Gồm thêm phần sinh slide HTML + Chart.js (`assets/design-tokens.css`) | Repo | Chỉ dùng phần kiến trúc token 3 tầng và đặc tả trạng thái component gắn với Tailwind 4 / `app/globals.css`; bỏ qua phần slide trừ khi được yêu cầu |
| `frontend-design` | Khuyến khích chọn hex palette và font riêng cho từng trang | Repo | Component trong `registry/` vẫn dùng token semantic để ăn theo theme của project nhận; áp dụng nguyên tắc bố cục, typography và tiết chế cho theme preset, gallery và trang mẫu |
| `ponytail` | `ponytail-task-to-pr` tạo nhánh, commit, push và mở PR trên GitHub | Repo | Chỉ chạy khi chủ repo gọi đích danh `/ponytail-task-to-pr`, và luôn hỏi trước `git commit`, `git push` theo `CLAUDE.md` |
| `superpowers` | `systematic-debugging` trùng phạm vi với `debug-with-evidence`; `using-git-worktrees` / `finishing-a-development-branch` thao tác git branch/commit | Repo | Khi sửa bug vẫn giữ mẫu báo cáo 5 mục của `debug-with-evidence`. Hỏi chủ repo trước `git commit`, `git push`, hoặc tạo/gộp nhánh. Quy tắc `CLAUDE.md` và `docs/` luôn ưu tiên cao hơn skill |
| `graphify` | `graphify install` tự cài hook vào `.claude/settings.json`; sinh thư mục `graphify-out/` | Repo | Không chạy `graphify install` sửa `.claude/settings.json` khi chủ repo chưa đồng ý. Cài skill từ nhánh `skills/graphify` và chạy CLI `graphify` trực tiếp; không commit `graphify-out/` nếu không có chủ ý |
| `find-skills`, `skill-creator` | Cho phép cài/cập nhật skill mới bằng `npx skills add` | Repo | Hỏi chủ repo trước khi cài skill mới hoặc sửa `.claude/settings.json` |

## Lưu ý bảo mật

Lúc cài, bảng đánh giá của `skills` gắn cờ:

| Skill | Socket | Snyk |
|---|---|---|
| `shadcn` | 1 alert, Critical: `gptMalware` | Medium, 2 issues |
| `next-dev-loop` | 0 | Medium, 2 issues |
| `next-performance` | 0 | Medium, 2 issues |
| 4 skill của `vercel-labs/agent-skills` | 0 | Low |
| `ui-ux-pro-max`, `design-system`, `frontend-design` | 0 | Low |
| `ponytail`, `ponytail-debt`, `ponytail-gain` | 0 | Low |
| `ponytail-review`, `ponytail-help`, `ponytail-task-to-pr` | 0 | Medium, 1 issue |
| `ponytail-audit` | 0 | High, 1 issue |
| `graphify` | 0 | Critical, 3 issues |
| `find-skills` | 0 | Critical, 3 issues |
| `skill-creator` | 1 alert, Critical: `gptAnomaly` | Low |
| Bộ `superpowers` (`brainstorming`, `requesting-code-review`, `subagent-driven-development`, `using-git-worktrees` gắn Critical; `diagnosing-superpowers` High; `receiving-code-review`, `writing-skills` Medium; còn lại Low) | 0 | Low–Critical |

Đã đọc toàn bộ `SKILL.md` của `shadcn` và file đi kèm có thể chạy được (`scripts/showcase-coverage.mjs`, `agents/openai.yml`). Không thấy lệnh mạng, `exec` hay chỉ dẫn lạ. Hai điểm nhiều khả năng làm bộ quét gắn cờ:

- Dòng `` !`npx shadcn@latest info --json` `` trong `SKILL.md`: Claude Code chạy lệnh này mỗi khi nạp skill. Trước giai đoạn 1 chưa có `components.json` nên lệnh sẽ báo lỗi, không ảnh hưởng gì khác.
- Frontmatter `allowed-tools: Bash(npx shadcn@latest *)`: khi skill đang chạy, mọi lệnh `npx shadcn@latest ...` được chạy không cần hỏi. Quy tắc của repo: vẫn hỏi chủ repo trước `add --overwrite`, `init --force` và `apply`.

Chưa xem được chi tiết cảnh báo trên trang của Socket và Snyk. Chủ repo quyết định giữ skill `shadcn` nguyên trạng (2026-12-22). Với các bộ cài thêm ngày 2026-12-25 (`ponytail`, `ui-ux-pro-max`, `graphify`, `superpowers`, `find-skills`, `frontend-design`, `skill-creator`), đã đọc các `SKILL.md` chính: tất cả đều từ repo gốc chính chủ và cảnh báo Snyk/Socket đến từ việc skill hướng dẫn agent chạy lệnh shell (`git`, `python`, `npx`, `uv`) hoặc điều phối subagent; mọi thao tác git/cài đặt vẫn tuân thủ giới hạn quyền trong `CLAUDE.md`.

## Skill không cài

| Skill | Nguồn | Lý do |
|---|---|---|
| `migrate-radix-to-base` | `shadcn-ui/ui` | Repo dùng Base UI ngay từ đầu, không có gì để chuyển |
| `react-native-skills` | `vercel-labs/agent-skills` | Ngoài phạm vi |
| `deploy-to-vercel` | `vercel-labs/agent-skills` | Ngoài phạm vi (deploy) |
| `vercel-optimize` | `vercel-labs/agent-skills` | Ngoài phạm vi |
| `ui-styling` | `nextlevelbuilder/ui-ux-pro-max-skill` | Nhắm bản Radix UI của shadcn và có bộ font poster (`canvas-fonts`); repo dùng Base UI và đã có skill `shadcn` chính chủ |
| `banner-design`, `brand`, `design`, `slides` | `nextlevelbuilder/ui-ux-pro-max-skill` | Làm banner marketing, nhận diện thương hiệu và slide; ngoài phạm vi kho component UI |
| shadcn MCP | `shadcn-ui/ui` | Skill `shadcn` cùng CLI đã đủ để tìm, xem tài liệu và thêm component |
| `next-bundle-optimizer` | `vercel/next.js` | `next-performance` có nhắc tới, nhưng không có trong danh sách cài. Cần thì hỏi trước |

## Cập nhật skill

Không tự nâng phiên bản skill. Muốn cập nhật thì hỏi chủ repo, chạy lại lệnh cài, rồi đối chiếu commit mới trong `skills-lock.json` và sửa bảng ở đầu file này.
