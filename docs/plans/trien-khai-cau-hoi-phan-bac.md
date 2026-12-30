# Kế hoạch triển khai song song (Multi-Agent) — Câu hỏi trắc nghiệm phân bậc (`Web_Ontap_ANM`)

**Ngày lập:** 2026-12-30  
**Trạng thái:** Sẵn sàng thực thi  
**Tài liệu gốc:**
- Ý định cốt lõi: [chien-luoc-cau-hoi-trac-nghiem.md](../intent/chien-luoc-cau-hoi-trac-nghiem.md)
- Đặc tả đã chốt: [chien-luoc-cau-hoi-trac-nghiem.md](../specs/chien-luoc-cau-hoi-trac-nghiem.md)
- Checklist Pha 2: [phase2-checklist.md](../../../.agents/skills/anm-slide-authoring/references/phase2-checklist.md)

---

## 1. Nguyên tắc kiến trúc chống xung đột (Zero-Conflict File Ownership)

### 1.1. Nút thắt & Giải pháp
- **Nút thắt:** `src/data/slide-questions.json` là một tệp JSON đơn; nếu nhiều subagent cùng đọc-sửa-ghi đồng thời, kết quả sẽ ghi đè lên nhau.
- **Giải pháp tách nguồn + gộp tất định:**
  1. Tách `src/data/slide-questions.json` thành **8 tệp độc lập** trong `src/data/slide-questions/`:
     - `slide-1.json` .. `slide-7.json` (mỗi slide 1 tệp)
     - `cross-slide.json` (bộ câu hỏi liên kết chéo `tier: 4`, ban đầu `[]`)
  2. Thêm script gộp `scripts/merge-slide-questions.ts` (`npm run merge:slides`): đọc 8 tệp theo thứ tự cố định (`slide-1` → `slide-7` → `cross-slide`), sắp xếp theo `id` tăng dần trong từng tệp và xuất ra `src/data/slide-questions.json`.
  3. Nâng cấp `scripts/validate-slide-questions.ts` hỗ trợ cờ **`--file=src/data/slide-questions/slide-N.json`** (và `--require-tier` cho bước nghiệm thu cuối) để từng subagent **tự kiểm định độc lập** mà không cần đụng tới tệp gộp chung.

### 1.2. Phân quyền sở hữu tệp

| Vai trò | Tệp ĐƯỢC phép sửa / tạo | Tệp CẤM chạm |
|---|---|---|
| **Coordinator** (Agent chính) | `src/types/quiz.ts`, `src/App.tsx`, `src/pages/SlideStudyPage.tsx`, `src/components/QuestionCard.tsx`, `scripts/merge-slide-questions.ts`, `scripts/validate-slide-questions.ts`, `package.json`, `tests/slides.test.ts`, `src/data/slide-questions.json` (chỉ qua `merge:slides`), `docs/PROGRESS.md`, `docs/DATA_ACCESS.md`, `docs/FEATURE_MAP.md`, `docs/intent/on-tap-theo-slide.md` | `src/data/questions.json`, `src/data/topics.ts`, `src/utils/storage.ts`, key `'anm_quiz_user_progress_v1'` |
| **Subagent `slide-N`** (`N = 1..7`) | **Duy nhất** `src/data/slide-questions/slide-N.json` | Mọi tệp code `.ts/.tsx`, `slide-questions.json`, tệp của slide khác, `PROGRESS.md`, `questions.json` |
| **Subagent `cross-slide`** | **Duy nhất** `src/data/slide-questions/cross-slide.json` *(hoặc tệp nháp riêng nếu chia 2 cụm — xem Wave 3)* | Mọi tệp code `.ts/.tsx`, `slide-questions.json`, `slide-1..7.json`, `PROGRESS.md`, `questions.json` |

---

## 2. Sơ đồ luồng triển khai 5 Wave

```mermaid
flowchart LR
    W0["Wave 0 (Tuần tự)<br/>Schema + Split/Merge<br/>Validator + UI chọn bậc"]
    subgraph W1["Wave 1 (Song song 4 Subagents)"]
        S1["slide-1<br/>1001..1999"]
        S2["slide-2<br/>2001..2999"]
        S3["slide-3<br/>3001..3999"]
        S4["slide-4<br/>4001..4999"]
    end
    M1["Coordinator Gate 1<br/>merge:slides + 4 cổng test"]
    subgraph W2["Wave 2 (Song song 3 Subagents)"]
        S5["slide-5<br/>5001..5999"]
        S6["slide-6<br/>6001..6999"]
        S7["slide-7<br/>7001..7999"]
    end
    M2["Coordinator Gate 2<br/>merge:slides + 4 cổng test"]
    W3["Wave 3 (1 Subagent)<br/>cross-slide<br/>8001..8028 (tier 4)"]
    W4["Wave 4 (Coordinator)<br/>--require-tier + test/build<br/>Cập nhật docs & PROGRESS"]

    W0 --> S1 & S2 & S3 & S4
    S1 & S2 & S3 & S4 --> M1
    M1 --> S5 & S6 & S7
    S5 & S6 & S7 --> M2
    M2 --> W3
    W3 --> W4
```

### Chi tiết từng Wave

#### Wave 0 — Hạ tầng Schema, Split/Merge, Validator & UI (Coordinator, tuần tự)
1. **`src/types/quiz.ts`:**
   - Thêm `export type QuestionTier = 1 | 2 | 3 | 4;`.
   - Thêm 4 trường **optional** vào `Question`: `tier?`, `sectionId?`, `sequenceOrder?`, `relatedSlideIds?`.
   - Thêm `tier?: QuestionTier;` vào `QuizSessionState` để `onRestartSameMode` giữ nguyên đúng bậc đang ôn.
2. **Tách dữ liệu & script gộp:**
   - Tạo `src/data/slide-questions/slide-1.json` .. `slide-7.json` từ `src/data/slide-questions.json` hiện tại (giữ nguyên 100% nội dung và ID `1001–7024`) và `cross-slide.json` (`[]`).
   - Tạo `scripts/merge-slide-questions.ts` và thêm script `"merge:slides": "tsx scripts/merge-slide-questions.ts"` trong `package.json`.
3. **Nâng cấp `scripts/validate-slide-questions.ts`:**
   - Hỗ trợ cờ `--file=<path>` (kiểm tra độc lập 1 tệp JSON) và `--require-tier` (mặc định cảnh báo ở Wave 0–2, bật bắt buộc ở Wave 4).
   - Chấp nhận `topicId: 'cross-slide'` ở dải `8001–8999`; ràng buộc `slide-N` đúng dải `[N*1000+1, N*1000+999]`.
   - Kiểm tra chặt khi câu đã có `tier`:
     - `tier === 1`: bắt buộc có `sectionId` (phải tồn tại trong `SLIDES`) và `sequenceOrder` là số nguyên dương không trùng trong cùng `topicId`.
     - `tier === 4`: bắt buộc `topicId === 'cross-slide'`, có `relatedSlideIds` chứa `>= 2` slide hợp lệ không trùng.
     - `tier` `1..3`: không được dùng `topicId === 'cross-slide'`.
   - In bảng thống kê phân bố `slideId × tier (1/2/3/4)` và cảnh báo các câu `single_choice` có đáp án đúng dài `> 1.25×` trung bình 3 phương án sai hoặc tỷ lệ đáp án đúng dài nhất `> 35%`.
4. **Nâng cấp giao diện Web:**
   - `src/App.tsx`: mở rộng `handleStartSlideQuiz(mode, slideId?, tier?)` theo đúng quy tắc xáo trộn từng bậc trong Spec (`tier: 1` sort theo `sequenceOrder`, không trộn câu & đáp án; `tier: 2` trộn đáp án; `tier: 3 & 4` trộn cả câu lẫn đáp án); cập nhật `slideSessionTitle`, `slideResultBreakdown` (cho `cross-slide` nhóm theo `conceptId`) và `onRestartSameMode` giữ nguyên `tier`.
   - `src/pages/SlideStudyPage.tsx`:
     - **Tab 2 (`Trắc nghiệm bài này`):** thêm 3 thẻ Bậc tự do chọn (`Bậc 1 / Bậc 2 / Bậc 3`) kèm thanh tiến độ riêng và nhãn chế độ xáo trộn; giữ thanh hành động tổng hợp (`Làm tuần tự cả 3 bậc` / `Luyện ngẫu nhiên cả bài` / `Ôn câu sai bài này`).
     - **Overview 7 Slide:** thêm khối nổi bật **"Thi tổng hợp — Liên kết chéo 7 Slide (Bậc 4)"** (hiện trạng thái chờ sẵn nếu `tier: 4` chưa có câu) và nút **"Săn bẫy toàn môn (Bậc 3)"**.
   - `src/components/QuestionCard.tsx`: thêm badge nhỏ hiển thị bậc (`Bậc 1 • Khái niệm`, `Bậc 2 • Phân biệt`, `Bậc 3 • Săn bẫy`, `Bậc 4 • Liên kết chéo` + chip các slide liên kết); tự động ẩn khi `question.tier` không tồn tại (70 câu cũ không đổi).
5. **Kiểm thử & Cổng thoát Wave 0:**
   - Thêm unit test cơ bản cho lọc/sắp xếp `tier: 1..4` trong `tests/slides.test.ts`.
   - Chạy `npm run merge:slides`, `npm run validate`, `npm run validate:slides`, `npm test`, `npm run build` — tất cả phải exit `0`.

#### Wave 1 — Song song 4 Subagents (`slide-1` .. `slide-4`)
- Khởi chạy đồng thời 4 subagent bằng `invoke_subagent` (Workspace: `inherit` vì mỗi subagent sở hữu tệp JSON riêng, không chạm nhau).
- Sau khi cả 4 hoàn tất → **Coordinator Gate 1:** chạy `npm run merge:slides`, `npm run validate`, `npm run validate:slides`, `npm test`, `npm run build`; rà bảng phân bố `tier` và tỷ lệ cân bằng độ dài từng slide; yêu cầu chỉnh sửa nếu có slide lệch chuẩn trước khi sang Wave 2.

#### Wave 2 — Song song 3 Subagents (`slide-5` .. `slide-7`)
- Khởi chạy đồng thời 3 subagent bằng `invoke_subagent`.
- Sau khi cả 3 hoàn tất → **Coordinator Gate 2:** lặp lại quy trình merge + 4 cổng kiểm thử + rà chất lượng.

#### Wave 3 — Bộ câu hỏi Liên kết chéo 7 Slide (`cross-slide`, `tier: 4`)
- Khởi chạy **1 Subagent chuyên trách** (ưu tiên 1 subagent để giữ tính đa dạng, tránh trùng kịch bản và dễ cân bằng tần suất xuất hiện của cả 7 slide) biên soạn `20–28` câu (`8001–8028`) ghi vào `src/data/slide-questions/cross-slide.json`.
- **Ma trận 6 tuyến liên kết chéo gợi ý** (mỗi tuyến `3–5` câu, đảm bảo mỗi slide xuất hiện tối thiểu `5–6` lần):
  1. **Chuỗi tấn công nhân sự → Mã độc → Phòng vệ mạng:** `slide-4` × `slide-3` × `slide-5`
  2. **Mô hình CIA / Rủi ro → Quản trị ISO 27001 & Pháp luật:** `slide-1` × `slide-7` (kèm `slide-4` nếu có *insider/chính sách*)
  3. **Mật mã cổ điển / Stream / DES → Giao thức mạng PGP / SSL / IPsec / Wi-Fi:** `slide-6` × `slide-5`
  4. **Tấn công hạ tầng / Spoofing / Phishing → Firewall / IDS / DMZ & Ứng phó sự cố:** `slide-2` × `slide-5` × `slide-3`
  5. **Bảo mật OT (`DCS / SCADA`) ↔ Malware & Phòng vệ nhiều lớp:** `slide-1` × `slide-2` × `slide-3`
  6. **Định danh / Xác thực (`ap1.0–ap5.0`) ↔ Chữ ký số / KDC-CA & `2FA`:** `slide-5` × `slide-6` × `slide-4`

#### Wave 4 — Nghiệm thu cuối & Đóng gói (Coordinator)
1. Chạy `npm run merge:slides`.
2. Chạy `npm run validate:slides -- --require-tier` để đảm bảo **100% câu hỏi** đều có `tier` hợp lệ, không còn thiếu `sectionId`/`sequenceOrder`/`relatedSlideIds`.
3. Cập nhật `tests/slides.test.ts` (assert tổng câu mỗi slide trong khung mục tiêu, kiểm tra đủ 3 bậc ở `slide-1..7`, đủ `20–28` câu `tier: 4` và mỗi slide xuất hiện `>= 5` lần trong `relatedSlideIds`).
4. Chạy trọn 4 cổng kiểm thử bắt buộc tại `Web_Ontap_ANM/`:
   - `npm run validate` (`70/70`, 0 lỗi, 0 cảnh báo)
   - `npm run validate:slides -- --require-tier` (0 lỗi)
   - `npm test` (all pass)
   - `npm run build` (exit `0`)
5. Cập nhật `docs/PROGRESS.md`, `docs/DATA_ACCESS.md`, `docs/FEATURE_MAP.md` và `docs/intent/on-tap-theo-slide.md`.

---

## 3. Bảng thông số giao việc cho 7 Subagents Slide

| Slide | Tệp lý thuyết đầu vào (`docs/slides/`) | Tệp JSON sở hữu (`src/data/slide-questions/`) | Câu cũ giữ nguyên ID | ID câu mới bắt đầu | `sectionId` hợp lệ | Mục tiêu B1 / B2 / B3 (Tổng) |
|---|---|---|---|---|---|---|
| `slide-1` | `slide-1-tong-quan-attt.md` | `slide-1.json` | `1001–1022` (22 câu) | `1023+` | `b1-s1`, `b1-s2`, `b1-s3`, `b1-s4`, `b1-s5a`, `b1-s5b` | `14–16` / `10–12` / `10–12` (**`36–40`**) |
| `slide-2` | `slide-2-khai-quat-tan-cong-httt.md` | `slide-2.json` | `2001–2024` (24 câu) | `2025+` | `b2-s1` .. `b2-s8` | `15–17` / `11–13` / `11–13` (**`38–42`**) |
| `slide-3` | `slide-3-phan-mem-ma-doc.md` | `slide-3.json` | `3001–3024` (24 câu) | `3025+` | `b3-s1` .. `b3-s8` | `15–17` / `11–13` / `11–13` (**`38–42`**) |
| `slide-4` | `slide-4-social-engineering.md` | `slide-4.json` | `4001–4024` (24 câu) | `4025+` | `b4-s1` .. `b4-s9` | `15–18` / `11–13` / `11–13` (**`38–44`**) |
| `slide-5` | `slide-5-mmt-bao-mat-mang.md` | `slide-5.json` | `5001–5024` (24 câu) | `5025+` | `b5-s1` .. `b5-s10` | `16–18` / `12–14` / `12–14` (**`42–46`**) |
| `slide-6` | `slide-6-cac-he-mat-ma.md` | `slide-6.json` | `6001–6024` (24 câu) | `6025+` | `b6-s1` .. `b6-s11` | `16–18` / `12–14` / `12–14` (**`42–46`**) |
| `slide-7` | `slide-7-quan-ly-va-chinh-sach.md` | `slide-7.json` | `7001–7024` (24 câu) | `7025+` | `b7-s1` .. `b7-s9` | `15–18` / `11–13` / `11–13` (**`38–44`**) |

*Ghi chú quy đổi ký hiệu:* `b1-s5a` và `b1-s5b` là 2 section riêng của Mục 1.5 ở `slide-1` (không có `b1-s5` hay `b1-s6`).

---

## 4. Quy trình chuẩn bên trong mỗi Subagent (6 bước)

1. **Đọc đúng nguồn (tiết kiệm token, KHÔNG đọc lại PDF):**
   - `Web_Ontap_ANM/docs/specs/chien-luoc-cau-hoi-trac-nghiem.md`
   - `Web_Ontap_ANM/docs/slides/slide-N-<slug>.md` (nguồn sự thật duy nhất của bài)
   - `Web_Ontap_ANM/src/data/slide-questions/slide-N.json` (bộ câu cũ cần tái phân loại)
2. **Kiểm kê `sectionId` và độ phủ hiện tại:** Lập bản đồ nhanh từng `sectionId` (`bN-s1..`) → các khái niệm cốt lõi, cặp dễ nhầm và bẫy thi 2 tầng.
3. **Phân loại lại 22–24 câu cũ (GIỮ NGUYÊN `id`):** Gán `tier: 1 | 2 | 3` phù hợp bản chất từng câu; chỉnh nhẹ diễn đạt nếu câu cũ chưa khớp hẳn rubric của bậc đó (không xóa câu tốt, không đổi ID).
4. **Biên soạn mở rộng vào dải ID mới (`N*1000 + next`):**
   - **Bậc 1 (`tier: 1`):** Hỏi thẳng gọn nhẹ kiểu flashcard (10–25 từ, 1 câu = 1 mảnh kiến thức), phủ đều mọi `sectionId`, đánh `sequenceOrder: 1, 2, 3, ...` liên tục bám đúng mạch bài (kể cả câu cũ được xếp vào Bậc 1).
   - **Bậc 2 (`tier: 2`):** Tình huống đối chiếu ngắn tách ranh giới cặp dễ nhầm; 100% distractor là khái niệm họ hàng gần; `distractorRationale` nêu rõ tiêu chí loại trừ.
   - **Bậc 3 (`tier: 3`):** Tình huống thực chiến, câu phủ định, tính nhanh/suy luận và bẫy 2 tầng (`academic_caution` + `academicNote` *Slide ghi gì* vs *Bản chất chuẩn*).
   - Giữ cân bằng vị trí đáp án `A/B/C/D` trong từng bậc, không dấu `•`, không `(tr. X)` trong đề/phương án, không vượt `1.25×` độ dài trung bình 3 phương án sai.
5. **Tự kiểm định độc lập:** Chạy tại `Web_Ontap_ANM/`:
   ```powershell
   npx tsx scripts/validate-slide-questions.ts --file=src/data/slide-questions/slide-N.json --require-tier
   ```
   Sửa hết lỗi và cảnh báo độ dài `> 1.25×` / tỷ lệ dài nhất `> 35%` trước khi báo cáo.
6. **Báo cáo ngắn gọn về Coordinator:** Số câu tổng (cũ + mới), phân bố `Bậc 1 / 2 / 3`, tỷ lệ `single_choice / boolean`, số câu `academic_caution`, tỷ lệ đáp án đúng dài nhất, và xác nhận validator exit `0`.

---

## 5. Mẫu Prompt giao việc sẵn dùng (Copy-ready)

### 5.1. Mẫu Prompt cho Subagent `slide-N`
```text
Vai trò: Biên soạn câu hỏi trắc nghiệm phân bậc cho {SLIDE_ID} ({SHORT_TITLE}).

PHẠM VI SỞ HỮU (CẤM SỬA TỆP KHÁC):
- CHỈ sửa tệp: Web_Ontap_ANM/src/data/slide-questions/{SLIDE_ID}.json
- KHÔNG chạm vào src/data/slide-questions.json, src/data/questions.json, src/data/slides.ts, code .ts/.tsx, docs/PROGRESS.md hay tệp của slide khác.
- KHÔNG đọc lại PDF gốc (dùng docs/slides/ làm nguồn sự thật duy nhất).

TÀI LIỆU CẦN ĐỌC:
1. Web_Ontap_ANM/docs/specs/chien-luoc-cau-hoi-trac-nghiem.md
2. Web_Ontap_ANM/docs/slides/{MD_FILENAME}
3. Web_Ontap_ANM/src/data/slide-questions/{SLIDE_ID}.json

NHIỆM VỤ:
- Giữ nguyên ID của toàn bộ câu cũ ({OLD_ID_RANGE}), gán tier (1/2/3) và tinh chỉnh nhẹ nếu cần.
- Bổ sung câu mới từ ID {NEXT_ID} trở đi (trong dải {FULL_ID_RANGE}) để đạt mục tiêu:
  - Bậc 1 (tier: 1): {TARGET_B1} câu — flashcard 10–25 từ, phủ đều {SECTION_IDS}, có sectionId + sequenceOrder duy nhất 1..k bám sát mạch bài.
  - Bậc 2 (tier: 2): {TARGET_B2} câu — tình huống đối chiếu cặp dễ nhầm, 100% distractor là khái niệm họ hàng gần.
  - Bậc 3 (tier: 3): {TARGET_B3} câu — thực chiến, suy luận/phủ định, bẫy 2 tầng (reviewStatus: "academic_caution" + academicNote).
  - Tổng cộng: {TARGET_TOTAL} câu.
- Quy chuẩn bất biến: không dấu `•`, không `(tr. X)` trong đề/options, mọi phương án sai có distractorRationale, cân bằng A/B/C/D trong từng bậc, đáp án đúng không dài quá 1.25× TB 3 phương án sai (tỷ lệ đáp án đúng dài nhất <= 35%).

KIỂM ĐỊNH BẮT BUỘC:
Chạy tại Web_Ontap_ANM/:
npx tsx scripts/validate-slide-questions.ts --file=src/data/slide-questions/{SLIDE_ID}.json --require-tier
Sửa cho đến khi 0 lỗi và xử lý các cảnh báo độ dài bất thường.

ĐẦU RA BÁO CÁO:
Chỉ trả về bản tóm tắt ngắn: tổng số câu, phân bố Bậc 1/2/3, phân bố single_choice/boolean, số câu academic_caution, phân bố A/B/C/D, tỷ lệ đáp án đúng dài nhất, và kết quả validator.
```

### 5.2. Mẫu Prompt cho Subagent `cross-slide` (Wave 3)
```text
Vai trò: Biên soạn bộ câu hỏi Thi tổng hợp — Liên kết chéo 7 Slide (tier: 4).

PHẠM VI SỞ HỮU (CẤM SỬA TỆP KHÁC):
- CHỈ ghi vào tệp: Web_Ontap_ANM/src/data/slide-questions/cross-slide.json
- KHÔNG chạm vào slide-1..7.json, slide-questions.json, questions.json hay bất kỳ tệp code/docs nào.

TÀI LIỆU CẦN ĐỌC:
1. Web_Ontap_ANM/docs/specs/chien-luoc-cau-hoi-trac-nghiem.md
2. Web_Ontap_ANM/docs/plans/trien-khai-cau-hoi-phan-bac.md (Mục Wave 3 — 6 tuyến liên kết)
3. Các tệp docs/slides/slide-1..7-*.md (chỉ tra cứu mục cần thiết để trích dẫn chính xác `tr. X` và tên PDF)

NHIỆM VỤ:
- Biên soạn 24–28 câu (ID 8001..8028), `topicId: "cross-slide"`, `topicName: "Thi tổng hợp — Liên kết chéo 7 Slide"`, `tier: 4`.
- Mỗi câu bắt buộc có `relatedSlideIds` chứa 2–3 slide hợp lệ không trùng (mỗi slide từ slide-1 đến slide-7 phải xuất hiện >= 5 lần toàn bộ).
- Phủ đủ 6 tuyến liên kết chéo trong kế hoạch; chủ yếu `single_choice` (90–100%).
- `explanation.correctRationale` phải chỉ rõ từng mắt xích thuộc slide nào; `sourceReferences` liệt kê đủ các PDF liên quan.
- Giữ trọn quy chuẩn chống lộ đáp án (<= 1.25×, dài nhất <= 35%, cân bằng A/B/C/D, không dấu `•`, không `(tr. X)` trong đề/options).

KIỂM ĐỊNH BẮT BUỘC:
Chạy tại Web_Ontap_ANM/:
npx tsx scripts/validate-slide-questions.ts --file=src/data/slide-questions/cross-slide.json --require-tier

ĐẦU RA BÁO CÁO:
Báo cáo tổng số câu, bảng tần suất xuất hiện của slide-1..7 trong relatedSlideIds, phân bố 6 tuyến liên kết, tỷ lệ đáp án đúng dài nhất, và kết quả validator.
```

---

## 6. Cơ chế kiểm soát chất lượng & Xử lý lỗi của Coordinator

| Tình huống phát hiện ở Gate 1 / Gate 2 / Wave 3 | Cách xử lý chuẩn |
|---|---|
| Validator báo lỗi `sequenceOrder` trùng / thiếu `sectionId` | Gửi `send_message` trả lại đúng subagent sở hữu tệp `slide-N.json` để sửa rồi chạy lại validator độc lập |
| `single_choice` có đáp án đúng dài `> 1.25×` hoặc tỷ lệ dài nhất `> 35%` | Yêu cầu chính subagent đó viết lại phương án nhiễu song song cấu trúc (trừ câu tên riêng 1 từ) |
| Bậc 1 bị sót mục lý thuyết quan trọng trong `docs/slides/slide-N-*.md` | Coordinator chỉ rõ `sectionId` bị thiếu để subagent bổ sung `1–2` câu flashcard và đánh lại `sequenceOrder` |
| Subagent vô tình sửa nhầm tệp ngoài phạm vi | Hoàn tác tệp ngoài phạm vi (`git checkout -- <file>`) ngay ở Coordinator Gate |
| Tần suất xuất hiện 1 slide trong `cross-slide.json` `< 5` lần | Yêu cầu subagent `cross-slide` bổ sung hoặc điều chỉnh kịch bản tuyến liên kết liên quan |
