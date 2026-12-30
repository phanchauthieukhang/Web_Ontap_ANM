# Ý định cốt lõi — Chiến lược câu hỏi trắc nghiệm phân bậc (`Web_Ontap_ANM`)

**Ngày chốt:** 2026-12-30  
**Trạng thái:** Đã xác nhận (`Confirmed Statement of Intent`)  
**Nguồn:** Phiên phỏng vấn `/interview-me` định hướng xây dựng bộ câu hỏi trắc nghiệm xuyên suốt 7 slide môn ATBMTT.

---

## 1. Bản Ý Định Cốt Lõi (Statement of Intent)

- **Kết quả (Outcome):** Xây dựng chiến lược biên soạn & phân bậc câu hỏi trắc nghiệm cho 7 slide `Web_Ontap_ANM` gồm **3 bậc trong từng slide** (**Bậc 1:** hỏi thẳng gọn nhẹ kiểu flashcard, thứ tự cố định bám mạch bài không xáo trộn để hiểu khái niệm; **Bậc 2:** tình huống phân biệt các khái niệm dễ nhầm; **Bậc 3:** tình huống thực chiến + săn bẫy / bẫy 2 tầng, có xáo trộn để kiểm tra) và thêm **bộ câu hỏi liên kết chéo nhiều slide** cho chế độ **thi tổng hợp 7 slide**.
- **Người dùng (User):** Chính bạn (và người học dùng `Web_Ontap_ANM` ôn môn ATBMTT) ở cả hai trạng thái: mới đọc lướt/quên lý thuyết cần vừa làm vừa hiểu, và đã nắm bài cần kiểm tra & săn bẫy ngay.
- **Lý do lúc này (Why now):** Đã hoàn tất 7/7 slide và 166 câu trắc nghiệm, nhưng cấu trúc phẳng hiện tại thiên về "kiểm tra" nên thiếu cầu nối dẫn dắt người học từ hiểu từng khái niệm → phân biệt → thực chiến & liên kết toàn môn.
- **Tiêu chí thành công (Success):** Người mới đọc lướt đi từ Bậc 1 → Bậc 2 → Bậc 3 sẽ hiểu chắc bản chất, tách bạch được các cặp dễ nhầm và tránh bẫy thi; người đã nắm bài chọn thẳng Bậc 3 hoặc Thi tổng hợp liên kết chéo để kiểm tra được ngay.
- **Ràng buộc (Constraint):** Tái sử dụng & tái phân loại các câu tốt trong 166 câu Slide hiện có rồi **mở rộng thêm số lượng câu** để đủ độ phủ từng bậc (cuốn chiếu từng slide); trên Web cho **tự do chọn bất kỳ bậc nào**; giữ nguyên chuẩn 2 tầng (*Slide ghi gì / Bản chất chuẩn*) và chống lộ đáp án.
- **Ngoài phạm vi (Out of scope):** Không đụng vào bộ 70 câu cũ (`questions.json`); không khóa cứng mở bậc theo kiểu game; không thêm gamification (XP, huy hiệu, streak) hay thuật toán lặp lại ngắt quãng kiểu Anki; không thêm đăng nhập/backend hay câu tự luận.

---

## 2. Tóm tắt lộ trình phân bậc đã thống nhất

| Cấp độ | Phạm vi | Hình thức câu hỏi | Thứ tự & Xáo trộn | Mục tiêu học tập |
|---|---|---|---|---|
| **Bậc 1 — Hiểu khái niệm** | Từng slide (`slide-1..7`) | Hỏi thẳng gọn nhẹ kiểu flashcard, sai xem giải thích ngay | Cố định bám sát mạch bài (**không xáo trộn**) | Giúp người mới đọc lướt / quên lý thuyết vừa làm vừa vỡ ra bản chất từng khái niệm |
| **Bậc 2 — Phân biệt** | Từng slide (`slide-1..7`) | Tình huống đối chiếu các cặp khái niệm dễ nhầm | Theo nhóm hoặc xáo trộn nhẹ | Tách bạch ranh giới giữa các khái niệm gần nhau trong cùng bài |
| **Bậc 3 — Kiểm tra & Săn bẫy** | Từng slide (`slide-1..7`) | Tình huống thực chiến, bẫy đề thi & bẫy 2 tầng (*Slide ghi gì / Bản chất chuẩn*) | **Có xáo trộn** | Kiểm tra tổng lực và luyện tránh bẫy trước kỳ thi |
| **Thi tổng hợp (Liên kết chéo)** | Xuyên suốt 7 slide | Câu hỏi tình huống tổng hợp kết nối kiến thức nhiều slide | **Có xáo trộn** | Đóng vai trò "trùm cuối" tổng ôn toàn môn |

**Nguyên tắc điều hướng trên Web:** Người học **tự do chọn bất kỳ bậc nào** (hiển thị rõ tiến độ từng bậc để gợi ý lộ trình `Bậc 1 → Bậc 2 → Bậc 3`, không khóa cứng tuần tự).

---

## 3. Ghi chú bước tiếp theo

- **Bước 2:** Xây dựng bản đặc tả chi tiết (Spec) gồm rubric/tiêu chuẩn biên soạn từng bậc, khung số lượng câu khuyến nghị, thiết kế schema (`slide-questions.json`), luồng giao diện chọn bậc trên Web và cập nhật skill `anm-slide-authoring`.
- **Bước 3:** Lập kế hoạch triển khai nâng cấp schema + UI chọn bậc rồi cuốn chiếu rà soát & mở rộng từng slide (`slide-1` → `slide-7`) cùng bộ câu hỏi liên kết chéo 7 slide.
