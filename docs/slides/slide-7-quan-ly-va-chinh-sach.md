# Bài 5: Quản lý, pháp luật và chính sách ATTT

[← Mục lục 7 Slide](../on-tap-theo-slide.md)

**Tệp nguồn:** `bai_5_quan_ly_va_chinh_sach.pdf` (19 trang PDF dạng handout 4 slide/trang, gồm 73 slide con)
**Trạng thái:** ✅ Đã chốt & đưa lên Web (24 câu trắc nghiệm, ID `7001–7024`)

---

### Mục 7.1 — Khái quát về quản lý ATTT & Chu trình liên tục (`tr. 1–2, sl. 4–8`)

Trong ATTT, **tài sản (Asset)** không chỉ là dữ liệu mà bao gồm mọi thông tin, thiết bị hoặc thành phần hỗ trợ hoạt động liên quan đến thông tin: **phần cứng** (máy chủ, thiết bị mạng…), **phần mềm** (hệ điều hành, phần mềm dịch vụ…) và **thông tin** (dữ liệu khách hàng, nhà cung cấp, hoạt động kinh doanh…) (`tr. 1, sl. 4`).

Từ đó, **quản lý ATTT (Information Security Management)** được định nghĩa là một **tiến trình (process)** nhằm bảo vệ đầy đủ các tài sản quan trọng của tổ chức với **chi phí phù hợp** (`tr. 1, sl. 4`). Điểm mấu chốt nằm ở 2 chữ *"tiến trình"* và *"chi phí phù hợp"*: bảo mật không phải là một dự án làm một lần rồi bỏ đó, và cũng không nhằm triệt tiêu rủi ro về `0` bằng mọi giá, mà là bài toán kéo rủi ro xuống **mức chấp nhận được** tương xứng với giá trị tài sản.

Mọi hệ thống quản lý ATTT đều xoay quanh **3 câu hỏi cốt lõi** và **3 khâu triển khai** (`tr. 2, sl. 5`):
- **3 câu hỏi:** (1) *Tài sản nào* cần được bảo vệ? (2) *Đe dọa nào* có thể nhắm vào các tài sản đó? (3) *Biện pháp nào* dùng để ứng phó?
- **3 khâu:** Xác định mục đích đảm bảo ATTT và hồ sơ tổng hợp rủi ro → Đánh giá rủi ro cho từng tài sản → Triển khai các biện pháp quản lý và kỹ thuật để đưa rủi ro về mức chấp nhận được.

Vì công nghệ và bối cảnh mối đe dọa thay đổi liên tục, quản lý ATTT bắt buộc phải vận hành theo vòng lặp. Slide giới thiệu sớm bộ chuẩn **ISO/IEC 27000** (gồm các chuẩn con `27000` đến `27006`) và chu trình **Plan–Do–Check–Act (PDCA)** của `ISO/IEC 27001:2005` (`tr. 2, sl. 6–8`):
- **Plan (Lập kế hoạch):** Thiết lập chính sách, mục đích, tiến trình, thủ tục ATTT; đánh giá rủi ro; xây dựng kế hoạch xử lý rủi ro (chọn biện pháp kiểm soát hoặc chấp nhận rủi ro).
- **Do (Thực thi):** Triển khai kế hoạch xử lý rủi ro vào thực tế.
- **Check (Kiểm tra):** Giám sát và duy trì (rà soát) hiệu quả của kế hoạch xử lý rủi ro.
- **Act (Hành động):** Duy trì và cải tiến quá trình quản lý ATTT để đáp ứng các thay đổi đã nhận dạng và sự cố phát sinh.

**Ví dụ tình huống:** Một chuỗi nhà thuốc lưu hồ sơ đơn thuốc khách hàng trên máy chủ đám mây. Thay vì bỏ tiền mua tường lửa doanh nghiệp lớn vượt ngân sách để bảo vệ cả máy in hóa đơn (chi phí bất hợp lý), quản lý ATTT yêu cầu họ xác định rõ máy chủ dữ liệu khách hàng là tài sản trọng yếu, đánh giá nguy cơ bị đánh cắp hoặc mã hóa dữ liệu, rồi áp dụng phân quyền + sao lưu định kỳ + mã hóa ở mức chi phí phù hợp; sau mỗi lần mở thêm chi nhánh hoặc nâng cấp phần mềm bán hàng, vòng PDCA lại quay lại từ bước đánh giá rủi ro.

> **Lưu ý 2 tầng — Phạm vi Tài sản & Bộ chuẩn ISO/IEC 27000 / PDCA (`tr. 1–2, sl. 4, 6–8`):**
> - **Phạm vi Tài sản:** Slide 4 (`tr. 1`) liệt kê 3 nhóm ví dụ chính (*Phần cứng, Phần mềm, Thông tin*). Ở thực tế chuẩn ISO/IEC 27005 — và ngay chính Bước 1 của slide 20 (`tr. 5`) — tài sản cần xem xét còn mở rộng sang **con người**, **giao diện**, **dịch vụ** và **sứ mệnh/uy tín tổ chức**.
> - **Slide ghi gì (ISO 27000 & PDCA):** Gắn chặt `ISO/IEC 27001:2005` với chu trình **PDCA** và liệt kê bộ năm ban hành giai đoạn `2005–2010` (`27000:2009`, `27001:2005`, `27002:2005`, `27003:2010`, `27004:2009`, `27005:2008`, `27006:2007`). Đồng thời slide 8 (`tr. 2`) đặt *"Xây dựng kế hoạch xử lý rủi ro"* vào pha **Plan**.
> - **Bản chất chuẩn:** Hiện nay bản mới là `ISO/IEC 27001:2022` (từ bản `2013` trở đi, ISO không còn bắt buộc duy nhất mô hình PDCA). Riêng trong nội bộ chính slide bài này, ở Phần 5.2 (slide 50–51, `tr. 13`), tác giả trích sát nguyên văn `ISO/IEC 27001:2005` mục 4.2.2a nên lại đặt *"Xây dựng kế hoạch xử lý rủi ro"* ở đầu pha **Do** (còn `Plan` là lựa chọn phương án xử lý và lập Tuyên bố áp dụng). Khi thi cần đọc kỹ ngữ cảnh câu hỏi: hỏi theo định nghĩa khái quát PDCA (5.1.1) hay chi tiết từng đầu mục của ISO 27001:2005 (5.2).

---

### Mục 7.2 — Đánh giá rủi ro ATTT & 4 phương pháp tiếp cận (`tr. 3–5, sl. 9–18`)

**Đánh giá rủi ro ATTT (Security Risk Assessment)** là một **bộ phận cốt lõi** nằm trong quản lý rủi ro (`tr. 3, sl. 9`). Nó rà soát từng tài sản để nhận diện mối đe dọa và lượng hóa mức rủi ro, từ đó làm căn cứ trả lời hai việc: (1) đâu là **mức rủi ro chấp nhận được** cho từng loại tài sản, và (2) cần áp dụng kiểm soát gì để giữ rủi ro trong ngưỡng đó với chi phí hợp lý.

#### Bảng so sánh 4 phương pháp tiếp cận đánh giá rủi ro (`tr. 3–5, sl. 10–18`)

| Phương pháp | Bản chất triển khai | Ưu điểm nổi bật | Nhược điểm / Rủi ro | Quy mô tổ chức phù hợp |
|---|---|---|---|---|
| **Đường cơ sở** *(Baseline)* (`tr. 3, sl. 11–12`) | Áp ngay bộ kiểm soát cơ bản từ tài liệu chuẩn, quy tắc thực hành, best practices của ngành mà không phân tích sâu từng rủi ro riêng. | Không tốn chi phí/tài nguyên cho đánh giá chính thức; 1 bộ biện pháp nhân bản nhanh cho nhiều hệ thống. | Không xét kỹ đặc thù rủi ro từng nơi; chuẩn chung dễ lệch (**quá cao → tốn kém**, **quá thấp → mất an toàn**). | Quy mô **nhỏ**, nguồn lực hạn chế. |
| **Không chính thức** *(Informal)* (`tr. 4, sl. 13–14`) | Phân tích hệ thống của riêng tổ chức một cách không chính thức nhờ kinh nghiệm chuyên gia nội bộ hoặc tư vấn ngoài; **không** đánh giá toàn diện mọi tài sản. | Nhanh, chi phí thấp, không đòi hỏi kỹ năng phân tích rủi ro chuyên sâu; chính xác và sát hệ thống hơn Baseline. | Không toàn diện nên dễ **bỏ sót rủi ro nghiêm trọng**; kết quả **phụ thuộc quan điểm cá nhân**. | Quy mô **nhỏ và vừa**, nguồn lực tương đối hạn chế. |
| **Phân tích chi tiết** *(Detailed)* (`tr. 4, sl. 15–16`) | Đánh giá **toàn diện, chính thức** theo nhiều giai đoạn (tài sản → đe dọa & lỗ hổng → xác suất & hậu quả → chọn biện pháp). | Hiểu sâu từng rủi ro, **lý giải thuyết phục chi phí** đầu tư kiểm soát; làm hồ sơ nền tốt nhất khi nâng cấp, sửa đổi hệ thống. | Tốn rất nhiều thời gian, nguồn lực, chuyên gia trình độ cao; dễ gây **chậm trễ** việc triển khai bảo vệ. | **Chính phủ** (dịch vụ thiết yếu), tổ chức **quy mô lớn**, hoặc đơn vị cung cấp **hạ tầng truyền thông quốc gia**. |
| **Kết hợp** *(Combined)* (`tr. 5, sl. 17–18`) | Triển khai 3 tầng nối tiếp: **(1) Baseline** cho toàn bộ hệ thống → **(2) Informal** cho các thành phần rủi ro cao/trọng yếu → **(3) Detailed** cho toàn hệ thống. | Sớm tạo lớp bảo vệ hợp lý ngay từ đầu; dễ được **cấp quản lý ủng hộ**; giảm chi phí cho đa số tổ chức. | Nếu đánh giá khái quát ban đầu **sai lệch**, sẽ áp kiểm soát không phù hợp khiến hệ thống chịu rủi ro **trong lúc chờ đánh giá chi tiết**. | Quy mô **vừa và lớn**. |

```mermaid
flowchart LR
    subgraph Scale["Bậc thang chi phí & độ chi tiết theo quy mô tổ chức"]
        direction LR
        B["1. Đường cơ sở (Baseline)<br/>Nhỏ • Chi phí thấp<br/>Áp bộ chuẩn chung"] --> I["2. Không chính thức (Informal)<br/>Nhỏ & Vừa • Nhanh<br/>Chuyên gia đánh giá chọn lọc"]
        I --> D["3. Phân tích chi tiết (Detailed)<br/>Lớn / Chính phủ / Hạ tầng QG<br/>Toàn diện & Chính thức"]
    end

    subgraph Comb["4. Phương pháp kết hợp (Combined — Vừa & Lớn)"]
        direction LR
        C1["Tầng 1: Baseline<br/>(Toàn hệ thống)"] --> C2["Tầng 2: Informal<br/>(Thành phần rủi ro cao)"] --> C3["Tầng 3: Detailed<br/>(Đánh giá toàn diện)"]
    end

    C1 -.-> B
    C2 -.-> I
    C3 -.-> D
```

**Ví dụ tình huống (4 bối cảnh):** Một tiệm kế toán 10 nhân viên chỉ cần áp bộ kiểm soát cơ bản như bật tường lửa, cập nhật Windows, cài antivirus (*Baseline*). Một công ty phần mềm 40 người nhờ trưởng nhóm kỹ thuật rà soát nhanh server chứa mã nguồn và bỏ qua máy chấm công (*Informal*). Một ngân hàng nhà nước hoặc tổng công ty viễn thông quốc gia bắt buộc chạy quy trình chính thức toàn diện để bảo vệ hạ tầng thanh toán và giải trình ngân sách hàng chục tỷ (*Detailed*). Một sàn thương mại điện tử cỡ vừa–lớn sẽ phủ ngay cấu hình chuẩn lên toàn bộ máy chủ, cho chuyên gia kiểm tra gấp cổng thanh toán trước, rồi mới triển khai phân tích chi tiết toàn hệ thống (*Combined*).

> **Lưu ý 2 tầng — Dịch thuật dễ gây hiểu ngược (`tr. 5, sl. 18`):**
> - **Slide ghi gì:** Slide 18 ghi nhược điểm của phương pháp kết hợp là *"đánh giá ở mức cao trong giai đoạn đầu không chính xác"* và ưu điểm là *"bắt đầu bằng việc đánh giá rủi ro ở mức cao dễ nhận được sự ủng hộ của cấp quản lý"*.
> - **Bản chất chuẩn:** Cụm *"ở mức cao"* ở đây dịch sát chữ từ tiếng Anh **"high-level risk assessment"** — mang nghĩa **đánh giá ở tầm tổng quan / khái quát** (nhanh, chưa đi vào chi tiết), **không phải** *"đánh giá chuyên sâu trình độ cao"*. Hiểu đúng nghĩa *"tổng quan/khái quát"* thì câu văn ở slide 18 mới khớp logic hoàn toàn: đánh giá khái quát giúp lãnh đạo nhìn nhanh bức tranh tổng thể để duyệt kế hoạch, nhưng cũng chính vì khái quát nên dễ lệch và để hở rủi ro trong lúc chờ đánh giá chi tiết.

---

### Mục 7.3 — Quy trình 9 bước Phân tích chi tiết rủi ro ATTT (`tr. 5–7, sl. 19–27`)

Thay vì học thuộc lòng rời rạc 9 bước (`tr. 5–7, sl. 19–27`), hãy nhìn quy trình như một đường ống dữ liệu 3 chặng mạch lạc:

**Chặng 1 — Thu thập dữ liệu nền tảng (Bước 1 → Bước 4):**
1. **Bước 1 — Mô tả đặc điểm hệ thống (`tr. 5, sl. 20`):** Khảo sát phần cứng, phần mềm, giao diện, dữ liệu/thông tin, con người và sứ mệnh hệ thống để khoanh vùng được **ranh giới & chức năng**, **tính trọng yếu** và **tính nhạy cảm** của hệ thống/dữ liệu.
2. **Bước 2 — Nhận dạng các mối đe dọa (`tr. 6, sl. 21`):** Tổng hợp từ lịch sử bị tấn công, báo cáo từ các tổ chức chuyên ATTT và truyền thông đại chúng để lập **báo cáo các mối đe dọa**.
3. **Bước 3 — Nhận dạng các lỗ hổng bảo mật (`tr. 6, sl. 22`):** Đối chiếu các báo cáo đánh giá rủi ro cũ, nhận xét kiểm toán, yêu cầu an ninh và kết quả kiểm tra an ninh để rút ra **danh sách lỗ hổng tiềm tàng**.
4. **Bước 4 — Phân tích các kiểm soát (`tr. 6, sl. 23`):** Rà soát các kiểm soát **hiện có** và các kiểm soát **đã được lập kế hoạch** để lập danh sách kiểm soát (nhằm biết hiện tại ta đang có "lá chắn" gì).

**Chặng 2 — Định lượng & Xác định mức rủi ro (Bước 5 → Bước 7):**
5. **Bước 5 — Xác định xác suất rủi ro (`tr. 6, sl. 24`):** Kết hợp **động cơ** & **khả năng** của nguồn đe dọa (từ B2), **bản chất lỗ hổng** (từ B3) và **kiểm soát hiện có** (từ B4) để ước lượng khả năng sự cố xảy ra.
6. **Bước 6 — Phân tích các ảnh hưởng (`tr. 7, sl. 25`):** Đo lường thiệt hại nếu vi phạm bộ ba **toàn vẹn (Integrity), sẵn dùng (Availability) và bí mật (Confidentiality)** của tài sản, dựa trên phân tích ảnh hưởng sứ mệnh, tầm quan trọng tài sản, tầm quan trọng và tính nhạy cảm dữ liệu (từ B1).
7. **Bước 7 — Xác định các rủi ro (`tr. 7, sl. 26`):** Ghép kết quả **khả năng bị khai thác** (B5), **tầm quan trọng ảnh hưởng** (B6) và **sự phù hợp của các kiểm soát** hiện có/theo kế hoạch (B4) để chốt **danh sách các rủi ro và mức rủi ro tương ứng**.

**Chặng 3 — Khuyến nghị & Lập hồ sơ (Bước 8 → Bước 9):**
8. **Bước 8 — Đề xuất các kiểm soát (`tr. 7, sl. 27`):** Từ danh sách mức rủi ro vừa xác định, **đề xuất các biện pháp xử lý, kiểm soát rủi ro** nhằm giảm rủi ro xuống mức chấp nhận được *(Đầu vào bổ sung bên ngoài: Không)*.
9. **Bước 9 — Viết tài liệu kết quả phân tích (`tr. 7, sl. 27`):** Tổng hợp toàn bộ quá trình thành **Báo cáo đánh giá rủi ro** chính thức phục vụ lãnh đạo ra quyết định *(Đầu vào bổ sung bên ngoài: Không)*.

#### Bảng Đầu vào – Đầu ra của 9 bước (`tr. 5–7, sl. 20–27`)

| Bước | Tên bước | Đầu vào *(theo slide)* | Đầu ra *(theo slide)* |
|---:|---|---|---|
| **1** | Mô tả đặc điểm hệ thống | Phần cứng, phần mềm, giao diện; Dữ liệu/thông tin; Con người; Sứ mệnh hệ thống | Ranh giới & chức năng; Tính trọng yếu; Tính nhạy cảm |
| **2** | Nhận dạng mối đe dọa | Lịch sử tấn công; Dữ liệu tổ chức chuyên ATTT; Truyền thông đại chúng | Báo cáo các mối đe dọa đối với hệ thống |
| **3** | Nhận dạng lỗ hổng bảo mật | Báo cáo đánh giá rủi ro đã có; Nhận xét kiểm toán; Yêu cầu an ninh; Kết quả kiểm tra an ninh | Danh sách lỗ hổng bảo mật tiềm tàng |
| **4** | Phân tích các kiểm soát | Các kiểm soát hiện có; Các kiểm soát được lập kế hoạch | Danh sách kiểm soát hiện có và được lập kế hoạch |
| **5** | Xác định xác suất rủi ro | Động cơ nguồn đe dọa; Khả năng đe dọa; Bản chất lỗ hổng; Kiểm soát hiện có | Đánh giá xác suất rủi ro |
| **6** | Phân tích các ảnh hưởng | Ảnh hưởng sứ mệnh; Tầm quan trọng tài sản; Tầm quan trọng dữ liệu; Tính nhạy cảm dữ liệu | Đánh giá các ảnh hưởng *(vi phạm CIA)* |
| **7** | Xác định các rủi ro | Khả năng bị khai thác; Tầm quan trọng ảnh hưởng; Sự phù hợp của kiểm soát hiện có/kế hoạch | Các rủi ro và các mức rủi ro liên quan |
| **8** | Đề xuất các kiểm soát | **Không** *(không cần nguồn ngoài mới)* | Đề xuất các biện pháp xử lý, kiểm soát rủi ro |
| **9** | Viết tài liệu kết quả phân tích | **Không** *(không cần nguồn ngoài mới)* | **Báo cáo đánh giá rủi ro** |

```mermaid
flowchart LR
    subgraph S1["Chặng 1: Nền tảng (B1–B4)"]
        B1["B1: Mô tả đặc điểm<br/>hệ thống"]
        B2["B2: Nhận dạng<br/>mối đe dọa"]
        B3["B3: Nhận dạng<br/>lỗ hổng bảo mật"]
        B4["B4: Phân tích kiểm soát<br/>(hiện có & kế hoạch)"]
    end

    subgraph S2["Chặng 2: Định lượng (B5–B7)"]
        B5["B5: Xác định<br/>xác suất rủi ro"]
        B6["B6: Phân tích<br/>ảnh hưởng (CIA)"]
        B7["B7: Xác định các rủi ro<br/>& mức rủi ro"]
    end

    subgraph S3["Chặng 3: Khuyến nghị & Hồ sơ (B8–B9)"]
        B8["B8: Đề xuất<br/>các kiểm soát"]
        B9["B9: Viết tài liệu<br/>(Báo cáo ĐGRR)"]
    end

    B2 --> B5
    B3 --> B5
    B4 --> B5
    B1 --> B6
    B5 --> B7
    B6 --> B7
    B4 --> B7
    B7 --> B8
    B8 --> B9
```

**Ví dụ tình huống (cổng đăng ký học phần đại học):** `B1` khoanh vùng web + CSDL điểm (tính sẵn dùng và toàn vẹn cực trọng yếu) → `B2` nhận diện mối đe dọa DDoS và SQLi → `B3` rà báo cáo pentest cũ thấy còn lỗi tham số lọc đầu vào → `B4` kiểm kê hiện mới có tường lửa cơ bản, chưa có WAF → `B5` đánh giá xác suất bị khai thác *Cao* → `B6` đánh giá ảnh hưởng mất toàn vẹn điểm số là *Nghiêm trọng* → `B7` kết luận mức rủi ro *Cao* → `B8` đề xuất vá mã nguồn + triển khai WAF → `B9` xuất Báo cáo đánh giá rủi ro trình Ban giám hiệu.

> **Lưu ý 2 tầng — Nguồn chuẩn & Đầu vào "Không" ở Bước 8–9 (`tr. 7, sl. 27`):**
> - **Nguồn quy trình 9 bước:** Slide trình bày 9 bước nhưng không ghi tên chuẩn ngay tại 5.1.3; đây chính là mô hình **NIST SP 800-30 (2002)**. Ở bản sửa đổi **NIST SP 800-30 Rev.1 (2012)**, NIST gộp gọn còn 4 bước lớn (*Prepare → Conduct → Communicate → Maintain*), nhưng khi thi theo giáo trình phải giữ đúng **9 bước** này.
> - **Slide ghi gì (`Vào: Không`):** Cả B8 và B9 đều ghi đúng một chữ `Vào: Không` (`tr. 7, sl. 27`).
> - **Bản chất chuẩn:** Trong bảng gốc NIST SP 800-30 (2002), cột *Input* chỉ ghi các **nguồn dữ liệu bổ sung từ bên ngoài** cần nạp thêm ở bước đó; B8 và B9 không cần thu thập thêm dữ liệu ngoài mà chỉ tiêu thụ trực tiếp kết quả nội tại của B7 (và B1–B8). Nhớ rõ điều này để vừa chọn đúng `B8, B9` khi đề hỏi theo bảng slide, vừa không hiểu nhầm là hai bước này chạy độc lập không cần kết quả trước.

**Tiến trình tư duy phân biệt (Mục 7.1–7.3):**
1. Khi gặp bài toán chọn phương pháp đánh giá rủi ro, xét 2 biến *Quy mô* và *Cách tiếp cận*:
   - Nhỏ + áp chuẩn chung sẵn có → **Đường cơ sở (Baseline)**.
   - Nhỏ/vừa + nhờ chuyên gia xem nhanh nhưng không toàn diện → **Không chính thức (Informal)**.
   - Lớn / chính phủ / hạ tầng quốc gia + chính thức, toàn diện, giải trình chi phí → **Phân tích chi tiết (Detailed)**.
   - Vừa/lớn + làm nhanh tầng nền trước, soi trọng yếu, rồi mới phân tích chi tiết → **Kết hợp (Combined)**.
2. Khi gặp câu hỏi về vị trí trong quy trình 9 bước, nhớ trục nhân–quả:
   - Muốn tính **Xác suất (B5)** phải biết đủ *Đe dọa (B2) + Lỗ hổng (B3) + Kiểm soát hiện có (B4)*.
   - Muốn tính **Ảnh hưởng (B6)** phải quay về *Độ trọng yếu/nhạy cảm tài sản (B1)* xét theo bộ ba **CIA**.
   - Muốn chốt **Rủi ro (B7)** mới ghép *B5 + B6 + B4*.
   - Tách rạch ròi **B4** (*kiểm kê kiểm soát đã có/đã lên kế hoạch*) với **B8** (*đề xuất kiểm soát mới* — và vẫn chưa phải bước triển khai!).

**Bẫy trắc nghiệm thường gặp (Mục 7.1–7.3):**
1. **Đánh đồng Quản lý ATTT với "loại bỏ hoàn toàn rủi ro":** Sai — mục tiêu là giảm rủi ro về **mức chấp nhận được với chi phí phù hợp** (`tr. 1–2, sl. 4–5`).
2. **Nhầm quan hệ bao hàm giữa Quản lý rủi ro và Đánh giá rủi ro:** Đánh giá rủi ro chỉ là **một bộ phận** của quản lý rủi ro, không phải toàn bộ (`tr. 3, sl. 9`).
3. **Trộn thứ tự 3 bước của Phương pháp kết hợp:** Đúng thứ tự trong slide 17 là **Đường cơ sở (toàn hệ thống) → Không chính thức (thành phần rủi ro cao/trọng yếu) → Phân tích chi tiết (toàn diện)** — nhiều bạn dễ nhầm làm Phân tích chi tiết trước hoặc bỏ qua bước Không chính thức.
4. **Nhầm "Kiểm soát đã lập kế hoạch" giữa Bước 4 và Bước 5:** Bước 4 liệt kê cả kiểm soát *hiện có* lẫn *được lập kế hoạch*; Bước 5 (xác suất) slide chỉ ghi đầu vào là **các kiểm soát hiện có**, còn Bước 7 (xác định rủi ro) lại xét cả kiểm soát *hiện có hoặc theo kế hoạch* (`tr. 6–7, sl. 23–26`).
5. **Lẫn Bước 4 với Bước 8, hoặc tưởng Bước 8 đã là Thực thi:** Bước 4 là *Phân tích kiểm soát* (hiện trạng), Bước 8 là *Đề xuất kiểm soát* (khuyến nghị); việc phân tích lợi ích–chi phí, chọn lọc và triển khai nằm ở phần **Thực thi quản lý ATTT** (5.1.4).

---

### Mục 7.4 — Phân loại Kiểm soát ATTT (`tr. 8–9, sl. 29–35`)

Trong quản lý ATTT, ba thuật ngữ **Kiểm soát (*Control*)**, **Đảm bảo an toàn (*Safeguard*)** và **Biện pháp đối phó (*Countermeasure*)** có thể được **sử dụng tương đương, tráo đổi cho nhau** (`tr. 8, sl. 29`). Bản chất của chúng là phương tiện để quản lý rủi ro — có thể là chính sách, thủ tục, hướng dẫn, thực tế vận hành hoặc cấu trúc tổ chức — và có thể mang bản chất quản lý hành chính, kỹ thuật hoặc luật pháp.

Thay vì học 6 loại kiểm soát như 6 nhóm rời rạc loại trừ nhau, ta tách chúng theo **2 trục phân loại trực giao**:

#### Bảng A — Phân loại theo bản chất / chủ thể thực thi

| Loại kiểm soát | Bản chất & Trọng tâm | Chủ thể / Phương tiện chính | Ví dụ tiêu biểu |
|---|---|---|---|
| **Kiểm soát quản lý** *(Management controls)* (`tr. 8, sl. 31`) | Tập trung vào **chính sách, lập kế hoạch, hướng dẫn và chuẩn ATTT**; ảnh hưởng trực tiếp tới việc lựa chọn kiểm soát vận hành và kỹ thuật để giảm tổn thất và bảo vệ sứ mệnh tổ chức. | Lĩnh vực quản lý *(cấp lãnh đạo, phòng ATTT)* | Chính sách mật khẩu, kế hoạch ứng phó sự cố, đánh giá rủi ro định kỳ. |
| **Kiểm soát vận hành** *(Operational controls)* (`tr. 8, sl. 32`) | Giải quyết việc thực thi chính xác các chính sách/chuẩn, đảm bảo tính nhất quán trong vận hành ATTT và khắc phục khiếm khuyết vận hành đã nhận dạng. | **Chủ yếu bởi con người**, hơn là bởi hệ thống | Đào tạo nhận thức ATTT, quy trình bàn giao thiết bị, kiểm tra log thủ công, bảo vệ vật lý. |
| **Kiểm soát kỹ thuật** *(Technical controls)* (`tr. 9, sl. 33`) | Dùng đúng đắn các biện pháp bảo đảm an ninh để bảo vệ thông tin nhạy cảm và chức năng trọng yếu (từ đơn giản đến phức tạp). | **Phần cứng và phần mềm** trong hệ thống | Xác thực, trao quyền, thực thi kiểm soát truy nhập, mã hóa, tường lửa. |

#### Bảng B — Phân loại theo chức năng / thời điểm tác động

| Loại kiểm soát | Vai trò & Cách thức tác động | Ví dụ tiêu biểu |
|---|---|---|
| **Kiểm soát hỗ trợ** *(Supportive controls)* (`tr. 9, sl. 34`) | Là các kiểm soát chung nằm ở **lớp dưới**, có quan hệ với và được **sử dụng bởi nhiều kiểm soát khác**. | Hạ tầng định danh/xác thực nền, PKI, quản lý khóa, đồng bộ thời gian NTP. |
| **Kiểm soát ngăn ngừa** *(Preventive controls)* (`tr. 9, sl. 34`) | Tập trung **ngăn chặn vi phạm an ninh xảy ra** bằng cách khắc chế nỗ lực vi phạm chính sách hoặc khai thác lỗ hổng. | Tường lửa chặn gói tin xấu, kiểm soát truy nhập RBAC, khóa tài khoản sai mật khẩu. |
| **Kiểm soát phát hiện và phục hồi** *(Detection and recovery controls)* (`tr. 9, sl. 35`) | Đáp trả vi phạm an ninh theo 2 nhiệm vụ: **(1) cảnh báo** vi phạm/nỗ lực vi phạm/khai thác lỗ hổng, và **(2) cung cấp biện pháp phục hồi** tài nguyên tính toán bị ảnh hưởng. | IDS cảnh báo xâm nhập, rà soát nhật ký (*phát hiện*); bản sao lưu (*backup*), khôi phục thảm họa (*phục hồi*). |

```mermaid
flowchart TB
    subgraph Axis1["Trục 1: Theo bản chất thực thi"]
        direction LR
        M["Quản lý<br/>(Chính sách, kế hoạch, chuẩn)"]
        O["Vận hành<br/>(Chủ yếu bởi con người)"]
        T["Kỹ thuật<br/>(Phần cứng & phần mềm)"]
    end

    subgraph Axis2["Trục 2: Theo chức năng tác động"]
        direction LR
        S["Hỗ trợ<br/>(Lớp nền dùng chung)"]
        P["Ngăn ngừa<br/>(Chặn trước khi xảy ra)"]
        DR["Phát hiện & Phục hồi<br/>(Cảnh báo & khôi phục)"]
    end

    EX1["Ví dụ: Tường lửa<br/>(Kỹ thuật + Ngăn ngừa)"]
    EX2["Ví dụ: Rà log thủ công<br/>(Vận hành + Phát hiện)"]
    EX3["Ví dụ: Hạ tầng PKI<br/>(Kỹ thuật + Hỗ trợ)"]

    T --> EX1
    P --> EX1
    O --> EX2
    DR --> EX2
    T --> EX3
    S --> EX3
```

**Ví dụ giao điểm 2 trục:** Một **tường lửa** là kiểm soát *Kỹ thuật* (vì là phần cứng/phần mềm) đồng thời là *Ngăn ngừa* (chặn truy cập trái phép trước khi lọt vào). Việc **nhân viên kiểm toán rà log hàng tuần** là *Vận hành* (do con người làm) đồng thời là *Phát hiện* (tìm dấu hiệu vi phạm). **Hạ tầng khóa công khai PKI / định danh nền** là *Kỹ thuật* đồng thời là *Hỗ trợ* (cung cấp nền tảng cho nhiều kiểm soát mã hóa, chữ ký số và xác thực khác).

> **Lưu ý 2 tầng — Cách liệt kê phẳng của slide vs Chuẩn hiện đại (`tr. 8–9, sl. 30–35`):**
> - **Slide ghi gì:** Slide 30 (`tr. 8`) liệt kê phẳng 6 loại kiểm soát nối tiếp nhau và gộp chung **Phát hiện và phục hồi** (*Detection and recovery*) thành một nhóm duy nhất (bám theo khung **NIST SP 800-30** bản 2002).
> - **Bản chất chuẩn:** Thực chất 6 loại này thuộc **2 trục phân loại trực giao** (một biện pháp thường đồng thời mang 1 nhãn ở Bảng A và 1 nhãn ở Bảng B). Ngoài ra, chuẩn bảo mật hiện đại (như *NIST SP 800-53* / *CIS*) thường tách riêng **Phát hiện (*Detective*)** khỏi **Khắc phục/Phục hồi (*Corrective / Recovery*)**, và bổ sung thêm **Răn đe (*Deterrent*)** hay **Bù đắp (*Compensating*)**. Đi thi theo slide thì nhớ đúng 6 tên gọi và định nghĩa của từng mục.

---

### Mục 7.5 — 7 bước Thực thi quản lý ATTT, Kế hoạch đảm bảo an toàn & Thực thi tiếp tục (`tr. 7, 9–11; sl. 28, 36–44`)

Sau khi hoàn tất đánh giá rủi ro (đã có khuyến nghị ở Bước 8), tổ chức bước sang **Thực thi quản lý ATTT** gồm 2 pha nối tiếp (`tr. 7, sl. 28`):
- **Thực thi (*Implementation*):** Triển khai các kiểm soát đã chọn, gắn liền với nâng cao ý thức và đào tạo ATTT.
- **Thực thi tiếp tục (*Implementation Follow-up*):** Vòng duy trì gồm 4 mảng — bảo trì kiểm soát, kiểm tra hợp chuẩn, quản lý thay đổi & cấu hình, xử lý sự cố.

Quá trình thực thi đi theo **7 bước tuần tự** (`tr. 9, sl. 36`):
1. **Sắp xếp các hành động theo trật tự ưu tiên** *(ưu tiên rủi ro nghiêm trọng nhất trước)*.
2. **Đánh giá các lựa chọn kiểm soát được khuyến nghị** *(từ báo cáo đánh giá rủi ro)*.
3. **Thực hiện phân tích lợi ích – chi phí (*Cost–Benefit Analysis*)** *(cân đối giữa chi phí triển khai và thiệt hại giảm được)*.
4. **Lựa chọn các kiểm soát** *(chốt phương án tối ưu sau khi cân nhắc lợi ích – chi phí)*.
5. **Giao trách nhiệm cho các thành viên tham gia**.
6. **Xây dựng kế hoạch đảm bảo an toàn (*Security Plan*)**.
7. **Thực thi các kiểm soát đã chọn** *(đi kèm chặt chẽ với **đào tạo nâng cao ý thức ATTT** cho nhân viên nói chung và **đào tạo chuyên sâu** cho nhân viên ATTT — `tr. 10, sl. 39`)*.

**Kế hoạch đảm bảo an toàn (*Security Plan*, `tr. 10, sl. 37–38`):** Là tài liệu chỉ rõ 3 yếu tố nền tảng: **các phần việc sẽ làm**, **tài nguyên cần dùng** và **nhân sự chịu trách nhiệm**. Mục tiêu của nó là cụ thể hóa nhanh các hành động để khắc phục những vấn đề đã nhận dạng trong hồ sơ đánh giá rủi ro. Theo chuẩn hướng dẫn quản lý rủi ro năm **2002 của NIST** mà slide trích dẫn (`tr. 10, sl. 38`), tài liệu này nên chứa **8 thông tin chi tiết**:
1. **Các rủi ro** (sự kết hợp của tài sản / mối đe dọa / lỗ hổng).
2. **Các kiểm soát được khuyến nghị** (lấy từ đánh giá rủi ro).
3. **Các hành động ưu tiên** cho mỗi rủi ro.
4. **Các kiểm soát được chọn** (dựa trên phân tích lợi ích – chi phí).
5. **Các tài nguyên cần có** để thực thi kiểm soát đã chọn.
6. **Nhân sự chịu trách nhiệm**.
7. **Ngày bắt đầu và kết thúc** việc thực thi.
8. **Các yêu cầu bảo trì** và các nhận xét khác.

#### Bảng 4 trụ cột của Thực thi tiếp tục (*Implementation Follow-up*, `tr. 10–11, sl. 40–44`)

Môi trường CNTT và bối cảnh rủi ro thay đổi liên tục nên kiểm soát sau khi lắp đặt xong không được bỏ mặc; bất kỳ thay đổi hệ thống nào cũng phải được rà soát an ninh và cập nhật lại hồ sơ rủi ro nếu cần (`tr. 10, sl. 40`).

| Hoạt động | Mục tiêu & Nội dung cốt lõi | Điểm nhấn hay ra thi |
|---|---|---|
| **Bảo trì các kiểm soát an ninh** (`tr. 11, sl. 41`) | Xem xét định kỳ để chắc chắn kiểm soát chạy đúng mong muốn; nâng cấp khi có yêu cầu mới; đảm bảo thay đổi hệ thống không tác động tiêu cực tới kiểm soát; kiểm tra xem chưa xuất hiện mối đe dọa hoặc lỗ hổng mới nào. | Kiểm tra định kỳ & cập nhật theo yêu cầu/đe dọa mới. |
| **Kiểm tra hợp chuẩn an ninh** (`tr. 11, sl. 42`) | **Kiểm toán** việc quản lý ATTT (do nhân sự **bên trong hoặc bên ngoài** tổ chức thực hiện) nhằm đảm bảo phù hợp với kế hoạch an ninh. | Checklist **3 điểm**: (1) chính sách/kế hoạch đã tạo; (2) kiểm soát phù hợp đã chọn; (3) kiểm soát được sử dụng & bảo trì phù hợp. |
| **Quản lý thay đổi và cấu hình** (`tr. 11, sl. 43`) | **Quản lý thay đổi:** xem xét mọi đề xuất thay đổi hệ thống (do trục trặc, đe dọa/lỗ hổng mới, yêu cầu/nhiệm vụ mới) trên **3 mặt: vận hành, tính năng và an toàn**.<br>**Quản lý cấu hình:** lưu vết các cấu hình (danh sách phiên bản phần cứng, phần mềm) qua mỗi lần nâng cấp/thay đổi. | Thông tin quản lý cấu hình dùng để **khôi phục hệ thống (*rollback*)** khi thay đổi hoặc nâng cấp thất bại. |
| **Xử lý các sự cố** (`tr. 11, sl. 44`) | Gồm các thủ tục dùng để phản ứng lại các sự cố an ninh; gắn kết với đào tạo nâng cao ý thức cho người dùng và đào tạo chuyên sâu cho chuyên viên ATTT. | Cả pha *Thực thi* lẫn *Xử lý sự cố* đều nhấn mạnh **2 tầng đào tạo** (người dùng chung + chuyên viên ATTT). |

```mermaid
flowchart LR
    subgraph P1["Pha 1: Thực thi (7 bước)"]
        direction LR
        S1["B1: Ưu tiên<br/>hành động"] --> S2["B2: Đánh giá<br/>khuyến nghị"] --> S3["B3: Phân tích<br/>Lợi ích - Chi phí"] --> S4["B4: Lựa chọn<br/>kiểm soát"] --> S5["B5: Giao<br/>trách nhiệm"] --> S6["B6: Security Plan<br/>(8 mục NIST 2002)"] --> S7["B7: Thực thi &<br/>Đào tạo 2 tầng"]
    end

    subgraph P2["Pha 2: Thực thi tiếp tục (Follow-up)"]
        direction TB
        F1["Bảo trì kiểm soát"] --> F2["Kiểm tra hợp chuẩn"]
        F2 --> F3["Quản lý thay đổi<br/>& cấu hình"]
        F3 --> F4["Xử lý sự cố"]
        F4 --> F1
    end

    S7 --> P2
    F4 -.->|"Cập nhật hồ sơ rủi ro"| S1
```

**Ví dụ tình huống (vá và nâng cấp phần mềm kế toán):** Công ty xếp ưu tiên lỗi lộ mật khẩu là số 1 → so sánh giải pháp nâng cấp lên bản hỗ trợ MFA với việc viết lại hệ thống mới → **phân tích lợi ích–chi phí** thấy nâng cấp bản mới rẻ và nhanh hơn → chốt chọn → giao trưởng nhóm IT phụ trách → lập **Security Plan** ghi rõ hạn 15 ngày, ngân sách, lịch bảo trì → cài đặt và tập huấn kế toán dùng MFA (*Implementation*). Sau đó hàng quý rà soát xem MFA có bị tắt bừa không (*Bảo trì*), thuê kiểm toán viên kiểm tra hồ sơ (*Hợp chuẩn*), trước khi cập nhật bản vá phải **lưu lại số phiên bản HĐH/CSDL cũ** để nếu lỗi còn quay lui được (*Quản lý thay đổi & cấu hình*), và có kịch bản khóa phiên khẩn cấp nếu phát hiện đăng nhập lạ (*Xử lý sự cố*).

> **Lưu ý 2 tầng — Câu dịch ngược nghĩa ở slide 41 (`tr. 11, sl. 41`):**
> - **Slide ghi gì:** Gạch đầu dòng cuối của mục Bảo trì kiểm soát ghi *"Các mối đe dọa mới hoặc các lỗ hổng đã không trở thành được biết đến."*
> - **Bản chất chuẩn:** Đây là câu dịch sát từng chữ từ nguyên bản tiếng Anh trong NIST SP 800-30 (2002): *"new threats or vulnerabilities have not become known"* — ý chuẩn là **xác minh rằng chưa có mối đe dọa hay lỗ hổng mới nào phát sinh/được công bố** có thể làm vô hiệu hoặc suy yếu các kiểm soát hiện có (nếu có thì phải nâng cấp kiểm soát ngay).

---

### Mục 7.6 — Bộ chuẩn quản lý ATTT ISO/IEC 27000 (`tr. 12–14, sl. 45–55`)

Bộ chuẩn **ISO/IEC 27000** là bộ chuẩn quản lý ATTT được tham chiếu rộng rãi nhất (`tr. 12, sl. 46`). Tiền thân của nó là tiêu chuẩn Anh `BS 7799`: nhánh `BS 7799:1` trở thành **ISO/IEC 17799** (năm `2000`, do ISO & IEC soạn thảo) → sửa thành **ISO/IEC 17799:2005** → đổi tên năm **2007** thành **ISO/IEC 27002**; còn nhánh `BS 7799:2` trở thành **ISO/IEC 27001:2005** (`tr. 12, sl. 46; tr. 14, sl. 54`).

#### Bảng so sánh `ISO/IEC 27001` vs `ISO/IEC 27002`

| Tiêu chí | ISO/IEC 27001 *(2005)* (`tr. 12, sl. 48`) | ISO/IEC 27002 (`tr. 12, sl. 46–47`) |
|---|---|---|
| **Nguồn gốc** | Từ `BS 7799:2`. | Từ `BS 7799:1` → `ISO/IEC 17799` (2000 / 2005), đổi tên 2007. |
| **Bản chất vai trò** | Đặc tả yêu cầu để **cài đặt Hệ thống quản lý ATTT (ISMS)** và thực thi yêu cầu của `27002` theo chu kỳ **PDCA**. | **Quy phạm thực hành** (*Code of Practice*), cung cấp **127 điều** khuyến nghị nền tảng giúp khởi tạo, thực hiện và duy trì ATTT. |
| **Phạm vi chỉ dẫn** | **Chỉ tập trung vào những việc PHẢI làm (*What*)**, **không** chỉ cách thức thực hiện (*How*). | Đề ra **khuyến nghị / thực tế quản lý** rộng trên nhiều lĩnh vực để tổ chức tự xây chuẩn riêng. |
| **Chứng nhận ISMS** | Là chuẩn **dùng để chứng nhận** (cấp chứng chỉ ISMS). | **Không** dùng độc lập để cấp chứng nhận (đóng vai trò tài liệu hướng dẫn/tham khảo). |

#### Bảng chi tiết chu trình PDCA trong `ISO/IEC 27001:2005` (`tr. 13–14, sl. 49–53`)

| Pha | Các công việc cụ thể theo slide *(ISO/IEC 27001:2005)* | Điểm neo dễ ra thi |
|---|---|---|
| **1. Plan** *(Lập kế hoạch)* (`tr. 13, sl. 50`) | (1) Đề ra phạm vi ISMS; (2) Đề ra chính sách ISMS; (3) Đề ra hướng tiếp cận đánh giá rủi ro; (4) Nhận dạng rủi ro; (5) Đánh giá rủi ro; (6) Nhận dạng & đánh giá lựa chọn xử lý rủi ro; (7) Lựa chọn mục tiêu kiểm soát và biện pháp kiểm soát; **(8) Chuẩn bị tuyên bố/báo cáo áp dụng (*Statement of Applicability*)**. | Kết thúc pha Plan bằng **tuyên bố/báo cáo áp dụng** (SoA) và *lựa chọn* biện pháp kiểm soát (chưa thực thi). |
| **2. Do** *(Thực thi)* (`tr. 13, sl. 51`) | (1) **Xây dựng kế hoạch xử lý rủi ro**; (2) Thực thi kế hoạch xử lý rủi ro; (3) Thực thi các kiểm soát; (4) Đào tạo chuyên môn & giáo dục ý thức; (5) Quản lý các hoạt động; (6) Quản lý các tài nguyên; **(7) Thực thi các thủ tục phát hiện và phản ứng sự cố an ninh**. | Cả *xây dựng kế hoạch xử lý rủi ro* lẫn *phát hiện & phản ứng sự cố* đều được slide 51 đặt ở **Do**. |
| **3. Check** *(Kiểm tra)* (`tr. 13, sl. 52`) | (1) Thực thi thủ tục giám sát; (2) Đánh giá thường xuyên tính hiệu quả ISMS; (3) Thực hiện **kiểm toán (*audits*) nội bộ** với ISMS; (4) Đánh giá thường xuyên ISMS bởi **bộ phận quản lý**; (5) Ghi lại các hành động và sự kiện ảnh hưởng đến ISMS. | Gắn với **giám sát, kiểm toán nội bộ, rà soát lãnh đạo** và ghi nhật ký sự kiện ISMS. |
| **4. Act** *(Hành động)* (`tr. 14, sl. 53`) | (1) Thực hiện các cải tiến đã nhận dạng; (2) Thực hiện hành động **sửa chữa và ngăn chặn**; (3) Áp dụng các bài học kinh nghiệm; (4) Thảo luận kết quả với các bên quan tâm; (5) Đảm bảo các cải tiến đạt mục tiêu. | Trọng tâm là **cải tiến liên tục**, hành động khắc phục–phòng ngừa và truyền đạt kết quả. |

#### Bảng danh sách đầy đủ các chuẩn con họ ISO/IEC 27000 (`tr. 2, sl. 6 & tr. 14, sl. 54–55`)

| Chuẩn con | Trạng thái & Năm *(bảng sl. 54–55)* | Năm ghi ở `sl. 6` | Vai trò / Nội dung cốt lõi *(theo slide)* |
|---|---|---|---|
| **27000** | Đã ban hành (`2009`) | `2009` | Khái quát và định nghĩa **thuật ngữ** cho toàn bộ họ chuẩn. |
| **27001** | Đã ban hành (`2005`) | `2005` | Đặc tả yêu cầu **ISMS** (kế thừa `BS 7799:2`). |
| **27002** | Đã ban hành (`2007`) | `2005` | Quy phạm thực hành quản lý ATTT (đổi tên từ `ISO/IEC 17799`, từ `BS 7799:1`). |
| **27003** | *Planned* (`Expected 2010`) | `2010` | **Hướng dẫn thực thi** ISMS. |
| **27004** | Đã ban hành (`2009`) | `2009` | **Đo kiểm và chỉ số** ATTT (*Measurements and Metrics*). |
| **27005** | Đã ban hành (`2008`) | `2008` | **Quản lý rủi ro ISMS** — hỗ trợ `27001`, nhưng **không khuyến nghị 1 phương pháp đánh giá rủi ro cụ thể**. |
| **27006** | Đã ban hành (`2007`) | `2007` | Yêu cầu cho các **tổ chức kiểm toán và chứng nhận ISMS**. |
| **27007** | *Planned* | — | Hướng dẫn **kiểm toán hệ thống quản lý** ISMS (*Focuses on management systems*). |
| **27008** | *Planned* | — | Hướng dẫn **kiểm toán các kiểm soát an ninh** (*Focuses on security controls*). |
| **27013** | *Planned* | — | Hướng dẫn **tích hợp triển khai** `ISO/IEC 20000-1` (ITSM) và `ISO/IEC 27001`. |
| **27014** | *Planned* | — | **Khung quản trị** ATTT (*Governance Framework*). |
| **27015** | *Planned* | — | Hướng dẫn quản lý ATTT cho ngành **tài chính và bảo hiểm**. |

```mermaid
flowchart LR
    subgraph Family["Họ chuẩn ISO/IEC 27000"]
        direction TB
        BS1["BS 7799:1"] --> I17["ISO/IEC 17799<br/>(2000 / 2005)"] --> I02["ISO/IEC 27002<br/>(127 điều khuyến nghị)"]
        BS2["BS 7799:2"] --> I01["ISO/IEC 27001:2005<br/>(ISMS - Chỉ nói What)"]
        SUP["Chuẩn hỗ trợ:<br/>27000 (Thuật ngữ)<br/>27003–27008 (Thực thi, Đo kiểm,<br/>Rủi ro, Chứng nhận & Kiểm toán)"]
        I02 -.-> I01
        SUP -.-> I01
    end

    subgraph PDCA["Vòng PDCA (ISO/IEC 27001:2005)"]
        direction TB
        PL["Plan<br/>(Phạm vi, Chính sách, ĐGRR, SoA)"] --> DO["Do<br/>(Lập & chạy KHRR, Đào tạo, Sự cố)"]
        DO --> CH["Check<br/>(Giám sát, Audit nội bộ, Rà soát)"]
        CH --> AC["Act<br/>(Cải tiến, Sửa chữa & Ngăn chặn)"]
        AC --> PL
    end

    I01 --> PL
```

#### Sự khác biệt & Cách phân biệt các chuẩn ISO/IEC 27000

Để không học vẹt rời rạc từng mã số, bạn chỉ cần xếp cả họ `ISO/IEC 27000` vào **4 nhóm vai trò rõ rệt**:
- **Nhóm Khung gốc & Chứng nhận (ngôn ngữ bắt buộc *"shall"* / *What*):**
  - **`27000`:** *Từ điển & bản đồ tổng quan* cho toàn họ chuẩn — **không** dùng để chứng nhận.
  - **`27001`:** *Xương sống yêu cầu ISMS* (điều khoản bắt buộc *"shall"*) — là **chuẩn duy nhất trong lõi `27000–27015` dùng để cấp chứng nhận ISMS**.
- **Nhóm Hướng dẫn triển khai & Vận hành (ngôn ngữ khuyến nghị *"should"* / *How* — không tự chứng nhận):**
  - **`27002`:** Cẩm nang giải thích chi tiết **từng biện pháp kiểm soát** (`127` điều cũ; `93` biện pháp bản `2022`).
  - **`27003`:** Sổ tay **triển khai dự án** để xây dựng và vận hành cả hệ thống ISMS.
  - **`27004`:** Khung **đo lường, giám sát và chỉ số** hiệu quả ISMS.
  - **`27005`:** Phương pháp luận **quản lý rủi ro ISMS** (hỗ trợ `27001`, không ép 1 phương pháp duy nhất).
- **Nhóm Kiểm toán & Cấp chứng chỉ:**
  - **`27006`:** Quy định bắt buộc dành cho **tổ chức kiểm toán & cấp chứng nhận** (*luật chơi cho trọng tài*).
  - **`27007`:** Hướng dẫn kiểm toán **hệ thống quản lý ISMS** (chính sách, quy trình, lãnh đạo).
  - **`27008`:** Hướng dẫn kiểm toán / đánh giá kỹ thuật **các kiểm soát an ninh** (cấu hình, mã nguồn, mạng…).
- **Nhóm Tích hợp, Quản trị & Mở rộng chuyên ngành:**
  - **`27013`:** Tích hợp triển khai đồng thời `ISO/IEC 20000-1` (ITSM) và `ISO/IEC 27001`.
  - **`27014`:** Khung **quản trị ATTT cấp lãnh đạo / HĐQT (*Governance*)** — định hướng chiến lược, khác với vận hành ISMS hằng ngày.
  - **`27015`:** Hướng dẫn ngành tài chính & bảo hiểm *(có trên slide; thực tế đã bị rút bỏ)*.
  - *Mở rộng hiện đại ngoài slide:* **`27017`** (kiểm soát bảo mật **điện toán đám mây**), **`27018`** (bảo vệ **PII trên đám mây công cộng**), **`27701`** (Hệ thống quản lý thông tin quyền riêng tư **PIMS** — chuẩn mở rộng có thể chứng nhận gắn với `27001/27002`).

| Cặp / Nhóm chuẩn dễ nhầm | Điểm khác biệt cốt lõi | Chứng nhận được không? |
|---|---|---|
| **`27001` vs `27002`** | `27001` đặt ra **yêu cầu bắt buộc (*What / shall*)** cho cả ISMS; `27002` chỉ là **cẩm nang hướng dẫn (*How / should*)** cho từng kiểm soát an ninh. | `27001`: **Có** • `27002`: **Không**. |
| **`27002` vs `27003`** | `27002` đi sâu **từng kiểm soát cụ thể** (mật khẩu, tường lửa, sao lưu…); `27003` hướng dẫn **lộ trình dự án dựng cả ISMS** (phạm vi, chính sách, vai trò, PDCA). | Cả hai: **Không**. |
| **`27006` vs `27007` vs `27008`** | `27006` = quy tắc cho **đơn vị cấp chứng chỉ**; `27007` = cách kiểm toán **hệ thống quản lý**; `27008` = cách đánh giá kỹ thuật **từng kiểm soát**. | Không cấp cho DN (riêng `27006` dành cho tổ chức chứng nhận). |
| **`27001` vs `27014`** | `27001` = **Quản lý (*Management*)** để xây & vận hành ISMS; `27014` = **Quản trị (*Governance*)** để HĐQT/lãnh đạo định hướng, giám sát & chịu trách nhiệm chiến lược. | `27001`: **Có** • `27014`: **Không**. |
| **`27001` vs `27701`** *(mở rộng)* | `27001` bảo vệ **an toàn thông tin nói chung (CIA)**; `27701` mở rộng thêm lớp **bảo vệ dữ liệu cá nhân / quyền riêng tư (PIMS)**. | Cả hai: **Có** (`27701` là phần mở rộng). |

**Ví dụ ẩn dụ — "Xây một tòa nhà ISMS":**
`27000` là **cuốn từ điển** thuật ngữ xây dựng • `27001` là **tiêu chuẩn bắt buộc để được nghiệm thu cấp giấy phép** • `27003` là **sổ tay quản lý tiến độ dự án** dựng cả tòa nhà • `27002` là **catalogue chọn từng loại khóa cửa, camera, cửa chống cháy** • `27005` là **phương pháp khảo sát nguy cơ cháy nổ/đột nhập** • `27004` là **bộ đồng hồ đo** xem hệ thống an ninh hoạt động hiệu quả chưa • `27006` là **luật dành cho cơ quan cấp phép** (chứ không phải cho chủ nhà) • `27007` là **hướng dẫn thanh tra hồ sơ quản lý** tòa nhà • `27008` là **hướng dẫn kỹ sư kiểm tra thử từng ổ khóa, từng cánh cửa**.

> **Lưu ý 2 tầng — 4 điểm quan trọng của bộ chuẩn ISO/IEC 27000 (`tr. 2, 12–14`):**
> 1. **Nhan đề tiếng Anh ở slide 46:** Slide ghi *"Bộ chuẩn ISO 27000 là bộ chuẩn về quản lý ATTT (Code of Practice for Information Security Management)"*. Thực chất cụm tiếng Anh đó là **nhan đề của riêng `ISO/IEC 17799 / 27002`**, còn toàn bộ họ `27000` là *Information Security Management Systems (ISMS) family of standards*.
> 2. **Lệch năm nội bộ giữa slide 6 và bảng slide 54–55:** Slide 6 ghi `27002:2005` và `27003:2010`, trong khi bảng ở slide 54–55 ghi `27002` năm `2007` (năm chính thức đổi số hiệu từ `17799:2005`) và ghi `27003` đang ở trạng thái *Planned — Expected in 2010*. (Chứng tỏ slide bài giảng được biên soạn từ tài liệu gốc giai đoạn 2009–2010.)
> 3. **Lệch vị trí *"Xây dựng kế hoạch xử lý rủi ro"* trong nội bộ bài:** Slide 8 (`5.1.1`) đặt việc này ở pha **Plan**, nhưng slide 51 (`5.2`) trích nguyên văn `ISO/IEC 27001:2005` lại đặt *"Xây dựng kế hoạch xử lý rủi ro"* (cùng *"phát hiện và phản ứng sự cố"*) ở pha **Do**. Khi làm trắc nghiệm cần nhìn rõ ngữ cảnh câu hỏi hỏi theo tổng quan `5.1.1` hay chi tiết `ISO 27001:2005` ở `5.2`.
> 4. **Cập nhật thực tế hiện đại:** Phiên bản mới nhất hiện nay là **`ISO/IEC 27001:2022`** & **`ISO/IEC 27002:2022`** (đã rút gọn kiểm soát xuống **93 biện pháp** theo 4 nhóm: Tổ chức, Con người, Vật lý, Công nghệ — thay vì 127 điều cũ); chuẩn **`ISO/IEC 27015`** cũng đã bị rút bỏ. Khi đi thi vẫn bám sát số liệu slide (`127 điều`, `27001:2005`, bảng `sl. 54–55`).

**Tiến trình tư duy phân biệt (Mục 7.4–7.6):**
1. **Phân biệt 6 loại kiểm soát theo 2 câu hỏi:**
   - *Ai/cái gì thực thi?* → Lãnh đạo/chính sách = **Quản lý**; con người làm theo thủ tục = **Vận hành**; phần cứng/phần mềm tự thực thi = **Kỹ thuật**.
   - *Tác động lúc nào/vai trò gì?* → Nền móng dùng chung = **Hỗ trợ**; chặn trước khi xảy ra = **Ngăn ngừa**; báo động & khôi phục sau/khi xảy ra = **Phát hiện & phục hồi**.
2. **Phân biệt Quản lý thay đổi vs Quản lý cấu hình:**
   - *Trước khi sửa:* xét duyệt xem thay đổi có ảnh hưởng vận hành, tính năng, an toàn không → **Quản lý thay đổi**.
   - *Trong/sau khi sửa:* ghi lại danh sách phiên bản phần cứng/phần mềm để cần thì khôi phục lại được → **Quản lý cấu hình**.
3. **Phân biệt `27001` – `27002` và bộ ba kiểm toán `27006` – `27007` – `27008`:**
   - `27001` = khung yêu cầu **ISMS** (**PHẢI làm gì**, dùng chứng nhận); `27002` = **127 điều** khuyến nghị thực hành.
   - `27006` = yêu cầu cho **tổ chức đi kiểm toán/cấp chứng chỉ ISMS**; `27007` = hướng dẫn kiểm toán **hệ thống quản lý**; `27008` = hướng dẫn kiểm toán **các kiểm soát an ninh**.

**Bẫy trắc nghiệm thường gặp (Mục 7.4–7.6):**
1. **Nhầm `ISO/IEC 27001` hướng dẫn chi tiết cách làm (*How*):** Sai — slide 48 khẳng định rõ nó chỉ nói **những việc phải làm (*What*)**, **không** chỉ cách thức thực hiện.
2. **Nhầm `ISO/IEC 27005` ép dùng 1 phương pháp đánh giá rủi ro duy nhất:** Sai — bảng slide 54 ghi rõ *"`27005` hỗ trợ `27001`, nhưng **không** khuyến nghị một phương pháp rủi ro cụ thể"*.
3. **Nhầm *Kiểm soát vận hành* (*Operational*) do máy móc tự chạy:** Sai — slide 32 nhấn mạnh đây là cơ chế/thủ tục thực thi **chủ yếu bởi con người**; phần cứng/phần mềm là *Kiểm soát kỹ thuật*.
4. **Đảo vị trí *Phân tích lợi ích – chi phí* ra sau bước *Lựa chọn kiểm soát*:** Trong 7 bước thực thi (`tr. 9, sl. 36`), **Phân tích lợi ích – chi phí (bước 3)** bắt buộc đứng **trước** **Lựa chọn kiểm soát (bước 4)**.
5. **Nhầm pha của *Phát hiện & phản ứng sự cố* và *Xây dựng kế hoạch xử lý rủi ro* trong `ISO/IEC 27001:2005`:** Theo slide 51 (`tr. 13`), cả hai đều nằm trong pha **Do**, không phải *Check* hay *Plan* (lưu ý ngoại lệ câu chữ ở slide 8 mục 5.1.1).
6. **Lẫn ba mã `27006`, `27007`, `27008`:** Nhớ từ khóa định danh ngắn: `27006` = **tổ chức chứng nhận**, `27007` = **hệ thống quản lý**, `27008` = **kiểm soát an ninh**.

---

### Mục 7.7 — Pháp luật, Đạo đức, Chính sách, Trách nhiệm tổ chức & 4 kiểu luật (`tr. 14–16, sl. 56–62`)

Pháp luật và chính sách là khung bảo vệ không thể thiếu cho thông tin, hệ thống và mạng (`tr. 15, sl. 57`). Người làm ATTT có ba nhiệm vụ gắn liền: luôn nắm vững môi trường pháp lý và các quy định hiện hành; thực hiện mọi công việc **nằm trong khuôn khổ luật pháp cho phép**; và giáo dục ý thức về pháp luật, đạo đức ATTT cho cán bộ quản lý lẫn nhân viên để mọi người dùng đúng mục đích các công nghệ bảo vệ ATTT.

#### Bảng so sánh 3 trụ cột: Luật (*Law*) – Đạo đức (*Ethics*) – Chính sách (*Policy*)

| Tiêu chí | Luật (*Law*) (`tr. 15, sl. 58, 60`) | Đạo đức (*Ethics*) (`tr. 15, sl. 58`) | Chính sách (*Policy*) (`tr. 15, sl. 60`) |
|---|---|---|---|
| **Bản chất** | Các điều khoản bắt buộc hoặc cấm những hành vi cụ thể *(thường được xây dựng từ các vấn đề đạo đức)*. | Định nghĩa những hành vi **xã hội chấp nhận được**. | "Luật" nội bộ của tổ chức (quy định, nội quy) về hành vi chấp nhận được tại nơi làm việc, kèm chế tài xử phạt. |
| **Nguồn gốc / Phạm vi** | Cấp quốc gia / lãnh thổ; một số hành vi phi đạo đức được luật hóa toàn cầu (trộm, cướp, cưỡng dâm, bạo hành trẻ em…). | Dựa trên đặc điểm **văn hóa**, do đó có thể **khác nhau** giữa các dân tộc, nhóm người. | Riêng trong từng tổ chức; phải soạn kỹ, đầy đủ, đúng đắn và áp dụng công bằng. |
| **Cơ quan thực thi** | Được thực thi bởi **cơ quan chính quyền**. | **Không** được thực thi bởi cơ quan chính quyền. | Thực thi trong **nội bộ tổ chức**. |
| **Giá trị của lời bào chữa "không biết"** | **Luật luôn bắt buộc** *(không thể lấy lý do không biết luật để miễn trách nhiệm)*. | Không có chế tài cưỡng chế nhà nước. | **Thiếu hiểu biết chính sách là 1 cách bào chữa chấp nhận được** *(nếu tổ chức không truyền đạt rõ)*. |

**Năm yêu cầu bắt buộc của Chính sách (`tr. 16, sl. 61`):** Chính vì *"không biết chính sách"* là lời bào chữa hợp lệ, mọi chính sách ATTT muốn xử phạt được nhân viên đều phải đáp ứng **5 yêu cầu** để khóa chặt kẽ hở này:
1. **Phổ biến (*Dissemination*):** Phải có khả năng phổ biến rộng rãi bằng tài liệu giấy hoặc điện tử.
2. **Xem xét (*Review*):** Nhân viên phải xem và hiểu được — cần cung cấp trên **nhiều ngôn ngữ** *(ví dụ tiếng Anh và tiếng địa phương)*.
3. **Có thể hiểu (*Comprehension*):** Rõ ràng, dễ hiểu; tổ chức cần **điều tra/khảo sát** mức độ nắm bắt chính sách của nhân viên.
4. **Tuân thủ (*Obligation*):** Có cơ chế để nhân viên **cam kết thực hiện** — thông qua ký văn bản cam kết hoặc tick vào ô xác nhận tuân thủ.
5. **Áp dụng đồng đều, bình đẳng (*Uniform enforcement*):** Thực thi nhất quán với **mọi nhân viên**, không ưu tiên ngoại lệ nào, **kể cả người quản lý**.

*(Lưu ý thuật ngữ nhỏ: Trong giáo trình tiếng Anh gốc, tiêu chí thứ 4 thường gọi là **Compliance**, còn slide 61 ghi **Obligation** — nên nhớ cả cặp để đi thi không bỡ ngỡ.)*

**Trách nhiệm của tổ chức (*Organizational Liability*, `tr. 15, sl. 59`):** *Slide gõ `Organization Liaibility`.* Đây là trách nhiệm trước pháp luật của một tổ chức **mở rộng ngoài phạm vi luật hình sự và luật hợp đồng**, bao gồm cả **trách nhiệm hoàn trả và đền bù** cho những hành vi sai trái. Nếu nhân viên làm việc phi pháp hoặc phi đạo đức gây thiệt hại cho cá nhân/tổ chức khác, **bản thân công ty/tổ chức đó vẫn phải chịu trách nhiệm pháp lý và tài chính**.
- **Ví dụ tình huống (`sl. 59`):** Bảo vệ một siêu thị giam giữ hoặc hành hung khách hàng gây thương tích → nhân viên bảo vệ có thể bị bắt tạm giam để điều tra, **đồng thời siêu thị vẫn phải có trách nhiệm đền bù cho khách hàng**.

#### Bảng 4 kiểu luật (`tr. 16, sl. 62`)

| Kiểu luật | Phạm vi & Đặc điểm cốt lõi *(theo slide)* |
|---|---|
| **Luật dân sự (*Civil Law*)** | Điều chỉnh các quan hệ dân sự giữa các tổ chức và cá nhân trong một quốc gia. |
| **Luật hình sự (*Criminal Law*)** | Điều chỉnh các hành vi **gây hại cho xã hội** và **nhà nước chủ động thực thi**. |
| **Luật công cộng (*Public Law*)** | Quy định cấu trúc của các đơn vị hành chính *(quốc hội, chính phủ và các đơn vị trực thuộc)*, quan hệ giữa các tổ chức và quan hệ với chính phủ các nước khác. **Ví dụ:** Hiến pháp, luật hành chính. |
| **Luật riêng (*Private Law*)** | Điều chỉnh các quan hệ trong **phạm vi hẹp** như gia đình, thương mại, lao động và quan hệ giữa các cá nhân với tổ chức. |

```mermaid
flowchart TB
    subgraph Pillars["3 trụ cột điều chỉnh hành vi ATTT"]
        direction LR
        ETH["Đạo đức (Ethics)<br/>Dựa trên văn hóa xã hội<br/>Không cưỡng chế nhà nước"]
        POL["Chính sách (Policy)<br/>Nội bộ tổ chức<br/>Không biết: ĐƯỢC bào chữa<br/>⇒ Cần đủ 5 yêu cầu (sl. 61)"]
        LAW["Pháp luật (Law)<br/>Cơ quan chính quyền thực thi<br/>Luôn bắt buộc<br/>4 kiểu: Dân sự, Hình sự, Công, Riêng"]
    end

    LIAB["Trách nhiệm tổ chức (Organizational Liability)<br/>Nhân viên vi phạm gây thiệt hại<br/>⇒ Tổ chức vẫn phải hoàn trả & đền bù"]
    CODE["Quy tắc ứng xử nghề nghiệp<br/>ACM / ISSA / VNISA (2015)<br/>Chỉ mang tính khuyến nghị"]

    ETH -.-> CODE
    POL --> LIAB
    LAW --> LIAB
```

> **Lưu ý 2 tầng — Giao thoa 4 kiểu luật & Lỗi gõ ở *Public Law* (`tr. 16, sl. 62`):**
> - **2 cặp phân loại giao thoa:** 4 kiểu luật ở slide 62 thực chất bắt nguồn từ **2 trục có giao thoa** (*Civil vs Criminal* và *Public vs Private*), không phải 4 nhóm tách rời tuyệt đối.
> - **Slide ghi gì (*Public Law*):** *"các quan hệ giữa công dân với công dân, giữa các tổ chức và quan hệ với các chính phủ các nước khác"*.
> - **Bản chất chuẩn:** Luật công (*Public Law*) điều chỉnh quan hệ giữa **nhà nước / cơ quan công quyền với công dân**, còn quan hệ giữa **công dân với công dân** thuộc về *Luật tư (Private Law)* / *Luật dân sự (Civil Law)*.

---

### Mục 7.8 — Hệ thống Pháp luật quốc tế (Mỹ, EU/WTO) & Pháp luật Việt Nam về ATTT (`tr. 16–18, sl. 63–69`)

#### Bảng 1: Năm nhóm Luật ATTT của Hoa Kỳ (`tr. 16–17, sl. 63–66`)

| Nhóm luật | Tên đạo luật & Năm | Nội dung trọng tâm *(mốc nhớ nhanh để thi)* |
|---|---|---|
| **Tội phạm máy tính** (`sl. 64`) | `Computer Fraud and Abuse Act (CFAA)` — `1986` | Quy định về tội phạm lừa đảo và lạm dụng máy tính. |
| | `Computer Security Act` — `1987` | Đề ra các nguyên tắc đảm bảo an toàn cho hệ thống máy tính. |
| | `National Information Infrastructure Protection Act` — `1996` | Bản sửa đổi của `CFAA`, tăng khung hình phạt một số tội phạm máy tính **đến 20 năm tù**. |
| | `USA PATRIOT Act` — `2001` & bản mở rộng *Improvement and Reauthorization Act* | Cấp thêm quyền hạn cho cơ quan chính quyền nhằm phòng chống khủng bố hiệu quả hơn. |
| **Quyền riêng tư** (`sl. 65`) | `Federal Privacy Act` — `1974` | Luật Liên bang Mỹ bảo vệ quyền riêng tư người dùng. |
| | `Electronic Communications Privacy Act (ECPA)` — `1986` | Bảo vệ quyền riêng tư trong các **giao tiếp điện tử**. |
| | `HIPAA` — `1996` *(Health Insurance Portability and Accountability Act)* | Bảo vệ tính bí mật và an toàn của **dữ liệu y tế** người bệnh; vi phạm có thể bị phạt **đến 250.000 USD hoặc 10 năm tù**. |
| | `Financial Services Modernization Act / Gramm-Leach-Bliley Act (GLBA)` — `1999` | Điều chỉnh hoạt động ATTT của **ngân hàng, bảo hiểm và các công ty chứng khoán** *(slide dịch là "hãng an ninh")*. |
| **Xuất khẩu & chống gián điệp** (`sl. 66`) | `Economic Espionage Act` — `1996` | Phòng chống giao dịch liên quan đến **bí mật kinh tế và công nghệ**. |
| | `Security and Freedom through Encryption Act` — `1999` | Quy định các vấn đề liên quan đến sử dụng **mã hóa** trong đảm bảo an toàn và tự do thông tin. |
| **Bản quyền** (`sl. 66`) | `U.S. Copyright Law` | Điều chỉnh xuất bản, quyền tác giả tài liệu, phần mềm, bao gồm cả **tài liệu số**. |
| **Tự do thông tin** (`sl. 66`) | `Freedom of Information Act (FOIA)` — `1966` | Cá nhân được truy nhập các thông tin **không gây tổn hại đến an ninh quốc gia**. |

#### Bảng 2: Hiệp ước & Luật quốc tế (`tr. 17, sl. 67`)

| Văn bản / Hiệp ước | Cơ quan / Mốc năm | Nội dung chính |
|---|---|---|
| **Hội đồng châu Âu về chống tội phạm mạng** *(Council of Europe Convention on Cybercrime)* | Phê chuẩn năm **`2001`** | Hiệp ước quốc tế về chống tội phạm mạng. |
| **Hiệp ước bảo vệ quyền sở hữu trí tuệ (`TRIPS`)** | **WTO** chủ trì đàm phán **`1986–1994`** | Quyền sở hữu trí tuệ liên quan đến thương mại. |
| **`DMCA`** *(Digital Millennium Copyright Act)* | *(Slide xếp chung nhóm quốc tế)* | Luật bản quyền số Thiên niên kỷ *(xem lưu ý 2 tầng bên dưới)*. |

#### Bảng 3: Pháp luật Việt Nam về ATTT (`tr. 17–18, sl. 68–69`)

| Loại văn bản | Số hiệu & Ngày ban hành | Nội dung trọng tâm *(theo slide)* |
|---|---|---|
| **Luật trụ cột** | **Luật An toàn thông tin mạng `86/2015/QH13`** (`19/11/2015`) | Khung pháp lý về an toàn thông tin mạng *(hệ thống thông tin, mật mã dân sự, ứng cứu sự cố…)*. |
| **Luật trụ cột** | **Luật An ninh mạng `24/2018/QH14`** (`12/06/2018`) | Khung pháp lý về an ninh mạng *(bảo vệ an ninh quốc gia, trật tự xã hội trên không gian mạng)*. |
| **Luật liên quan** | `Luật CNTT 67/2006/QH11` (`12/07/2006`) | Luật Công nghệ thông tin. |
| **Nghị định** | `NĐ 90/2008/NĐ-CP` (`13/08/2008`) & `NĐ 77/2012/NĐ-CP` (`05/10/2012`) | **Chống thư rác** *(NĐ 77/2012 sửa đổi, bổ sung NĐ 90/2008)*. |
| **Quyết định** | `QĐ 59/2008/QĐ-BTTTT` (`31/12/2008`) | Danh mục tiêu chuẩn bắt buộc áp dụng về **chữ ký số và dịch vụ chứng thực chữ ký số**. |
| **Quyết định** | `QĐ 63/QĐ-TTg` (`13/01/2010`) | Phê duyệt **Quy hoạch phát triển ATTT số quốc gia đến năm 2020**. |
| **Chỉ thị** | `Chỉ thị 897/CT-TTg` (`10/06/2011`) | Tăng cường triển khai các hoạt động đảm bảo ATTT số. |
| **Thông tư** | `TT 23/2011/TT-BTTTT` (`11/08/2011`) | Quản lý, vận hành, sử dụng và bảo đảm ATTT trên **Mạng truyền số liệu chuyên dùng** của cơ quan Đảng, Nhà nước. |
| **Nghị định** | `NĐ 72/2013/NĐ-CP` | Quản lý, cung cấp, sử dụng **dịch vụ Internet và thông tin trên mạng**; quy định chia sẻ thông tin trên **mạng xã hội**. |

#### Cập nhật hệ thống pháp luật ATTT Việt Nam hiện hành (mốc 2025–2026)

*Các bảng dưới đây phục vụ tra cứu thực tiễn hiện hành — **khi làm bài thi trắc nghiệm theo giáo trình cũ, vẫn bám đúng số hiệu ở Bảng 3 phía trên.***

#### Bảng 4: Đối chiếu 1–1 Văn bản trên Slide cũ (`2006–2018`) → Văn bản hiện hành thay thế / hợp nhất

| Văn bản trên slide cũ (`2006–2018`) | Văn bản hiện hành thay thế / hợp nhất | Điểm mới cốt lõi |
|---|---|---|
| `Luật ATTT mạng 86/2015/QH13` & `Luật An ninh mạng 24/2018/QH14` | **Luật An ninh mạng `116/2025/QH15`** *(thông qua `10/12/2025`, hiệu lực `01/07/2026`)* | Kế thừa và **hợp nhất** hai luật cũ về **một đầu mối quản lý nhà nước thống nhất**. |
| `Luật CNTT 67/2006/QH11` | **Luật Công nghiệp công nghệ số `71/2025/QH15`** *(hiệu lực `01/01/2026`)* & **Luật Chuyển đổi số `148/2025/QH15`** *(hiệu lực `01/07/2026`)* | `71/2025` bãi bỏ một phần quy định công nghiệp/dịch vụ CNTT cũ; `148/2025` thay thế toàn bộ Luật CNTT 2006. |
| `NĐ 90/2008/NĐ-CP` & `NĐ 77/2012/NĐ-CP` *(chống thư rác)* | **`NĐ 91/2020/NĐ-CP`** *(hiệu lực `01/10/2020`)* | Chống **tin nhắn rác, thư điện tử rác, cuộc gọi rác**; bắt buộc tên định danh (*Brandname*) & Danh sách không quảng cáo đầu số **`5656`**. |
| `QĐ 59/2008/QĐ-BTTTT` *(chữ ký số)* | **Luật Giao dịch điện tử `20/2023/QH15`** *(hiệu lực `01/07/2024`)* & **`NĐ 23/2025/NĐ-CP`** *(hiệu lực `10/04/2025`)* | Chuẩn hóa giá trị pháp lý chữ ký điện tử/chữ ký số, chứng thư số (tối đa `03` năm với chứng thư công cộng theo phân cấp) và **dịch vụ tin cậy**. |
| `TT 23/2011/TT-BTTTT` *(Mạng TSLCD)* | **`QĐ 08/2023/QĐ-TTg`** *(`05/04/2023`)* & **`TT 19/2023/TT-BTTTT`** | Quản lý Mạng truyền số liệu chuyên dùng của cơ quan Đảng, Nhà nước từ TW đến cấp xã, gắn bảo đảm ATTT theo cấp độ. |
| `NĐ 72/2013/NĐ-CP` *(Internet & MXH)* | **`NĐ 147/2024/NĐ-CP`** *(hiệu lực `25/12/2024`)* | Thay thế `NĐ 72/2013` & `NĐ 27/2018`; bổ sung **xác thực tài khoản MXH bằng SĐT di động tại VN**, quản lý game online & dịch vụ xuyên biên giới. |

#### Bảng 5: Các văn bản trụ cột MỚI bổ sung (không có trên slide cũ)

| Văn bản | Mốc hiệu lực | Nội dung trọng tâm |
|---|---|---|
| **Luật Bảo vệ dữ liệu cá nhân `91/2025/QH15`** *(nâng tầm từ **`NĐ 13/2023/NĐ-CP`**)* | Thông qua `26/06/2025`; hiệu lực **`01/01/2026`** | Hành lang pháp lý cao nhất về bảo vệ dữ liệu cá nhân (quyền chủ thể dữ liệu, nghĩa vụ bên kiểm soát/xử lý dữ liệu). |
| **Luật Dữ liệu `60/2024/QH15`** | Thông qua `30/11/2024`; hiệu lực **`01/07/2025`** | Đạo luật đầu tiên quy định toàn diện về dữ liệu số, **Trung tâm Dữ liệu Quốc gia**, quản trị và bảo vệ dữ liệu. |
| **`NĐ 85/2016/NĐ-CP`** | Ban hành **`01/07/2016`** | Bảo đảm an toàn hệ thống thông tin theo **5 cấp độ** (bắt buộc với cơ quan nhà nước & hệ thống thông tin quan trọng). |
| **`NĐ 53/2022/NĐ-CP`** | Hiệu lực **`01/10/2022`** | Quy định chi tiết Luật An ninh mạng: thẩm định, giám sát, ứng phó sự cố & yêu cầu **lưu trữ dữ liệu tại Việt Nam** với doanh nghiệp xuyên biên giới thuộc diện điều chỉnh. |

#### Cách phân biệt các điều luật & Mẹo nhớ năm ban hành (Gom cụm trùng năm)

```mermaid
flowchart LR
    subgraph US["Mỹ & Quốc tế (Slide — Đi thi)"]
        direction LR
        U86["1986 (×2)<br/>CFAA • ECPA"] --> U96["1996 (×3)<br/>NIIPA • HIPAA • Espionage"] --> U99["1999 (×2)<br/>GLBA • SAFE Act"] --> U01["2001 (×2)<br/>PATRIOT • CoE Cybercrime"]
    end

    subgraph VNS["VN trên Slide (Đi thi)"]
        direction LR
        V08["2008 (×2)<br/>NĐ 90 • QĐ 59"] --> V11["2011 (×2)<br/>CT 897 • TT 23"] --> V15["2015<br/>Luật ATTT mạng 86"] --> V18["2018<br/>Luật ANM 24"]
    end

    subgraph VNN["VN Hiện hành (Thực tế)"]
        direction LR
        N23["2023 (×3)<br/>GDĐT 20 • NĐ 13 • QĐ 08"] --> N24["2024 (×2)<br/>Dữ liệu 60 • NĐ 147"] --> N25["2025 (×5)<br/>NĐ 23 • 71 • 91 • 116 • 148"]
    end
```

#### Bảng 6: Gom cụm theo năm ban hành (mẹo nhớ 1 lần ăn cả chùm)

| Nhóm | Năm ban hành | Các văn bản cùng năm | Mẹo neo nhanh *(ghi phụ ngày HL với VN hiện hành)* |
|---|---|---|---|
| **Mỹ & QT (Slide)** | **`1966` • `1974` • `1987`** | `FOIA` (`1966`) • `Federal Privacy Act` (`1974`) • `Computer Security Act` (`1987`) | 3 mốc lẻ sớm nhất: tự do thông tin → riêng tư liên bang → an toàn máy tính. |
| **Mỹ (Slide)** | **`1986` *(cụm ×2)*** | `CFAA` (tội phạm máy tính) & `ECPA` (riêng tư giao tiếp điện tử) | *"Cặp 86 = 1 tội phạm + 1 nghe lén/giao tiếp điện tử"*. |
| **Mỹ (Slide)** | **`1996` *(cụm ×3)*** | `NIIPA` (sửa CFAA, 20 năm tù), `HIPAA` (y tế, 250k USD / 10 năm tù), `Economic Espionage Act` (bí mật kinh tế) | *"Bộ ba 96"*: 1 phạt nặng máy tính + 1 y tế + 1 gián điệp kinh tế. |
| **Mỹ (Slide)** | **`1999` *(cụm ×2)*** | `GLBA` (tài chính/ngân hàng/bảo hiểm/CK) & `SAFE Act` (mã hóa) | *"Cặp 99"*: Tiền (GLBA) & Mã hóa (SAFE). |
| **Mỹ & EU (Slide)** | **`2001` *(cụm ×2)*** | `USA PATRIOT Act` (chống khủng bố Mỹ) & `CoE Convention on Cybercrime` (châu Âu) | *"Cặp 2001 = hậu 11/9 + Hiệp ước tội phạm mạng châu Âu"*. |
| **QT (Slide)** | **`1986–1994`** *(giai đoạn)* | `TRIPS` (WTO — sở hữu trí tuệ thương mại) | Nhớ riêng khoảng đàm phán 8 năm; `U.S. Copyright Law` & `DMCA` slide không gắn 1 năm cố định (`DMCA` thực tế `1998`). |
| **VN (Slide)** | **`2006` • `2010` • `2012` • `2013`** | `Luật CNTT 67/2006` • `QĐ 63/2010` • `NĐ 77/2012` (sửa `90`) • `NĐ 72/2013` (Internet/MXH) | 4 mốc lẻ: nền CNTT (`06`) → quy hoạch (`10`) → vá thư rác (`12`) → Internet/MXH (`13`). |
| **VN (Slide)** | **`2008` *(cụm ×2)*** | `NĐ 90/2008` (chống thư rác) & `QĐ 59/2008` (chữ ký số) | *"Cặp 2008"*: `90` = Rác, `59` = Chữ ký số. |
| **VN (Slide)** | **`2011` *(cụm ×2)*** | `CT 897/2011` (tăng cường ATTT số) & `TT 23/2011` (mạng TSLCD Đảng, NN) | *"Cặp 2011"*: Chỉ thị `897` + Thông tư `23`. |
| **VN (Slide)** | **`2015` & `2018`** *(trụ cột)* | `86/2015/QH13` (ATTT mạng) & `24/2018/QH14` (An ninh mạng) | *"86–2015 trước (kỹ thuật) → 24–2018 sau (ANQG)"*. |
| **VN (Hiện hành)** | **`2016` • `2020` • `2022`** | `NĐ 85/2016` (5 cấp độ) • `NĐ 91/2020` (rác, HL `10/2020`) • `NĐ 53/2022` (lưu trữ VN, HL `10/2022`) | 3 nghị định bản lề trước làn sóng luật 2023–2025. |
| **VN (Hiện hành)** | **`2023` *(cụm ×3)*** | `Luật GDĐT 20/2023` (HL `07/2024`), `NĐ 13/2023` (BVDLCN cũ), `QĐ 08 & TT 19/2023` (TSLCD) | Bộ 3 chuyển tiếp: chữ ký số + dữ liệu cá nhân + mạng chuyên dùng. |
| **VN (Hiện hành)** | **`2024` *(cụm ×2)*** | `Luật Dữ liệu 60/2024` (HL `07/2025`) & `NĐ 147/2024` (Internet/MXH, HL `12/2024`) | Cặp dữ liệu quốc gia + xác thực MXH bằng SĐT. |
| **VN (Hiện hành)** | **`2025` *(siêu năm ×5)*** | `NĐ 23/2025` (HL `04/2025`), `Luật CN số 71/2025` (HL `01/2026`), `Luật BVDLCN 91/2025` (HL `01/2026`), `Luật ANM 116/2025` (HL `07/2026`), `Luật CĐS 148/2025` (HL `07/2026`) | *"Siêu năm 2025"*: gom hợp nhất `86+24 → 116`, nâng `NĐ 13 → Luật 91`, thay `CNTT 2006 → 71+148`. |

#### Bảng 7: Phân biệt trực diện 6 nhóm điều luật dễ nhầm nhất

| Nhóm dễ nhầm | Phân biệt rạch ròi từng văn bản (Từ khóa ăn điểm) |
|---|---|
| **1. Tội phạm máy tính Mỹ** | `CFAA (1986)` = gốc tội phạm lạm dụng máy tính • `Computer Security Act (1987)` = nguyên tắc an toàn hệ thống • `NIIPA (1996)` = sửa đổi `CFAA`, **đến 20 năm tù** • `USA PATRIOT (2001)` = mở rộng quyền **chống khủng bố**. |
| **2. Quyền riêng tư Mỹ** | `Federal Privacy (1974)` = khung riêng tư liên bang đầu tiên • `ECPA (1986)` = **giao tiếp điện tử** • `HIPAA (1996)` = **dữ liệu y tế** • `GLBA (1999)` = **ngân hàng, bảo hiểm, chứng khoán** (*slide dịch "hãng an ninh"*). |
| **3. Hai mức phạt cùng năm `1996`** | `NIIPA (1996)` = **20 năm tù** (tội phạm máy tính) **≠** `HIPAA (1996)` = **250.000 USD hoặc 10 năm tù** (rò rỉ dữ liệu y tế). |
| **4. Thông tin / Gián điệp / Mã hóa Mỹ** | `FOIA (1966)` = **công dân truy nhập thông tin** không hại ANQG • `Economic Espionage (1996)` = chống đánh cắp **bí mật kinh tế & công nghệ** • `SAFE Act (1999)` = quyền sử dụng **mã hóa**. |
| **5. Luật trụ cột Việt Nam** | *Đi thi (slide):* `86/2015/QH13` = **ATTT mạng** (kỹ thuật HTTT, mật mã dân sự) **≠** `24/2018/QH14` = **An ninh mạng** (ANQG, trật tự xã hội). *Thực tế:* hợp nhất thành **`116/2025/QH15`** (HL `01/07/2026`). |
| **6. Văn bản dưới luật VN trên slide** | `NĐ 90/2008` & `77/2012` = **thư rác** (`77` sửa `90`) • `QĐ 59/2008` = **chữ ký số** • `TT 23/2011` = **mạng TSLCD Đảng, NN** • `NĐ 72/2013` = **Internet & mạng xã hội**. |

> **Lưu ý 2 tầng — 3 điểm quan trọng về pháp luật quốc tế & Việt Nam (`tr. 17–18, sl. 65, 67–69`):**
> 1. **Lỗi dịch *"securities firms"* ở slide 65:** Slide ghi `GLBA 1999` điều chỉnh *"ngân hàng, bảo hiểm và các hãng an ninh"*. Bản chất chuẩn: **"securities firms"** nghĩa là **công ty chứng khoán** (tài chính), không phải hãng bảo vệ/an ninh mạng.
> 2. **Vị trí của `DMCA` ở slide 67:** Slide xếp `DMCA` vào mục *"Các tổ chức luật quốc tế"*. Bản chất chuẩn: **DMCA (1998)** thực chất là **đạo luật liên bang của Hoa Kỳ** (nội luật hóa hiệp ước bản quyền WIPO), không phải tổ chức hay điều ước quốc tế — dù có sức ảnh hưởng rộng toàn cầu.
> 3. **Cập nhật pháp luật Việt Nam (mốc 2025–2026) & tách bạch đi thi vs thực tế:** Slide giữ danh mục `2006–2018` (`86/2015` thiên về bảo vệ kỹ thuật hệ thống & mật mã dân sự; `24/2018` thiên về an ninh quốc gia & trật tự xã hội). Thực tế đến `2026`, khung pháp lý đã được hợp nhất & nâng cấp mạnh với **Luật An ninh mạng `116/2025/QH15`**, **Luật BVDLCN `91/2025/QH15`** (từ `NĐ 13/2023`), **Luật Dữ liệu `60/2024/QH15`**, **Luật CN công nghệ số `71/2025/QH15`**, **Luật Chuyển đổi số `148/2025/QH15`**, **Luật Giao dịch điện tử `20/2023/QH15` + `NĐ 23/2025`**, cùng **`NĐ 147/2024`**, **`NĐ 91/2020`**, **`QĐ 08/2023`**, **`NĐ 85/2016`** và **`NĐ 53/2022`** (chi tiết ở Bảng 4–5 trên). *(Đi thi vẫn bám số hiệu và năm của slide.)*

---

### Mục 7.9 — Vấn đề đạo đức ATTT (`tr. 18–19, sl. 70–73`)

*(Ghi chú nhỏ: tiêu đề slide 72 in nhầm số mục `8.4` thay vì `5.4`.)*

**Quy tắc ứng xử (*Code of Conduct*, `tr. 18, sl. 70`):** Nhiều ngành nghề như **luật sư, bác sĩ** có bộ quy tắc ứng xử **bắt buộc** — nếu vi phạm nghiêm trọng có thể bị **cấm hành nghề**. Ngược lại, **CNTT và ATTT KHÔNG có bộ quy tắc ứng xử bắt buộc**:
- Quốc tế: **ACM** (*Association for Computing Machinery*) và **ISSA** (*Information Systems Security Association*) hợp tác đề ra quy tắc ứng xử, nhưng **chỉ mang tính khuyến nghị** vì không có thẩm quyền cưỡng chế thực hiện.
- Việt Nam: **Hiệp hội ATTT Việt Nam (VNISA)** công bố **Bộ Quy tắc ứng xử ATTT vào đầu năm 2015**, đưa ra khuyến nghị về những việc không được làm cho thành viên và nhân viên hoạt động trong lĩnh vực ATTT.

**Bộ Quy tắc ứng xử 10 điểm (*Ten Commandments of Computer Ethics*, `tr. 18, sl. 71`):** Do **Viện Đạo đức Máy tính (Mỹ)** đề xuất — chia thành 3 cụm ý nghĩa:
- **Nhóm không gây hại / can thiệp (Điều 1–2):**
  1. Không được sử dụng máy tính để gây hại cho người khác.
  2. Không được can thiệp vào công việc của người khác trên máy tính.
- **Nhóm tôn trọng dữ liệu, bản quyền & tài nguyên (Điều 3–8):**
  3. Không trộm cắp các files trên máy tính của người khác.
  4. Không được sử dụng máy tính để trộm cắp.
  5. Không được sử dụng máy tính để tạo bằng chứng giả.
  6. Không sao chép hoặc sử dụng phần mềm không có bản quyền.
  7. Không sử dụng các tài nguyên máy tính của người khác khi không được phép hoặc không có bồi thường thỏa đáng.
  8. Không chiếm đoạt tài sản trí tuệ của người khác.
- **Nhóm trách nhiệm xã hội & tôn trọng con người (Điều 9–10):**
  9. Nên suy nghĩ về các hậu quả xã hội của chương trình mình đang xây dựng hoặc hệ thống đang thiết kế.
  10. Nên sử dụng máy tính một cách có trách nhiệm, đảm bảo sự quan tâm và tôn trọng đến đồng bào của mình.

**Khác biệt văn hóa, vi phạm bản quyền & lạm dụng tài nguyên công ty (`tr. 18–19, sl. 72–73`):**
- **Khác biệt văn hóa & bản quyền phần mềm (`sl. 72`):** Nhận thức đạo đức khác biệt rõ rệt giữa các nền văn hóa; hành vi được chấp nhận ở nước này có thể trái đạo đức ở nước khác. Tỷ lệ vi phạm bản quyền phần mềm ở Mỹ và châu Âu tương đối thấp, nhưng rất cao ở các nước đang phát triển tại **châu Á và châu Phi** — **slide nêu Việt Nam khoảng ~90%** *(lưu ý 2 tầng: số liệu khảo sát giai đoạn cũ; đi thi nhớ mốc ~90% của slide)*. Điểm hay bị hỏi bẫy là **nguyên nhân**: đa số người dùng **có hiểu biết** về bản quyền phần mềm, nhưng coi việc dùng phần mềm bất hợp pháp là bình thường vì nhiều nước **chưa có quy định hoặc chưa xử lý nghiêm**.
- **6 hành vi lạm dụng tài nguyên công ty thường gặp (`sl. 73`):** In ấn tài liệu riêng; sử dụng email cá nhân cho việc riêng *(trên thiết bị / thời gian công ty)*; tải các tài liệu/files không được phép; cài đặt và chạy các chương trình/phần mềm không được phép; sử dụng máy tính công ty làm việc riêng; sử dụng phương tiện làm việc khác *(như điện thoại công ty)* quá mức vào việc riêng.

**Ví dụ tình huống gắn kết:** Một lập trình viên dùng máy tính công ty cài phần mềm lậu (*crack*) để làm dự án ngoài giờ. Hành vi này vi phạm **Điều 6** *(phần mềm không bản quyền)* và **Điều 7** *(dùng tài nguyên không được phép)* của 10 điều răn, đồng thời rơi vào **nhóm hành vi lạm dụng tài nguyên** (`sl. 73`). Tuy nhiên, nếu công ty chưa từng ban hành rõ quy định cấm dùng máy làm việc riêng hoặc chưa cho nhân viên ký cam kết hiểu chính sách (thiếu **5 yêu cầu ở `sl. 61`**), nhân viên vẫn có thể dùng lý do *"không biết chính sách"* để tự bào chữa khi bị kỷ luật.

**Tiến trình tư duy phân biệt (Mục 7.7–7.9):**
1. **Phân biệt Đạo đức – Chính sách – Pháp luật:** Hỏi *"ai thực thi?"* (không cưỡng chế nhà nước → Đạo đức; nội bộ tổ chức → Chính sách; chính quyền → Pháp luật) và *"có được bào chữa vì không biết không?"* (Luật = không; Chính sách = có).
2. **Ánh xạ luật Mỹ theo từ khóa:** Tội phạm máy tính → `CFAA (1986)` & `NIIPA (1996, 20 năm tù)`; khủng bố → `USA PATRIOT Act (2001)`; y tế → `HIPAA (1996, 250.000 USD / 10 năm tù)`; tài chính/ngân hàng/bảo hiểm/chứng khoán → `GLBA (1999)`; giao tiếp điện tử → `ECPA (1986)`; bí mật kinh tế → `Economic Espionage Act (1996)`; mã hóa → `Security and Freedom through Encryption Act (1999)`; tự do thông tin → `FOIA (1966)`.
3. **Nhận diện luật Việt Nam theo số hiệu & năm:** `86/2015/QH13` = Luật ATTT mạng; `24/2018/QH14` = Luật An ninh mạng; `67/2006/QH11` = Luật CNTT; `90/2008` & `77/2012` = thư rác; `59/2008` = chữ ký số; `23/2011` = mạng truyền số liệu chuyên dùng; `72/2013` = Internet & MXH.

---

## Tổng hợp 14 bẫy trắc nghiệm trọng tâm

1. **Đánh đồng Quản lý ATTT với "loại bỏ hoàn toàn rủi ro":** Mục tiêu là giảm rủi ro về **mức chấp nhận được với chi phí phù hợp** (`tr. 1–2, sl. 4–5`).
2. **Nhầm quan hệ bao hàm giữa Quản lý rủi ro và Đánh giá rủi ro:** Đánh giá rủi ro chỉ là **một bộ phận** của quản lý rủi ro (`tr. 3, sl. 9`).
3. **Trộn thứ tự 3 tầng của Phương pháp kết hợp & hiểu sai *"đánh giá ở mức cao"*:** Thứ tự đúng là **Baseline (toàn hệ thống) → Informal (trọng yếu/rủi ro cao) → Detailed (toàn diện)**; *"mức cao"* dịch từ *high-level* (tổng quan/khái quát) (`tr. 5, sl. 17–18`).
4. **Nhầm đầu vào Bước 4, 5, 7, 8, 9 trong phân tích chi tiết rủi ro:** B4 kiểm kê kiểm soát *hiện có & kế hoạch*; B5 chỉ xét *hiện có*; B7 xét cả hai; B8 là *đề xuất kiểm soát* (chưa phải thực thi); cả B8 và B9 đều ghi `Vào: Không` (không cần nguồn ngoài mới) (`tr. 6–7, sl. 23–27`).
5. **Nhầm 6 loại kiểm soát là 6 nhóm loại trừ nhau & nhầm *Operational* do máy chạy:** 6 loại thuộc 2 trục trực giao (bản chất vs chức năng); **Vận hành** do **con người** thực thi, **Kỹ thuật** do phần cứng/phần mềm (`tr. 8–9, sl. 30–35`).
6. **Đảo vị trí *Phân tích lợi ích – chi phí* ra sau bước *Lựa chọn kiểm soát*:** Trong 7 bước thực thi, bước 3 (CBA) bắt buộc đứng **trước** bước 4 (Lựa chọn kiểm soát) (`tr. 9, sl. 36`).
7. **Lẫn *Quản lý thay đổi* và *Quản lý cấu hình*:** Quản lý thay đổi xét duyệt đề xuất (vận hành, tính năng, an toàn); Quản lý cấu hình lưu vết phiên bản để **khôi phục (*rollback*)** khi thất bại (`tr. 11, sl. 43`).
8. **Nhầm `ISO/IEC 27001` hướng dẫn chi tiết cách làm (*How*):** `27001` chỉ nói **những việc phải làm (*What*)**, không chỉ cách thực hiện; `27002` mới là 127 điều khuyến nghị thực hành (`tr. 12, sl. 47–48`).
9. **Nhầm `ISO/IEC 27005` bắt buộc dùng 1 phương pháp đánh giá rủi ro duy nhất:** Bảng `sl. 54` ghi rõ `27005` hỗ trợ `27001` nhưng **không khuyến nghị 1 phương pháp rủi ro cụ thể** (`tr. 14, sl. 54`).
10. **Nhầm pha của *Xây dựng kế hoạch xử lý rủi ro* và *Phát hiện & phản ứng sự cố* trong `ISO 27001:2005`:** Theo `sl. 51` (`tr. 13`), cả hai nằm ở pha **Do** (chú ý ngoại lệ câu chữ ở `sl. 8` mục 5.1.1 đặt KHRR ở `Plan`).
11. **Lẫn bộ ba kiểm toán `27006` – `27007` – `27008`:** `27006` = yêu cầu cho **tổ chức kiểm toán & chứng nhận ISMS**; `27007` = kiểm toán **hệ thống quản lý**; `27008` = kiểm toán **các kiểm soát an ninh** (`tr. 14, sl. 54–55`).
12. **Nghĩ "không biết chính sách" không được bào chữa & cấp quản lý được miễn trừ:** Với **Chính sách**, thiếu hiểu biết là bào chữa chấp nhận được (`sl. 60`); *Uniform enforcement* áp dụng đồng đều **kể cả người quản lý** (`sl. 61`).
13. **Nhầm `ACM`/`ISSA`/`VNISA` có quyền tước giấy phép & đảo số hiệu luật VN / mức phạt luật Mỹ:** Các hội ATTT chỉ **khuyến nghị** (`sl. 70`); `86/2015` = ATTT mạng, `24/2018` = An ninh mạng (`sl. 68`); `HIPAA` = `250.000 USD` / `10 năm tù`, `NIIPA 1996` = `20 năm tù` (`sl. 64–65`).
14. **Nghĩ người dùng vi phạm bản quyền phần mềm vì "không hiểu biết":** Slide `72` nêu rõ đa số người dùng **có hiểu biết**, nhưng coi là bình thường vì thiếu quy định hoặc không xử lý nghiêm.
