---
name: debug-with-evidence
description: Tìm và sửa lỗi trong web-kit bằng giả thuyết và bằng chứng, không đoán, rồi báo cáo đủ 5 mục Phát hiện, Bằng chứng, Nguyên nhân gốc, Cách sửa, Kiểm chứng. Dùng khi có bug, test đỏ, lỗi build, lỗi type, lỗi runtime, hoặc hành vi khác mong đợi, trước khi sửa bất kỳ dòng code nào.
---

# debug-with-evidence

Chưa có bằng chứng thì chưa sửa code.

## 1. Ghi lại vấn đề

Viết ra ba điều trước khi làm gì khác:

- **Đang xảy ra**: thông báo lỗi nguyên văn, giá trị sai, màn hình sai.
- **Mong đợi**: theo test, theo `docs/`, theo `docs/API_CONTRACT.md` hay theo yêu cầu.
- **Chỗ tách nhau**: bước nào, file nào, request nào mà hai thứ bắt đầu khác.

Ghi cả cách tái hiện: lệnh, URL, thao tác, dữ liệu vào.

## 2. Nêu một giả thuyết nhỏ nhất

- Một câu, đủ cụ thể để sai được. Ví dụ: "`refreshOnce` tạo hai promise vì khoá map là token gốc, còn request thứ hai mang token đã cắt khoảng trắng".
- Mỗi lần chỉ một giả thuyết.

## 3. Nói trước điều phải thấy

- Nếu giả thuyết đúng thì phải thấy gì, ở đâu. Ví dụ: "log trong `refreshOnce` in hai khoá khác nhau cho cùng một phiên".
- Nếu giả thuyết sai thì sẽ thấy gì.

## 4. Thu bằng chứng

Chọn cách rẻ nhất cho ra câu trả lời:

- Stack trace đầy đủ, không cắt.
- Giá trị biến tại chỗ tách nhau.
- Request và response: tab Network của trình duyệt, log của route handler, log của nest-kit.
- Test tái hiện lỗi: `npx vitest run <file> -t "<tên test>"`.
- Output của `npm run typecheck`, `npm run lint`, `npm run build`.
- Log có chủ đích: in đúng giá trị cần cho giả thuyết, có tiền tố `[debug]`. Xoá hết trước khi kết thúc.
- Nếu chủ repo đã cài `agent-browser`: skill `next-dev-loop` cho cả góc nhìn của Next.js (`/_next/mcp`) và của trình duyệt.

Không đọc file `.env` để lấy bằng chứng. Cần biết biến môi trường thì hỏi chủ repo hoặc xem `.env.example`.

## 5. Đối chiếu với điều đã nói trước

- Bằng chứng khớp: sang bước 6.
- Bằng chứng trái giả thuyết: bỏ giả thuyết đó, không sửa code. Ghi lại điều vừa loại trừ, quay lại bước 2 với giả thuyết mới.
- Bằng chứng chưa đủ để kết luận: thu thêm, không đoán.

## 6. Tách triệu chứng với nguyên nhân gốc

- Triệu chứng là chỗ lỗi lộ ra. Nguyên nhân gốc là chỗ đầu tiên dữ liệu hoặc luồng chạy sai.
- Hỏi tiếp "vì sao" cho tới khi gặp chỗ sửa ở đó thì triệu chứng hết mà không cần chặn ở chỗ khác.
- Không thêm fallback, retry, `try/catch` trả `null`, hay giá trị mặc định để che triệu chứng.
- Không dùng `any`, `as unknown as`, `@ts-ignore` để dập lỗi type. Sửa quan hệ type.

## 7. Sửa nhỏ nhất ở nguyên nhân gốc

- Chỉ sửa đúng chỗ đó. Không refactor, đổi tên hay format lại phần không liên quan.
- Thấy lỗi khác trên đường đi thì ghi vào báo cáo, không tự sửa.
- Nên có test tái hiện lỗi: test đỏ trước khi sửa, xanh sau khi sửa.

## 8. Chạy lại đúng kịch bản ban đầu

- Chạy lại đúng lệnh, URL, thao tác ở bước 1.
- Chạy thêm `npm run typecheck`, `npm run lint`, `npm test`.
- Xoá mọi log `[debug]`.

## Báo cáo

Báo cáo đủ 5 mục, theo đúng thứ tự:

```markdown
## Phát hiện
Đang xảy ra gì, mong đợi gì, cách tái hiện.

## Bằng chứng
Trace, giá trị, request/response, test. Kèm giả thuyết đã loại và bằng chứng loại nó.

## Nguyên nhân gốc
Chỗ đầu tiên sai và vì sao, kèm `file:dòng`.

## Cách sửa
Thay đổi gì, ở đâu, vì sao đây là thay đổi nhỏ nhất.

## Kiểm chứng
Lệnh hoặc thao tác đã chạy lại và kết quả.
```

Thiếu bằng chứng cho mục nào thì ghi rõ đang thiếu gì và cần gì để có, không đoán. Chưa tìm ra nguyên nhân gốc thì không có mục Cách sửa: ghi "chưa sửa" và lý do.
