# Kế hoạch triển khai song song (Swarm) — Luyện đề Thi thật (`210` câu)

**Ngày lập:** 2026-12-31  
**Trạng thái:** Sẵn sàng thực thi  
**Tài liệu gốc:**
- Ý định cốt lõi: [luyen-de-thi-that.md](../intent/luyen-de-thi-that.md)
- Đặc tả chi tiết: [luyen-de-thi-that.md](../specs/luyen-de-thi-that.md)

---

## 1. Kiến trúc chống xung đột tệp (Zero-Conflict File Ownership)

- Tách toàn bộ `210` câu thành **9 tệp nguồn độc lập** trong `src/data/exam-questions/`:
  - `exam-file2-part1.json` (`9001–9035`)
  - `exam-file2-part2.json` (`9036–9070`)
  - `exam-slide-1.json` .. `exam-slide-7.json` (`9101–9120` .. `9701–9720`)
- Mỗi worker chỉ sửa **duy nhất 1 tệp JSON** và tự kiểm định bằng:
  `npx tsx scripts/validate-exam-questions.ts --file=src/data/exam-questions/<file>.json`
- Coordinator / `verifier` gộp tất định bằng `npm run merge:exam` → `src/data/exam-questions.json`.
- **Vùng CẤM chạm tuyệt đối:** `src/data/questions.json`, `src/data/topics.ts`, `src/utils/storage.ts`, `src/data/slide-questions.json`, `src/data/slide-questions/*.json`, `src/utils/slide-storage.ts`.

---

## 2. Sơ đồ luồng triển khai 4 Wave

```mermaid
flowchart LR
    W0["Wave 0 (Tuần tự)<br/>Storage + Split/Merge + Validator<br/>Header Tab 3 + ExamPracticePage + App"]
    subgraph W1["Wave 1 (Song song 5 workers)"]
        F1["exam-file2-a<br/>9001..9035 (35)"]
        F2["exam-file2-b<br/>9036..9070 (35)"]
        E1["exam-slide-1<br/>9101..9120 (20)"]
        E2["exam-slide-2<br/>9201..9220 (20)"]
        E3["exam-slide-3<br/>9301..9320 (20)"]
    end
    G1["Gate 1 (verifier)<br/>merge:exam + 5 lệnh check"]
    subgraph W2["Wave 2 (Song song 4 workers)"]
        E4["exam-slide-4<br/>9401..9420 (20)"]
        E5["exam-slide-5<br/>9501..9520 (20)"]
        E6["exam-slide-6<br/>9601..9620 (20)"]
        E7["exam-slide-7<br/>9701..9720 (20)"]
    end
    G2["Gate 2 (verifier)<br/>merge:exam + 5 lệnh check"]
    W3["Wave 3 (closer)<br/>tests/exam.test.ts (210 câu)<br/>Cập nhật docs & 5 cổng cuối"]

    W0 --> F1 & F2 & E1 & E2 & E3
    F1 & F2 & E1 & E2 & E3 --> G1
    G1 --> E4 & E5 & E6 & E7
    E4 & E5 & E6 & E7 --> G2
    G2 --> W3
```

---

## 3. Chi tiết từng Wave

### Wave 0 — Hạ tầng dữ liệu, Validator & Giao diện Tab 3 (Coordinator, tuần tự)
1. **`src/utils/exam-storage.ts`:** Tạo kho tiến độ độc lập dùng key `'anm_exam_style_progress_v1'` (tái sử dụng `UserProgressStore` schema giống `slide-storage.ts`).
2. **Tạo 9 tệp rỗng `[]` trong `src/data/exam-questions/`** và `src/data/exam-questions.json` (`[]`).
3. **`scripts/merge-exam-questions.ts`:** Gộp 9 tệp theo thứ tự cố định → `src/data/exam-questions.json`, sắp xếp theo `id` tăng dần.
4. **`scripts/validate-exam-questions.ts`:** Hỗ trợ `--file=<path>` và `--allow-empty`; kiểm tra chặt dải ID, `topicId`, `options`, `correctOptionId`, `originalAnswer`, `distractorRationale`, `explanation`, `sourceReferences`, `0` dấu `•`, `0` `(tr. X)` trong đề/options, `0` `academicNote` trên câu `verified`, cân bằng độ dài `<= 1.25×` & dài nhất `<= 35%`, và thống kê `A/B/C/D`.
5. **`package.json`:** Thêm `"merge:exam": "tsx scripts/merge-exam-questions.ts"` và `"validate:exam": "tsx scripts/validate-exam-questions.ts"`.
6. **UI Tab 3:**
   - `src/components/Header.tsx`: mở rộng `activeSpace: 'bank' | 'slides' | 'exam'`, thêm nút **`Luyện đề Thi thật`** (tông `amber`).
   - `src/pages/ExamPracticePage.tsx`: Hero + Telemetry riêng, nút tổng hợp `210` câu (Tuần tự / Ngẫu nhiên / Câu sai / Đã lưu), thẻ nổi bật `File_Cau_hoi_2 (70 câu)`, lưới 7 thẻ Slide (`20` câu/slide). Không có nút bấm giờ.
   - `src/App.tsx`: mở rộng `activeSessionSource: 'bank' | 'slides' | 'exam'`, `examProgressStore`, `handleStartExamPractice`, phân vùng `handleResetProgress`, cấu hình `ResultPage`.
7. **`tests/exam.test.ts`:** Test cơ bản cho cô lập `localStorage` (`exam-storage.ts` độc lập với `storage.ts` và `slide-storage.ts`).
8. **Cổng thoát Wave 0:** `merge:exam`, `validate`, `validate:slides -- --require-tier`, `validate:exam -- --allow-empty`, `test`, `build` đều exit `0`.

### Wave 1 — Song song 5 workers + `verifier` + `monitor`
- `exam-file2-a`: câu STT `1–35` của `File_Cau_hoi_2.docx` → `exam-file2-part1.json` (`9001–9035`)
- `exam-file2-b`: câu STT `36–70` của `File_Cau_hoi_2.docx` → `exam-file2-part2.json` (`9036–9070`)
- `exam-slide-1`: `20` câu mới từ `docs/slides/slide-1-tong-quan-attt.md` → `exam-slide-1.json` (`9101–9120`)
- `exam-slide-2`: `20` câu mới từ `docs/slides/slide-2-khai-quat-tan-cong-httt.md` → `exam-slide-2.json` (`9201–9220`)
- `exam-slide-3`: `20` câu mới từ `docs/slides/slide-3-phan-mem-ma-doc.md` → `exam-slide-3.json` (`9301–9320`)
- **Gate 1 (`verifier`):** rà soát 5 tệp (`130` câu), kiểm tra đối chiếu 100% đáp án `File_Cau_hoi_2.docx`, chạy `merge:exam` + `validate` + `validate:slides -- --require-tier` + `validate:exam` + `test` + `build`.

### Wave 2 — Song song 4 workers + `verifier`
- `exam-slide-4`: `20` câu mới từ `docs/slides/slide-4-social-engineering.md` → `exam-slide-4.json` (`9401–9420`)
- `exam-slide-5`: `20` câu mới từ `docs/slides/slide-5-mmt-bao-mat-mang.md` → `exam-slide-5.json` (`9501–9520`)
- `exam-slide-6`: `20` câu mới từ `docs/slides/slide-6-cac-he-mat-ma.md` → `exam-slide-6.json` (`9601–9620`)
- `exam-slide-7`: `20` câu mới từ `docs/slides/slide-7-quan-ly-va-chinh-sach.md` → `exam-slide-7.json` (`9701–9720`)
- **Gate 2 (`verifier`):** rà soát 4 tệp (`80` câu), gộp đủ **`210` câu**, chạy đủ 6 lệnh kiểm định exit `0`.

### Wave 3 — Nghiệm thu cuối & Tài liệu (`closer`)
- Cập nhật `tests/exam.test.ts` kiểm tra đủ `210` câu (`exam-file2: 70`, `exam-slide-1..7: 20/slide`, dải ID `9001–9720`, unique, đủ `distractorRationale`).
- Chạy đủ 5 cổng kiểm định cuối tại `Web_Ontap_ANM/`: `validate`, `validate:slides -- --require-tier`, `validate:exam`, `test`, `build`.
- Đồng bộ `docs/PROGRESS.md`, `docs/DATA_ACCESS.md`, `docs/FEATURE_MAP.md`.

---

## 4. Bảng phân công chi tiết 9 worker

| Worker | Tệp sở hữu (`src/data/exam-questions/`) | Nguồn đọc | Dải ID | `topicId` | Số câu |
|---|---|---|---|---|---:|
| `exam-file2-a` | `exam-file2-part1.json` | `File_Cau_hoi_2.docx` (STT `1–35`) | `9001–9035` | `exam-file2` | 35 |
| `exam-file2-b` | `exam-file2-part2.json` | `File_Cau_hoi_2.docx` (STT `36–70`) | `9036–9070` | `exam-file2` | 35 |
| `exam-slide-1` | `exam-slide-1.json` | `docs/slides/slide-1-tong-quan-attt.md` | `9101–9120` | `exam-slide-1` | 20 |
| `exam-slide-2` | `exam-slide-2.json` | `docs/slides/slide-2-khai-quat-tan-cong-httt.md` | `9201–9220` | `exam-slide-2` | 20 |
| `exam-slide-3` | `exam-slide-3.json` | `docs/slides/slide-3-phan-mem-ma-doc.md` | `9301–9320` | `exam-slide-3` | 20 |
| `exam-slide-4` | `exam-slide-4.json` | `docs/slides/slide-4-social-engineering.md` | `9401–9420` | `exam-slide-4` | 20 |
| `exam-slide-5` | `exam-slide-5.json` | `docs/slides/slide-5-mmt-bao-mat-mang.md` | `9501–9520` | `exam-slide-5` | 20 |
| `exam-slide-6` | `exam-slide-6.json` | `docs/slides/slide-6-cac-he-mat-ma.md` | `9601–9620` | `exam-slide-6` | 20 |
| `exam-slide-7` | `exam-slide-7.json` | `docs/slides/slide-7-quan-ly-va-chinh-sach.md` | `9701–9720` | `exam-slide-7` | 20 |

---

## 5. Quy chuẩn `conceptId` thống nhất cho `ResultPage`

Mỗi câu hỏi gắn một trong 7 `conceptId` chuẩn sau (để biểu đồ năng lực `ResultPage` chỉ ra đúng dạng câu hay sai):
- `exam-definition` — `Định nghĩa & Viết tắt`
- `exam-numbers` — `Con số, Cổng & Mốc quy định`
- `exam-enumeration` — `Phân loại & Liệt kê`
- `exam-negative` — `Câu hỏi phủ định (SAI / KHÔNG)`
- `exam-comparison` — `So sánh trực diện`
- `exam-calculation` — `Bài tập & Suy luận ngắn`
- `exam-scenario` — `Tình huống thực tế`
