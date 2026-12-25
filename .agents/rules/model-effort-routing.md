---
description: Đánh giá độ phức tạp của task và chọn model agent cùng mức effort phù hợp để tối ưu token trong web-kit.
---

# Quy tắc chọn Model & Effort theo độ phức tạp Task

Chủ repo yêu cầu **luôn đánh giá độ phức tạp của task hiện tại trước khi thực thi** và chọn đúng tầng model + mức effort (áp dụng cho subagent qua `invoke_subagent`, lịch chạy tự động qua `create_trigger`/`update_trigger`, và khuyến nghị khi làm việc tương tác):

## Bảng phân tầng

| Mức độ | Model (Antigravity / Claude Code) | Effort | Phạm vi áp dụng trong `web-kit` |
|---|---|---|---|
| **Nhẹ** | `flash_lite` / Haiku | Thấp | Tra cứu file nhanh, kiểm tra cấu trúc/git status, sửa 1–2 dòng, chỉnh copy/tài liệu, chạy lệnh kiểm tra đơn giản |
| **Trung bình** | `flash` / Sonnet | Vừa | Viết helper thuần, hook, component input/UI theo pattern có sẵn trong repo, trang gallery, test unit/Testing Library, review nhẹ, kiểm tra trình duyệt (`browser`) |
| **Nặng** | `pro` / Opus | Cao | Thiết kế kiến trúc, block phức tạp nhiều trạng thái (`data-table` TanStack Table v9, `multi-step-form`, `kanban`, `rich-text-editor`), animation/ViewTransition phức tạp, debug nguyên nhân gốc nhiều lớp, review toàn bộ branch/milestone |

## Nguyên tắc thực thi

1. **Bắt đầu từ tầng thấp nhất đủ giải quyết trọn vấn đề** — không mặc định gọi `pro` hoặc suy luận dài cho việc đơn giản.
2. **Nâng cấp có căn cứ:** chỉ tăng lên 1 tầng khi gặp lỗi type/logic phức tạp, Gate test fail sau 1 lần sửa, hoặc thiết kế cần cân nhắc nhiều đánh đổi kiến trúc.
3. **Phối hợp subagent:** chủ động truyền `Model` tương ứng (`flash_lite`, `flash`, `pro`) khi gọi `invoke_subagent` theo bảng trên (chủ repo đã uỷ quyền rõ cho rule này).
4. **Lịch chạy tự động (`feat/milestones`):** đối chiếu cột `Model / Effort` trong `docs/MILESTONES.md` và cập nhật `model_tier` cho mốc kế tiếp (hoặc nâng lên `pro` nếu một mốc ở mức `flash` bị kẹt Gate cần lượt +5h sửa lại).
5. **Tiết kiệm token song song:** ưu tiên tra `graphify` (`graphify-out/graph.json`) thay vì đọc lặp lại cả repo, giữ diff nhỏ nhất theo `ponytail`, chỉ đọc đúng phần docs/file liên quan.
