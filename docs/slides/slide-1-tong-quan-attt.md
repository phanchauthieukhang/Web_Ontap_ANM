# Bài 1: Tổng quan về An toàn thông tin

[← Mục lục 7 Slide](../on-tap-theo-slide.md)

**Tệp nguồn:** `bai_1_tong_quan_ve_attt.pdf` (60 trang PDF)
**Trạng thái:** ✅ Đã chốt & đưa lên Web (22 câu trắc nghiệm, ID `1001–1022`)

### Mục 1.1 — Khái quát, IS / CBIS & Chuỗi 4 khái niệm nền tảng (`tr. 3–26`)

- **Bối cảnh & Lý do cần ATTT (`tr. 3–18`):** Xu hướng kết nối mở rộng (Smart Community → Smart City → Smart Home → IoT → IoE) kéo theo 5 nhóm nguy cơ chính: tin tặc, người dùng lạm dụng, mã độc (virus/worm/trojan), nghe trộm/đánh cắp/sửa đổi, lỗi phần cứng/phần mềm.
- **7 lý do chính cần đảm bảo ATTT (`tr. 9`):** bảo vệ dữ liệu quan trọng, ngăn truy cập trái phép, đảm bảo toàn vẹn, duy trì hoạt động ổn định, tăng uy tín/tin cậy, giảm thiệt hại kinh tế, tuân thủ pháp luật và quy định.
- **An toàn thông tin — Information Security (`tr. 19`):** Bảo vệ chống **truy nhập, sử dụng, tiết lộ, sửa đổi, hoặc phá hủy** thông tin một cách trái phép; bao gồm bảo vệ cả các **thành phần/hệ thống** quản lý, lưu trữ, xử lý, trao đổi thông tin.

#### 2 lĩnh vực chính của ATTT (`tr. 20`)
| Lĩnh vực | Trọng tâm | Kỹ thuật / ví dụ đặc trưng |
|---|---|---|
| **IT Security** *(Computer Security)* | An toàn cho hệ thống CNTT | Bảo vệ hệ thống trước tấn công mạng |
| **Information Assurance (IA)** | Đảm bảo thông tin **không bị mất** khi gặp sự cố (thiên tai, hỏng hóc, trộm cắp, phá hoại…) | Dự phòng ngoại vi *(offsite backup)* |

#### Sơ đồ mô hình Hệ thống thông tin — IS (`tr. 22`)
```mermaid
flowchart TB
    subgraph ENV["ENVIRONMENT (Môi trường bên ngoài)"]
        S["Suppliers (Nhà cung cấp)"]
        C["Customers (Khách hàng)"]
        subgraph ORG["ORGANIZATION (Tổ chức)"]
            subgraph IS["INFORMATION SYSTEM (HTTT)"]
                I["INPUT<br/>Thu thập dữ liệu"] --> P["PROCESSING<br/>Classify • Arrange • Calculate"]
                P --> O["OUTPUT<br/>Báo cáo, hóa đơn..."]
                O -->|"FEEDBACK (Phản hồi điều chỉnh)"| I
            end
        end
        R["Regulatory Agencies"]
        ST["Stockholders"]
        CP["Competitors"]
    end
    S <--> ORG
    C <--> ORG
    ORG <--> R
    ORG <--> ST
    ORG <--> CP
```

#### 5 thành phần của CBIS — Computer-Based Information System (`tr. 23`)
1. **Hardware (Phần cứng):** Thu thập, lưu trữ, xử lý và biểu diễn dữ liệu.
2. **Software (Phần mềm):** Chạy trên phần cứng để xử lý dữ liệu (Classify/Arrange/Calculate).
3. **Databases (CSDL):** Lưu trữ dữ liệu có tổ chức.
4. **Networks (Mạng):** Hệ thống truyền dẫn thông tin/dữ liệu.
5. **Procedures (Quy trình):** Tập hợp các lệnh/quy tắc kết hợp 4 thành phần trên để xử lý dữ liệu, đưa ra kết quả mong muốn.

> **Tiến trình tư duy:** Hỏi *IS vận hành bên trong thế nào* → nhớ 4 khâu `Input → Processing → Output → Feedback`. Hỏi *CBIS gồm những thành phần nào* → nhớ 5 mảnh ghép `Hardware – Software – Databases – Networks – Procedures`.

#### Chuỗi 4 khái niệm: Threat – Weakness – Vulnerability – Risk (`tr. 25–26`)
```mermaid
flowchart LR
    subgraph W["1. WEAKNESS (Điểm yếu — tập lớn)"]
        V["2. VULNERABILITY (Lỗ hổng)<br/>Điểm yếu CÓ THỂ bị khai thác"]
    end
    T["3. THREAT (Mối đe dọa)<br/>Không thể triệt tiêu hết"]
    R["4. RISK (Nguy cơ / Rủi ro)<br/>Tiềm năng Threat khai thác Vulnerability"]
    V --> R
    T --> R
```

| Khái niệm | Ví dụ đời thường (Ngôi nhà) | Ví dụ CNTT (Web bán hàng) |
|---|---|---|
| **Weakness** | Cửa sổ tầng 3 kính thường dễ vỡ | Code đăng nhập không kiểm tra ký tự đặc biệt |
| **Vulnerability** | Cửa sổ sát ban công hàng xóm, kẻ gian trèo vào được | Bị chèn lệnh **SQL Injection** rút bảng `users` |
| **Threat** | Kẻ trộm luôn rình rập khu phố | Tin tặc / bot tự động quét lỗ hổng 24/7 |
| **Risk** | **Khả năng** trộm leo vào đập kính lấy đồ | **Tiềm năng** hacker khai thác SQLi làm lộ 100.000 tài khoản |

> **Quy tắc vàng (`tr. 26`):** Không thể triệt tiêu hết **Threat**, nhưng có thể giảm thiểu **Vulnerability** → từ đó giảm **Risk**.

---

### Mục 1.2 — An toàn HTTT (ISS) & Tam giác CIA, chỉ số Sẵn dùng (`tr. 24, 27–32`)

```mermaid
flowchart TD
    Q["Sự cố xảy ra với thông tin / hệ thống"]
    Q -->|"Đọc / Xem / Lộ trái phép"| C["Mất BÍ MẬT<br/>(Confidentiality)"]
    Q -->|"Sửa / Giả mạo / Sai lệch"| I["Mất TOÀN VẸN<br/>(Integrity)"]
    Q -->|"Không truy cập được lúc cần"| A["Mất SẴN DÙNG<br/>(Availability)"]
```

- **Tính bí mật (Confidentiality, `tr. 28–29`):** Chỉ người **có thẩm quyền** mới được **truy nhập**. VD biện pháp trên slide: **kênh mã hóa VPN**.
- **Tính toàn vẹn (Integrity, `tr. 30`):** Chỉ người **có thẩm quyền** mới được **sửa đổi**. Gắn liền với **hợp lệ (validity)** và **chính xác (accuracy)**. Đảm bảo khi: không bị thay đổi trái phép, hợp lệ, chính xác.
- **Tính sẵn dùng (Availability, `tr. 31–32`):** Người dùng hợp pháp truy nhập được **bất cứ khi nào có yêu cầu**.

#### Công thức Tỷ lệ phục vụ / Độ sẵn dùng (`tr. 31`)
$$A = \frac{\text{Uptime}}{\text{Uptime} + \text{Downtime}}$$
- *Ví dụ:* Trong 30 ngày (720 giờ), web ngừng hoạt động 7,2 giờ (`Downtime = 7,2`), chạy 712,8 giờ (`Uptime = 712,8`) → $A = 712,8 / (712,8 + 7,2) = 0,99 = 99\%$.

#### Timeline & Ý nghĩa các chỉ số đo Availability (`tr. 31`)
```mermaid
flowchart LR
    U1["Uptime 1<br/>(Chạy)"] --> D1["Downtime 1<br/>(Sự cố 1 — MTTR)"]
    D1 --> U2["Uptime 2<br/>(Chạy)"]
    U2 --> D2["Downtime 2<br/>(Sự cố 2)"]
    D1 -.->|"MTBF: TG giữa các sự cố (↑)"| D2
    D1 -.->|"RTO: Ngưỡng tối đa khôi phục"| U2
```
- **Uptime:** Thời gian cung cấp dịch vụ (càng lớn càng tốt).
- **Downtime:** Thời gian ngừng cung cấp dịch vụ (càng nhỏ càng tốt).
- **MTBF** (*Mean Time Between Failures*): Thời gian trung bình giữa các sự cố — đo độ tin cậy (càng lớn càng tốt).
- **MTTR** (*Mean Time To Repair*): Thời gian trung bình thực tế để sửa chữa (càng nhỏ càng tốt).
- **RTO** (*Recovery Time Objective*): Thời hạn mục tiêu tối đa cho phép để khôi phục sau sự cố.
- **Mẹo phân biệt MTTR vs RTO:** MTTR là *số đo thực tế quá khứ*, RTO là *mục tiêu/cam kết nghiệp vụ*.

---

### Mục 1.3 — 4 Thành phần của ATTT (`tr. 33–44`)

1. **An toàn máy tính & dữ liệu (`tr. 34–35` — bảo vệ TẠI THIẾT BỊ):** An toàn HĐH, an toàn ứng dụng/dịch vụ, điều khiển truy cập, mã hóa/bảo mật dữ liệu, phòng chống mã độc, sao lưu dự phòng.
2. **An ninh mạng (`tr. 36–39` — bảo vệ ĐƯỜNG TRUYỀN & BIÊN MẠNG):** Firewall, VPN, bảo mật dữ liệu truyền, IPS/IDS, giám sát mạng.
   - **Sơ đồ Complete Network Security (`tr. 37`, 5 mảng):**
     1. *Asset Discovery* (Active/Passive scanning, Inventory)
     2. *Vulnerability Assessment* (Network Vulnerability Testing, Continuous Monitoring)
     3. *Intrusion Detection* (NIDS, HIDS, **FIM** — File Integrity Monitoring)
     4. *Behavioral Monitoring* (Netflow Analysis, Full Packet Capture, Service Availability)
     5. *SIEM* (Log Management, Event Correlation, Incident Response, Reporting & Alarms)
3. **Quản lý ATTT (`tr. 40–41`):** Quản lý rủi ro, các chuẩn ATTT, chính sách ATTT, đào tạo người dùng.
   - **Chu trình PDCA của ISMS (`tr. 41`):**
     - **Plan:** *Establish the documented ISMS* (Thiết lập ISMS trên tài liệu).
     - **Do:** *Implement and operate the ISMS* (Triển khai và vận hành ISMS).
     - **Check:** *Monitor and review the ISMS* (Giám sát và rà soát ISMS).
     - **Act:** *Maintain and improve the effectiveness of the ISMS* (Duy trì và cải tiến hiệu quả ISMS).
4. **Chính sách ATTT (`tr. 42–44`):** **3 mức / 3 trụ cột:** **Vật lý** (*Physical*), **Tổ chức** (*Organizational*), **Logic** (*Logical*). Ví dụ xác thực mạnh: **Sinh trắc học (Biometric)** thay mật khẩu truyền thống.

---

### Mục 1.4 — 7 Vùng hạ tầng CNTT & Đe dọa đặc trưng (`tr. 45–54`)

```mermaid
flowchart LR
    subgraph N1["Nhánh 1: Nội bộ văn phòng"]
        D1["1. User"] --> D2["2. Workstation"] --> D3["3. LAN"]
    end
    subgraph N2["Nhánh 2: Biên mạng & Từ xa"]
        D4["4. LAN-to-WAN"] --> D5["5. WAN"] --> D6["6. Remote Access"]
    end
    D7["7. Systems / Applications<br/>(Data Center, Cloud, HA)"]
    D3 --> D7
    D3 -.-> D4
    D6 --> D7
```

| # | Vùng (Domain) | Đe dọa / nguy cơ đặc trưng trên slide |
|---:|---|---|
| 1 | **User** | Thiếu ý thức, coi nhẹ/vi phạm chính sách, đưa USB/CD cá nhân, tải file trái phép, **nhân viên bất mãn phá hoại/tống tiền/chiếm đoạt** |
| 2 | **Workstation** | Truy nhập trái phép máy trạm, **lỗ hổng HĐH & ứng dụng máy trạm**, virus/mã độc, cắm USB/tải file lên máy |
| 3 | **LAN** | Truy nhập vật lý LAN, lỗ hổng HĐH/ứng dụng máy chủ, **người dùng giả mạo & lộ bí mật WLAN**, cấu hình máy chủ không tuân chuẩn |
| 4 | **LAN-to-WAN** | **Thăm dò & rà quét cổng dịch vụ**, lỗ hổng **router / firewall / thiết bị mạng**, tải file không rõ nguồn gốc từ ngoài |
| 5 | **WAN** | Môi trường công cộng mở, dữ liệu dạng **rõ (cleartext/plaintext)**, nghe trộm, **DoS / DDoS**, **email đính kèm virus/sâu/mã độc** |
| 6 | **Remote Access** | **Brute force** user/password, tấn công đăng nhập/điều khiển truy cập, đánh cắp từ xa, **rò rỉ do vi phạm phân loại dữ liệu** |
| 7 | **Systems / Applications** | Truy nhập trái phép **trung tâm dữ liệu / phòng máy / tủ cáp**, khó quản lý máy chủ **sẵn dùng cao**, lỗ hổng quản lý ứng dụng/HĐH máy chủ, **an ninh môi trường ảo Cloud**, hỏng/mất dữ liệu |

---

### Mục 1.5 — Phân tầng đúng Hệ quy chiếu: Triết lý gốc, Mô hình IT & Kiến trúc OT (`tr. 55–60`)

```mermaid
flowchart TD
    L0["CẤP 0 — TRIẾT LÝ GỐC (Strategy)<br/>Defense in Depth + Không an toàn tuyệt đối<br/>+ Cân bằng Security ↔ Cost ↔ Usability"]
    L1["CẤP 1 — MÔ HÌNH KHÁI NIỆM IT (Cùng hệ quy chiếu)<br/>• Layered Security Model (5 lớp, tr. 58)<br/>• Defense in Depth Layers (7 lớp, tr. 59)"]
    L2["CẤP 2 — KIẾN TRÚC TRIỂN KHAI OT / CÔNG NGHIỆP<br/>Áp dụng Defense in Depth để bảo vệ lõi DCS / SCADA (tr. 60)<br/>(DCS/SCADA là hệ thống mục tiêu, KHÔNG phải tên mô hình bảo mật)"]
    L0 --> L1
    L0 --> L2
```

#### 1.5A Cấp 0 & Cấp 1 — So sánh 2 Mô hình khái niệm IT cùng hệ quy chiếu (`tr. 56–59`)
- **Nguyên tắc cốt lõi:** Phòng vệ nhiều lớp (*Defense in Depth*), **không tồn tại HTTT an toàn tuyệt đối**, cân bằng tam giác `Security` ↔ `Usability` ↔ `Cost`.

| Tiêu chí | Layered Security Model (`tr. 58`) | Defense in Depth Layers (`tr. 59`) |
|---|---|---|
| **Bản chất** | Mô hình khái niệm thuần kỹ thuật – tối giản (5 lớp) | Mô hình khái niệm toàn diện cho doanh nghiệp IT (7 lớp) |
| **Ngoài → Trong** | Physical → Network → Computer → Application → **Device (lõi)** | **Policies, Procedures, Awareness** → Physical → **Perimeter** → **Internal Network** → Host → Application → **Data (lõi)** |
| **Điểm nâng cấp** | Chưa tách lớp quản trị con người; gộp chung Network; dừng ở `Device` | Thêm lớp quản trị bao ngoài; tách `Perimeter` & `Internal Network`; đặt đúng `Data` ở lõi |

#### 1.5B Cấp 2 — Kiến trúc triển khai đặc thù OT: Bảo vệ lõi DCS / SCADA (`tr. 60`)
- **DCS** (*Distributed Control System*) và **SCADA** (*Supervisory Control and Data Acquisition*) là **hệ thống điều khiển công nghiệp (OT)** cần được bảo vệ — ưu tiên sống còn là **Sẵn dùng liên tục (Availability) & An toàn vận hành (Integrity/Safety)**.

| Nhóm biện pháp (Ngoài → Trong) | Thành phần cụ thể (`tr. 60`) |
|---|---|
| **1. Plant Security** *(An ninh nhà máy)* | Physical Security • Policies & Procedures (**BCM & DR**) |
| **2. Network Security** *(An ninh mạng công nghiệp)* | **Security cells & DMZ** (phân vùng cô lập sự cố) • Firewalls & VPN (cổng duy nhất) |
| **3. System Integrity** *(Toàn vẹn hệ thống — sát lõi)* | **System Hardening** • User Account Mgmt • **Patch Mgmt** (vá có kiểm soát) • Anti-Virus & **Whitelisting** |

---

### Bẫy trắc nghiệm & Cách tư duy chọn đáp án (Bài 1)
1. **IT Security vs Information Assurance (`tr. 20`):** Offsite backup / thiên tai → **Information Assurance**.
2. **Weakness – Vulnerability – Threat – Risk (`tr. 25–26`):** Hành động tấn công = *Threat* (không triệt tiêu hết); lỗi bên trong = *Weakness*; lỗi khai thác được = *Vulnerability* (giảm được); khả năng xảy ra khi ghép cả hai = *Risk*.
3. **Bí mật vs Toàn vẹn vs Sẵn dùng (`tr. 28–31`):** Đọc/lộ = *C*; Sửa/giả mạo = *I*; Chặn/sập/không vào được = *A*.
4. **Công thức $A$ (`tr. 31`):** Tử là `Uptime`, mẫu là `Uptime + Downtime`, kết quả luôn $\le 1$.
5. **MTBF / MTTR / RTO (`tr. 31`):** **F** = khoảng giữa các lần hỏng (lớn càng tốt); **R** = TG thực tế sửa (nhỏ càng tốt); **O** = mục tiêu khôi phục tối đa.
6. **PDCA (`tr. 41`):** `Do` = Implement & Operate; `Check` = Monitor & Review; `Act` = Maintain & Improve.
7. **Nhầm vùng hạ tầng (`tr. 46–54`):** WLAN = **LAN**; quét cổng / router-firewall = **LAN-to-WAN**; DoS/DDoS & plaintext = **WAN**; Brute force đăng nhập = **Remote Access**; phòng máy/tủ cáp & Cloud = **Systems/Applications**.
8. **Nhầm lõi 2 mô hình IT (`tr. 58–59`):** 7 lớp có **Policies, Procedures, Awareness** ngoài cùng và **Data** trong cùng (*Defense in Depth Layers*); 5 lớp có **Device** trong cùng (*Layered Security Model*).
9. **Nhầm DCS/SCADA là mô hình bảo mật (`tr. 60`):** DCS/SCADA là **hệ thống mục tiêu ở lõi (OT)**; nhận diện qua từ khóa *Plant Security, BCM/DR, Security cells & DMZ, Hardening, Patch Mgmt, Whitelisting*.
