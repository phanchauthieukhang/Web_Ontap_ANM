# Ý định cốt lõi — Phân khu Luyện đề Thi thật (`Web_Ontap_ANM`)

**Ngày chốt:** 2026-12-31  
**Trạng thái:** Đã xác nhận (`Confirmed Statement of Intent`)  
**Nguồn:** Phiên phỏng vấn `/interview-me` dựa trên phong cách ra đề của `File_Cau_hoi_2.docx` (`70` câu bổ sung) và `File_cau_hoi.docx` (`70` câu gốc + `70` câu bổ sung).

---

## 1. Bản Ý Định Cốt Lõi (Statement of Intent)

- **Kết quả (Outcome):** Bổ sung phân khu thứ 3 trên `Web_Ontap_ANM` (**Luyện đề Thi thật — 210 câu**, luyện chấm ngay từng câu) gồm: **(1) `70` câu từ `File_Cau_hoi_2.docx`** được viết thêm 3 phương án nhiễu chất lượng + giải thích, và **(2) `140` câu biên soạn mới (`20` câu/slide cho cả 7 slide)** theo đúng phong cách ra đề nhịp nhanh của 2 file `.docx` (định nghĩa/viết tắt, con số–mốc–cổng–kích thước, liệt kê theo giáo trình, phủ định `KHÔNG phải`/`SAI`, so sánh trực diện 1 câu, bài tập tính nhanh 1 dòng, và tình huống ứng xử thực tế 2–3 câu).
- **Người dùng (User):** Chính bạn (và người học ôn môn ATBMTT trên `Web_Ontap_ANM`) cần luyện phản xạ nhanh sát "mùi" đề thi thật của trường sau hoặc song song với quá trình học sâu theo 7 slide.
- **Lý do lúc này (Why now):** Đã hoàn tất 323 câu phân bậc học sâu theo 7 slide, nay có thêm mẫu đề bổ sung (`File_Cau_hoi_2.docx`) cho thấy phong cách ra đề thi thật gọn sắc hơn và có thêm nhóm câu thực tế/pháp luật nên cần một không gian luyện đúng nhịp đề thi.
- **Tiêu chí thành công (Success):** Người học vào tab mới có thể luyện chấm ngay riêng `70` câu `File_Cau_hoi_2.docx`, riêng từng slide (`20` câu/slide), tổng hợp `210` câu (tuần tự/ngẫu nhiên), ôn câu sai & đã lưu; đáp án nhiễu tự nhiên không lộ, giải thích rõ và có lưu ý 2 tầng ở các câu nhạy cảm.
- **Ràng buộc (Constraint):** Giữ nguyên **100% đáp án đúng theo `File_Cau_hoi_2.docx`** (gắn `academicNote` 2 tầng cho câu đặc thù/lệch chuẩn thực tế); dùng dải ID và `localStorage` tách biệt hoàn toàn với 70 câu cũ và 323 câu Slide; giữ chuẩn chống lộ đáp án (`<= 1.25×`, dài nhất `<= 35%`, đủ `distractorRationale`, cân bằng A/B/C/D).
- **Ngoài phạm vi (Out of scope):** Không làm chế độ thi thử bấm giờ/nộp bài cuối giờ (chỉ luyện chấm ngay); không sửa/xóa bộ 70 câu cũ (`questions.json`) hay 323 câu Slide (`slide-questions.json`); không lặp lại 70 câu đầu của `File_cau_hoi.docx` (đã có ở tab 1); không thêm backend/đăng nhập hay gamification.

---

## 2. Cấu trúc phân khu mới (`210` câu)

| Nhóm câu hỏi | Nguồn kiến thức | Dải ID | Số câu | Cách xử lý đáp án |
|---|---|---|---:|---|
| **`exam-file2`** | `File_Cau_hoi_2.docx` (70 câu bổ sung) | `9001–9070` | 70 | Giữ nguyên 100% đáp án đúng theo file gốc; bổ sung 3 phương án nhiễu + giải thích + `academicNote` 2 tầng cho câu đặc thù |
| **`exam-slide-1..7`** | 7 bài trong `docs/slides/slide-1..7-*.md` | `9101–9120` .. `9701–9720` | 140 (`20`/slide) | Viết mới theo đúng 7 dạng phong cách đề thi thật nhịp nhanh của 2 file `.docx` |
| **Tổng cộng** | — | **`9001–9720`** | **210** | Tách biệt hoàn toàn kho tiến độ (`anm_exam_style_progress_v1`) |
