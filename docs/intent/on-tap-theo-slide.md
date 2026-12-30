# Bản chốt Ý định (Confirmed Statement of Intent) — Phân khu "Ôn tập theo Slide"

**Ngày chốt:** 2026-12-28
**Trạng thái:** Đã xác nhận (Confirmed)

## 1. Tóm tắt ý định

- **Kết quả (Outcome):** Xây dựng phân khu riêng **"Ôn tập theo Slide"** trên `Web_Ontap_ANM` (kèm tệp `.md` tóm tắt tích lũy) cho **cả 7 slide PDF** trong `Slide_ATBMTT`, phục vụ **thi trắc nghiệm** với tóm tắt lý thuyết cô đọng (từ khóa, bảng phân biệt, bẫy thi) và bộ câu hỏi quét sâu **15–20+ câu/slide** (tỷ lệ theo độ dài slide, dạng 4 lựa chọn & đúng/sai, có giải thích và trích dẫn trang slide).
- **Người dùng (User):** Chính người học — vừa ôn trực tiếp cùng trợ lý qua từng slide, vừa thực hành ngay trên web để nắm chắc kiến thức trước kỳ thi trắc nghiệm môn An toàn & Bảo mật thông tin.
- **Lý do (Why now):** Đã có web 70 câu cũ, nhưng cần ôn phủ kỹ toàn bộ kiến thức từ 7 slide bài giảng để không bỏ sót chi tiết và bẫy trắc nghiệm; học cuốn chiếu từng bài giúp nhớ sâu và không bị quá tải.
- **Tiêu chí thành công (Success):**
  - Đi **cuốn chiếu từng slide một**:
    1. Trợ lý đọc kỹ slide hiện tại, tổng hợp khung kiến thức trọng tâm, từ khóa, bảng so sánh & bẫy trắc nghiệm để hai bên cùng ôn và chốt nội dung cần đưa vào.
    2. Sau khi người dùng chốt slide đó: cập nhật tệp `.md` tóm tắt tích lũy + biên soạn **15–20+ câu trắc nghiệm** + đưa ngay bài đó lên phân khu **"Ôn tập theo Slide"** trên `Web_Ontap_ANM` (dựng khung UI ở Bài 1, các bài sau bồi dần dữ liệu vào), kiểm thử `validate` / `test` / `build` sạch lỗi để thực hành ngay.
  - Phân khu **"Ôn tập theo Slide"** nằm ngay trên Header / Trang chủ, gồm 7 bài (mỗi bài có 2 tab **Lý thuyết** & **Trắc nghiệm**), thêm chế độ **Luyện tổng hợp các Slide đã mở** & **Ôn câu sai**, lưu tiến độ `localStorage` tách biệt hoàn toàn với bộ 70 câu cũ.
- **Ràng buộc (Constraint):** Giữ nguyên vẹn bộ **70 câu hỏi cũ**, tiến độ `localStorage` cũ và toàn bộ tính năng hiện có của `Web_Ontap_ANM`; hoạt động 100% offline, không cần backend hay đăng nhập.
- **Ngoài phạm vi (Out of scope):**
  - Không đối chiếu theo `chude_an_toan_bao_mat_thong_tin.docx`.
  - Không sửa hoặc gộp câu hỏi mới vào bộ 70 câu hỏi cũ.
  - Không làm dạng tự luận/vấn đáp hay flashcard tự luận.
  - Không triển khai backend hoặc đăng nhập.

## 2. Lộ trình 7 slide (`Slide_ATBMTT`)

| STT | Tên bài | Tệp nguồn | Trạng thái | Số câu hỏi |
|---:|---|---|---|---:|
| 1 | Bài 1: Tổng quan về ATTT | `bai_1_tong_quan_ve_attt.pdf` | ✅ Đã chốt & phân bậc | 40 |
| 2 | Bài 2.1: Khái quát kỹ thuật tấn công HTTT | `bai_2_-_1._khai_quat_ky_thuat_tan_cong_he_thong_thong_tin.pdf` | ✅ Đã chốt & phân bậc | 40 |
| 3 | Chương 2.3: Phần mềm mã độc | `chuong_2_-_3._phan_mem_ma_doc.pdf` | ✅ Đã chốt & phân bậc | 41 |
| 4 | Bài 3: Social Engineering | `bai_3._social_engineering.pdf` | ✅ Đã chốt & phân bậc | 42 |
| 5 | Chương 3 Extra: MMT & Bảo mật mạng | `chuong_3_-_extra_-_mmt_bao_mat_mang.pdf` | ✅ Đã chốt & phân bậc | 45 |
| 6 | Bài 4: Các hệ mật mã | `bai_4_cac_he_mat_ma.pdf` | ✅ Đã chốt & phân bậc | 45 |
| 7 | Bài 5: Quản lý, pháp luật và chính sách ATTT | `bai_5_quan_ly_va_chinh_sach.pdf` | ✅ Đã chốt & phân bậc | 44 |
| — | Thi tổng hợp — Liên kết chéo 7 Slide (`tier: 4`) | Tổng hợp `slide-1..7` | ✅ Hoàn tất | 26 |

*Tổng phân khu Slide: **323** câu (cộng `70` câu ngân hàng cũ đóng băng = **393** câu toàn hệ thống).*
