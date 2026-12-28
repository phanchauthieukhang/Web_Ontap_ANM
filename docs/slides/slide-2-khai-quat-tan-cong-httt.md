# Bài 2.1: Khái quát kỹ thuật tấn công hệ thống thông tin

[← Mục lục 7 Slide](../on-tap-theo-slide.md)

**Tệp nguồn:** `bai_2_-_1._khai_quat_ky_thuat_tan_cong_he_thong_thong_tin.pdf` (61 trang PDF)
**Trạng thái:** ✅ Đã chốt & đưa lên Web (24 câu trắc nghiệm, ID `2001–2024`)

### Mục 2.1.1 — Nguy cơ, Thách thức & Tài sản cần bảo vệ (`tr. 6–10`)

Công nghệ càng ưu tiên giao diện thân thiện, số lượng ứng dụng mạng càng tăng và hạ tầng càng phức tạp thì bề mặt tấn công càng rộng và việc bảo mật hệ thống lớn càng khó; một vi phạm an ninh đánh thẳng vào uy tín, tài sản và kéo theo rủi ro pháp lý (`tr. 6`). Số liệu lỗ hổng ở `tr. 8` (Android 2563, Linux kernel 2357, Mac OSX 2212, Windows 10 1111) là thống kê theo mốc lịch sử để chứng minh mọi hệ điều hành lớn đều tồn tại lỗ hổng — không hệ thống nào miễn nhiễm tuyệt đối.

- **5 nhóm nguy cơ (`tr. 7`) gồm 3 nguồn:**
  - *Tấn công cố ý:* Phần mềm độc hại, Hacker xâm nhập.
  - *Lỗi kỹ thuật:* Lỗi thiết bị (phần cứng), Lỗi ứng dụng (phần mềm).
  - *Tự nhiên:* Thảm họa tự nhiên.
- **Ví dụ nguy cơ nổi bật (`tr. 9`):** Trojan/keylogger, botnet, thất thoát dữ liệu, mối đe dọa nội bộ (insider), lỗ hổng zero-day, chợ đen trên mạng, tống tiền trên mạng, copy dữ liệu qua USB/điện thoại, lỗ hổng ở mạng xã hội, ảo hóa và đám mây.
- **Hệ quả kinh tế (`tr. 13–15`):** trung bình 2,2 triệu USD/năm với công ty lớn (theo Symantec); DoS/DDoS làm gián đoạn dịch vụ mất doanh thu; hack trang chủ/trộm dữ liệu khách hàng giảm uy tín; rò rỉ hợp đồng cho đối thủ.

| Nhóm tài sản cần bảo vệ (`tr. 10`) | Ý nghĩa & thiệt hại khi bị xâm phạm |
|---|---|
| **Hạ tầng mạng, IT** | Mạng lưới, máy chủ, thiết bị vận hành bị tê liệt hoặc chiếm quyền kiểm soát |
| **Tài sản trí tuệ** | Chiếm đoạt bí mật hợp đồng, mã nguồn, bản quyền, tài liệu nghiên cứu |
| **Dữ liệu tài chính** | Thất thoát trực tiếp tiền bạc, hồ sơ giao dịch và thông tin thanh toán |
| **Dịch vụ sẵn sàng** | Chịu đủ 2 khoản thiệt hại: **chi phí cơ hội** + **chi phí cho thời gian dịch vụ không hoạt động** |
| **Danh tiếng** | Suy giảm niềm tin khách hàng sau sự cố lộ dữ liệu hoặc hack trang chủ |

---

### Mục 2.1.2 — Nhận dạng 5 hồ sơ tội phạm & Phân loại Hacker (`tr. 13–20`)

Ba hồ sơ gắn với hành vi xâm nhập kỹ thuật vào hệ thống (mũ trắng, mũ xám, mũ đen) được phân biệt rõ nhờ hai câu hỏi: có được tổ chức ủy quyền hay không, và ý định là giúp đỡ hay gây hại. Hai hồ sơ còn lại không dựa vào việc xâm nhập kỹ thuật: **Hồ sơ số 1 — Internet Scammer (`tr. 16`)** gửi email khẩn cầu quyên tiền vì lợi ích kinh tế; **Hồ sơ số 2 (`tr. 17`)** giao dịch chợ đen thuốc phiện, vũ khí, hàng cấm vì lợi ích kinh tế *(lưu ý 2 tầng: slide ghi đáp án **"Khủng bố"**, trong khi tội phạm học & chuẩn quốc tế xếp là **Tội phạm mạng có tổ chức**, còn Khủng bố mạng có động cơ chính trị/ý thức hệ)*.

```mermaid
flowchart LR
    subgraph IN["Có xâm nhập kỹ thuật (tr. 18–20)"]
        W["Mũ trắng (White Hat)<br/>Có phép • Thiện chí • HS 5"]
        G["Mũ xám (Grey Hat)<br/>Trái phép • Cảnh báo lỗ hổng • Bốc đồng • HS 3"]
        B["Mũ đen (Cracker)<br/>Trái phép • Gây hại • HS 4"]
    end
    subgraph OUT["Không dựa vào xâm nhập (tr. 16–17)"]
        S["HS 1: Internet Scammer<br/>Email quyên tiền • vì tiền"]
        T["HS 2: Chợ đen hàng cấm<br/>Slide ghi: Khủng bố<br/>Chuẩn QT: Tội phạm mạng có tổ chức"]
    end
```

| Loại Hacker | Làm cho công ty / Có phép? | Hành vi & Ý định | Động cơ theo slide (`tr. 18–20`) |
|---|---|---|---|
| **Mũ trắng (White Hat — HS 5)** | **Có** (công ty hoặc khách hàng) | Xâm nhập để kiểm tra, xác nhận ATTT; không định gây hại | Nghề nghiệp, "có ích" |
| **Mũ xám (Grey Hat — HS 3)** | **Không** (xâm nhập trái phép) | Tự ý xâm nhập rồi cảnh báo lỗ hổng; không định gây hại | **Bốc đồng**, tỏ ra là "có ích" |
| **Mũ đen / Cracker (HS 4)** | **Không** (xâm nhập trái phép) | Lợi dụng lỗ hổng để **gây hại**, không muốn giúp đỡ | Từ cộng đồng tội phạm tham gia |

---

### Mục 2.1.3 — 5 nhóm công cụ tấn công & Nguy cơ Cookies (`tr. 21–27`)

```mermaid
flowchart LR
    A["Kẻ tấn công"] --> P["Port Scanner<br/>(Nmap, Netcat, Umit)"] --> PT["Cổng TCP / UDP đang mở"]
    A --> V["Vulnerability Scanner<br/>(Nessus, Acunetix, AppScan, Paros*, Havij*)"] --> VT["Lỗ hổng hệ thống & Web"]
    A --> S["Sniffer<br/>(Wireshark, Ettercap)"] --> ST["Gói tin trên mạng"]
    A --> K["Keylogger<br/>(Phần cứng / Phần mềm)"] --> KT["Phím gõ đầu cuối"]
    A --> W["Wardialer<br/>(Quét số điện thoại)"] --> WT["Đường dây modem"]
```

| Nhóm công cụ | Mục tiêu thu thập | Công cụ nêu trên slide | Ghi chú nhận diện |
|---|---|---|---|
| **Port Scanner (`tr. 23–24`)** | Cổng TCP & UDP đang mở, dịch vụ đang lắng nghe | Nmap, Netcat, Umit, Autoscan, NmapFE | Hình `tr. 24` minh họa Umit quét dải LAN |
| **Vulnerability Scanner (`tr. 21–22`)** | Lỗ hổng bảo mật của hệ thống / website | Nessus; Web: Acunetix, AppScan, Paros, WebScarab, Havij | Thực tế Paros/WebScarab là Intercepting Proxy; Havij chuyên khai thác SQLi |
| **Sniffer (`tr. 25`)** | Gói tin lưu thông trên mạng | Wireshark, Ettercap | Nghe trộm lưu lượng truyền rõ |
| **Keylogger (`tr. 26`)** | Thao tác gõ phím trên máy nạn nhân | Dạng phần cứng & dạng phần mềm | Chỉ **phần cứng** bắt buộc tiếp cận vật lý |
| **Wardialer (`tr. 21`)** | Số điện thoại có modem trực | Phần mềm quét số điện thoại | Kỹ thuật dò đường dây dial-up cổ điển |

- **Cookies (`tr. 27`):** là các tệp văn bản (`text files`) lưu thông tin nhạy cảm như số thẻ tín dụng, địa chỉ hoặc tham số phiên trên máy người dùng; **KHÔNG thể tự phát tán virus hay lây nhiễm vào các tệp khác**.
- **Ví dụ chuỗi kết hợp công cụ:** Trước khi tấn công máy chủ web, kẻ xấu chạy **Nmap** (`Port Scanner`) thấy cổng `80` và `443` mở, sau đó dùng **Acunetix** (`Vulnerability Scanner`) quét lỗ hổng ứng dụng web chạy trên cổng đó; tại quán cà phê hoặc máy công cộng, kẻ xấu bật **Wireshark/Ettercap** (`Sniffer`) hoặc cài **Keylogger** để thu thập mật khẩu.

---

### Mục 2.1.4 — Tấn công mật khẩu & Nền tảng Hash / Salt (`tr. 29–36`)

Để hiểu các kiểu bẻ mật khẩu, cần phân biệt cách hệ thống lưu mật khẩu:
- **Mã hóa (Encryption) — đi 2 chiều như két sắt có chìa:** mật khẩu `"Abc@123"` khóa lại thành chuỗi rối mắt; ai có chìa khóa vẫn mở ngược đọc lại được nguyên văn, nên nếu lộ cả CSDL lẫn chìa thì toàn bộ mật khẩu bị lộ.
- **Hàm băm (Hashing) — đi 1 chiều như máy xay sinh tố:** `"Abc@123"` biến thành chuỗi cố định `9f86d081...` không thể giải ngược; khi đăng nhập máy chủ chỉ băm lại chuỗi người dùng vừa gõ rồi so sánh. *(Slide `tr. 36` viết nôm na là "mã hóa sử dụng hàm băm", nhưng bản chất mật mã thì Băm là 1 chiều khác Mã hóa 2 chiều.)*
- **Salt ("Muối"):** không có Salt thì hai người cùng đặt `"123456"` đều ra cùng hash `e10adc39...`. Khi hệ thống trộn thêm chuỗi ngẫu nhiên riêng cho từng tài khoản (vd: `x7#kP`, `m9@zQ`) trước khi băm, hai chuỗi hash lưu trong CSDL hoàn toàn khác nhau, vô hiệu hóa bảng hash tính sẵn.

| Kiểu bẻ mật khẩu | Cách hoạt động | Ví dụ minh họa | Tốc độ & điều kiện hiệu quả |
|---|---|---|---|
| **Vét cạn — Brute-force (`tr. 30`)** | Thử máy móc mọi tổ hợp ký tự, băm từng chuỗi rồi so với hash bị đánh cắp | Trộm được hash `e10adc39...`, cho máy thử `a, b, ..., aa, ..., 123456`; mật khẩu 4–6 ký tự ra nhanh nhưng 12+ ký tự phức tạp mất hàng năm đến hàng thế kỷ | Thành công tuyệt đối nếu đủ thời gian; thực tế chỉ tốt cho mật khẩu ngắn |
| **Từ điển & Hybrid (`tr. 31`)** | Dùng file danh sách từ phổ biến để so khớp; chế độ Hybrid *(slide gõ nhầm `"Hybird"`)* tự thêm hoặc đảo chữ | Nạp danh sách `vietnam, iloveyou, password, 123456`; chế độ Hybrid từ `vietnam` tự sinh `vietnam123`, `Vietnam@2026`, `manteiv` | Nhanh khi người dùng đặt từ dễ đoán; phụ thuộc chất lượng từ điển |
| **Kết hợp — bảng hash tính sẵn (`tr. 32`)** | Tính sẵn ở nhà bảng khổng lồ lưu hàng tỷ cặp `[Mật khẩu ↔ Hash]` của mọi tổ hợp, lúc phá chỉ tra cứu *(chuẩn ATTT gọi Rainbow Table)* | Chuẩn bị sẵn sổ tra cứu lưu ra ổ cứng nhiều TB; khi trộm được `e10adc39...` không cần băm lại mà tra ngược ra ngay mật khẩu gốc | Rất nhanh (vài phút) nếu có sẵn bảng hash và hệ thống không dùng Salt |

- **Phá mật khẩu qua giao thức mạng & Nghe trộm (`tr. 29, 34–35`):** Router nội bộ TP-Link `192.168.10.1` dùng **HTTP Basic Authentication** không có HTTPS — hacker dùng **Hydra** hoặc **Medusa** bắn liên tục hàng nghìn cặp username/password (dễ trúng `admin/admin`), hoặc nghe trộm trực tiếp vì Basic Auth chỉ dùng Base64.
- **Truy cập vật lý (`tr. 33`):** Máy văn phòng không khóa phòng/không mã hóa ổ cứng — kẻ xấu cắm USB/đĩa khởi động (**boot disk**) bỏ qua màn hình đăng nhập Windows/Linux để tạo tài khoản Admin mới, reset mật khẩu hoặc copy thẳng dữ liệu.
- **4 biện pháp phòng chống (`tr. 36`):** đặt mật khẩu mạnh, định kỳ đổi mật khẩu, lưu mật khẩu bằng hàm băm (thực tế kết hợp Salt), và hạn chế trao đổi thông tin trên kênh không được mã hóa.

---

### Mục 2.1.5 — Giả mạo IP, Nghe lén & Chiếm quyền (Hijacking) (`tr. 37–43`)

Trong tấn công giả mạo địa chỉ (**IP Spoofing**, `tr. 37–39`), kẻ xấu ở ngoài Internet có IP thật là `192.168.0.25` nhưng sửa trường địa chỉ nguồn (`Source IP`) trên gói tin thành `100.0.0.80` thuộc dải mạng nội bộ trước khi gửi tới máy chủ `100.0.0.75`; tường lửa nhìn thấy IP nguồn nội bộ nên tưởng nhầm là lưu lượng hợp lệ và mở cửa cho lọt vào. Vì thế nguyên tắc lọc trên firewall/router biên là **chặn mọi gói tin đi từ mạng ngoài vào mạng LAN mà mang `Source IP` thuộc chính mạng nội bộ đó**.

```mermaid
flowchart LR
    H["Ngoài Internet<br/>(IP thật: 192.168.0.25<br/>Sửa Source IP → 100.0.0.80)"] --> F{"Firewall biên<br/>(Kiểm tra gói từ ngoài vào)"}
    F -->|"Không lọc Source IP"| D["Lọt vào 100.0.0.75"]
    F -->|"Có Ingress Filter (tr. 39)"| X["CHẶN (DROP)<br/>Source IP thuộc LAN nội bộ"]
```

Song song, tấn công nghe lén (**Sniffing/Eavesdropping**, `tr. 40–41`) đặt thiết bị/phần mềm trên card mạng, hub, switch, router để bắt gói tin nhạy cảm; muốn ngăn chặn cần (1) bảo vệ vật lý thiết bị & đường truyền, (2) xác thực người dùng mạnh và (3) mã hóa thông tin truyền. Còn với **Chiếm quyền (Hijacking)**, hai bên truyền thông phải **xác thực nhận dạng lẫn nhau** và **xác thực tính toàn vẹn thông điệp** (`tr. 43`).

| Kiểu Hijacking (`tr. 42`) | Cách kẻ tấn công can thiệp & hậu quả | Dấu hiệu nhận diện nhanh |
|---|---|---|
| **Man-in-the-Middle (MITM)** | Đứng giữa hai đầu liên lạc, đọc/sửa rồi chuyển tiếp gói tin giữa nạn nhân và máy chủ | Nạn nhân vẫn tưởng có kết nối an toàn trực tiếp |
| **Session Hijacking** | Đánh cắp phiên đang hoạt động để tiếp quản cuộc liên lạc đồng thời **ngắt kết nối ban đầu** của nạn nhân | Không cần mật khẩu; nạn nhân bị văng khỏi phiên |
| **Browser Hijacking** | Sửa thiết lập trình duyệt khiến nạn nhân bị **chuyển hướng** sang website khác ngoài ý muốn | Trình duyệt tự đẩy sang web quảng cáo / giả mạo |
| **Replaying (Phát lại)** | Ghi lại cuộc liên lạc/gói tin hợp lệ trước đó rồi **gửi tái sử dụng** để máy chủ thực thi lại | Không cần giải mã nội dung; phát lại gói cũ |

**Ví dụ thực tế phân biệt 4 kiểu Hijacking:**
- **MITM:** Dùng Wi-Fi quán cà phê vào web ngân hàng; kẻ xấu giả làm router đứng giữa chuyển tiếp toàn bộ gói tin để đọc/sửa giao dịch mà bạn vẫn tưởng đang kết nối an toàn trực tiếp.
- **Session Hijacking:** Sau khi đăng nhập, kẻ xấu đánh cắp cookie/Session ID phiên đó, đá bạn văng ra ngoài (ngắt kết nối ban đầu) rồi toàn quyền thao tác mà không cần biết mật khẩu.
- **Browser Hijacking:** Cài nhầm phần mềm miễn phí hoặc extension độc hại tự ý sửa trang chủ và luật chuyển hướng khiến trình duyệt luôn tự đẩy sang web lạ.
- **Replaying (Phát lại):** Chụp nguyên gói tin hợp lệ `"Chuyển 5 triệu"` bạn vừa gửi rồi phát lại thêm nhiều lần để máy chủ thực thi lặp lại.

---

### Mục 2.1.6 — Social Engineering, Phishing / Pharming & 6 dạng mã độc (`tr. 44–47`)

**Social Engineering (`tr. 44–45`)** là tấn công **phi kỹ thuật** nhắm thẳng vào 4 điểm yếu tâm lý cố hữu: *tính cả tin, ngây thơ, tò mò và lòng tham* (ví dụ khung cảnh báo giục nhập số thẻ tín dụng để "kiểm tra xem thẻ có bị đánh cắp không" ở `tr. 45`). Cuối phần tổng quan này, slide điểm danh 6 dạng phần mềm độc hại (`tr. 47` — mục `1.3.4`, sẽ đào sâu ở Bài 2.3): **Viruses, Worms, Trojan Horses/Backdoor, Rootkits, Adware & Spyware, và Zombies**.

```mermaid
flowchart LR
    subgraph PH["Phishing (đánh vào người dùng)"]
        U1["Người dùng"] -->|"Tự bấm link giả"| L1["mybank.org (thay .com)"] --> W1["Web giả mạo"]
    end
    subgraph PA["Pharming (đánh vào DNS)"]
        U2["Người dùng<br/>(gõ đúng mybank.com)"] -->|"Hỏi DNS"| D2["DNS xấu / bị đầu độc"] --> W2["Web giả mạo"]
    end
```

| Tiêu chí (`tr. 46`) | Phishing | Pharming |
|---|---|---|
| **Cách thức hoạt động** | Dựng website giả (vd: đổi `.com` thành `.org`) và dụ người dùng bấm link giả vì tò mò hoặc thiếu hiểu biết | Dùng **DNS xấu / giả mạo tên miền** khiến ngay cả khi người dùng tự gõ đúng địa chỉ thật vẫn bị bẻ sang IP giả |
| **Điểm yếu bị khai thác** | Thao tác và sự mất cảnh giác của con người | Hạ tầng phân giải tên miền (DNS) |
| **Dấu hiệu kiểm tra** | Nhìn thanh địa chỉ thấy tên miền khác lạ | Thanh địa chỉ vẫn hiện đúng tên miền thật nên rất khó phát hiện |

**Ví dụ thực tế:**
- **Social Engineering (`tr. 45`):** Trang web hiện banner đỏ *"Has your credit card number been STOLEN on the Internet?"* giục nhập số thẻ và ngày hết hạn để kiểm tra miễn phí, khiến nạn nhân tự nộp thông tin thẻ.
- **Phishing:** Nhận email bảo bấm link `vietcombank-baomat.org` (hoặc đổi `.com` thành `.org`) để xác minh tài khoản; nhìn thanh địa chỉ vẫn thấy tên miền lạ.
- **Pharming:** Tự tay gõ đúng `vietcombank.com.vn` vào trình duyệt nhưng DNS trên router/máy bị đầu độc nên tự động trỏ thẳng về IP máy chủ giả mạo.

---

### Mục 2.1.7 — Đảm bảo môi trường ẩn danh (`tr. 49–54`)

Trước khi tấn công, kẻ xấu che giấu đường đi gói tin qua VPN, chuỗi Proxy hoặc mạng Tor (nơi mỗi nút chỉ bóc một lớp mã hóa giống vỏ củ hành để biết trạm kế tiếp, như hình `tr. 50` minh họa máy `Zombie` nối tới máy chủ `C&C` ẩn trong mạng Tor). Khi ghép đôi Tor với VPN, thứ tự đi trước hay sau quyết định chính xác ISP nhìn thấy gì và ai không biết IP thật.

```mermaid
flowchart LR
    subgraph M1["1. VPN Tunnel"]
        A1["Máy nguồn"] --> V1["Đường hầm VPN"] --> D1["Đích"]
    end
    subgraph M2["2. Proxy Chaining"]
        A2["Máy nguồn"] --> P1["Proxy 1"] --> P2["Proxy 2"] --> P3["Proxy 3"] --> D2["Đích"]
    end
    subgraph M3["3. Mạng Tor"]
        A3["Máy nguồn"] --> T1["Các nút Tor"] --> D3["Đích"]
    end
    subgraph M4["4. Tor to VPN (giấu IP thật với VPN)"]
        A4["Máy nguồn"] --> T4["Mạng Tor"] --> V4["VPN"] --> D4["Đích"]
    end
    subgraph M5["5. VPN to Tor (giấu ISP việc dùng Tor)"]
        A5["Máy nguồn"] --> V5["VPN"] --> T5["Mạng Tor"] --> D5["Đích"]
    end
```

| Mô hình | Đường đi gói tin | ISP tại nhà thấy gì? | Đích thấy IP nào / lưu ý chính |
|---|---|---|---|
| **VPN Tunnel (`tr. 51`)** | Máy → VPN → Đích | Kết nối mã hóa tới VPN | Đích thấy IP VPN; nhà cung cấp VPN vẫn biết IP thật lẫn đích |
| **Proxy Chaining (`tr. 52`)** | Máy → Proxy 1 → … → Proxy N → Đích | Kết nối tới Proxy 1 | Đích thấy Proxy cuối; khó truy ngược vì log nằm rải qua nhiều máy |
| **Tor (`tr. 50`)** | Máy → Các nút Tor → Đích | Kết nối vào mạng Tor | Đích thấy nút ra Tor; không nút nào biết cả nguồn lẫn đích |
| **Tor to VPN (`tr. 53`)** | Máy → Tor → VPN → Đích | Vẫn thấy dùng Tor | Đích thấy IP VPN (tránh web chặn Tor); VPN không biết IP thật |
| **VPN to Tor (`tr. 54`)** | Máy → VPN → Tor → Đích | **Chỉ thấy VPN (giấu Tor)** | Đích thấy nút ra Tor; vào được dịch vụ ẩn Tor nhưng VPN biết IP thật |

---

### Mục 2.1.8 — Quy trình tấn công 5 giai đoạn & Sơ đồ 8 bước (`tr. 55–61`)

Slide ghép 2 khung quy trình từ 2 tài liệu khác nhau: mô hình **5 giai đoạn** (`tr. 55, 57–61`, theo chuẩn CEH) và sơ đồ **8 bước / 3 chặng lớn** (`tr. 56`, theo chuẩn *Hacking Exposed*). Hai khung **không cắt khớp 1–1 tại bước `Pilfering`**: trên `tr. 56`, `Pilfering` nằm ở **cuối GĐ 2** (trước `Creating Backdoors`); còn trên `tr. 60`, ý *"khai thác dữ liệu trên hệ thống đã kiểm soát"* lại gộp trong **GĐ 4 (Duy trì truy cập)**.

- **1. Trinh sát (`tr. 57`) | `FootPrinting` — In dấu ấn (`tr. 56`):** Gom mọi "dấu ấn số" và thông tin nền về hoạt động công ty, khách hàng, nhân viên và HTTT. Không cần tiếp xúc mục tiêu là *thụ động*; có tương tác trực tiếp (vd: gọi điện thoại dò hỏi) là *chủ động*.
- **2. Dò quét hệ thống (`tr. 58`) | `Scanning` → `Enumeration` (`tr. 56`):** Dựa trên thông tin GĐ 1, **`Scanning` (Quét mạng)** quét cổng, quét số điện thoại, lập bản đồ mạng và quét lỗ hổng để xem máy nào sống/cửa nào mở; tiếp đó **`Enumeration` (Điểm danh mạng)** kết nối vào dịch vụ mở để rút ra cụ thể **tên máy tính, địa chỉ IP và các tài khoản người dùng** sẽ tấn công.
- **3. Truy cập hệ thống (`tr. 59`) | `Gaining Access` → `Privilege Escalation` (`tr. 56`):** Đột nhập qua lỗ hổng an ninh ở **3 mức** (*HĐH, ứng dụng, mạng*) — 3 ví dụ trên slide: **bẻ mật khẩu, tràn bộ đệm, cài Trojan đánh cắp tài khoản** (`Gaining Access`); sau đó **nâng quyền hệ thống** (`Privilege Escalation`) tiến tới kiểm soát toàn bộ hệ thống.
- **4. Duy trì truy cập (`tr. 60`) | Giao thoa `Pilfering` (cuối GĐ 2) & `Creating Backdoors` (đầu GĐ 3):** Cài **backdoor, rootkit hoặc Trojan** để giữ quyền kiểm soát (`Creating Backdoors`), **khai thác dữ liệu** trên máy đã chiếm (`Pilfering`), và biến máy đó thành **bàn đạp** tấn công hệ thống khác.
- **5. Xóa dấu vết (`tr. 61`) | `Covering Tracks` (`tr. 56`):** Nhằm **mục đích kép**: tránh bị phát hiện/chú ý **và từ đó có thể tiếp tục truy cập vào hệ thống đã kiểm soát**. Hai cách làm: **xóa bản ghi log** trên hệ thống/ứng dụng và **ẩn giấu mã độc** duy trì truy cập.

```mermaid
flowchart TB
    subgraph P5["A. Mô hình 5 giai đoạn (chuẩn CEH — tr. 55, 57–61)"]
        F1["1. Trinh sát<br/>(Thụ động / Chủ động)"] --> F2["2. Dò quét hệ thống"] --> F3["3. Truy cập & Nâng quyền"] --> F4["4. Duy trì truy cập<br/>(Backdoor, dữ liệu, bàn đạp)"] --> F5["5. Xóa dấu vết"]
    end
    subgraph P8["B. Sơ đồ 8 bước gom vào 3 chặng (Hacking Exposed — tr. 56)"]
        subgraph G1["Giai đoạn 1 (Thăm dò)"]
            S1["FootPrinting<br/>(In dấu ấn)"] --> S2["Scanning<br/>(Quét mạng)"] --> S3["Enumeration<br/>(Điểm danh mạng)"]
        end
        subgraph G2["Giai đoạn 2 (Đột nhập & Khai thác)"]
            S4["Gaining Access<br/>(Đột nhập)"] --> S5["Privilege Escalation<br/>(Nâng quyền)"] --> S6["Pilfering*<br/>(Giao thoa — Khai thác HT)"]
        end
        subgraph G3["Giai đoạn 3 (Bám trụ & Xóa)"]
            S7["Creating Backdoors<br/>(Tạo cổng hậu)"] --> S8["Covering Tracks<br/>(Xóa dấu vết)"]
        end
        S3 --> S4
        S6 --> S7
    end
```

| 5 giai đoạn (`tr. 55, 57–61`) | Tương ứng trên sơ đồ 8 bước / 3 chặng (`tr. 56`) | Trọng tâm hành vi & từ khóa cần nhớ |
|---|---|---|
| **1. Trinh sát** | **GĐ 1:** `FootPrinting` *(In dấu ấn)* | Thu thập thông tin **hoạt động công ty, khách hàng, nhân viên, HTTT**. Tách rõ: **Thụ động** (không tiếp xúc mục tiêu) vs **Chủ động** (tương tác trực tiếp, vd: gọi điện thoại). |
| **2. Dò quét hệ thống** | **GĐ 1:** `Scanning` *(Quét mạng)* → `Enumeration` *(Điểm danh mạng)* | **Dựa trên thông tin GĐ 1**: quét cổng, quét số điện thoại, lập bản đồ mạng, quét lỗ hổng (`Scanning`); rút ra **tên máy tính, địa chỉ IP, tài khoản người dùng** sẽ tấn công (`Enumeration`). |
| **3. Truy cập hệ thống** | **GĐ 2:** `Gaining Access` *(Đột nhập)* → `Privilege Escalation` *(Nâng quyền)* | Khai thác **lỗ hổng an ninh** ở 3 mức (**HĐH, ứng dụng, mạng**); **3 ví dụ trên slide:** *bẻ mật khẩu, tràn bộ đệm, cài Trojan đánh cắp tài khoản*; sau đó **nâng quyền** kiểm soát toàn bộ hệ thống. |
| **4. Duy trì truy cập** | **Giao thoa:** `Pilfering` *(cuối GĐ 2 — Khai thác)* & `Creating Backdoors` *(đầu GĐ 3 — Tạo cổng hậu)* | Dùng **backdoor, rootkit, Trojan** giữ quyền kiểm soát; **khai thác dữ liệu** trên máy đã chiếm (`Pilfering`); biến máy đó thành **bàn đạp** tấn công hệ thống khác. |
| **5. Xóa dấu vết** | **GĐ 3:** `Covering Tracks` *(slide ghi `"Corvering Tracks"`)* | **Mục đích kép:** không bị phát hiện/chú ý **và tiếp tục truy cập được**. **2 cách làm:** xóa **log** trên hệ thống/ứng dụng + **ẩn giấu mã độc** duy trì truy cập. |

**Ví dụ chuỗi tấn công hoàn chỉnh nối liền GĐ 1 → GĐ 5:**
- **GĐ 1 (`FootPrinting`):** Đọc website và tin tuyển dụng công ty X để biết họ dùng máy chủ Windows và phần mềm kế toán Y (thụ động), rồi giả đối tác gọi điện thoại hỏi nhân viên về hệ thống đăng nhập từ xa (chủ động).
- **GĐ 2 (`Scanning` → `Enumeration`):** Chạy Nmap/Nessus thấy máy chủ `10.0.1.5` mở cổng web và SMB có lỗ hổng (`Scanning`), rồi kết nối dò ra tên máy `KE-TOAN-01` cùng danh sách tài khoản `ketoan1`, `admin` (`Enumeration`).
- **GĐ 3 (`Gaining Access` → `Privilege Escalation`):** Khai thác lỗi ứng dụng / bẻ mật khẩu tài khoản `ketoan1` để vào máy với quyền thường (`Gaining Access`), rồi lợi dụng lỗi HĐH leo lên quyền `Administrator` (`Privilege Escalation`).
- **GĐ 4 (`Pilfering` & `Creating Backdoors`):** Rút báo cáo tài chính và file mật khẩu nội bộ (`Pilfering`), cài thêm `backdoor/rootkit` để quay lại bất cứ lúc nào (`Creating Backdoors`), rồi dùng máy kế toán làm bàn đạp quét sang máy chủ CSDL lõi.
- **GĐ 5 (`Covering Tracks`):** Xóa nhật ký đăng nhập trên Windows Event Log và log ứng dụng web, đồng thời ẩn tiến trình của `backdoor` để quản trị viên không phát hiện và hacker tiếp tục vào lại được về sau.

---

### Bẫy trắc nghiệm & Cách tư duy chọn đáp án (Bài 2.1)
1. **Số liệu lỗ hổng OS (`tr. 8`):** Chỉ chứng minh mọi HĐH lớn đều có lỗ hổng tại mốc thống kê, không suy diễn Windows 10 an toàn tuyệt đối hơn Android/Linux.
2. **Hồ sơ tội phạm số 2 (`tr. 17`):** Slide ghi đáp án **Khủng bố**; chuẩn quốc tế xếp buôn bán hàng cấm vì tiền vào **Tội phạm mạng có tổ chức**.
3. **Mũ xám vs Mũ trắng (`tr. 18–20`):** Xâm nhập báo lỗi thiện chí nhưng **không được ủy quyền** vẫn là **Mũ xám**.
4. **Cookies & Keylogger (`tr. 26–27`):** Cookies là text file **không thể phát tán virus**; chỉ **Keylogger phần cứng** bắt buộc tiếp cận vật lý.
5. **Hybrid (`tr. 31`) vs Kết hợp (`tr. 32`):** Hybrid = từ điển + thêm/đảo ký tự; "Kết hợp" trên slide = tạo sẵn bảng hash mọi tổ hợp (Rainbow Table).
6. **Hash vs Mã hóa (`tr. 36`):** Hash là **một chiều** không giải ngược, thực tế cần kèm **Salt**.
7. **Lọc chống IP Spoofing (`tr. 39`):** Chặn gói đi **từ ngoài vào LAN** có **`Source IP`** thuộc dải nội bộ LAN.
8. **Chống Sniffing (`tr. 41`) vs Hijacking (`tr. 43`):** Sniffing = vật lý + xác thực mạnh + mã hóa truyền; Hijacking = xác thực nhận dạng lẫn nhau + toàn vẹn thông điệp.
9. **Phishing vs Pharming (`tr. 46`):** Đổi đuôi `.com → .org` lừa bấm = **Phishing**; gõ đúng URL nhưng bị đầu độc **DNS** = **Pharming**.
10. **Ẩn danh & Quy trình (`tr. 53–60`):** `VPN to Tor` giấu ISP việc dùng Tor; `Tor to VPN` giấu IP thật với VPN. `Enumeration` nằm cuối GĐ 1; Trojan đột nhập lần đầu = GĐ 3, cài backdoor/Trojan giữ quyền & làm bàn đạp = GĐ 4.
