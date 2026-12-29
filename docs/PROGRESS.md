# PROGRESS — Tiến độ Dự án `Web_Ontap_ANM`

> **Tệp đọc ĐẦU TIÊN** mỗi khi mở hội thoại/agent mới. Cập nhật ngay sau mỗi lần chốt và hoàn tất 1 slide.

**Cập nhật lần cuối:** 2026-12-29
**Trạng thái kiểm thử gần nhất:**
- `npm run validate` → ✅ PASS (`70/70` câu ngân hàng cũ, 0 lỗi, 0 cảnh báo)
- `npm run validate:slides` → ✅ PASS (`118/118` câu Slide: `slide-1: 22`, `slide-2: 24`, `slide-3: 24`, `slide-4: 24`, `slide-5: 24`)
- `npm test` → ✅ PASS (`3 test files, 30 tests passed`)
- `npm run build` → ✅ PASS (`tsc && vite build`, 0 lỗi)

---

## 1. Bảng tiến độ 7 Slide (`Slide_ATBMTT/`)

| STT | `slideId` | Tên bài | Tệp nguồn PDF | Dải ID câu hỏi | Số mục | Sơ đồ SVG (`diagramId`) | Số câu | Trạng thái |
|---:|---|---|---|---|---:|---|---:|---|
| 1 | `slide-1` | Bài 1: Tổng quan về ATTT | `bai_1_tong_quan_ve_attt.pdf` (60 tr.) | `1001–1022` | 6 | 8 (`b1-is-model`, `b1-risk-chain`, `b1-availability-timeline`, `b1-components-pdca`, `b1-seven-domains`, `b1-security-triangle`, `b1-defense-models`, `b1-dcs-scada`) | 22 | ✅ Đã chốt & lên Web |
| 2 | `slide-2` | Bài 2.1: Khái quát kỹ thuật tấn công HTTT | `bai_2_-_1._khai_quat_ky_thuat_tan_cong_he_thong_thong_tin.pdf` (61 tr.) | `2001–2024` | 8 | 6 (`b2-hacker-matrix`, `b2-attack-tools`, `b2-ip-spoofing`, `b2-phishing-pharming`, `b2-anonymity-paths`, `b2-attack-lifecycle`) | 24 | ✅ Đã chốt & lên Web |
| 3 | `slide-3` | Chương 2.3: Phần mềm mã độc (Malware) | `chuong_2_-_3._phan_mem_ma_doc.pdf` (68 tr.) | `3001–3024` | 8 | 5 (`b3-malware-taxonomy`, `b3-virus-lifecycle`, `b3-botnet-attacks`, `b3-defense-layers`, `b3-incident-lifecycle`) | 24 | ✅ Đã chốt & lên Web |
| 4 | `slide-4` | Bài 3: Social Engineering | `bai_3._social_engineering.pdf` (74 tr.) | `4001–4024` | 9 | 6 (`b4-se-lifecycle`, `b4-se-techniques`, `b4-insider-defense`, `b4-identity-theft`, `b4-se-countermeasures`, `b4-se-pentest`) | 24 | ✅ Đã chốt & lên Web |
| 5 | `slide-5` | Chương 3 Extra: MMT & Bảo mật mạng | `chuong_3_-_extra_-_mmt_bao_mat_mang.pdf` (74 tr.) | `5001–5024` | 10 | 10 (`b5-network-security-model`, `b5-sym-vs-asym`, `b5-auth-evolution-mitm`, `b5-digital-signature-hash`, `b5-kdc-vs-ca`, `b5-firewall-types-dmz`, `b5-ids-ips-taxonomy`, `b5-pgp-ssl-flow`, `b5-ipsec-ah-esp`, `b5-wifi-wep-80211i`) | 24 | ✅ Đã chốt & lên Web |
| 6 | `slide-6` | Bài 4: Các hệ mật mã | `bai_4_cac_he_mat_ma.pdf` | `6001–6999` | — | — | 0 | ⏳ Chưa bắt đầu |
| 7 | `slide-7` | Bài 5: Quản lý và chính sách ATTT | `bai_5_quan_ly_va_chinh_sach.pdf` | `7001–7999` | — | — | 0 | ⏳ Chưa bắt đầu |

**Ngân hàng 70 câu cũ (`src/data/questions.json`):** ✅ Đóng băng, giữ nguyên vẹn (`70` câu, ID `1–70`).

---

## 2. Bước tiếp theo (Next Action)

- Bắt đầu **Pha 1** (đọc & tóm tắt tư duy, **chưa sửa code Web**) cho **Bài 4: Các hệ mật mã** (`slide-6`, dải ID `6001–6999`):
  `Slide_ATBMTT/bai_4_cac_he_mat_ma.pdf`.
- Kích hoạt skill `.agents/skills/anm-slide-authoring/SKILL.md` trước khi đọc PDF.

---

## 3. Nhật ký quyết định kiến trúc quan trọng

- **2026-12-28 — Khởi tạo phân khu "Ôn tập theo Slide":** Tách hẳn khỏi bộ 70 câu cũ cả về giao diện (`Header` space switcher), dữ liệu (`slides.ts`, `slide-questions.json`, ID `>= 1001`) lẫn `localStorage` (`anm_slide_user_progress_v1`).
- **2026-12-28 — Nâng cấp sơ đồ sang SVG + Mermaid:** Bỏ sơ đồ ASCII để tránh lệch chữ tiếng Việt; dùng React SVG thuần trong `src/components/SlideDiagrams.tsx` (0 KB thư viện ngoài, hỗ trợ Dark/Light mode) và Mermaid trong `docs/on-tap-theo-slide.md`.
- **2026-12-28 — Tách hệ quy chiếu Mục 1.5 (`slide-1`):** Nhận diện 3 hình `tr. 58–60` không cùng hệ quy chiếu; tách thành `1.5A` (Cấp 0 triết lý + Cấp 1 so sánh 2 mô hình IT: Layered 5 lớp vs Defense in Depth 7 lớp) và `1.5B` (Cấp 2 kiến trúc triển khai OT bảo vệ lõi `DCS / SCADA`), thêm sơ đồ `b1-dcs-scada` và 2 câu hỏi `1021–1022`.
- **2026-12-28 — Thiết lập bộ Rule/Skills/Context Docs:** Thêm `AGENTS.md`, `.agents/skills/anm-slide-authoring`, `.agents/skills/anm-svg-diagrams`, cùng `PROGRESS.md`, `FEATURE_MAP.md`, `DATA_ACCESS.md` để tối ưu token cho hội thoại/agent mới.
- **2026-12-28 — Tinh chỉnh 3 tầng Progressive Disclosure:** Rút gọn `AGENTS.md` (< 3,5 KB); cập nhật `anm-slide-authoring/SKILL.md` theo nhịp chia cụm mục (2–3 lượt/slide), kiểm định hệ quy chiếu 2 tầng (`Slide ghi gì` + `Bản chất chuẩn`), không tự đố mini trong chat; tách chuẩn tỷ trọng (~50–60% tư duy/chống bẫy, ~40% cốt lõi), mẫu JSON & checklist Pha 2 sang `references/phase2-checklist.md`.
- **2026-12-28 — Hoàn tất `slide-2` (Bài 2.1) & chuẩn hóa phong cách trình bày:** Đưa 8 mục lý thuyết, 6 sơ đồ SVG (`b2-hacker-matrix`, `b2-attack-tools`, `b2-ip-spoofing`, `b2-phishing-pharming`, `b2-anonymity-paths`, `b2-attack-lifecycle`), 10 bẫy thi và 24 câu hỏi (`2001–2024`, trong đó 4 câu `academic_caution`) lên Web + tài liệu Mermaid; cập nhật `anm-slide-authoring/SKILL.md` áp dụng xuyên suốt: đặt bảng so sánh ngay liền nội dung, diễn giải tự nhiên đủ đầu đuôi (không ép gạch đầu dòng máy móc) và không in nhãn phân tầng nội bộ vào bài học.
- **2026-12-28 — Tách tài liệu Markdown theo từng bài (`docs/slides/`):** Tách Bài 1 và Bài 2.1 thành 2 tệp riêng (`docs/slides/slide-1-tong-quan-attt.md`, `docs/slides/slide-2-khai-quat-tan-cong-httt.md`); chuyển `docs/on-tap-theo-slide.md` thành mục lục tổng 7 bài; đồng bộ toàn bộ tham chiếu trong `AGENTS.md`, docs và skills.
- **2026-12-28 — Hoàn tất `slide-3` (Chương 2.3: Malware) & chuẩn hóa ghi cuốn chiếu Pha 1:** Đưa 8 mục lý thuyết, 5 sơ đồ SVG (`b3-malware-taxonomy`, `b3-virus-lifecycle`, `b3-botnet-attacks`, `b3-defense-layers`, `b3-incident-lifecycle`), 12 bẫy thi và 24 câu hỏi (`3001–3024`, trong đó 4 câu `academic_caution`) lên Web + tài liệu Mermaid; bổ sung hỗ trợ `tables[]` nhiều bảng có tiêu đề con trên `SlideStudyPage`; cập nhật `anm-slide-authoring/SKILL.md` ghi cuốn chiếu từng cụm đã chốt vào `docs/slides/slide-N-*.md` ngay trong Pha 1 (không ghi nhãn "Cụm 1/2").
- **2026-12-28 — Hoàn tất `slide-4` (Bài 3: Social Engineering):** Đưa 9 mục lý thuyết, 6 sơ đồ SVG (`b4-se-lifecycle`, `b4-se-techniques`, `b4-insider-defense`, `b4-identity-theft`, `b4-se-countermeasures`, `b4-se-pentest`), 12 bẫy thi và 24 câu hỏi (`4001–4024`, trong đó 6 câu `academic_caution`) lên Web + tài liệu Mermaid (`docs/slides/slide-4-social-engineering.md`).
- **2026-12-29 — Chuẩn hóa văn phong & chống lộ đáp án cả 4 slide (`94` câu):** Rà soát và viết lại toàn bộ các câu diễn giải gượng/dài dòng/dễ đoán trong `src/data/slide-questions.json` (giữ nguyên bộ 70 câu cũ); xóa dấu `•` và `(tr. X)` trong phương án chọn, thay thế distractor phi lý bằng khái niệm thật cùng bài. Chỉ số câu đáp án đúng dài nhất (`single_choice`) giảm mạnh: `slide-1: 4→1/18`, `slide-2: 7→2/19`, `slide-3: 15→4/20`, `slide-4: 14→6/19`; còn `0` câu vượt ngưỡng `1.25×` trừ 2 câu tên riêng 1 từ (`1013`: `Plan/Do/Check/Act`, `4017`: `Morris/Melissa/Koobface/ZeuS`). Đồng thời bổ sung chuẩn này vào `phase2-checklist.md`.
- **2026-12-29 — Hoàn tất `slide-5` (Chương 3 Extra: MMT & Bảo mật mạng):** Đưa 10 mục lý thuyết (gồm kịch bản giao dịch ngân hàng tuần tự cho `ap1.0 → ap5.0`, làm rõ KDC/CA và ví dụ XOR 4-bit cho WEP), 10 sơ đồ SVG (`b5-network-security-model`, `b5-sym-vs-asym`, `b5-auth-evolution-mitm`, `b5-digital-signature-hash`, `b5-kdc-vs-ca`, `b5-firewall-types-dmz`, `b5-ids-ips-taxonomy`, `b5-pgp-ssl-flow`, `b5-ipsec-ah-esp`, `b5-wifi-wep-80211i`), 14 bẫy thi và 24 câu hỏi (`5001–5024`, trong đó 6 câu `academic_caution`, 5 `boolean`, 19 `single_choice`, đáp án đúng dài nhất `3/19`, `0` câu vượt `1.25×`) lên Web + tài liệu Mermaid (`docs/slides/slide-5-mmt-bao-mat-mang.md`).
- **2026-12-29 — Nâng cấp hiển thị toán học cho ký hiệu khóa (`MathText` + SVG `<tspan>`):** Thêm `src/components/MathText.tsx` (0 KB thư viện ngoài, không đổi schema JSON hay 70 câu cũ) tự động hiển thị chuẩn chỉ số trên/dưới (font serif nghiêng, dấu `−` Unicode, xếp chồng `K_B+`, `K_A−`, `K_CA−`, `k_i^IV`, `c_i`, `d_i`) trên `SlideStudyPage`, `QuestionCard`, `ExplanationPanel`, `ResultPage` và 6 sơ đồ SVG có ký hiệu khóa trong `SlideDiagrams.tsx`; thêm unit test `tests/math-text.test.ts`.
- **2026-12-29 — Nâng cấp cấu trúc thẻ phân cấp (`blocks[]` + `twoLayerNotes[]`) & sơ đồ tương tác cho `slide-5`:** Biến `b5-auth-evolution-mitm` thành sơ đồ tương tác nhấn trực tiếp `ap1.0–ap5.0` (kèm 2 nút `Luồng chuẩn` / `Bị MITM`) và tinh chỉnh khoảng cách chỉ số SVG; bổ sung `SlideSubBlock` & `SlideTwoLayerNote` trong `src/types/slides.ts` và `SlideStudyPage.tsx`, chuyển toàn bộ 10 mục `slide-5` sang thẻ tiểu mục đánh số theo màu ngữ nghĩa (`sky`/`rose`/`amber`/`emerald`) giữ trọn 100% diễn giải Pha 1 đã chốt (cập nhật chuẩn vào `phase2-checklist.md` cho `slide-6`, `slide-7`).
