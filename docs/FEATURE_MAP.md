# FEATURE MAP — Bản đồ Tính năng `Web_Ontap_ANM`

> Tài liệu giúp xác định **chính xác tệp cần mở** mà không phải quét toàn bộ mã nguồn.

## 1. Kiến trúc tổng quan & Điều phối (`src/App.tsx`)

`App.tsx` quản lý state trung tâm và chuyển đổi giữa **3 phân khu học tập**:
- `activeSpace: 'bank' | 'slides' | 'exam'` — chọn phân khu trên `Header.tsx`.
- `currentPage: 'home' | 'quiz' | 'result'` — điều hướng trang trong phân khu đang chọn.
- `activeSessionSource: 'bank' | 'slides' | 'exam'` — quyết định nguồn câu hỏi, kho `localStorage` (`progressStore` vs `slideProgressStore` vs `examProgressStore`), và điểm quay về khi thoát Quiz/Result.
- `selectedSlideId: string | null` — bài Slide đang mở chi tiết (khi `activeSpace === 'slides'`).
- `darkMode: boolean` — lưu tại `localStorage['theme']`, mặc định `true`.
- `enableSpatial3D: boolean` — bật/tắt nền 3D `CyberCanvas3D` toàn màn hình.

---

## 2. Phân khu 1 — Ngân hàng 70 câu cũ (`activeSpace === 'bank'`)

| Tính năng | Tệp chính | Ghi chú quan trọng |
|---|---|---|
| Trang chủ & Thống kê 70 câu | `src/pages/HomePage.tsx` | Có nút truy cập nhanh **"Ôn tập theo Slide"** (`onOpenSlides`) |
| Chọn 6 chế độ học (Tuần tự, Ngẫu nhiên, 3 Chủ đề, Câu sai, Đánh dấu, Thi thử) | `src/components/ModeSelector.tsx` | Giữ nguyên, không trộn câu hỏi Slide vào đây |
| Tiến độ tổng quan 70 câu | `src/components/ProgressOverview.tsx` | Đọc `progressStore` (`anm_quiz_user_progress_v1`) |
| Tìm kiếm nhanh (`Ctrl + K`) | `src/components/CommandPalette.tsx` | Tra cứu toàn văn **70 câu cũ** |
| Thư viện Tra cứu nhanh (3 bảng so sánh, 5 cảnh báo, quy tắc) | `src/components/KnowledgeLibraryModal.tsx` | Modal độc lập, mở từ Header/HomePage |
| Phòng lab Mật mã tương tác (Caesar, Hash, Asymmetric) | `src/components/CryptoInteractiveLab.tsx` | Gắn với ID câu hỏi cũ (lý do ID Slide phải `>= 1001`) |
| Hiệu ứng 3D nền & Mini Orb | `src/components/CyberCanvas3D.tsx` | 3 topology: `governance`, `cryptography`, `threats` |

---

## 3. Phân khu 2 — Ôn tập theo 7 Slide (`activeSpace === 'slides'`)

| Tính năng | Tệp chính | Ghi chú quan trọng |
|---|---|---|
| Danh sách 7 Slide, Telemetry riêng, Săn bẫy toàn môn (Bậc 3), Thi tổng hợp liên kết chéo (Bậc 4), Ôn câu sai Slide, Đã lưu | `src/pages/SlideStudyPage.tsx` | Bài `status: 'ready'` mở được; bài `status: 'locked'` hiện nhãn *"Chờ chốt"* |
| Trang chi tiết từng bài — Tab 1: **Lý thuyết & Tư duy** | `src/pages/SlideStudyPage.tsx` | Render `sections` (`bullets`, `blocks[]` thẻ tiểu mục có `subItems`/`tone` và hỗ trợ `table`/`tables`, `example`, `twoLayerNotes` inline ngay trong từng khối, `SlideDiagram` tương tác, bảng/sơ đồ tổng hợp cấp section, `mentalModel`) + `examTraps` |
| Trang chi tiết từng bài — Tab 2: **Trắc nghiệm bài này** | `src/pages/SlideStudyPage.tsx` | UI phân bậc 4 tầng đã hoàn tất: 3 thẻ Bậc tự do chọn (B1 thứ tự cố định không trộn đáp án, B2 trộn đáp án, B3 săn bẫy xáo trộn cả câu & đáp án) + nút Tuần tự / Ngẫu nhiên / Ôn câu sai bài này |
| Engine lọc/sắp xếp & metadata phiên thi phân bậc | `src/utils/slide-quiz.ts` | `TIER_META` & `prepareSlideQuizSession` (hỗ trợ `tier: 1..4`, `cross-slide`, `incorrect`, `bookmarked`) |
| Thư viện sơ đồ SVG chuẩn tỉ lệ | `src/components/SlideDiagrams.tsx` | Render theo `diagramId` (hỗ trợ sơ đồ tương tác như `b5-auth-evolution-mitm` & `<tspan>` toán học qua `tokenizeMathText`); 0 thư viện ngoài; hỗ trợ Dark/Light |
| Nội dung lý thuyết & bẫy thi 7 Slide | `src/data/slides.ts` | Nguồn duy nhất cho `SlideStudyPage` (`slide-1`..`slide-7` đã mở) |
| Ngân hàng câu hỏi Slide (phân bậc 4 tầng) | `src/data/slide-questions/*.json` → `src/data/slide-questions.json` | Đã hoàn tất `323` câu (`slide-1..7`: `297` câu `1001–7044`, `cross-slide`: `26` câu `8001–8026`; `untiered=0`); gộp bằng `npm run merge:slides` |

---

## 4. Phân khu 3 — Luyện đề Thi thật (`activeSpace === 'exam'`)

| Tính năng | Tệp chính | Ghi chú quan trọng |
|---|---|---|
| Trang luyện đề tổng hợp (`234` câu), khối nổi bật `File_Cau_hoi_2` (`70` câu), khối `Chuyên đề Pháp luật ATTT` (`24` câu) & lưới 7 đề mẫu Slide (`20` câu/bài) | `src/pages/ExamPracticePage.tsx` | **Chỉ luyện chấm ngay từng câu (không bấm giờ)**; hỗ trợ chế độ `sequential`, `random`, `incorrect`, `bookmarked` |
| Thanh chọn 3 phân khu | `src/components/Header.tsx` | Nav: `Ngân hàng 70 câu` (`emerald`) \| `Ôn tập theo Slide` (`sky`) \| `Luyện đề Thi thật` (`amber`) |
| Lưu trữ tiến độ độc lập | `src/utils/exam-storage.ts` | Key `localStorage`: `'anm_exam_style_progress_v1'` (tách tuyệt đối khỏi phân khu 1 & 2) |
| Ngân hàng câu hỏi Luyện đề Thi thật | `src/data/exam-questions/*.json` → `src/data/exam-questions.json` | `234` câu (`exam-file2`: `70` câu `9001–9070`, `exam-slide-1..7`: `20`/bài `9101–9720`, `exam-law`: `24` câu `9801–9824`, `caution: 51`); gộp bằng `npm run merge:exam` |

---

## 5. Các Component dùng chung cho cả 3 phân khu

| Component / Page | Tệp | Khác biệt khi chạy phiên Slide / Exam |
|---|---|---|
| Header & chuyển phân khu | `src/components/Header.tsx` | Hiển thị nav 3 phân khu: `Ngân hàng 70 câu` \| `Ôn tập theo Slide` \| `Luyện đề Thi thật` |
| Giao diện làm bài | `src/pages/QuizPage.tsx` | Nhận thêm `sessionTitle`, `exitLabel="Quay lại Slide"` |
| Thẻ câu hỏi, Badge bậc & Phím tắt (`A–D`, `1–4`, `Shift+B`) | `src/components/QuestionCard.tsx` | Hiển thị badge bậc (`TIER_META`) khi làm phiên Slide phân bậc |
| Giải thích đáp án đúng/sai | `src/components/ExplanationPanel.tsx` | Dùng chung (hiển thị `correctRationale`, `keyTakeaway`, `distractorRationale`) |
| Thanh nhảy câu hỏi | `src/components/QuestionNavigator.tsx` | Dùng chung |
| Trang kết quả & biểu đồ năng lực | `src/pages/ResultPage.tsx` | Với 1 bài Slide: nhóm theo `conceptId`; luyện tổng hợp: nhóm theo `slide-N` (`breakdownGroups`, `groupByField`) |
| Hiển thị ký hiệu khóa & toán học (`K_B+`, `K_A−`, `k_i^IV`) | `src/components/MathText.tsx` | Dùng chung cho `SlideStudyPage`, `QuestionCard`, `ExplanationPanel`, `ResultPage` và `SlideDiagrams` |
| Hiệu ứng giải mã chữ | `src/components/CipherText.tsx` | Dùng chung |

---

## 6. Bảng tra cứu nhanh: "Muốn sửa X → Mở đúng tệp Y"

| Nhu cầu | Tệp cần mở |
|---|---|
| Thêm/sửa lý thuyết hoặc bẫy thi 1 Slide | `src/data/slides.ts` + `docs/slides/slide-N-*.md` (+ mục lục `docs/on-tap-theo-slide.md`) |
| Thêm/sửa sơ đồ SVG | `src/components/SlideDiagrams.tsx` |
| Thêm/sửa câu hỏi Slide | `src/data/slide-questions/*.json` → `npm run merge:slides` + `scripts/validate-slide-questions.ts` |
| Thêm/sửa câu hỏi Luyện đề Thi thật | `src/data/exam-questions/*.json` → `npm run merge:exam` + `scripts/validate-exam-questions.ts` |
| Đổi logic lưu tiến độ / reset Slide | `src/utils/slide-storage.ts` |
| Đổi logic lưu tiến độ / reset Luyện đề Thi thật | `src/utils/exam-storage.ts` |
| Đổi giao diện trang Slide | `src/pages/SlideStudyPage.tsx` |
| Đổi giao diện trang Luyện đề Thi thật | `src/pages/ExamPracticePage.tsx` |
| Đổi điều hướng / topology 3D theo Slide | `src/App.tsx` |
| Chỉnh định dạng hiển thị ký hiệu toán học | `src/components/MathText.tsx` + `tests/math-text.test.ts` |
| Cập nhật kiểm thử tự động Slide / Exam | `tests/slides.test.ts` + `tests/math-text.test.ts` + `tests/exam.test.ts` |
| Kiểm tra tiến độ & ID tiếp theo | `docs/PROGRESS.md` |
