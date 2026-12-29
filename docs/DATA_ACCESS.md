# DATA ACCESS — Bản đồ Dữ liệu, Schema & Lưu trữ `Web_Ontap_ANM`

> Tài liệu chuẩn về **nguồn dữ liệu nằm ở đâu**, **schema như thế nào**, **dải ID**, **localStorage** và **các hàm/lệnh truy xuất & kiểm định**.

---

## 1. Bản đồ nguồn dữ liệu tĩnh (Static Sources)

| Dữ liệu | Đường dẫn | Quyền chỉnh sửa | Ghi chú |
|---|---|---|---|
| 7 Slide bài giảng gốc (PDF) | `../Slide_ATBMTT/*.pdf` | Chỉ đọc | Nguồn duy nhất để biên soạn phân khu Slide |
| Ngân hàng 70 câu cũ | `src/data/questions.json` | 🔒 Đóng băng | ID `1–70` |
| 3 Chủ đề của 70 câu cũ | `src/data/topics.ts` | 🔒 Đóng băng | `topic-governance-iso` (18), `topic-cryptography` (40), `topic-threats-defense` (12) |
| Metadata, Lý thuyết & Bẫy 7 Slide | `src/data/slides.ts` | ✏️ Mở dần | `SLIDES: SlideModule[]` (`slide-1`..`slide-7`) |
| Câu hỏi ôn tập theo Slide | `src/data/slide-questions.json` | ✏️ Bồi dần | ID `>= 1001`, hiện có `118` câu (`slide-1` đến `slide-5`) |
| Tài liệu ôn tập từng bài Markdown + Mermaid | `docs/slides/slide-N-*.md` | ✏️ Thêm từng bài | Tách riêng mỗi bài; đồng bộ với `src/data/slides.ts` |
| Mục lục 7 Slide Markdown | `docs/on-tap-theo-slide.md` | ✏️ Cập nhật bảng link | Điều hướng tới các tệp trong `docs/slides/` |
| Bản chốt ý định ban đầu | `docs/intent/on-tap-theo-slide.md` | ✏️ Cập nhật bảng trạng thái | Chốt phạm vi & ngoài phạm vi |
| Tiến độ & Next Action | `docs/PROGRESS.md` | ✏️ Cập nhật mỗi bài | Tệp đọc đầu tiên mỗi phiên mới |

*Lưu ý ngoài phạm vi:* Không sử dụng `../chude_an_toan_bao_mat_thong_tin.docx` hay các file `.docx` / `~$*` cũ khi biên soạn phần Slide.

---

## 2. Quy ước Dải ID (Bắt buộc tuân thủ)

| Nguồn | `topicId` | Dải `question.id` |
|---|---|---|
| Ngân hàng 70 câu cũ | `topic-governance-iso`, `topic-cryptography`, `topic-threats-defense` | `1 – 70` |
| `slide-1` (Bài 1) | `slide-1` | `1001 – 1999` *(đang dùng `1001–1022`)* |
| `slide-2` (Bài 2.1) | `slide-2` | `2001 – 2999` *(đang dùng `2001–2024`)* |
| `slide-3` (Chương 2.3) | `slide-3` | `3001 – 3999` *(đang dùng `3001–3024`)* |
| `slide-4` (Bài 3) | `slide-4` | `4001 – 4999` *(đang dùng `4001–4024`)* |
| `slide-5` (Chương 3+) | `slide-5` | `5001 – 5999` *(đang dùng `5001–5024`)* |
| `slide-6` (Bài 4) | `slide-6` | `6001 – 6999` |
| `slide-7` (Bài 5) | `slide-7` | `7001 – 7999` |

---

## 3. Schema TypeScript cốt lõi

### `Question` (`src/types/quiz.ts`) — dùng chung cho cả 2 ngân hàng
```ts
interface Option {
  id: string; // "A" | "B" | "C" | "D" (boolean: "A"="Đúng", "B"="Sai")
  text: string;
  isCorrect: boolean;
  distractorRationale?: string; // BẮT BUỘC cho mọi đáp án sai ở phần Slide
}

interface Question {
  id: number;
  originalQuestion: string;
  displayQuestion: string;
  originalAnswer: string;
  answerType: 'single_choice' | 'boolean';
  questionPolarity: 'positive' | 'negative';
  topicId: string;        // "slide-N" cho phần Slide
  topicName: string;      // "Bài X: <Tên bài>"
  conceptId: string;      // "b<N>-<slug>" (dùng cho biểu đồ năng lực ResultPage)
  conceptName: string;    // Tên ngắn gọn của mảng kiến thức
  options: Option[];      // boolean: 2 options; single_choice: 4 options
  correctOptionId: string;
  explanation: {
    correctRationale: string;
    keyTakeaway: string;  // Mẹo tư duy nhanh
  };
  sourceReferences: string[]; // VD: ["bai_1_tong_quan_ve_attt.pdf - tr. 31"]
  academicNote?: string;
  reviewStatus: 'verified' | 'academic_caution';
}
```

### `SlideModule` (`src/types/slides.ts`)
```ts
interface SlideTheoryTable { title?: string; headers: string[]; rows: string[][]; }
interface SlideTheoryExample { title: string; content: string | string[]; }
interface SlideDiagramRef { id: string; caption: string; }
interface SlideSubBlockItem {
  label?: string;
  text: string;
  subItems?: string[];
  tone?: 'default' | 'emerald' | 'sky' | 'rose' | 'amber';
}
interface SlideSubBlock {
  title: string;
  badge?: string;
  intro?: string;
  ordered?: boolean;
  items?: SlideSubBlockItem[];
}
interface SlideTwoLayerNote {
  title: string;
  slideSays: string;
  standardTruth: string;
}
interface SlideTheorySection {
  id: string;                      // VD: "b5-s3"
  title: string;
  slidePages: string;              // VD: "tr. 16–28" (số trang PDF)
  summary: string;
  bullets?: string[];
  blocks?: SlideSubBlock[];        // Thẻ tiểu mục có phân cấp & màu ngữ nghĩa
  twoLayerNotes?: SlideTwoLayerNote[]; // Thẻ lưu ý 2 tầng (Slide ghi gì / Bản chất chuẩn)
  diagrams?: SlideDiagramRef[];    // Ưu tiên SVG từ SlideDiagrams.tsx
  diagram?: string;                // Fallback text cũ (không dùng cho bài mới)
  table?: SlideTheoryTable;
  tables?: SlideTheoryTable[];     // Hỗ trợ nhiều bảng có tiêu đề con
  example?: SlideTheoryExample;
  mentalModel?: string | string[]; // Tiến trình tư duy phân biệt
}
interface SlideExamTrap { trap: string; howToThink: string; slidePage: string; }
interface SlideModule {
  id: string;                      // "slide-1".."slide-7"
  order: number;                   // 1..7
  shortTitle: string;              // "Bài 1", "Bài 2.1"...
  title: string;
  pdfFile: string;                 // Tên file trong ../Slide_ATBMTT/
  pageCount?: number;
  status: 'ready' | 'locked';
  topology: 'governance' | 'cryptography' | 'threats';
  summary: string;
  sections: SlideTheorySection[];
  examTraps: SlideExamTrap[];
}
```

---

## 4. Lưu trữ `localStorage` (Offline 100%, Tách biệt hoàn toàn)

| Key `localStorage` | Module quản lý | Các hàm chính |
|---|---|---|
| `'anm_quiz_user_progress_v1'` | `src/utils/storage.ts` | `loadProgressStore`, `saveProgressStore`, `recordQuestionAttempt`, `toggleBookmark`, `resetAllProgress` |
| `'anm_slide_user_progress_v1'` | `src/utils/slide-storage.ts` | `loadSlideProgressStore`, `saveSlideProgressStore`, `recordSlideQuestionAttempt`, `toggleSlideBookmark`, `resetSlideProgress` |
| `'theme'` | `src/App.tsx` | `'dark'` \| `'light'` (mặc định `'dark'`) |

*Quy tắc câu sai:* Cả `storage.ts` và `slide-storage.ts` đều **giữ lại** câu từng trả lời sai trong `incorrectQuestionIds` (không tự xóa khi trả lời đúng 1 lần) và cập nhật `questionStats[id].lastAnsweredCorrectly`.

Các hàm xử lý phiên làm bài dùng chung trong `src/utils/quiz-engine.ts`: `shuffleArray`, `shuffleQuestionOptions` (không trộn câu `boolean`), `evaluateAnswer`, `formatDuration`.

---

## 5. Bộ lệnh Kiểm định, Test & Build (chạy tại `Web_Ontap_ANM/`)

| Lệnh | Tác dụng | Kỳ vọng |
|---|---|---|
| `npm run validate` | Kiểm định `src/data/questions.json` (`scripts/validate-questions.ts`) | `70/70`, 0 lỗi, 0 cảnh báo |
| `npm run validate:slides` | Kiểm định `src/data/slide-questions.json` (`scripts/validate-slide-questions.ts`) | Đủ câu, ID `>= 1001`, 0 lỗi |
| `npm test` | Chạy Vitest (`tests/quiz.test.ts`, `tests/slides.test.ts` & `tests/math-text.test.ts`) | Tất cả test files & assertions pass |
| `npm run build` | `tsc && vite build` | Exit `0` (cảnh báo chunk > 500 kB sẵn có do `three.js` là bình thường) |
| `npm run dev` | Chạy dev server cục bộ | `http://localhost:3000` |
