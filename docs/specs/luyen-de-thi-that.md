# Đặc tả chi tiết (Spec) — Phân khu Luyện đề Thi thật (`Web_Ontap_ANM`)

**Ngày lập:** 2026-12-31  
**Trạng thái:** Đã hoàn tất & lên Web (2026-12-31)  
**Tài liệu gốc:** [Ý định cốt lõi](../intent/luyen-de-thi-that.md)

---

## 1. Phân tích phong cách ra đề từ `File_cau_hoi.docx` & `File_Cau_hoi_2.docx`

Qua đối chiếu 70 câu gốc và 70 câu bổ sung trong 2 tệp `.docx`, phong cách ra đề thi thật mang nhịp nhanh kiểu trắc nghiệm máy (CBT) với **7 dạng câu đặc trưng**:

| # | Dạng câu đặc trưng | Dấu hiệu / Mẫu câu điển hình | Ví dụ từ 2 tệp `.docx` |
|---:|---|---|---|
| 1 | **Định nghĩa / viết tắt ngắn** | `"X là?"`, `"X viết tắt của từ nào?"`, `"Thuật ngữ X dùng để chỉ gì?"` | `"SSL" viết tắt của...`, `PKC được hiểu là...`, `An toàn thông tin là...` |
| 2 | **Con số / cổng / mốc / kích thước / điều luật** | Hỏi trực diện giá trị số, port, ngày hiệu lực, số chương/điều, mức phạt, kích thước khóa | `FTP cổng 21`, `HTTPS cổng 443`, `DES 56 bit`, `AES 128/192/256`, `Luật ANM 07 chương 43 điều` |
| 3 | **Liệt kê / phân loại theo giáo trình** | `"Các dạng của..."`, `"Hai lĩnh vực chính..."`, `"Gồm các khâu..."`, `"Các bước theo trình tự..."` | `Các dạng của virus`, `5 bước tấn công Web Server`, `Các bước quản lý ATTT` |
| 4 | **Câu phủ định (`KHÔNG phải` / `SAI`)** | `"Điều nào KHÔNG phải..."`, `"Nhận định nào là SAI..."`, `"Đâu không phải..."` | `KHÔNG phải nguy cơ ATTT`, `SAI về PKC`, `không đúng về hàm băm` |
| 5 | **So sánh trực diện 1 câu** | `"Điểm khác nhau chính giữa X và Y"`, `"X giống Y ở điểm..."`, `"Ưu điểm của X so với Y"` | `IPS vs IDS`, `Chữ ký số vs PKC`, `ISO 27001 vs 27002 vs 27005` |
| 6 | **Bài tập tính nhanh 1 dòng** | Tính ngắn gọn không cần công cụ phức tạp (mã dịch chuyển, độ dài đầu ra hàm băm, số khóa...) | `Caesar k = 4 của QUANLYTHONGTIN`, `băm 3 lần vẫn 512 byte` |
| 7 | **Tình huống ứng xử thực tế (2–3 câu)** | Kịch bản ngắn thực tế (nhân vật/công việc/ứng dụng) → hỏi hành động đầu tiên, sai sót đánh giá, hoặc tên kỹ thuật tấn công | `Quỳnh kiểm tra MD5`, `SMS + gọi điện hỏi OTP`, `OAuth xin quyền đọc Drive`, `Email giả gửi trưởng phòng tài chính` |

---

## 2. Cấu trúc ngân hàng & Dải ID (`210` câu)

Không đụng vào các dải ID hiện có (`1–70`, `1001–7999`, `8001–8999`). Toàn bộ phân khu mới dùng dải **`9001–9720`**:

| `topicId` | `topicName` | Nguồn | Dải ID | Số câu |
|---|---|---|---:|---:|
| `exam-file2` | `Đề bổ sung — File_Cau_hoi_2 (70 câu)` | `File_Cau_hoi_2.docx` | `9001–9070` | 70 |
| `exam-slide-1` | `Đề mẫu Bài 1: Tổng quan về ATTT` | `docs/slides/slide-1-tong-quan-attt.md` | `9101–9120` | 20 |
| `exam-slide-2` | `Đề mẫu Bài 2.1: Khái quát kỹ thuật tấn công HTTT` | `docs/slides/slide-2-khai-quat-tan-cong-httt.md` | `9201–9220` | 20 |
| `exam-slide-3` | `Đề mẫu Chương 2.3: Phần mềm mã độc` | `docs/slides/slide-3-phan-mem-ma-doc.md` | `9301–9320` | 20 |
| `exam-slide-4` | `Đề mẫu Bài 3: Social Engineering` | `docs/slides/slide-4-social-engineering.md` | `9401–9420` | 20 |
| `exam-slide-5` | `Đề mẫu Chương 3 Extra: MMT & Bảo mật mạng` | `docs/slides/slide-5-mmt-bao-mat-mang.md` | `9501–9520` | 20 |
| `exam-slide-6` | `Đề mẫu Bài 4: Các hệ mật mã` | `docs/slides/slide-6-cac-he-mat-ma.md` | `9601–9620` | 20 |
| `exam-slide-7` | `Đề mẫu Bài 5: Quản lý, pháp luật và chính sách ATTT` | `docs/slides/slide-7-quan-ly-va-chinh-sach.md` | `9701–9720` | 20 |

### 2.1. Quy tắc riêng cho `exam-file2` (`9001–9070`)
- **Ánh xạ 1–1 theo STT:** Câu STT `k` trong `File_Cau_hoi_2.docx` tương ứng đúng `id = 9000 + k` (`9001..9070`).
- **Giữ nguyên 100% đáp án đúng theo file gốc:** Không tự ý đổi đáp án sang chuẩn khác nếu file gốc ghi khác chuẩn quốc tế.
- **Lưu ý 2 tầng bắt buộc (`reviewStatus: "academic_caution"` + `academicNote`):** Gắn cho các câu có nội dung đặc thù/mơ hồ/hơi lệch chuẩn thực tế trong `File_Cau_hoi_2.docx` — tối thiểu rà kỹ các câu:
  - Câu `1` (`9001`): SSL ghi ở tầng *Application, Session* (chuẩn thực tế OSI thường xếp Session/Presentation hoặc giữa Transport–Application).
  - Câu `7` (`9007`): liệt kê *Zombie* cùng Virus, Worm là phần mềm tự nhân bản (chuẩn thực tế: Zombie/Bot không tự nhân bản độc lập như Worm).
  - Câu `8` (`9008`): *Vân tay* được chọn là xác thực an toàn nhất (chuẩn thực tế: sinh trắc học không thể thu hồi nếu lộ; MFA/khóa phần cứng FIDO2 thường an toàn hơn).
  - Câu `15` (`9015`), `18` (`9018`), `21` (`9021` — MD5 đã bị đụng độ), `22` (`9022`), `23` (`9023`), `34` (`9034`), `51–52` (`9051–9052` — mức phạt phụ thuộc cá nhân vs tổ chức theo NĐ 15/2020/NĐ-CP), `59` (`9059` — HĐH mới nhất nhưng phải cập nhật bản vá liên tục), `60` (`9060` — 2 đáp án gộp trong file gốc).
- **Trích dẫn `sourceReferences`:** `["File_Cau_hoi_2.docx - Câu <STT>"]`.

### 2.2. Quy tắc riêng cho `exam-slide-1..7` (`9101–9720`)
- Mỗi slide `20` câu viết **mới hoàn toàn** (không sao chép nguyên xi câu đã có ở `slide-questions.json`), bám chặt kiến thức trong `docs/slides/slide-N-*.md`.
- **Phân bổ gợi ý 7 dạng câu trong 20 câu/slide:**
  - Định nghĩa / viết tắt / thuật ngữ: `3–4` câu
  - Con số / mốc / cổng / kích thước / số bước: `2–3` câu (nếu bài có)
  - Liệt kê / phân loại theo slide: `3` câu
  - Phủ định (`KHÔNG phải` / `SAI` / `không đúng`): `3` câu (`questionPolarity: "negative"`)
  - So sánh trực diện 1 câu: `3` câu
  - Bài tập nhỏ / suy luận 1 dòng (nếu bài có công thức/luồng): `1–2` câu *(hoặc bù sang so sánh/tình huống)*
  - Tình huống ứng xử thực tế 2–3 câu: `3–4` câu
- **Dạng câu:** Chủ yếu `single_choice` (`18–20` câu/slide), tối đa `0–2` câu `boolean` thật sắc nét.

---

## 3. Chuẩn chất lượng & Chống lộ đáp án (Bắt buộc cho cả `210` câu)

- **1 câu = 1 trọng tâm:** Ngắn gọn đúng nhịp đề thi máy; **0 dấu `•`**, **0 `(tr. X)` / `(sl. X)`** trong đề bài và `options[].text`.
- **Phương án nhiễu (Distractors):** 100% dùng khái niệm thật cùng chủ đề/cùng điều luật/cùng nhóm thuật ngữ (cấm distractor phi lý hoặc lộ liễu). Mọi đáp án sai **bắt buộc** có `distractorRationale`.
- **Cân bằng độ dài & vị trí:**
  - 4 phương án song song cấu trúc ngữ pháp; đáp án đúng **không dài quá `1.25×` trung bình 3 phương án sai** (trừ câu tên riêng/số/1 từ).
  - Tỷ lệ đáp án đúng dài nhất mỗi nhóm `<= 35%`.
  - Cân bằng `A / B / C / D` trong từng tệp (`~25%` mỗi chữ cái).
- **Đồng bộ & 2 tầng:** `originalAnswer` khớp chính xác `options` đúng; **không** đặt `academicNote` trên câu `verified`; câu `academic_caution` bắt buộc có `academicNote` đối chiếu rõ *"Đề/Slide ghi gì"* vs *"Bản chất chuẩn"*.

---

## 4. Schema, Lưu trữ tách biệt & Kiểm định

### 4.1. Tái sử dụng `Question` Schema (`src/types/quiz.ts`)
- **Không cần sửa `src/types/quiz.ts`**. Toàn bộ `210` câu dùng nguyên `interface Question` hiện có (`tier` để trống hoặc không bắt buộc vì phân khu này không phân 4 bậc).
- Đặt `conceptId` theo dạng câu phong cách đề thi (VD: `exam-definition`, `exam-numbers`, `exam-enumeration`, `exam-negative`, `exam-comparison`, `exam-calculation`, `exam-scenario`) để `ResultPage` hiển thị biểu đồ năng lực theo đúng **dạng câu hay sai**!

### 4.2. Nguồn tách tệp chống xung đột & Gộp tất định
- Thư mục nguồn: `src/data/exam-questions/` gồm **9 tệp độc lập**:
  - `exam-file2-part1.json` (`9001–9035`, `35` câu)
  - `exam-file2-part2.json` (`9036–9070`, `35` câu)
  - `exam-slide-1.json` .. `exam-slide-7.json` (`9101–9120` .. `9701–9720`, `20` câu/tệp)
- Script gộp: `scripts/merge-exam-questions.ts` (`npm run merge:exam`) → sinh `src/data/exam-questions.json` (`210` câu, sắp xếp theo `id` tăng dần).
- Script kiểm định: `scripts/validate-exam-questions.ts` (`npm run validate:exam`, hỗ trợ `--file=<path>`):
  - Kiểm tra đúng `topicId` hợp lệ (`exam-file2`, `exam-slide-1..7`) và dải ID tương ứng (`9001–9070`, `9101–9120` .. `9701–9720`).
  - Kiểm tra `0` trùng ID, đủ options (`2` cho `boolean`, `4` cho `single_choice`), đúng 1 đáp án `isCorrect` khớp `correctOptionId` và `originalAnswer`, đủ `distractorRationale`, `explanation`, `sourceReferences`.
  - Kiểm tra `0` dấu `•`, `0` `(tr. X)` trong đề/options, `0` `academicNote` trên câu `verified`.
  - Cảnh báo câu `> 1.25×` độ dài TB 3 phương án sai và nhóm có tỷ lệ dài nhất `> 35%`.
  - Khi chạy trên tệp gộp (không có `--file=`), in bảng thống kê `topicId`, `academic_caution`, `A/B/C/D`, và `longestCorrect`.

### 4.3. Lưu trữ `localStorage` hoàn toàn độc lập
- Module mới: `src/utils/exam-storage.ts`
- Key mới: **`'anm_exam_style_progress_v1'`** (tách tuyệt đối khỏi `'anm_quiz_user_progress_v1'` và `'anm_slide_user_progress_v1'`).

---

## 5. Thiết kế giao diện Web (Chỉ luyện chấm ngay — KHÔNG bấm giờ)

### 5.1. `src/components/Header.tsx`
- Mở rộng `activeSpace: 'bank' | 'slides' | 'exam'`.
- Thêm nút thứ 3 trên thanh chọn phân khu: **`Luyện đề Thi thật`** (màu nhấn `amber`/`orange` để phân biệt rõ với `emerald` của *Ngân hàng 70 câu* và `sky` của *Ôn tập theo Slide*).

### 5.2. Trang mới: `src/pages/ExamPracticePage.tsx`
- **Hero & Telemetry riêng:** Tổng số câu đã làm (`x / 210`), độ chính xác, câu sai, câu đã lưu (đọc từ `examProgressStore`).
- **Thanh hành động tổng hợp (210 câu):**
  - `Luyện ngẫu nhiên (210 câu)`
  - `Làm tuần tự (210 câu)`
  - `Ôn câu sai (k)`
  - `Đã lưu (k)`
- **Khối nổi bật `Đề bổ sung — File_Cau_hoi_2 (70 câu)`:** Hiển thị tiến độ riêng `x/70`, ghi chú *"Giữ 100% đáp án gốc + lưu ý 2 tầng"*, kèm 3 nút chấm ngay: `Tuần tự`, `Ngẫu nhiên`, `Ôn câu sai`.
- **Lưới 7 thẻ `Đề mẫu phong cách thi thật theo từng Slide` (`20` câu/slide):** Mỗi thẻ hiển thị tiến độ `x/20`, chính xác, và 2 nút gọn `Tuần tự` / `Ngẫu nhiên`.

### 5.3. `src/App.tsx`
- Mở rộng `activeSessionSource: 'bank' | 'slides' | 'exam'` và `examProgressStore` (`loadExamProgressStore`).
- Thêm `handleStartExamPractice(mode: 'sequential' | 'random' | 'incorrect' | 'bookmarked', groupId?: string)`:
  - Không đặt `timeLimitSeconds` (luôn **chấm ngay từng câu**).
  - `random` trộn cả câu hỏi và đáp án (trừ `boolean`); `sequential` giữ thứ tự `id` tăng dần.
- `handleResetProgress`: hỗ trợ đúng 3 phân khu (`bank` / `slides` / `exam`), thông báo xác nhận chỉ reset đúng kho đang mở.
- `ResultPage`: với 1 nhóm (`exam-file2` hoặc `exam-slide-N`), nhóm theo `conceptId` (dạng câu hỏi); với phiên tổng hợp `210` câu, nhóm theo `topicId` (File 2 + 7 Slide).
- Giữ nguyên tuyệt đối `src/data/questions.json`, `src/data/topics.ts`, `src/utils/storage.ts`, `src/data/slide-questions.json`.

---

## 6. Tiêu chí nghiệm thu (Acceptance Criteria)
1. Đủ 5 cổng kiểm thử exit `0` tại `Web_Ontap_ANM/`:
   - `npm run validate` (`70/70`, 0 lỗi, 0 cảnh báo)
   - `npm run validate:slides -- --require-tier` (`323/323`, 0 lỗi, 0 cảnh báo)
   - `npm run validate:exam` (`210/210`, 0 lỗi, 0 cảnh báo)
   - `npm test` (bổ sung `tests/exam.test.ts`, toàn bộ pass)
   - `npm run build` (`tsc && vite build`, 0 lỗi)
2. Xác nhận 3 kho `localStorage` hoàn toàn tách biệt (làm/xóa ở tab `Luyện đề Thi thật` không ảnh hưởng tab 1 và tab 2).
