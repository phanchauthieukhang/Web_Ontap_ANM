# Đặc tả chi tiết (Spec) — Chiến lược câu hỏi trắc nghiệm phân bậc (`Web_Ontap_ANM`)

**Ngày lập:** 2026-12-30  
**Trạng thái:** Đã chốt (2026-12-30)  
**Tài liệu gốc:** [Ý định cốt lõi](../intent/chien-luoc-cau-hoi-trac-nghiem.md)

---

## 1. Tổng quan & Phạm vi

### 1.1. Mục tiêu kép
Chuyển đổi phân khu **Ôn tập theo 7 Slide** từ ngân hàng câu hỏi phẳng (`166` câu) sang mô hình **4 bậc học tập (`tier: 1 | 2 | 3 | 4`)** đáp ứng đồng thời hai trạng thái của người học:
1. **Mới đọc lướt / quên lý thuyết:** Vào **Bậc 1** làm chuỗi câu flashcard gọn nhẹ bám sát mạch bài để *vừa làm vừa vỡ ra bản chất*, sau đó tiến lên **Bậc 2** (phân biệt cặp dễ nhầm).
2. **Đã nắm bài:** Tự do nhảy thẳng vào **Bậc 3** (kiểm tra & săn bẫy từng bài) hoặc **Bậc 4** (thi tổng hợp liên kết chéo xuyên suốt 7 slide).

### 1.2. Ranh giới ngoài phạm vi (Out of Scope)
- **Bảo toàn tuyệt đối** ngân hàng 70 câu cũ (`src/data/questions.json`, `src/data/topics.ts`, `src/utils/storage.ts`, key `'anm_quiz_user_progress_v1'`).
- **Không khóa cứng** tiến trình theo kiểu game (người học được tự do chọn bất kỳ bậc nào).
- **Không thêm** gamification (XP, huy hiệu, streak), thuật toán lặp lại ngắt quãng kiểu Anki, backend/đăng nhập hoặc câu hỏi tự luận.

---

## 2. Rubric & Tiêu chuẩn biên soạn 4 Bậc (`tier: 1 | 2 | 3 | 4`)

### 2.1. Bảng so sánh nhanh 4 Bậc

| Thuộc tính | Bậc 1 (`tier: 1`) — Hiểu khái niệm | Bậc 2 (`tier: 2`) — Phân biệt | Bậc 3 (`tier: 3`) — Kiểm tra & Săn bẫy | Bậc 4 (`tier: 4`) — Liên kết chéo 7 Slide |
|---|---|---|---|---|
| **Phạm vi (`topicId`)** | `slide-1` .. `slide-7` | `slide-1` .. `slide-7` | `slide-1` .. `slide-7` | `cross-slide` |
| **Hình thức đề bài** | Hỏi thẳng gọn nhẹ kiểu flashcard (10–25 từ, 1 mảnh kiến thức) | Tình huống đối chiếu ngắn (2–3 câu) tách ranh giới cặp dễ nhầm | Tình huống thực chiến, câu phủ định, suy luận/tính nhanh, bẫy 2 tầng | Kịch bản tổng hợp kết nối tối thiểu 2–3 slide khác nhau |
| **Thứ tự câu hỏi** | **Cố định** theo `sequenceOrder` bám sát `sections[]` (không xáo trộn) | Giữ nhóm hoặc xáo trộn nhẹ theo chế độ phiên | **Mặc định xáo trộn** | **Mặc định xáo trộn** |
| **Xáo trộn đáp án** | Không xáo trộn (nếu giữ mạch cố định) hoặc trộn nhẹ khi ôn lại *(mặc định: **không xáo trộn** khi chạy Bậc 1)* | **Có trộn** (trừ `boolean`) | **Có trộn** (trừ `boolean`) | **Có trộn** (trừ `boolean`) |
| **Dạng câu ưu tiên** | Chủ yếu `single_choice`, xen `boolean` sắc nét (~15–20%) | `single_choice` (~80–85%), `boolean` (~15–20%) | `single_choice` (~75–80%), `boolean` (~20–25%) | Chủ yếu `single_choice` (90–100%) |
| **Yêu cầu giải thích** | `correctRationale` giải thích bản chất + `tr. X`; `keyTakeaway` 1 dòng; `distractorRationale` chỉ rõ phương án sai là khái niệm nào | `distractorRationale` nêu rõ tiêu chí loại trừ giữa các cặp dễ nhầm | Với câu lệch chuẩn/mơ hồ: bắt buộc `reviewStatus: "academic_caution"` + `academicNote` 2 tầng (*Slide ghi gì* vs *Bản chất chuẩn*) | `correctRationale` chỉ rõ từng mắt xích thuộc slide nào; `sourceReferences` liệt kê đủ các PDF liên quan |
| **Thời điểm xem giải thích** | Hiện ngay sau mỗi câu chọn đáp án | Hiện ngay sau mỗi câu chọn đáp án | Hiện ngay sau mỗi câu chọn đáp án | Hiện ngay sau mỗi câu chọn đáp án |

### 2.2. Quy chuẩn chất lượng bất biến cho cả 4 bậc
- **1 câu = 1 trọng tâm:** Diễn đạt tự nhiên như đề thi thật; không hỏi gộp 2–3 ý rồi nhồi dấu `•`; không chèn `(tr. X)` hay chú thích lỗi dịch vào thân câu hỏi hoặc `options[].text` (đưa hết vào `sourceReferences`, `explanation` và `academicNote`).
- **Cân bằng độ dài & cấu trúc:** 4 phương án `A–D` phải song song cấu trúc ngữ pháp; đáp án đúng **không dài quá `1.25×` độ dài trung bình 3 phương án sai**, tỷ lệ đáp án đúng dài nhất mỗi slide `<= 35%` (trừ câu tên riêng 1 từ như `Plan/Do/Check/Act`); không mở ngoặc giải thích riêng chỉ ở đáp án đúng.
- **Cân bằng vị trí đáp án:** Phân bố đều `A / B / C / D` trong mỗi bậc đối với `single_choice`, và cân bằng `Đúng / Sai` với `boolean`.
- **Chất lượng phương án nhiễu:** 100% đáp án sai phải dùng khái niệm thật cùng bài (hoặc cùng cụm liên kết ở Bậc 4) và **bắt buộc** có `distractorRationale`.
- **Chuẩn 2 tầng:** Mọi câu đụng điểm slide mơ hồ / gộp khác hệ quy chiếu / lệch chuẩn quốc tế giữ nguyên chuẩn `reviewStatus: "academic_caution"` và `academicNote` đối chiếu rõ *Slide ghi gì* và *Bản chất chuẩn*.

---

## 3. Khung quy mô câu hỏi & Chiến lược tái sử dụng 166 câu hiện có

### 3.1. Mục tiêu quy mô toàn hệ thống

| Phân nhóm | Bậc 1 (Flashcard) | Bậc 2 (Phân biệt) | Bậc 3 (Kiểm tra & Săn bẫy) | Tổng mục tiêu |
|---|---:|---:|---:|---:|
| **Mỗi slide (`slide-1..7`)** | `14–18` câu (phủ đều các mục `sections[]`) | `10–14` câu (phủ các cặp dễ nhầm) | `10–14` câu (phủ `examTraps[]` + bẫy 2 tầng) | **`36–46` câu / slide** |
| **Toàn bộ 7 slide (ước tính)** | `98–126` câu | `70–98` câu | `70–98` câu | **`252–322` câu** |
| **Liên kết chéo (`cross-slide`, `tier: 4`)** | — | — | — | **`20–28` câu** *(mỗi slide xuất hiện ≥ 5–6 lần)* |

*Lưu ý:* Với bài dài/dày đặc (như `slide-5` 10 mục, `slide-6` 11 mục), ưu tiên chạm cận trên (`42–46` câu); với bài ngắn hơn (`slide-1` 6 mục), có thể nằm quanh cận dưới (`36–40` câu).

### 3.2. Chiến lược tái sử dụng & Bảo toàn tiến độ người dùng
- **Giữ nguyên ID** của toàn bộ `166` câu hiện có (`1001–1022`, `2001–2024`, `3001–3024`, `4001–4024`, `5001–5024`, `6001–6024`, `7001–7024`) để không làm mất lịch sử làm bài đã lưu trong `localStorage`.
- **Phân loại lại & tinh chỉnh:** Rà soát từng câu cũ để gán đúng `tier` (phần lớn rơi vào **Bậc 2** và **Bậc 3**, một phần nhỏ là **Bậc 1**), chỉnh nhẹ nếu câu chưa khớp rubric của bậc đó.
- **Đánh số câu mới:** Nối tiếp vào dải ID còn trống của từng slide:
  - `slide-1`: `1023+` (trong dải `1001–1999`)
  - `slide-2`: `2025+` (trong dải `2001–2999`)
  - `slide-3`: `3025+` (trong dải `3001–3999`)
  - `slide-4`: `4025+` (trong dải `4001–4999`)
  - `slide-5`: `5025+` (trong dải `5001–5999`)
  - `slide-6`: `6025+` (trong dải `6001–6999`)
  - `slide-7`: `7025+` (trong dải `7001–7999`)
- **Dải ID mới cho Bậc 4 (`cross-slide`):** **`8001–8999`** (tránh hoàn toàn dải `1–70` và `1001–7999`).
- **Thứ tự cuốn chiếu:** Triển khai từng slide theo thứ tự `slide-1 → slide-7`, chốt kiểm định sau mỗi slide, và cuối cùng biên soạn bộ **Liên kết chéo (`8001–8028`)**.

---

## 4. Đặc tả Schema dữ liệu & Kiểm định tự động

### 4.1. Mở rộng `src/types/quiz.ts` (Tương thích ngược 100%)
Thêm type `QuestionTier` và **4 trường optional** vào `interface Question` (để 70 câu cũ trong `questions.json` không phải sửa bất kỳ dòng nào):

```ts
export type QuestionTier = 1 | 2 | 3 | 4;

export interface Question {
  // ... các trường hiện có giữ nguyên ...
  tier?: QuestionTier;        // 1: Hiểu khái niệm | 2: Phân biệt | 3: Kiểm tra & Săn bẫy | 4: Liên kết chéo
  sectionId?: string;         // VD: "b1-s2" — bắt buộc với tier === 1
  sequenceOrder?: number;     // Thứ tự cố định trong bậc — bắt buộc với tier === 1
  relatedSlideIds?: string[]; // VD: ["slide-3", "slide-5", "slide-7"] — bắt buộc với tier === 4 (>= 2 slide)
}
```

*Lý do cần `sequenceOrder`:* Khi tái sử dụng câu cũ (VD `1005`, `1012`) xếp vào Bậc 1 xen giữa các câu mới (`1023`, `1024`), sắp xếp theo `id` sẽ bị nhảy cóc sai mạch bài. Dùng `sequenceOrder` (`1, 2, 3, ...`) đảm bảo Bậc 1 luôn chạy đúng thứ tự lý thuyết trong `sections[]`.

### 4.2. Mẫu JSON chuẩn cho câu mới

**Mẫu Bậc 1 (`tier: 1`, `topicId: "slide-N"`):**
```json
{
  "id": 1023,
  "originalQuestion": "Trong mô hình HTTT, thành phần nào trực tiếp vận hành và tương tác với hệ thống?",
  "displayQuestion": "Trong mô hình HTTT, thành phần nào trực tiếp vận hành và tương tác với hệ thống?",
  "originalAnswer": "Con người",
  "answerType": "single_choice",
  "questionPolarity": "positive",
  "topicId": "slide-1",
  "topicName": "Bài 1: Tổng quan về ATTT",
  "conceptId": "b1-is-components",
  "conceptName": "Thành phần hệ thống thông tin",
  "tier": 1,
  "sectionId": "b1-s1",
  "sequenceOrder": 2,
  "options": [
    { "id": "A", "text": "Con người", "isCorrect": true },
    { "id": "B", "text": "Phần cứng", "isCorrect": false, "distractorRationale": "Phần cứng là thiết bị vật lý (máy chủ, ổ cứng), không phải chủ thể vận hành." },
    { "id": "C", "text": "Dữ liệu", "isCorrect": false, "distractorRationale": "Dữ liệu là thông tin thô được lưu trữ và xử lý, không tự vận hành hệ thống." },
    { "id": "D", "text": "Thủ tục", "isCorrect": false, "distractorRationale": "Thủ tục là quy trình và chính sách hướng dẫn con người thao tác." }
  ],
  "correctOptionId": "A",
  "explanation": {
    "correctRationale": "Theo mô hình HTTT (tr. X), con người là thành phần trực tiếp vận hành, sử dụng và cũng là mắt xích dễ bị khai thác nhất.",
    "keyTakeaway": "5 thành phần HTTT: Phần cứng, Phần mềm, Dữ liệu, Thủ tục, Con người — trong đó Con người là yếu tố vận hành."
  },
  "sourceReferences": ["bai_1_tong_quan_ve_attt.pdf - tr. X"],
  "reviewStatus": "verified"
}
```

**Mẫu Bậc 4 (`tier: 4`, `topicId: "cross-slide"`):**
```json
{
  "id": 8001,
  "originalQuestion": "Kịch bản tổng hợp kết nối lừa đảo nhân sự (Bài 3), mã độc (Chương 2.3) và phòng vệ mạng (Chương 3 Extra)...",
  "displayQuestion": "Kịch bản tổng hợp kết nối lừa đảo nhân sự (Bài 3), mã độc (Chương 2.3) và phòng vệ mạng (Chương 3 Extra)...",
  "originalAnswer": "Phương án đúng",
  "answerType": "single_choice",
  "questionPolarity": "positive",
  "topicId": "cross-slide",
  "topicName": "Thi tổng hợp — Liên kết chéo 7 Slide",
  "conceptId": "cross-se-malware-netdef",
  "conceptName": "Chuỗi tấn công SE → Malware → Mạng",
  "tier": 4,
  "relatedSlideIds": ["slide-3", "slide-4", "slide-5"],
  "options": [
    { "id": "A", "text": "Phương án đúng", "isCorrect": true },
    { "id": "B", "text": "Phương án nhiễu 1", "isCorrect": false, "distractorRationale": "Giải thích vì sao sai dựa trên mắt xích slide liên quan." },
    { "id": "C", "text": "Phương án nhiễu 2", "isCorrect": false, "distractorRationale": "Giải thích vì sao sai dựa trên mắt xích slide liên quan." },
    { "id": "D", "text": "Phương án nhiễu 3", "isCorrect": false, "distractorRationale": "Giải thích vì sao sai dựa trên mắt xích slide liên quan." }
  ],
  "correctOptionId": "A",
  "explanation": {
    "correctRationale": "Mắt xích 1 (slide-4 tr. X)... Mắt xích 2 (slide-3 tr. Y)... Mắt xích 3 (slide-5 tr. Z)...",
    "keyTakeaway": "Tóm tắt nguyên tắc phòng vệ xuyên suốt chuỗi tấn công."
  },
  "sourceReferences": [
    "bai_3._social_engineering.pdf - tr. X",
    "chuong_2_-_3._phan_mem_ma_doc.pdf - tr. Y",
    "chuong_3_-_extra_-_mmt_bao_mat_mang.pdf - tr. Z"
  ],
  "reviewStatus": "verified"
}
```

### 4.3. Quy tắc kiểm định bổ sung (`scripts/validate-slide-questions.ts`)
- Bổ sung `'cross-slide'` vào `VALID_SLIDE_IDS`.
- Ràng buộc dải ID theo `topicId`:
  - `slide-N` (`N = 1..7`) phải có ID trong `[N*1000 + 1, N*1000 + 999]`.
  - `cross-slide` phải có ID trong `[8001, 8999]`.
- Kiểm tra `tier` thuộc `{1, 2, 3, 4}`:
  - Khi **chưa hoàn tất nâng cấp toàn bộ 7 slide** (giai đoạn chuyển tiếp), cho phép flag/cảnh báo nếu thiếu `tier` hoặc kiểm tra chặt trên từng slide đã nâng cấp; khi hoàn tất, chuyển thành lỗi bắt buộc (`[FAIL]`).
  - `tier === 1`: bắt buộc có `sectionId` và `sequenceOrder` là số nguyên dương **không trùng nhau** trong cùng `topicId`.
  - `tier === 4`: bắt buộc `topicId === 'cross-slide'`, có `relatedSlideIds` chứa `>= 2` phần tử hợp lệ thuộc `slide-1..7` (không trùng).
  - `tier` `1..3`: không được dùng `topicId === 'cross-slide'`.
- In báo cáo phân bố số câu theo từng `slide-N` × `tier (1/2/3/4)` và **cảnh báo** các câu `single_choice` có đáp án đúng dài `> 1.25×` độ dài trung bình 3 phương án sai.

### 4.4. Lưu trữ `localStorage` (`src/utils/slide-storage.ts`)
- **Không cần đổi cấu trúc lưu trữ** của key `'anm_slide_user_progress_v1'`.
- Tiến độ từng bậc (đã làm / đúng gần nhất / từng sai) được tính động (`useMemo`) trực tiếp từ `progressStore.questionStats[q.id]` và `progressStore.incorrectQuestionIds` lọc theo `q.tier`.

---

## 5. Luồng giao diện & Trải nghiệm chọn bậc trên Web

### 5.1. Trang chi tiết từng Slide — Tab 2: `Trắc nghiệm bài này` (`src/pages/SlideStudyPage.tsx`)
- Hiển thị **3 thẻ Bậc tự do chọn** xếp theo lộ trình gợi ý `Bậc 1 → Bậc 2 → Bậc 3` (có mũi tên định hướng nhẹ, **không khóa cứng**):
  - **Bậc 1 — Hiểu khái niệm:** Nhãn `Flashcard • Cố định mạch bài`, hiển thị thanh tiến độ `đã làm / tổng`, số đúng lần gần nhất, nút **`Bắt đầu Bậc 1`**.
  - **Bậc 2 — Phân biệt:** Nhãn `Đối chiếu tình huống • Trộn đáp án`, hiển thị tiến độ riêng, nút **`Bắt đầu Bậc 2`**.
  - **Bậc 3 — Kiểm tra & Săn bẫy:** Nhãn `Thực chiến & 2 tầng • Xáo trộn`, hiển thị tiến độ riêng, nút **`Bắt đầu Bậc 3`**.
- Giữ **thanh hành động tổng hợp** phía dưới: `Làm tuần tự cả 3 bậc` / `Luyện ngẫu nhiên cả bài` / `Ôn câu sai bài này (k)`.

### 5.2. Trang tổng quan 7 Slide (`src/pages/SlideStudyPage.tsx`)
- Bổ sung khối nổi bật **"Thi tổng hợp — Liên kết chéo 7 Slide (Bậc 4)"** hiển thị số câu `tier: 4` đã làm, độ chính xác và nút **`Bắt đầu Thi tổng hợp`** (nếu chưa có câu `tier: 4` thì hiển thị trạng thái chờ sẵn).
- Bổ sung nút phụ luyện nhanh **`Săn bẫy toàn môn (Bậc 3)`** bên cạnh nút `Luyện tổng hợp` / `Ôn câu sai Slide` / `Đã lưu` hiện có.

### 5.3. Logic phiên làm bài (`src/App.tsx` — `handleStartSlideQuiz`)
Mở rộng chữ ký hàm:
```ts
const handleStartSlideQuiz = useCallback(
  (
    mode: 'sequential' | 'random' | 'incorrect' | 'bookmarked',
    slideId?: string,
    tier?: QuestionTier
  ) => { ... }
);
```
Quy tắc lọc & xáo trộn mặc định theo từng bậc:
- **`tier === 1`:** Lọc câu Bậc 1 của `slideId`, **sắp xếp tăng dần theo `sequenceOrder`** (fallback `id`), **không trộn câu hỏi** và **không trộn đáp án**.
- **`tier === 2`:** Lọc câu Bậc 2 của `slideId`, giữ thứ tự nhóm (hoặc xáo trộn nếu `mode === 'random'`), **có trộn đáp án** (trừ `boolean`).
- **`tier === 3`:** Lọc câu Bậc 3 (của `slideId` hoặc toàn bộ 7 slide nếu `slideId` bỏ trống), **mặc định xáo trộn cả câu hỏi lẫn đáp án**.
- **`tier === 4`:** Lọc câu `topicId === 'cross-slide'`, **mặc định xáo trộn cả câu hỏi lẫn đáp án**.
- **Chế độ `incorrect` / `bookmarked` / `random` / `sequential` không truyền `tier`:** Giữ hành vi hiện có; riêng `sequential` cả bài nên sắp xếp theo `tier (1→2→3)` rồi `sequenceOrder ?? id` để giữ đúng mạch học.
- **Hiển thị tiêu đề phiên (`sessionTitle`):** Ghi rõ bậc đang làm (VD: `Bài 1 — Bậc 1: Hiểu khái niệm` hoặc `Thi tổng hợp — Liên kết chéo 7 Slide`).

### 5.4. Thẻ câu hỏi (`src/components/QuestionCard.tsx`)
- Bổ sung **badge gọn** hiển thị bậc câu hỏi khi `question.tier` tồn tại (tự động ẩn với 70 câu cũ):
  - `Bậc 1 • Khái niệm` (`emerald`)
  - `Bậc 2 • Phân biệt` (`sky`)
  - `Bậc 3 • Săn bẫy` (`amber`)
  - `Bậc 4 • Liên kết chéo` (`violet`/`rose`) kèm chip slide liên kết nhỏ (VD: `Bài 2.1 · Bài 3 · Bài 5`).

---

## 6. Đồng bộ Skill & Tài liệu (thực hiện khi chốt Spec)

Sau khi bản Spec này được duyệt, cần cập nhật đồng bộ:
1. [phase2-checklist.md](file:///c:/Users/Adim/Downloads/QLTT/Semester%207/ANM/.agents/skills/anm-slide-authoring/references/phase2-checklist.md) — bổ sung chuẩn 4 bậc (`tier: 1..4`), dải `8001–8999`, `sectionId`/`sequenceOrder`/`relatedSlideIds`, và khung `36–46` câu/slide.
2. [DATA_ACCESS.md](file:///c:/Users/Adim/Downloads/QLTT/Semester%207/ANM/Web_Ontap_ANM/docs/DATA_ACCESS.md) — cập nhật dải ID `8001–8999` (`cross-slide`) và 4 trường optional mới của `Question`.
3. [FEATURE_MAP.md](file:///c:/Users/Adim/Downloads/QLTT/Semester%207/ANM/Web_Ontap_ANM/docs/FEATURE_MAP.md) — cập nhật luồng chọn bậc trên `SlideStudyPage.tsx`, badge trên `QuestionCard.tsx` và chữ ký `handleStartSlideQuiz`.

---

## 7. Tiêu chí nghiệm thu (Acceptance Criteria)

### 7.1. Cổng kiểm thử bắt buộc (chạy tại `Web_Ontap_ANM/`)
- `npm run validate` → Exit `0` (`70/70` câu ngân hàng cũ không đổi, 0 lỗi, 0 cảnh báo).
- `npm run validate:slides` → Exit `0` (đủ schema mới, dải ID hợp lệ, `sequenceOrder` Bậc 1 không trùng, `relatedSlideIds.length >= 2` cho Bậc 4).
- `npm test` → Exit `0` (bổ sung unit test cho lọc & sắp xếp `tier: 1..4`, bảo toàn tiến độ khi lọc theo bậc).
- `npm run build` → Exit `0` (`tsc && vite build`, không lỗi TypeScript).

### 7.2. Kiểm tra hành vi UX thực tế
- **Bậc 1:** Làm lại 2 lần liên tiếp cùng ra đúng thứ tự `sequenceOrder` và đúng thứ tự phương án A/B/C/D (không xáo trộn); sai hiện giải thích ngay.
- **Bậc 2:** Chỉ hiển thị câu phân biệt của bài đó; phương án `single_choice` được trộn ngẫu nhiên (câu `boolean` giữ cố định Đúng/Sai).
- **Bậc 3:** Tự do chọn thẳng không bị khóa bởi Bậc 1/2; câu hỏi và đáp án đều được xáo trộn.
- **Bậc 4:** Chỉ hiển thị câu `cross-slide`, badge hiển thị đúng các bài liên kết, trang Kết quả (`ResultPage`) vẫn tổng kết chính xác điểm và danh sách câu sai.
- **Tương thích ngược:** Ngân hàng 70 câu cũ và dữ liệu `anm_slide_user_progress_v1` đã lưu của người học hoạt động bình thường, không mất tiến độ.
