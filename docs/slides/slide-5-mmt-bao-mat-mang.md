# Chương 3 Extra: Mạng máy tính & Bảo mật mạng

[← Mục lục 7 Slide](../on-tap-theo-slide.md)

**Tệp nguồn:** `chuong_3_-_extra_-_mmt_bao_mat_mang.pdf` (74 trang PDF; biên soạn từ Chương 7/8 giáo trình *Computer Networking — Kurose & Ross*, bổ sung phần Firewall & IDS/IPS)
**Trạng thái:** ✅ Đã chốt & đưa lên Web (24 câu trắc nghiệm, ID `5001–5024`)

---

### Mục 5.1 — Bảo mật mạng, 4 thuộc tính cốt lõi & Mô hình Alice–Bob–Trudy (`tr. 1–7`)

Trong môi trường mạng công cộng, hai thực thể hợp pháp muốn trao đổi dữ liệu qua một kênh truyền mà kẻ xâm nhập có toàn quyền đứng giữa can thiệp. Theo định nghĩa của **ITU** (`tr. 3`), bảo mật mạng không chỉ là thiết bị hay phần mềm mà là tập hợp tổng thể các công cụ, chính sách, khái niệm bảo mật, hướng dẫn, phương pháp quản lý rủi ro, phản ứng, đào tạo, diễn tập, thiết bị và công nghệ có thể được dùng để bảo vệ hệ thống mạng và tài sản.

Để truyền thông thực sự an toàn, giáo trình đặt ra **4 thuộc tính cốt lõi** (`tr. 4`):
1. **Sự bảo mật (Confidentiality):** Chỉ người gửi và người nhận mới hiểu được nội dung thông điệp nhờ cơ chế mã hóa ở đầu gửi và giải mã ở đầu nhận.
2. **Chứng thực (Authentication):** Người gửi và người nhận xác định, nhận ra đúng danh tính của nhau trước khi tin tưởng trao đổi.
3. **Sự toàn vẹn thông điệp (Message Integrity):** Bảo đảm thông điệp không bị thay đổi (trên đường truyền hoặc sau khi nhận) mà không bị phát hiện.
4. **Truy cập & tính sẵn sàng (Access & Availability):** Các dịch vụ phải có khả năng truy cập và sẵn sàng đối với người dùng hợp pháp.

> **Lưu ý 2 tầng — 4 thuộc tính bảo mật mạng vs Bộ ba CIA ở Bài 1 (`tr. 4`):**
> - **Slide ghi gì:** Liệt kê 4 thuộc tính ngang hàng là *Sự bảo mật, Chứng thực, Sự toàn vẹn thông điệp, Truy cập & tính sẵn sàng* (chưa đưa *Không thể chối bỏ* vào danh sách này mà để sang phần Chữ ký số).
> - **Bản chất chuẩn:** Trong bảo mật mạng, **Chứng thực** được nhấn mạnh ngang hàng bộ ba CIA kinh điển vì hai bên giao tiếp qua mạng không nhìn thấy nhau; nếu xác thực sai danh tính đầu dây bên kia thì mã hóa vẫn có thể gửi nhầm bí mật cho kẻ tấn công.

Mô hình kinh điển minh họa bài toán này gồm **Alice và Bob** (hai bên hợp pháp — trong thực tế là trình duyệt Web/server cho giao dịch điện tử, client/server ngân hàng trực tuyến, các DNS server, hay các router trao đổi thông tin cập nhật bảng định tuyến, `tr. 5–6`) và **Trudy** (kẻ xâm nhập đứng trên kênh dữ liệu và điều khiển, có thể ngăn chặn, xóa, thêm các thông điệp; lưu ý slide gõ nhầm chính tả là *"Bod"* và *"Trulie"* ở `tr. 5`). Từ vị trí đứng giữa kênh mạng, Trudy có thể thực hiện **5 nhóm hành vi phá hoại chính** (`tr. 7`):

| Hành vi kẻ xấu (`tr. 7`) | Bản chất tác động trên mạng | Thuộc tính bị đe dọa | Ví dụ thực tế |
|---|---|---|---|
| **Nghe lén** (*Eavesdropping*) | Ngăn chặn, đọc thụ động các gói tin đi qua đường truyền | Sự bảo mật (Confidentiality) | Kẻ xấu bắt gói tin Wi-Fi công cộng đọc mật khẩu HTTP không mã hóa |
| **Chèn thông điệp** (*slide ghi "kích hoạt chèn"*) | Chủ động chèn, sửa hoặc xóa thông điệp ngay trong kết nối đang mở | Toàn vẹn (Integrity) | Chèn lệnh chuyển tiền hoặc sửa số tài khoản nhận ngay trên luồng dữ liệu |
| **Giả danh** (*Impersonation*) | Giả mạo địa chỉ IP nguồn hoặc bất kỳ trường nào trong gói tin | Chứng thực (Authentication) | Gửi gói tin mang IP nguồn của quản trị viên để vượt qua bộ lọc đơn giản |
| **Cướp phiên** (*slide ghi "cướp"* / *Hijacking*) | Chiếm quyền và tiếp tục kết nối hiện hành nhưng thay người gửi hoặc người nhận bằng chính mình | Chứng thực & Toàn vẹn | Đợi nạn nhân đăng nhập xong rồi đánh cắp phiên TCP/cookie để thao tác tiếp |
| **Từ chối dịch vụ** (*DoS*) | Làm quá tải khiến dịch vụ hiện tại bị người khác chiếm dụng, người dùng hợp pháp không dùng được | Sẵn sàng (Availability) | Bơm hàng loạt yêu cầu ảo làm nghẽn băng thông/CPU máy chủ web |

> **Lưu ý thuật ngữ dịch (`tr. 7`):** Cụm *"kích hoạt chèn các thông điệp"* là bản dịch sát chữ từ *"actively insert messages"* (tấn công chủ động), và *"cướp"* là **Connection/Session Hijacking**. Nghe lén thuộc tấn công **thụ động**, còn 4 hành vi sau đều là tấn công **chủ động**.

```mermaid
flowchart LR
    A["Alice (Gửi an toàn: Web, Bank client, Router)"] -->|"Kênh dữ liệu & điều khiển"| CH["Kênh truyền mạng công cộng"]
    CH -->|"Nhận an toàn"| B["Bob (Server, DNS, Router)"]
    T["Trudy (Kẻ xâm nhập)"] -.->|"1. Nghe lén (mất Bảo mật)"| CH
    T -.->|"2. Chèn thông điệp (mất Toàn vẹn)"| CH
    T -.->|"3. Giả danh IP/trường (mất Chứng thực)"| CH
    T -.->|"4. Cướp phiên (mất Chứng thực & Toàn vẹn)"| CH
    T -.->|"5. DoS quá tải (mất Sẵn sàng)"| CH
```

---

### Mục 5.2 — Nguyên lý Mã hóa: Khóa đối xứng & Khóa công cộng (`tr. 8–15`)

Để bảo vệ tính bí mật trước kẻ nghe lén, người gửi biến đổi **văn bản gốc** ($m$) thành **văn bản đã mã hóa** nhờ giải thuật mã hóa và khóa $K_A$, còn người nhận dùng giải thuật giải mã cùng khóa $K_B$ để khôi phục $m$ (`tr. 9`). Tùy vào quan hệ giữa khóa mã hóa và khóa giải mã, mật mã chia thành **2 nhánh lớn**:

#### 1. Mã hóa khóa đối xứng (*Symmetric Key Cryptography*, `tr. 10–13`)
Ở cơ chế này, Alice và Bob cùng chia sẻ và giữ bí mật **chung một khóa** $K_{A-B}$, thỏa mãn $m = K_{A-B}(K_{A-B}(m))$ (`tr. 11`). Dạng sơ khai nhất là **mật mã thay thế ký tự đơn** (`tr. 10`), thay từng chữ cái bằng một chữ cái khác theo bảng quy ước (ví dụ dịch vòng `A→X, B→Y, C→Z, D→A...` biến `bob. i love you. alice` thành `yly. f ilsb vlr ...`). Tuy đơn giản nhưng kiểu mã này bị bẻ khóa rất nhanh.

> **Lưu ý 2 tầng — Bẻ khóa mật mã thay thế ký tự đơn (`tr. 10`):**
> - **Slide ghi gì:** Đặt câu hỏi mở *"Bẻ khóa kiểu mã hóa đơn giản này dễ không? brute force (khó như thế nào?) / khác?"*.
> - **Bản chất chuẩn:** Với riêng mật mã dịch vòng (Caesar) chỉ có **25 khóa** nên vét cạn (*brute force*) tức thì. Còn với mật mã thay thế ký tự đơn tổng quát (hoán vị bất kỳ 26 chữ cái), không gian khóa lên tới $26! \approx 4 \times 10^{26}$ (không thể brute force nổi), nhưng vẫn bị bẻ dễ dàng bằng **phân tích tần suất ký tự** (*frequency analysis*) dựa trên tần suất xuất hiện đặc trưng của chữ cái và từ ngắn trong ngôn ngữ tự nhiên.

Trong thực tế mạng hiện đại, hai chuẩn mã hóa khối đối xứng tiêu biểu mà slide nhấn mạnh là **DES** (`tr. 12`) và **AES** (`tr. 13`):

| Tiêu chí | DES (*Data Encryption Standard*, `tr. 12`) | AES (*Advanced Encryption Standard*, `tr. 13`) |
|---|---|---|
| **Cơ quan & mốc chuẩn hóa (theo slide)** | Chuẩn Hoa Kỳ — `NIST 1993` | Chuẩn NIST mới — `tháng 11/2001` (thay thế DES) |
| **Kích thước khối dữ liệu vào** | **64-bit** | **128-bit** |
| **Độ dài khóa đối xứng** | **56-bit** | **128, 192 hoặc 256-bit** |
| **Độ an toàn trước Brute Force** | Khóa 56-bit quá ngắn (ví dụ minh họa: bẻ trong **1 giây**); chưa có cách tiếp cận *backdoor* | Không gian khóa cực lớn (cùng máy giải DES trong 1 giây phải tốn **149 tỷ tỷ năm** với AES) |
| **Cách gia cố (với DES)** | Dùng **3-DES** (3 khóa tuần tự trên mỗi khối) và **cơ chế liên kết khối mã** (CBC) | An toàn mặc định ngay ở chuẩn gốc nhờ khối và khóa lớn |

> **Lưu ý 2 tầng — Lịch sử & kỹ thuật DES / 3-DES (`tr. 12`):**
> - **Slide ghi gì:** DES ghi chuẩn `[NIST 1993]`, và liệt kê 2 cách làm DES bảo mật hơn là *3-DES* và *cơ chế liên kết khối mã*.
> - **Bản chất chuẩn:** DES ban đầu được ban hành năm **1977** (FIPS 46), còn **1993** là lần tái xác nhận FIPS 46-2. Ngoài ra, **liên kết khối mã (CBC)** có tác dụng chống lộ mẫu lặp lại khi hai khối bản rõ giống nhau (nhược điểm của chế độ ECB) chứ không làm tăng độ dài khóa 56-bit; còn 3-DES hiện nay đã bị NIST ngừng khuyến nghị để chuyển hẳn sang AES. Khi làm bài thi trắc nghiệm bám slide, cần nhớ đúng mốc `NIST 1993`, `56-bit / 64-bit` của DES và `11/2001`, `128-bit khối`, `128/192/256-bit khóa` của AES.

#### 2. Mã hóa khóa công cộng (*Public Key Cryptography*, `tr. 14–15`)
Nhược điểm lớn nhất của khóa đối xứng là **bài toán phân phối khóa**: làm sao Alice và Bob (đặc biệt khi chưa từng gặp nhau trước ngoài đời, như người mua hàng và website mới) thỏa thuận được khóa bí mật chung $K_{A-B}$ qua mạng không an toàn? Mã hóa khóa công cộng giải quyết nút thắt này bằng cách tách làm **1 cặp khóa không đối xứng** cho mỗi thực thể (`tr. 14–15`):
- **Khóa công cộng ($K_B^+$):** Công bố rộng rãi cho mọi người đều biết, dùng để **mã hóa** thông điệp gửi tới Bob.
- **Khóa riêng ($K_B^-$):** Chỉ duy nhất Bob nắm giữ bí mật, dùng để **giải mã**: $m = K_B^-(K_B^+(m))$.

| Đặc điểm so sánh (`tr. 9, 11, 14–15`) | Mã hóa khóa đối xứng | Mã hóa khóa công cộng (bất đối xứng) |
|---|---|---|
| **Số khóa sử dụng giữa 2 bên** | 1 khóa bí mật dùng chung ($K_{A-B}$) | 1 cặp khóa riêng biệt của người nhận ($K_B^+$ công khai, $K_B^-$ giữ kín) |
| **Yêu cầu gặp/chia sẻ bí mật trước** | **Có** — bắt buộc hai bên phải biết chung $K_{A-B}$ từ trước | **Không** — người gửi và người nhận không cần chia sẻ khóa bí mật trước |
| **Cơ chế bảo mật thông điệp $m$ gửi Bob** | Alice mã hóa bằng $K_{A-B}$, Bob giải mã bằng chính $K_{A-B}$ | Alice mã hóa bằng **$K_B^+$** (công khai), chỉ Bob giải mã được bằng **$K_B^-$** (riêng) |

**Ví dụ thực tế:** Khi bạn lần đầu truy cập một trang thương mại điện tử, trình duyệt và máy chủ chưa từng chia sẻ mật khẩu chung nào trước đó. Thay vì gửi thẳng khóa AES dạng rõ qua mạng (sẽ bị Trudy nghe lén), trình duyệt dùng **khóa công cộng** của máy chủ để bọc kín khóa phiên AES rồi gửi đi — chỉ máy chủ có **khóa riêng** tương ứng mới mở ra được (cơ chế nền tảng cho SSL/TLS và PGP).

```mermaid
flowchart TB
    subgraph SYM["Nhánh 1: Mã hóa khóa đối xứng (tr. 11)"]
        S1["Văn bản gốc m"] --> S2["Mã hóa bằng K_A-B"]
        S2 -->|"Bản mã K_A-B(m)"| S3["Giải mã bằng K_A-B"]
        S3 --> S4["Văn bản gốc m"]
        SK["Vướng mắc: Làm sao chia sẻ K_A-B an toàn lần đầu?"] -.-> S2
        SK -.-> S3
    end
    subgraph ASYM["Nhánh 2: Mã hóa khóa công cộng (tr. 15)"]
        A1["Văn bản gốc m"] --> A2["Mã hóa bằng K_B+ (Khóa công cộng của Bob)"]
        A2 -->|"Bản mã K_B+(m)"| A3["Giải mã bằng K_B- (Khóa riêng của Bob)"]
        A3 --> A4["Văn bản gốc m"]
    end
```

---

### Mục 5.3 — Chuỗi tiến hóa Giao thức Chứng thực (`ap1.0` → `ap5.0`) & Lỗ hổng MITM (`tr. 16–28`)

#### Bối cảnh & Động cơ xuyên suốt
Hãy hình dung một tình huống quen thuộc: **Alice** là chủ tài khoản đang ngồi ở quán cà phê, muốn kết nối qua Internet tới **máy chủ ngân hàng (Bob)** để **đăng nhập tài khoản, thực hiện lệnh chuyển tiền và nhận dữ liệu tài chính mật $m$** (ví dụ: sao kê mật hoặc mã phê duyệt hợp đồng).

Hai bên ở hai đầu mạng không thể nhìn thấy mặt nhau, còn **Trudy** đang ngồi rình sẵn trên đường mạng công cộng với động cơ trục lợi rõ ràng: tìm cách **mạo danh Alice để chiếm quyền đăng nhập rút/chuyển tiền**, hoặc **ngồi giữa lén đọc trộm dữ liệu tài chính mật $m$**. Vì vậy, trước khi mở tài khoản hay gửi bí mật $m$, ngân hàng Bob bắt buộc phải trả lời câu hỏi: *"Người đang gõ cửa kết nối này có thực sự là Alice đang trực tuyến ngay lúc này không?"*

#### Quy ước đọc nhanh ký hiệu khóa
- **Chữ viết ở dưới** chỉ **chủ sở hữu khóa**: `A` là của Alice, `B` là của Bob, `T` là của Trudy, còn `A-B` là khóa bí mật dùng chung giữa Alice và Bob.
- **Dấu ở trên** chỉ **tính chất của khóa**: dấu **`+`** (*khóa công cộng*) ai cũng biết, giống ổ khóa công khai hoặc "máy soi" kiểm tra con dấu; dấu **`-`** (*khóa riêng*) chỉ chủ nhân giữ kín, giống chìa khóa két riêng hoặc con dấu cá nhân độc quyền.
- **Cách đọc 5 biểu thức chính sang tiếng Việt:**
  - $K_{A-B}(R)$: Lấy số ngẫu nhiên $R$ khóa lại bằng khóa bí mật dùng chung giữa Alice và Bob.
  - $K_A^-(R)$: Alice lấy con dấu cá nhân độc quyền (khóa riêng $K_A^-$) đóng lên tờ giấy ghi số $R$.
  - $K_A^+(K_A^-(R)) = R$: Bob đưa gói đã đóng dấu qua "máy soi" khóa công cộng $K_A^+$; nếu mở ra trả về đúng y hệt số $R$ ban đầu thì chắc chắn người tạo gói kia đang giữ khóa riêng $K_A^-$.
  - $K_T^+(m)$ và $m = K_T^-(K_T^+(m))$: Bob tưởng nhầm $K_T^+$ là khóa của Alice nên khóa dữ liệu mật $m$; Trudy dùng khóa riêng $K_T^-$ mở ra đọc trọn $m$.
  - $K_A^+(m)$ và $m = K_A^-(K_A^+(m))$: Trudy dùng khóa công cộng thật $K_A^+$ của Alice khóa lại $m$ gửi tiếp; Alice dùng khóa riêng $K_A^-$ mở đọc bình thường.

#### Giải đáp trọng tâm: Bước chào hỏi, "Sổ đối chiếu" của Bob & Câu đố ngẫu nhiên $R$
1. **Vai trò của bước chào hỏi (`"Tôi là Alice"` ở Lượt 1):** Chính là bước khai báo danh tính bắt buộc — tương đương nhập `username = alice` trên màn hình đăng nhập thực tế — để ngân hàng Bob biết phải lật đúng hồ sơ nào trong cơ sở dữ liệu ra đối chiếu.
2. **"Sổ đối chiếu" của Bob thay đổi ra sao từ `ap1.0` → `ap5.0`?**
   - `ap1.0`: Chưa có sổ đối chiếu nào.
   - `ap2.0`: Sổ danh bạ `Alice ↔ IP 10.0.1.5`.
   - `ap3.0` / `ap3.1`: CSDL lưu `(Alice, mật khẩu)` dạng rõ hoặc đã mã hóa.
   - `ap4.0`: Sổ lưu khóa bí mật chung `Alice ↔ K_{A-B}` (thỏa thuận trước khi mở tài khoản).
   - `ap5.0`: **Bỏ sổ lưu khóa trước** để hai bên chưa từng gặp nhau vẫn giao dịch được — và chính việc không có sẵn khóa của Alice trong sổ là nguyên nhân trực tiếp buộc Bob phải hỏi xin $K_A^+$ trên mạng ở Lượt 4–5, mở ra kẽ hở MITM.
3. **$R$ là gì, tại sao cần $R$ và tại sao Bob biết trước $R$ đúng hay sai?**
   - *Ví dụ đời thực (cuộc gọi chống băng ghi âm):* Bạn nhận cuộc gọi từ người tự xưng là Alice nhưng nghi đó là băng ghi âm giọng nói phát lại. Bạn tự nghĩ ra một con số bất kỳ viết lên giấy nháp của mình là `49271`, rồi hỏi đầu dây bên kia: *"Nếu đúng là mày đang ngồi nghe máy lúc này, đọc lại cho tao số `49271` đi!"*. Bạn hiển nhiên biết đáp án đúng phải là `49271` vì chính bạn vừa tự sinh ra nó và đang giữ trên giấy nháp / trong bộ nhớ của mình.
   - *Chốt bản chất:* **$R$ không phải bí mật**; $R$ là *"câu đố tức thời"* (*challenge*) dùng 1 lần để chống băng ghi âm phát lại và chứng minh đối tác đang trực tuyến ngay lúc này — **cái bí mật thật sự nằm ở chiếc khóa** dùng để mã hóa ($K_{A-B}$) hoặc đóng dấu ($K_A^-$) lên $R$.

#### 1. `ap1.0` — Chỉ chào hỏi tự xưng danh (`tr. 17–18`)
- **Có sẵn trước cuộc gọi:** Ngân hàng Bob không có sổ đối chiếu hay thông tin xác minh nào.
- **Diễn biến:**
  1. **Alice → Bob (Chào hỏi khai báo):** Vì Bob chưa biết ai đang gõ cửa vào hệ thống ngân hàng, Alice bắt đầu bằng việc tự giới thiệu: gửi `"Tôi là Alice"` để yêu cầu mở tài khoản của mình.
  2. **Bob xử lý:** Bob nhận dòng chữ này nhưng chẳng có gì để kiểm chứng nên tin luôn và mở tài khoản cho giao dịch.
- **Trudy chen vào:** Muốn rút trộm tiền từ tài khoản của Alice, Trudy chỉ cần tự gửi tới ngân hàng Bob đúng câu `"Tôi là Alice"`. Qua mạng Bob không thấy mặt ai nên nhận nhầm Trudy là Alice và mở luôn tài khoản của Alice cho Trudy thao tác.
- **Nút thắt để nâng cấp:** Không thể mở tài khoản ngân hàng chỉ vì lời tự xưng suông — Bob cần đối chiếu thêm một dấu hiệu định danh đã lưu sẵn.

#### 2. `ap2.0` — Chào hỏi kèm kiểm tra địa chỉ IP nguồn (`tr. 19–20`)
- **Có sẵn trước cuộc gọi:** Trước đó Alice đã khai báo máy tính cá nhân với ngân hàng Bob, nên Bob **lưu sẵn trong sổ danh bạ**: `Alice ↔ IP 10.0.1.5`.
- **Diễn biến:**
  1. **Alice → Bob (Chào hỏi kèm IP):** Alice gửi yêu cầu mở phiên giao dịch ngân hàng bằng gói tin `[IP nguồn: 10.0.1.5 | "Tôi là Alice"]`.
  2. **Bob đối chiếu:** Nhờ lời chào `"Tôi là Alice"`, Bob mở sổ danh bạ tìm mục `Alice`, thấy IP đã đăng ký là `10.0.1.5`, rồi so với trường IP nguồn ghi trên đầu gói tin vừa nhận. Thấy khớp, Bob mở tài khoản cho Alice.
- **Trudy chen vào:** Địa chỉ IP nguồn ở đầu gói tin giống như địa chỉ người gửi viết ngoài phong bì thư — ai gửi cũng tự điền bừa được. Muốn xâm nhập tài khoản Alice, Trudy tự tạo gói tin giả, điền sẵn `IP nguồn: 10.0.1.5` kèm `"Tôi là Alice"` (**IP Spoofing**) gửi tới ngân hàng Bob. Bob tra sổ vẫn thấy khớp IP của Alice nên lại mở cửa cho Trudy rút tiền.
- **Nút thắt để nâng cấp:** Địa chỉ IP dễ bị làm giả — ngân hàng cần một **bí mật riêng** mà Trudy không biết.

#### 3. `ap3.0` — Chào hỏi kèm mật khẩu bí mật dạng rõ (`tr. 21–22`)
- **Có sẵn trước cuộc gọi:** Khi mở tài khoản ngân hàng trước đó, Alice và Bob đã thống nhất một mật khẩu bí mật, và Bob **lưu sẵn cặp `(Alice, mật khẩu của Alice)`** trong cơ sở dữ liệu.
- **Diễn biến:**
  1. **Alice → Bob (Chào hỏi kèm bí mật):** Alice gõ cửa đăng nhập ngân hàng bằng gói tin `[IP Alice | "Tôi là Alice" | mật khẩu dạng rõ]` (tương đương nhập `username` và `password`).
  2. **Bob đối chiếu:** Nhờ lời chào `"Tôi là Alice"`, Bob tra đúng hồ sơ `Alice` trong cơ sở dữ liệu, so khớp thấy đúng mật khẩu nên gửi lại `"OK"` mở phiên giao dịch.
- **Trudy chen vào:** Trong một lần Alice ngồi quán cà phê đăng nhập chuyển tiền, Trudy nghe lén trên đường truyền Wi-Fi nên vừa đọc trọn mật khẩu dạng rõ của Alice, vừa **ghi nhớ (sao chép) nguyên gói tin đăng nhập đó**. Hôm sau khi Alice không trực tuyến, Trudy giả IP Alice rồi **gửi phát lại đúng gói tin cũ** tới ngân hàng Bob (**tấn công phát lại — Replay Attack**, *slide dịch là "tấn công ngược lại"*). Bob tra sổ vẫn thấy đúng mật khẩu nên trả lời `"OK"` — Trudy vào được tài khoản Alice để chuyển tiền.
- **Nút thắt để nâng cấp:** Truyền mật khẩu dạng rõ khiến Trudy nghe lén biết hết — phải mã hóa mật khẩu trước khi gửi.

#### 4. `ap3.1` — Chào hỏi kèm mật khẩu đã mã hóa (`tr. 23–24`)
- **Có sẵn trước cuộc gọi:** Giống `ap3.0`, ngân hàng Bob đã lưu sẵn hồ sơ của Alice để kiểm tra chuỗi mật khẩu đã mã hóa.
- **Diễn biến:**
  1. **Alice → Bob:** Alice gửi gói đăng nhập `[IP Alice | "Tôi là Alice" | mật khẩu đã mã hóa]` tới ngân hàng Bob.
  2. **Bob đối chiếu:** Bob tra hồ sơ `Alice`, thấy chuỗi mật khẩu đã mã hóa khớp hoàn toàn → gửi lại `"OK"` mở phiên giao dịch.
- **Trudy chen vào:** Trudy vẫn ngồi nghe lén trên mạng Wi-Fi và bắt được gói đăng nhập của Alice. Dù Trudy **không thể giải mã** để biết mật khẩu gốc của Alice là gì, Trudy phát hiện chuỗi mã hóa này **cố định, lần nào Alice đăng nhập cũng gửi đi y hệt nhau**. Thế là Trudy thu âm nguyên gói tin đó rồi tối hôm sau **phát lại đúng bản sao đó** tới ngân hàng Bob (**vẫn là Replay Attack**). Bob không phân biệt được đây là Alice đang ngồi đăng nhập hay băng ghi âm cũ phát lại, thấy khớp chuỗi nên vẫn mở `"OK"` cho Trudy chiếm tài khoản.
- **Nút thắt để nâng cấp:** Mọi câu trả lời **tĩnh** (lần nào gửi cũng giống nhau, dù đã mã hóa) đều thất bại trước chiêu ghi âm phát lại. Muốn chắc chắn đầu bên kia là Alice **đang trực tiếp ngồi giao dịch ngay lúc này**, ngân hàng Bob phải chủ động ra một **câu đố mới tinh dùng riêng cho từng phiên đăng nhập**.

#### 5. `ap4.0` — Bob ra câu đố ngẫu nhiên dùng 1 lần ($R$) + Khóa bí mật chung ($K_{A-B}$) (`tr. 25`)
- **Có sẵn trước cuộc gọi:** Lúc ra quầy ngân hàng mở tài khoản, Alice và Bob đã thiết lập chung một **khóa đối xứng bí mật $K_{A-B}$** (chỉ Alice và ngân hàng biết), và Bob lưu sẵn trong sổ: `Alice ↔ K_{A-B}`.
- **Diễn biến tuần tự từng lượt:**
  1. **Lượt 1 (Alice → Bob — Chào hỏi khai báo):** Alice gõ cửa gửi `"Tôi là Alice"` để xin vào tài khoản giao dịch. Bob tra sổ thấy khóa chung $K_{A-B}$ gắn với tài khoản Alice, nhưng chưa mở tài khoản ngay mà cần kiểm tra 2 điều: *(a) người này có đúng đang giữ khóa $K_{A-B}$ không?* và *(b) đây là Alice đang trực tuyến lúc này hay là băng ghi âm từ hôm qua?*
  2. **Lượt 2 (Bob → Alice — Bob tự sinh câu đố tức thời $R$):** Chính ngân hàng Bob **tự sinh ra một con số ngẫu nhiên chỉ dùng đúng 1 lần duy nhất** gọi là **$R$** (*nonce*, ví dụ `49271`). Bob **lưu tạm `49271` vào bộ nhớ của mình** (nên Bob hiển nhiên biết trước đáp án đúng phải là `49271`), rồi gửi thẳng `49271` dạng rõ sang cho đầu dây bên kia. Số $R$ không cần bí mật — vai trò của nó chỉ là ép đầu bên kia tạo ra một phản hồi mới toanh dành riêng cho phiên giao dịch hôm nay.
  3. **Lượt 3 (Alice → Bob — Alice giải đề bằng khóa bí mật chung):** Alice nhận số `49271`, dùng khóa bí mật chung $K_{A-B}$ khóa số đó lại thành gói **$K_{A-B}(R)$** (*con số $R$ đã được mã hóa bằng khóa bí mật giữa Alice và Bob*) rồi gửi trả Bob.
  4. **Bob đối chiếu & kết luận:** Bob nhận $K_{A-B}(R)$, lấy khóa $K_{A-B}$ trong sổ mình giải mã ngược lại (hoặc tự mã hóa lại số `49271` đang lưu trong bộ nhớ để so khớp). Thấy kết quả bung ra **trùng khớp đúng con số `49271` mình vừa nghĩ ra**, Bob chắc chắn người bên kia đang giữ đúng khóa $K_{A-B}$ (đúng là Alice) và vừa giải đề mới toanh (Alice đang "sống", không phải phát lại) → mở tài khoản cho Alice giao dịch.
- **Trudy chen vào thế nào?** Dù nghe lén thấy trọn `R = 49271` và gói $K_{A-B}(49271)$ ở lần đăng nhập hôm nay, sang hôm sau khi Trudy giả Alice gõ cửa đòi rút tiền, ngân hàng Bob lại tự sinh một con số hoàn toàn mới (vd `88103`). Bản ghi âm hôm qua lập tức vô dụng; còn muốn tự mã hóa `88103` thì Trudy không có khóa $K_{A-B}$ → **chống được hoàn toàn tấn công phát lại**.
- **Nút thắt để nâng cấp:** `ap4.0` rất chắc chắn, nhưng bất tiện lớn trên Internet: bắt buộc hai bên phải **gặp trước để thỏa thuận và lưu sẵn khóa bí mật chung $K_{A-B}$**. Nếu Alice là khách hàng mới hoặc hai hệ thống xa lạ lần đầu giao dịch thì ngân hàng Bob không thể có sẵn $K_{A-B}$ trong sổ.

#### 6. `ap5.0` — Bỏ sổ khóa chung, dùng số ngẫu nhiên $R$ + Khóa công cộng — và Cú chen giữa MITM (`tr. 26–28`)
- **Có sẵn trước cuộc gọi:** **Bob không còn lưu sẵn bất kỳ khóa nào của Alice trong sổ nữa** (để hai bên chưa từng gặp nhau trước trên Internet vẫn giao dịch được). Thay vào đó, Alice tự sở hữu một cặp khóa đi đôi ăn khớp với nhau: **khóa riêng $K_A^-$** (chỉ Alice giữ kín như con dấu cá nhân độc quyền) và **khóa công cộng $K_A^+$** (có thể chia sẻ cho bất kỳ ai dùng như "máy soi" kiểm tra con dấu đó).

**A. Diễn biến bình thường (chưa có Trudy, `tr. 26`):**
1. **Lượt 1 (Alice → Bob — Chào hỏi):** Alice kết nối tới ngân hàng Bob, gửi `"Tôi là Alice"` để yêu cầu nhận bảng sao kê/dữ liệu tài chính mật $m$.
2. **Lượt 2 (Bob → Alice — Bob tự sinh câu đố $R$):** Y hệt `ap4.0`, để chống băng ghi âm phát lại, chính Bob tự sinh ra số ngẫu nhiên dùng 1 lần $R$ (vd `49271`), lưu tạm vào bộ nhớ của mình rồi gửi $R$ sang thử thách Alice.
3. **Lượt 3 (Alice → Bob — Alice đóng dấu khóa riêng lên $R$):** Vì không có khóa chung với Bob, Alice lấy khóa riêng bí mật của mình ($K_A^-$) tác động lên $R$ (như đóng con dấu cá nhân độc quyền lên tờ giấy ghi `49271`), tạo ra gói **$K_A^-(R)$** gửi về cho Bob.
4. **Lượt 4 (Bob → Alice — Bob thiếu khóa nên phải hỏi xin):** Lúc này Bob đã cầm gói $K_A^-(R)$ trên tay, nhưng vì trong sổ Bob không lưu sẵn khóa của Alice, Bob chưa có "máy soi" để mở ra kiểm tra xem bên trong có đúng số `49271` mình đang nhớ hay không. Do đó Bob buộc phải hỏi ngược lại: `"Gửi cho tôi khóa công cộng của bạn"`.
5. **Lượt 5 (Alice → Bob — Alice gửi khóa công cộng):** Alice gửi **$K_A^+$** cho Bob.
6. **Bob đối chiếu & kết luận:** Bob lấy khóa công cộng $K_A^+$ vừa nhận làm "máy soi" mở gói $K_A^-(R)$ đã nhận ở Lượt 3, tính $K_A^+(K_A^-(R)) = R$ *(dùng khóa công cộng của Alice mở gói "số $R$ đã đóng dấu bằng khóa riêng của Alice", kiểm tra xem có trả về đúng số `49271` Bob đang giữ trong bộ nhớ không)*. Thấy khớp `49271`, Bob tin đây là Alice thật và dùng $K_A^+$ mã hóa gửi dữ liệu tài chính mật $m$ cho Alice.

**B. Trudy chen giữa — Tấn công Kẻ tấn công ẩn / Man-in-the-Middle (`tr. 27–28`):**
Chỗ chết của `ap5.0` nằm đúng ở Lượt 4–5: vì Bob không có sổ lưu sẵn khóa công cộng của Alice nên phải tin vào khóa gửi thẳng qua đường truyền công cộng. Phép kiểm tra $K^+(K^-(R)) = R$ chỉ chứng minh được *"khóa công cộng này đi cặp với khóa riêng vừa đóng dấu $R$"*, chứ **không chứng minh chủ nhân cặp khóa đó tên là Alice**.

Với động cơ **đọc trộm dữ liệu tài chính mật $m$** mà ngân hàng sắp gửi cho Alice (mà không để hai bên phát hiện báo khóa tài khoản), Trudy đứng giữa đường mạng, đóng **2 vai song song** (giả làm **Alice** với ngân hàng Bob, và giả làm **ngân hàng Bob** với Alice):
1. **Chặn lời chào mở đầu:** Alice gửi `"Tôi là Alice"` tới ngân hàng Bob → Trudy chặn lại, rồi chính Trudy chuyển câu `"Tôi là Alice"` tới Bob.
2. **Nhánh Trudy lừa ngân hàng Bob (Trudy đóng vai Alice):**
   - Bob tự sinh câu đố $R$ (lưu trong bộ nhớ Bob) rồi gửi ra → Trudy chặn lấy $R$.
   - Trudy tự rút **khóa riêng của chính Trudy ($K_T^-$)** đóng dấu lên $R$ thành **$K_T^-(R)$** gửi trả Bob.
   - Bob hỏi `"Gửi cho tôi khóa công cộng của bạn"` → Trudy thản nhiên gửi **khóa công cộng của chính Trudy ($K_T^+$)**.
   - Bob kiểm tra $K_T^+(K_T^-(R)) = R$ → trả về đúng số $R$ Bob đang nhớ (vì cặp khóa của Trudy tự ăn khớp với nhau), nên Bob tin sái cổ **$K_T^+$ là khóa công cộng của Alice**.
3. **Nhánh Trudy lừa Alice (Trudy đóng vai ngân hàng Bob):**
   - Song song đó, Trudy quay sang Alice, giả làm ngân hàng gửi số thử thách $R$ cho Alice.
   - Alice dùng khóa riêng $K_A^-$ gửi về $K_A^-(R)$.
   - Trudy hỏi `"Gửi cho tôi khóa công cộng của bạn"` → Alice gửi **khóa công cộng thật $K_A^+$** cho Trudy. Alice cũng yên tâm tưởng đã xác thực xong với ngân hàng.
4. **Trudy ngồi giữa đọc sạch dữ liệu tài chính mật $m$ mà cả hai không hay biết (`tr. 28`):**
   - Ngân hàng Bob mã hóa dữ liệu mật $m$ bằng khóa công cộng mình vừa nhận (thực chất là $K_T^+$ của Trudy), gửi đi gói **$K_T^+(m)$**.
   - Trudy chặn gói này, dùng khóa riêng $K_T^-$ mở ra đọc trọn nội dung gốc: $m = K_T^-(K_T^+(m))$.
   - Để hai bên không nghi ngờ mất tin, Trudy lấy đúng $m$ vừa đọc trộm, dùng khóa công cộng thật $K_A^+$ của Alice khóa lại thành **$K_A^+(m)$** rồi chuyển tiếp cho Alice.
   - Alice dùng khóa riêng $K_A^-$ mở ra $m = K_A^-(K_A^+(m))$, đọc đúng dữ liệu tài chính ngân hàng gửi mà hoàn toàn không biết có kẻ thứ ba ở giữa đã đọc sạch mọi thứ.

#### Bảng tóm tắt đối chiếu 6 phiên bản (`ap1.0` → `ap5.0`)

| Phiên bản | Chuẩn bị sẵn phía Bob | Cơ chế xác thực | Lỗ hổng chí mạng | Bài học thiết kế |
|---|---|---|---|---|
| **`ap1.0`** (`tr. 17–18`) | Không có | Alice tự gửi `"Tôi là Alice"` | Tự xưng danh dễ dàng | Lời khai danh tính không có giá trị chứng thực |
| **`ap2.0`** (`tr. 19–20`) | Sổ danh bạ IP | Gửi tên kèm **địa chỉ IP nguồn** | **IP Spoofing** (giả mạo IP nguồn) | Header IP có thể bị làm giả tùy ý |
| **`ap3.0`** (`tr. 21–22`) | CSDL `(tên, mật khẩu)` | Gửi tên kèm **mật khẩu dạng rõ** | Lộ mật khẩu & **Replay Attack** | Mật khẩu rõ vừa bị đọc vừa bị phát lại |
| **`ap3.1`** (`tr. 23–24`) | CSDL `(tên, mật khẩu mã hóa)` | Gửi tên kèm **mật khẩu đã mã hóa** | **Vẫn bị Replay Attack** | Mã hóa chuỗi **tĩnh** vẫn bị sao chép phát lại |
| **`ap4.0`** (`tr. 25`) | Khóa chung $K_{A-B}$ | Bob sinh **nonce $R$**; Alice trả $K_{A-B}(R)$ | Bất tiện vì phải **chia sẻ trước $K_{A-B}$** | Nonce $R$ chống phát lại & chứng minh đối tác đang "sống" |
| **`ap5.0`** (`tr. 26–28`) | Không lưu khóa trước | Nonce $R$ + cặp khóa công cộng: $K_A^-(R)$ và $K_A^+$ | **MITM** (đánh tráo $K_A^+$ thành $K_T^+$) | Cần bên thứ ba tin cậy (**CA**) chứng nhận chủ sở hữu khóa công cộng |

```mermaid
sequenceDiagram
    participant A as Alice (Khách hàng)
    participant T as Trudy (Kẻ tấn công ẩn MITM)
    participant B as Bob (Ngân hàng)
    A->>T: "Tôi là Alice"
    T->>B: "Tôi là Alice"
    B->>T: Thử thách R (lưu tạm trong bộ nhớ Bob)
    T->>B: "K_T-(R) (Trudy dùng khóa riêng của Trudy)"
    B->>T: "Gửi khóa công cộng của bạn"
    T->>B: "K_T+ (Bob kiểm tra K_T+(K_T-(R)) = R -> Mắc bẫy)"
    T->>A: Thử thách R (giả làm Bob)
    A->>T: "K_A-(R)"
    T->>A: "Gửi khóa công cộng của bạn"
    A->>T: "K_A+ (Khóa công cộng thật của Alice)"
    B->>T: "K_T+(m) (Bob gửi dữ liệu mật m)"
    Note over T: "Trudy giải mã đọc m = K_T-(K_T+(m))"
    T->>A: "K_A+(m) (Mã hóa lại bằng K_A+ chuyển tiếp)"
    Note over A: "Alice mở ra m bình thường, không hề hay biết"
```

---

### Mục 5.4 — Sự toàn vẹn thông điệp: Chữ ký số & Hàm băm mật mã (`tr. 29–36`)

#### Bối cảnh & Động cơ cụ thể
Giả sử **Bob** muốn gửi cho **Alice** một đơn đặt hàng hoặc giấy nhận nợ điện tử $m$ (ví dụ: *"Tôi đồng ý chuyển trả Alice 100.99 USD"*). Hai bên ở hai đầu mạng không ký tay trực tiếp lên giấy được, nên **Alice** cần kiểm chứng cùng lúc 3 điều: **đúng Bob ký** (không phải Trudy giả mạo tên Bob), **toàn vẹn nội dung** (Trudy không lén sửa số tiền từ `100.99` thành `900.19` trên đường truyền), và **không thể bác bỏ (*Non-repudiation*, `tr. 32`)** — sau này Bob không thể chối *"tôi chưa từng ký giấy nợ đó"* vì Alice có bằng chứng số hóa chứng minh chỉ duy nhất Bob mới tạo được chữ ký.

#### 1. Chữ ký số đơn giản (`tr. 30–32`)
Chữ ký số đóng vai trò tương tự chữ ký tay (`tr. 30`): **có thể kiểm tra** nhưng **không thể làm giả**. Ở dạng đơn giản nhất, Bob dùng **khóa riêng bí mật của Bob ($K_B^-$)** (như con dấu cá nhân độc quyền) mã hóa trực tiếp toàn bộ thông điệp $m$, tạo ra thông điệp đã ký **$K_B^-(m)$** rồi gửi cho Alice.

Khi Alice nhận được cả bản rõ $m$ và chữ ký $K_B^-(m)$, Alice dùng **khóa công cộng của Bob ($K_B^+$)** (như "máy soi" con dấu của Bob) để mở chữ ký ra và kiểm tra $K_B^+(K_B^-(m)) = m$ *(dùng khóa công cộng của Bob mở bản đã ký bằng khóa riêng của Bob; nếu kết quả bung ra trùng khít với thông điệp $m$ nhận được thì chắc chắn người ký phải đang nắm giữ khóa riêng $K_B^-$ của Bob — không ai khác, kể cả Alice, có thể tự tạo chữ ký này vì Alice chỉ có $K_B^+$ chứ không có $K_B^-$)*. Nhờ đó Alice kiểm tra được: Bob đã ký $m$, không ai khác đã ký $m$, Bob ký $m$ chứ không phải $m'$; đồng thời giữ cặp $(m, K_B^-(m))$ làm bằng chứng **không thể bác bỏ** (`tr. 32`).

#### 2. Nút thắt hiệu năng & Hàm băm mật mã $H(m)$ (`tr. 33–35`)
Mã hóa khóa công cộng trực tiếp lên cả một tài liệu dài $m$ có **chi phí tính toán quá đắt và chậm** (`tr. 33`). Để khắc phục, Bob đưa $m$ qua một **hàm băm mật mã $H$** để rút gọn thành một **"dấu tay" số hóa kích thước cố định**, gọi là **message digest** *(slide dịch là "phân loại thông điệp")*, ký hiệu **$H(m)$**. Một hàm băm dùng trong bảo mật phải thỏa **3 đặc tính** (`tr. 33`):
- **Nhiều – một:** Nhiều thông điệp bất kỳ đều ánh xạ về tập giá trị băm hữu hạn.
- **Kích thước cố định:** Dù $m$ dài ngắn ra sao, đầu ra $H(m)$ luôn có độ dài cố định.
- **Một chiều (khó đảo ngược):** Cho trước giá trị băm $x$, không thể tính ngược lại được thông điệp $m$ sao cho $H(m) = x$.

#### Vì sao Internet Checksum 16-bit không dùng làm hàm băm mật mã được? (`tr. 34`)
Internet Checksum cũng cho đầu ra cố định (tổng **16-bit**) và cũng là hàm nhiều – một, nhưng **vi phạm yêu cầu an toàn** vì với một thông điệp và checksum cho trước, rất dễ tạo ra một thông điệp khác có **cùng y hệt mã checksum**:

| Thông điệp gốc (`tr. 34`) | Mã ASCII theo cột | Checksum 16-bit |
|---|---|---|
| `IOU1` / `00.9` / `9BOB` (*"Tôi nợ Bob 100.99"*) | `49 4F 55 31` / `30 30 2E 39` / `39 42 4F 42` | **`B2 C1 D2 AC`** |
| `IOU9` / `00.1` / `9BOB` (*"Tôi nợ Bob 900.19"*) | `49 4F 55 39` / `30 30 2E 31` / `39 42 4F 42` | **`B2 C1 D2 AC`** |

Trudy chỉ cần tráo chữ số `'1'` (`31`) và `'9'` (`39`) cùng nằm ở cột cuối → **tổng checksum không hề đổi (`B2 C1 D2 AC`)** dù số tiền nợ tăng gấp 9 lần.

#### 3. Quy trình Chữ ký số thực tế kết hợp Hàm băm (`tr. 35`)
1. **Phía gửi (Bob):** Đưa thông điệp lớn $m$ qua hàm băm $H$ để lấy dấu tay ngắn **$H(m)$**, rồi dùng **khóa riêng của Bob ($K_B^-$)** ký lên dấu tay đó tạo chữ ký số **$K_B^-(H(m))$**. Bob gửi đi cả thông điệp gốc **$m$** lẫn chữ ký số **$K_B^-(H(m))$**.
2. **Phía nhận (Alice) — kiểm tra song song 2 nhánh:**
   - *Nhánh 1 (tự băm lại thông điệp):* Đưa $m$ nhận được qua cùng hàm băm $H$ để tính **$H(m)$ thực tế**.
   - *Nhánh 2 (mở chữ ký lấy dấu tay gốc):* Dùng **khóa công cộng của Bob ($K_B^+$)** mở chữ ký $K_B^-(H(m))$ để thu lại **$H(m)$ do Bob đã ký**.
   - *So sánh:* Nếu 2 giá trị **$H(m)$ bằng nhau** ⇒ bảo đảm đồng thời **toàn vẹn**, **chứng thực người gửi** và **không thể bác bỏ**.

#### Hai giải thuật hàm băm nêu trong slide (`tr. 36`)

| Giải thuật | Chuẩn / Tham chiếu (`tr. 36`) | Độ dài dấu tay (`message digest`) | Ghi chú trong slide |
|---|---|---|---|
| **MD5** | `RFC 1321` | **128-bit** | Tiến trình **4 bước**; rất phổ biến, khó tạo thông điệp $m$ khớp chuỗi 128-bit bất kỳ |
| **SHA-1** | Chuẩn Mỹ `NIST, FIPS PUB 180-1` | **160-bit** | Dài hơn MD5, cũng được dùng rộng rãi trong thực tế |

> **Lưu ý 2 tầng — An toàn của MD5 / SHA-1 & thuật ngữ dịch (`tr. 33–36`):**
> - **Slide ghi gì:** Gọi *message digest* là **"phân loại thông điệp"**, mô tả MD5 *"sử dụng rất phổ biến"* và SHA-1 *"cũng được dùng"*.
> - **Bản chất chuẩn:** Hiện nay cả **MD5** lẫn **SHA-1** đều đã bị chứng minh tồn tại **tấn công đụng độ (*collision*)** và đã bị loại khỏi chuẩn bảo mật hiện đại (thay bằng **SHA-256 / SHA-3**). Khi làm trắc nghiệm bám slide, cần nhớ đúng **`MD5 = 128-bit (RFC 1321)`**, **`SHA-1 = 160-bit (FIPS PUB 180-1)`**, và hiểu **"phân loại thông điệp"** là **message digest (giá trị băm)**.

```mermaid
flowchart LR
    subgraph SEND["Bob (Phía gửi & ký số)"]
        M1["Thông điệp lớn m"] --> H1["Hàm băm H(.)"]
        H1 --> D1["H(m)"]
        D1 --> SIGN["Ký bằng khóa riêng K_B-"]
        SIGN --> SIG["Chữ ký số K_B-(H(m))"]
    end
    subgraph RECV["Alice (Phía nhận & kiểm chứng)"]
        M2["Thông điệp m"] --> H2["Hàm băm H(.)"]
        H2 --> D2["H(m) thực tế"]
        SIG2["Chữ ký số K_B-(H(m))"] --> VER["Mở bằng khóa công cộng K_B+"]
        VER --> D3["H(m) gốc"]
        D2 --> CMP{"Bằng nhau?"}
        D3 --> CMP
    end
    M1 -->|"Gửi m"| M2
    SIG -->|"Gửi chữ ký"| SIG2
```

---

### Mục 5.5 — Trung gian được tin cậy: KDC & CA / Chứng chỉ số (`tr. 37–42`)

Để tháo gỡ hai nút thắt để lại từ `ap4.0` (làm sao 2 thực thể lạ chia sẻ khóa đối xứng chung $K_{A,B}$ lần đầu) và `ap5.0` (làm sao biết khóa công cộng nhận qua mạng đúng của Bob chứ không phải của Trudy), bảo mật mạng sử dụng **bên trung gian được tin cậy** (`tr. 38`):

| Tiêu chí | **KDC** (*Key Distribution Center*, `tr. 38–39`) | **CA** (*Certification Authority*, `tr. 38, 40–42`) |
|---|---|---|
| **Áp dụng cho nhánh mật mã** | **Khóa đối xứng** (nâng cấp từ bài toán `ap4.0`) | **Khóa công cộng** (bịt lỗ hổng MITM của `ap5.0`) |
| **Vấn đề cần giải quyết** | Làm sao 2 thực thể lạ cùng thiết lập 1 khóa bí mật chung $K_{A,B}$ qua mạng? | Làm sao biết khóa công cộng lấy từ web/email/đĩa đúng của Bob chứ không phải của Trudy? |
| **Quan hệ tin cậy gốc** | Mỗi người dùng đăng ký riêng 1 **khóa đối xứng** với KDC ($K_{A-KDC}$, $K_{B-KDC}$) | Mọi người tin sẵn **khóa công cộng của CA ($K_{CA}^+$)** (tích hợp trong trình duyệt/OS) |
| **Sản phẩm cấp ra** | **Khóa phiên đối xứng tạm thời $K_{A,B}$** (đóng gói riêng cho từng bên) | **Chứng chỉ số (*Certificate*)** gắn chặt danh tính thực thể $E$ với khóa công cộng $K_E^+$ |

#### 1. Trung tâm phân phối khóa KDC (`tr. 39`)
- **Vì sao đăng ký riêng với KDC thay vì gặp nhau trực tiếp từng cặp?** Nếu mạng có **1.000 nhân viên**, gặp trực tiếp từng đôi sẽ đòi hỏi giữ tới $\frac{1000 \times 999}{2} \approx \mathbf{500.000}$ khóa bí mật khác nhau; thêm 1 người mới phải gặp lại cả 1.000 người cũ. Với KDC (thực tế như **Kerberos / Active Directory**), mỗi người chỉ cần đăng ký **duy nhất 1 khóa** với KDC (Alice giữ $K_{A-KDC}$, Bob giữ $K_{B-KDC}$) → toàn công ty chỉ cần đúng **1.000 khóa**, nhưng vẫn nói chuyện mật được với bất kỳ ai.
- **Hai biến thể trao đổi trên `tr. 39`:**
  - *Sơ đồ bên trái (phổ biến nhất — kiểu Kerberos):*
    1. **Lượt 1 (Alice → KDC):** Alice gửi `"A, B"` xin khóa phiên để nói chuyện mật với Bob.
    2. **Lượt 2 (KDC → Alice):** KDC tự sinh khóa phiên chung $K_{A,B}$, rồi đóng gói thành **2 chiếc phong bì niêm phong riêng** và **chỉ gửi trả cho một mình Alice** *(lúc này KDC chưa gửi gì cho Bob nên Bob hoàn toàn chưa có $K_{A,B}$)*: gói $K_{A-KDC}(K_{A,B})$ chỉ Alice mở được, còn gói $K_{B-KDC}(K_{A,B})$ khóa bằng chìa riêng của Bob nên Alice không mở nổi, chỉ đóng vai trò "tấm vé niêm phong" cầm chuyển hộ cho Bob.
    3. **Lượt 3 (Alice → Bob):** Alice tự mở phong bì của mình lấy $K_{A,B}$, rồi chuyển tiếp **`[A, K_{B-KDC}(K_{A,B})]`** sang cho Bob. Bob dùng chìa riêng $K_{B-KDC}$ mở "tấm vé" ra để nhận được đúng khóa phiên $K_{A,B}$. **Bắt đầu từ sau Lượt 3**, khi cả hai đều đã có $K_{A,B}$, hai bên mới dùng $K_{A,B}(m)$ để mã hóa thông điệp trao đổi trực tiếp. *(Cách này vừa giảm tải cho KDC không phải tự kết nối tới Bob, vừa tránh trường hợp gói tin từ KDC đến Bob trước khi Alice kịp kết nối khiến Bob bị bất ngờ không hiểu khóa ở đâu ra — giao luôn "tấm vé niêm phong" cho Alice cầm để khi nào Alice thực sự gõ cửa Bob mới chìa vé ra).*
  - *Sơ đồ bên phải:* KDC tự gửi thẳng phong bì $K_{A-KDC}(K_{A,B})$ cho Alice và phong bì $K_{B-KDC}(K_{A,B})$ cho Bob — không cần bước Alice chuyển hộ.

#### 2. Tổ chức cấp chứng chỉ CA & Chứng chỉ số (`tr. 40–42`)
- **Nguồn gốc cặp khóa $(K_B^+, K_B^-)$:** Không phải nhà mạng (ISP) hay CA tạo giúp — **chính Bob tự tạo cặp khóa ngay trên máy tính/máy chủ của Bob** (vd bằng công cụ OpenSSL). Bob giữ chặt **khóa riêng $K_B^-$** (không bao giờ gửi cho ai, kể cả CA hay nhà mạng — vì nếu nhà mạng hay CA tạo giúp rồi gửi cho Bob thì chính họ cũng biết mất khóa riêng $K_B^-$, hết bí mật!), và chỉ đem **khóa công cộng $K_B^+$** (giống tự chụp ảnh thẻ chân dung) kèm bằng chứng nhận dạng đến **CA** (cơ quan công chứng số như DigiCert, Let's Encrypt, VNPT-CA) để xin cấp **Chứng chỉ số** (như CCCD điện tử). Còn nhà mạng (ISP như Viettel, VNPT, FPT) chỉ làm nhiệm vụ kéo dây/truyền gói tin Internet, hoàn toàn không tham gia tạo hay cấp cặp khóa này.
- **Giai đoạn 1 — Đăng ký & cấp chứng chỉ (`tr. 40`):** Sau khi xác minh danh tính Bob, CA dùng **khóa riêng của CA ($K_{CA}^-$)** ký số đóng dấu gắn chặt danh tính Bob với $K_B^+$, tạo thành chứng chỉ số (*"Đây chắc chắn là khóa công cộng của Bob"*).
- **Giai đoạn 2 — Kiểm chứng chặn đứng MITM (`tr. 41`):** Khi Alice lấy chứng chỉ của Bob (từ Bob hoặc từ bất kỳ nơi nào), Alice dùng **khóa công cộng của CA ($K_{CA}^+$)** mở chữ ký trên chứng chỉ để trích ra $K_B^+$ thật. Trudy không có $K_{CA}^-$ nên không thể làm giả chứng chỉ cho khóa $K_T^+$.

**5 thành phần nằm trong mỗi chứng chỉ số (`tr. 42`):**
1. **Số thứ tự** (duy nhất — Serial Number).
2. **Thông tin về người sở hữu chứng chỉ**, bao gồm **giải thuật và chính giá trị khóa** *(slide ghi chú "không hiển thị ra" — hiểu là trường dữ liệu kỹ thuật nhúng trong cấu trúc chứng chỉ)*.
3. **Thông tin về người phát hành chứng chỉ** (CA).
4. **Ngày kiểm tra tính hợp lệ** (thời hạn hiệu lực).
5. **Chữ ký số bởi người phát hành chứng chỉ** (CA ký bằng $K_{CA}^-$).

```mermaid
flowchart TB
    subgraph KDC_FLOW["KDC — Phân phối khóa đối xứng (tr. 39, kiểu Kerberos)"]
        K1["1. Alice gửi (A, B) tới KDC"] --> K2["2. KDC sinh K_A,B, trả Alice 2 phong bì: K_A-KDC(K_A,B) và K_B-KDC(K_A,B)"]
        K2 --> K3["3. Alice mở lấy K_A,B, chuyển [A, K_B-KDC(K_A,B)] cho Bob"]
        K3 --> K4["Bob mở bằng K_B-KDC lấy K_A,B -> Hai bên dùng K_A,B(m)"]
    end
    subgraph CA_FLOW["CA — Cấp & kiểm chứng khóa công cộng (tr. 40–41)"]
        C1["Bob tự tạo (K_B+, K_B-), giữ kín K_B-"] --> C2["Bob nộp K_B+ và bằng chứng nhận dạng cho CA"]
        C2 --> C3["CA ký số bằng K_CA- tạo Chứng chỉ số của Bob"]
        C3 --> C4["Alice dùng K_CA+ mở chứng chỉ trích ra K_B+ thật (chặn MITM)"]
    end
```

---

### Mục 5.6 — Tường lửa (Firewall): Lọc gói tin, Application Gateway, 4 kỹ thuật kiểm soát & 4 điểm yếu (`tr. 43–51`)

**Tường lửa (*Firewall*)** cô lập mạng nội bộ của tổ chức với Internet công cộng, cho phép một số gói tin được truyền qua và ngăn chặn các gói tin khác (`tr. 44`). Trong triển khai thực tế (`tr. 45`), doanh nghiệp thường dựng **tường lửa 2 lớp bảo vệ vùng trung gian (DMZ)**:
`Internet → Router → Hardware Firewall → [DMZ: Web / FTP / DNS Server] → ISA Firewall → [Mạng nội bộ: DC/GC, Exchange Front-end/Back-end & Máy trạm]`.

**3 lý do cốt lõi phải dùng Firewall (`tr. 46`):**
1. **Ngăn chặn tấn công từ chối dịch vụ (DoS):** Ví dụ **SYN flooding** — kẻ tấn công tạo nhiều kết nối TCP "ảo", không còn tài nguyên cho kết nối "thật".
2. **Ngăn chặn sửa đổi / truy cập bất hợp pháp dữ liệu nội bộ:** Ví dụ kẻ tấn công thay thế trang chủ của cơ quan (slide nêu trang chủ CIA) bằng trang khác.
3. **Chỉ cho phép các truy cập hợp pháp** từ tập hợp host/user được chứng thực vào bên trong mạng.

#### 1. So sánh 2 kiểu Firewall (`tr. 46–49`)

| Tiêu chí | **Lọc gói tin** (*Packet Filtering*, `tr. 47–48`) | **Tường lửa mức ứng dụng** (*Application Gateway*, `tr. 49`) |
|---|---|---|
| **Vị trí & bản chất** | Router firewall lọc **từng gói tin một** độc lập (chuyển tiếp hoặc bỏ) | Máy chủ trung gian (proxy/gateway) đứng chặn giữa luồng kết nối |
| **Tầng dữ liệu kiểm tra** | Chỉ soi **trường header**: IP nguồn/đích, port TCP/UDP nguồn/đích, kiểu ICMP, các bit TCP **`SYN`** và **`ACK`** | Soi cả **dữ liệu bên trong tầng ứng dụng** lẫn các trường IP/TCP/UDP |
| **Ví dụ minh họa (`tr. 48–49`)** | Chặn UDP/Telnet hoặc chặn gói TCP đi vào có `ACK = 0` | Chỉ cho phép **một số user nội bộ được chọn** Telnet ra ngoài |

#### Phân tích kỹ 2 ví dụ quy tắc lọc gói tin (`tr. 48`)
- **Ví dụ 1 — Chặn datagram với `IP protocol = 17` và `port nguồn/đích = 23`:** Số giao thức IP `17` là **UDP**; cổng `23` là **Telnet**. Mục tiêu là chặn toàn bộ dòng UDP đến/đi và các kết nối Telnet.
  > **Lưu ý 2 tầng — Logic "VÀ" vs "HOẶC" (`tr. 48`):**
  > - **Slide ghi gì:** *"chặn các datagram đến và đi với trường giao thức IP = 17 **và** port nguồn hoặc đích = 23"*.
  > - **Bản chất chuẩn:** Về logic bộ lọc, đây phải là **2 luật riêng (điều kiện HOẶC)**: chặn mọi gói UDP (`protocol = 17`) **HOẶC** chặn mọi gói có `port = 23` (Telnet) — vì Telnet chạy trên **TCP (`protocol = 6`)**, không chạy trên UDP (`17`).
- **Ví dụ 2 — Chặn đoạn TCP có `ACK = 0`:** Gói khởi tạo kết nối TCP mới (`SYN`) luôn có `SYN = 1, ACK = 0`, còn gói phản hồi `SYN-ACK` và gói dữ liệu sau đó có `ACK = 1`. Chặn gói TCP `ACK = 0` **chiều đi vào** sẽ ngăn client bên ngoài chủ động mở kết nối vào trong, nhưng vẫn cho máy bên trong chủ động kết nối ra ngoài (vì gói phản hồi từ ngoài về có `ACK = 1`).
  > **Lưu ý 2 tầng — Chiều áp dụng luật `ACK = 0` (`tr. 48`):**
  > - **Slide ghi gì:** Viết gọn *"chặn các đoạn Block TCP với ACK=0"*.
  > - **Bản chất chuẩn:** Phải áp dụng theo **chiều đi vào (incoming)** mới đúng kết quả ngăn bên ngoài mở kết nối vào trong mà vẫn cho bên trong kết nối ra ngoài.

#### Cơ chế 3 bước của Application Gateway (`tr. 49`, ví dụ Telnet)
1. Yêu cầu **mọi user nội bộ** muốn Telnet đều phải đi qua **gateway**.
2. Với **user đã được cấp phép**, gateway thiết lập **phiên kết nối Telnet thứ hai** tới host đích rồi **tiếp vận dữ liệu** giữa 2 kết nối.
3. Router lọc **chặn tất cả kết nối Telnet không xuất phát từ gateway** (tránh đi đường vòng).

#### 2. Bốn kỹ thuật kiểm soát truy cập của Firewall (`tr. 50`)
1. **Kiểm soát dịch vụ:** Đóng/mở cổng dịch vụ (vd mở HTTP `80`, HTTPS `443`, đóng toàn bộ cổng còn lại).
2. **Kiểm soát hướng:** Phân biệt luồng nội bộ đi ra (**outgoing**) và luồng ngoài đi vào (**incoming**).
3. **Kiểm soát người dùng:** Quy định user nào có quyền truy cập và user nào không.
4. **Kiểm soát hành vi:** Lọc thư rác, hạn chế truy cập tới một bộ phận thông tin trên máy chủ.

#### 3. Bốn điểm yếu (giới hạn) của Firewall (`tr. 51`)
1. **Không chống được tấn công không đi qua tường lửa** (Social Engineering, xâm nhập trực tiếp mạng nội bộ).
2. **Không chống được tấn công hướng dữ liệu** hoặc **khai thác lỗ hổng bảo mật phần mềm**.
3. **Không chống được hiểm họa từ bên trong** (người dùng trong mạng nội bộ).
4. **Không ngăn được việc vận chuyển chương trình/file bị nhiễm virus hoặc phần mềm độc hại** (thường ở dạng **nén hoặc mã hóa**).

```mermaid
flowchart LR
    NET["Internet"] --> R["Router"]
    R --> HFW["Hardware Firewall (Lớp ngoài)"]
    HFW --> DMZ["Vùng DMZ (Web, FTP, DNS Server)"]
    HFW --> IFW["ISA Firewall (Lớp trong)"]
    IFW --> LAN["Mạng nội bộ (DC/GC, Exchange, Máy trạm)"]
```

---

### Mục 5.7 — Hệ thống Phát hiện & Ngăn chặn xâm nhập (IDS / IPS, `tr. 52–54`)

Do tường lửa chỉ lọc lưu lượng ở biên theo chính sách cổng/IP/ứng dụng và có 4 giới hạn trên, mạng cần thêm lớp giám sát chiều sâu (`tr. 52`):
- **IDS (*Intrusion Detection System*):** Hệ thống **phát hiện** tấn công, xâm nhập.
- **IPS (*Intrusion Prevention System*):** Hệ thống **ngăn chặn** tấn công, xâm nhập.

**4 nhiệm vụ cốt lõi của IDS/IPS (`tr. 53`):**
1. **Giám sát** lưu lượng mạng hoặc hành vi trên hệ thống để nhận dạng dấu hiệu tấn công, xâm nhập.
2. **Ghi logs** các hành vi phát hiện được cho phân tích bổ sung sau này.
3. **Ngăn chặn hoặc dừng** các hành vi tấn công, xâm nhập *(trọng tâm của IPS)*.
4. **Gửi thông báo** cho người quản trị về các hành vi tấn công, xâm nhập đã phát hiện.

#### Phân loại IDS/IPS theo 2 trục độc lập (`tr. 54`)

| Trục 1 — Theo **nguồn dữ liệu** | Phạm vi giám sát | Ví dụ ứng dụng |
|---|---|---|
| **NIDS** (*Network-based IDS*) | Giám sát lưu lượng **đi qua đường mạng** | Bắt gói tin trên cổng biên phát hiện quét cổng, DDoS, payload tấn công |
| **HIDS** (*Host-based IDS*) | Giám sát hành vi, file log, tệp hệ thống **trên từng host/máy chủ** | Phát hiện leo thang đặc quyền hoặc sửa đổi trái phép tệp cấu hình |

| Trục 2 — Theo **phương pháp phân tích** | Cơ chế nhận diện | Điểm mạnh / Hạn chế |
|---|---|---|
| **Dựa trên chữ ký / lạm dụng** (*Signature-based / Misuse detection*) | So khớp với **CSDL mẫu tấn công đã biết** | Chính xác cao với tấn công cũ; **khó phát hiện tấn công mới (zero-day)** |
| **Dựa trên bất thường** (*Anomaly detection*) | So sánh với **ngưỡng hành vi bình thường (baseline)** | Phát hiện được **tấn công mới chưa biết**; dễ sinh **cảnh báo giả (*false positive*)** |

```mermaid
flowchart TB
    CORE["4 nhiệm vụ IDS/IPS: Giám sát -> Ghi logs -> Ngăn chặn (IPS) -> Thông báo"]
    CORE --> SRC["Trục 1: Theo nguồn dữ liệu"]
    CORE --> MTH["Trục 2: Theo phương pháp phân tích"]
    SRC --> NIDS["NIDS (Mạng)"]
    SRC --> HIDS["HIDS (Host / Máy chủ)"]
    MTH --> SIG["Signature-based / Misuse (Mẫu đã biết)"]
    MTH --> ANO["Anomaly detection (Hành vi bất thường)"]
```

---

### Mục 5.8 — Bảo mật Lớp Ứng dụng (E-mail / PGP) & Lớp Vận chuyển (SSL / TLS) (`tr. 55–62`)

Bức tranh triển khai bảo mật thực tế trên 4 lớp mạng (`tr. 55–73`):

| Lớp mạng | Giao thức / Giải pháp (`tr. 55–73`) | Mục tiêu chính |
|---|---|---|
| **Ứng dụng** (*Application*) | **Bảo mật E-mail / PGP** (`tr. 56–60`) | Bí mật, toàn vẹn, chứng thực người gửi cho thư điện tử |
| **Vận chuyển** (*Transport*) | **SSL / TLS** (`tr. 61–62`) | Bảo mật kết nối dựa trên TCP (Web HTTPS, IMAP...) |
| **Mạng** (*Network*) | **IPsec (AH & ESP)** (`tr. 63–65`) | Bảo vệ gói tin IP (tự động phủ TCP, UDP, ICMP, SNMP) |
| **Liên kết** (*Link — không dây*) | **IEEE 802.11: WEP → 802.11i & EAP** (`tr. 66–73`) | Mã hóa & chứng thực chặng sóng Wi-Fi giữa thiết bị và AP |

#### 1. Bảo mật E-mail: 3 kịch bản tăng tiến & PGP (`tr. 56–60`)
Giả sử **Alice** muốn gửi một email quan trọng $m$ (ví dụ báo giá hợp đồng) cho **Bob** qua Internet công cộng:
- **Kịch bản A — Chỉ cần Bí mật (`tr. 56–57`, mật mã lai):** Vì mã hóa khóa công cộng trực tiếp lên email dài rất chậm, Alice sinh ngẫu nhiên một **khóa đối xứng tạm $K_S$**, mã hóa nhanh nội dung thành $K_S(m)$, đồng thời bọc kín $K_S$ bằng **khóa công cộng của Bob ($K_B^+$)** thành $K_B^+(K_S)$ rồi gửi cả hai cho Bob. Bob dùng **khóa riêng $K_B^-$** mở lấy $K_S$, sau đó dùng $K_S$ giải mã lấy $m$.
- **Kịch bản B — Chỉ cần Toàn vẹn & Chứng thực người gửi (`tr. 58`):** Alice băm $m$ ra $H(m)$, ký bằng **khóa riêng của Alice ($K_A^-$)** tạo chữ ký $K_A^-(H(m))$, rồi gửi cả bản rõ $m$ lẫn chữ ký. Bob tự băm $m$ nhận được và dùng **khóa công cộng của Alice ($K_A^+$)** mở chữ ký để so sánh (`compare`).
- **Kịch bản C — Đủ cả 3 mục tiêu Bí mật + Toàn vẹn + Chứng thực (`tr. 59`):** Alice dùng **đúng 3 khóa** — **khóa riêng của Alice ($K_A^-$)**, **khóa đối xứng mới sinh ($K_S$)** và **khóa công cộng của Bob ($K_B^+$)**: ký số trước tạo $K_A^-(H(m))$, dùng $K_S$ mã hóa trọn cả $m$ lẫn chữ ký thành $K_S(m, K_A^-(H(m)))$, và bọc $K_S$ bằng $K_B^+$ thành $K_B^+(K_S)$.

**PGP (*Pretty Good Privacy*, `tr. 60`):** Do **Phil Zimmerman** *(chuẩn quốc tế: **Phil Zimmermann**)* phát minh, là lược đồ mã hóa email Internet chuẩn trên thực tế. PGP kết hợp cả mã hóa khóa đối xứng, khóa công cộng, hàm băm (vd mẫu `Hash: SHA1`, `Version: PGP 5.0`) và chữ ký số để hỗ trợ đồng thời **toàn vẹn** (*slide ghi "đồng nhất"*), **chứng thực người gửi** và **sự bí mật**.

#### 2. SSL / TLS — Bảo mật Lớp Vận chuyển (`tr. 61–62`)
SSL bảo vệ **mọi ứng dụng dựa trên nền TCP** — không chỉ trình duyệt Web / thương mại điện tử mà cả ứng dụng không phải Web như **IMAP**. 3 dịch vụ bảo mật của SSL gồm: **chứng thực server** (bắt buộc), **mã hóa dữ liệu**, và **chứng thực client** (*tùy chọn*, thực hiện bằng chứng chỉ client).

1. **Chứng thực server qua CA (`tr. 61`):** Trình duyệt vốn chứa khóa công cộng của các CA tin cậy ($K_{CA}^+$), yêu cầu chứng chỉ từ server rồi dùng $K_{CA}^+$ kiểm tra và trích ra khóa công cộng thật của server ($K_{\text{server}}^+$).
2. **Thỏa thuận khóa phiên đối xứng (`tr. 62`):** Trình duyệt sinh khóa phiên đối xứng, mã hóa bằng $K_{\text{server}}^+$ gửi lên; server dùng khóa riêng $K_{\text{server}}^-$ giải mã lấy lại khóa phiên.
3. **Mã hóa phiên làm việc:** Toàn bộ dữ liệu đẩy vào TCP socket (từ client hoặc server) được mã hóa bằng khóa phiên đối xứng chung.

> **Lưu ý 2 tầng — SSL vs TLS hiện đại (`tr. 62`):**
> - **Slide ghi gì:** Trình bày SSL là cơ sở của chuẩn **IETF Transport Layer Security (TLS)** với cách trình duyệt gửi khóa phiên đã mã hóa bằng khóa công cộng server.
> - **Bản chất chuẩn:** Hiện nay **SSL (1.0/2.0/3.0)** đều đã bị khai tử vì lỗi bảo mật; thực tế triển khai **TLS 1.2 / 1.3** (riêng TLS 1.3 bỏ cách gửi khóa phiên trực tiếp bằng RSA, chuyển sang trao đổi khóa tạm **ECDHE** để đạt tính bảo mật chuyển tiếp *Forward Secrecy*). Khi thi bám slide, nhớ đúng **SSL chạy trên TCP**, dùng được cho cả **IMAP**, và **chứng thực client là tùy chọn**.

```mermaid
flowchart TB
    subgraph PGP["E-mail / PGP — Đủ 3 mục tiêu (3 khóa của Alice, tr. 59)"]
        P1["m"] --> P2["H(.) -> Ký K_A- -> K_A-(H(m))"]
        P1 --> P3["Gộp m + Chữ ký -> Mã hóa K_S"]
        P2 --> P3
        P4["Khóa phiên K_S"] --> P5["Mã hóa bằng K_B+ -> K_B+(K_S)"]
        P3 --> P6["Gửi cả 2 gói qua Internet"]
        P5 --> P6
    end
    subgraph SSL["SSL / TLS — Lớp Vận chuyển trên TCP (tr. 61–62)"]
        S1["1. Chứng thực Server qua chứng chỉ & K_CA+"] --> S2["2. Trình duyệt sinh khóa phiên, mã hóa bằng K_server+ gửi lên"]
        S2 --> S3["3. Mã hóa toàn bộ dữ liệu TCP socket bằng khóa phiên chung"]
    end
```

---

### Mục 5.9 — Bảo mật Lớp Mạng: IPsec (`tr. 63–65`)

**IPsec** đặt bảo mật thẳng xuống **lớp Mạng (IP datagram)** (`tr. 63`): host gửi mã hóa/chứng thực toàn bộ tải dữ liệu bên trong gói IP, tự động bảo vệ **TCP, UDP, ICMP và SNMP**, đồng thời cho phép host đích chứng thực địa chỉ IP nguồn.

#### Liên kết bảo mật SA (*Security Association*, `tr. 63`)
Hai đầu nguồn – đích bắt tay thiết lập một kênh logic lớp mạng gọi là **Security Association (SA)**. **Mỗi SA chỉ theo 1 chiều duy nhất** (muốn bảo mật 2 chiều đi và về cần **2 SA** ngược nhau). Theo `tr. 63`, mỗi SA được xác định duy nhất bởi 3 thông số: **giao thức bảo mật (`AH` hoặc `ESP`)**, **địa chỉ IP nguồn**, và **ID kết nối 32-bit (SPI)**.

> **Lưu ý 2 tầng — Định danh SA dùng IP nguồn hay IP đích (`tr. 63`):**
> - **Slide ghi gì:** Liệt kê 3 thông số là *(1) giao thức AH/ESP, (2) **địa chỉ IP nguồn**, (3) ID kết nối 32-bit*.
> - **Bản chất chuẩn:** Theo RFC 4301, bộ ba định danh SA ở đầu nhận là **(SPI 32-bit, địa chỉ IP đích, giao thức bảo mật)**. Đi thi trắc nghiệm bám slide cần chú ý nhãn *"địa chỉ IP nguồn"* mà giáo trình viết.

#### So sánh 2 giao thức cơ bản của IPsec: AH vs ESP (`tr. 64–65`)

| Tiêu chí | **AH** (*Authentication Header*, `tr. 64`) | **ESP** (*Encapsulation Security Payload*, `tr. 65`) |
|---|---|---|
| **Số hiệu giao thức (`Protocol`)** | **`51`** | **`50`** |
| **Chứng thực nguồn / host** | Có | Có |
| **Toàn vẹn dữ liệu** | Có | Có |
| **Tính bí mật (Mã hóa dữ liệu)** | **Không** | **Có** |
| **Cấu trúc gói tin** | `[IP header \| AH header \| Dữ liệu (TCP/UDP/ICMP)]` | `[IP header \| ESP header \| TCP/UDP segment \| ESP trailer \| ESP authent.]` |
| **Phạm vi mã hóa** | Không mã hóa | **`TCP/UDP segment + ESP trailer`** *(trường header kế tiếp nằm trong ESP trailer)* |
| **Phạm vi chứng thực** | Dựa trên IP datagram gốc (lưu trong AH header) | **`ESP header + TCP/UDP segment + ESP trailer`** *(chứng thực đặt ở ESP authent.)* |

> **Lưu ý 2 tầng — Lỗi dịch "không tin cậy" ở AH (`tr. 64`):**
> - **Slide ghi gì:** *"hỗ trợ chứng thực nguồn, toàn vẹn dữ liệu, **không tin cậy**"*.
> - **Bản chất chuẩn:** Lỗi dịch nhầm từ **"no confidentiality"** → nghĩa đúng là **KHÔNG có tính bí mật (không mã hóa dữ liệu)**, không phải "không đáng tin cậy". AH vẫn đảm bảo toàn vẹn và chứng thực nguồn rất chặt chẽ.

```mermaid
flowchart TB
    subgraph AH["AH — Protocol = 51 (Chứng thực & Toàn vẹn, KHÔNG mã hóa bí mật)"]
        direction LR
        A1["IP header"] --- A2["AH header"] --- A3["Dữ liệu (TCP / UDP / ICMP)"]
    end
    subgraph ESP["ESP — Protocol = 50 (Bí mật + Toàn vẹn + Chứng thực host)"]
        direction LR
        E1["IP header"] --- E2["ESP header (Chứng thực)"] --- E3["TCP/UDP segment (Mã hóa & Chứng thực)"] --- E4["ESP trailer (Mã hóa & Chứng thực)"] --- E5["ESP authent."]
    end
```

---

### Mục 5.10 — Bảo mật Lớp Liên kết không dây (IEEE 802.11): WEP → 802.11i & EAP (`tr. 66–73`)

Khảo sát trong slide nêu **85%** việc sử dụng mạng Wi-Fi không có mã hóa/chứng thực nên rất dễ bị phát hiện, nghe lén và tấn công (`tr. 66`). Chuẩn bảo mật đầu tiên **WEP (*Wired Equivalent Privacy*)** bộc lộ thiếu sót lớn và được thay bằng **IEEE 802.11i**.

#### 1. Cơ chế & Lỗ hổng bẻ khóa WEP (`tr. 67–70`)
- **Bối cảnh quán cà phê:** Laptop của Alice kết nối cục phát Wi-Fi quán cà phê (`AP`) bằng **mật khẩu đối xứng bán cố định $K_S$ dài 40-bit**, còn Trudy ngồi bàn bên cạnh bắt trọn toàn bộ sóng Wi-Fi phát ra không khí.
- **Chứng thực kiểu `ap4.0` (`tr. 67`):** AP gửi thử thách **128-bit**, host mã hóa bằng khóa đối xứng chia sẻ rồi gửi trả; **không có cơ chế phân phối khóa**, chỉ cần biết khóa chia sẻ là qua mặt được.
- **Tại sao WEP phải đẻ ra thêm con số `IV` 24-bit? (`tr. 68–69`):** Nếu gói nào cũng chỉ dùng mật khẩu cố định $K_S$ (40-bit) để sinh cùng 1 dãy số trộn thì rất dễ đoán. Do đó với mỗi frame, máy gắn thêm một **"hạt giống" `IV` dài 24-bit** (*Initialization Vector*) ghép thành **khóa 64-bit** (`40 + 24 = 64`), đưa vào bộ sinh chuỗi khóa để tạo dòng khóa $k_1^{IV}, k_2^{IV}, \dots, k_{N+4}^{IV}$, rồi trộn phép **XOR từng byte** dữ liệu khung + 4 byte mã `CRC`.
- **Tại sao bắt buộc gửi `IV` ở dạng rõ ngoài vỏ gói tin?** Vì nếu giấu mất `IV` thì cục Wi-Fi (`AP`) bên nhận không biết Alice vừa chọn hạt giống nào để sinh lại đúng dòng khóa đó mà giải mã ngược lại. Khung Wi-Fi phát ra không khí luôn có dạng: **`[802.11 header | IV (dạng rõ) | Dữ liệu + CRC đã mã hóa]`**.
- **Quy tắc 2 bit & 3 công thức tự đảo ngược của phép XOR:** 2 bit giống nhau ra `0`, khác nhau ra `1` — cứ biết 2 trong 3 số là tính ra ngay số thứ 3:
  - *Mã hóa (Alice):* $c_i = d_i \oplus k_i^{IV}$ (bản mã = bản rõ XOR khóa).
  - *Giải mã (AP):* $d_i = c_i \oplus k_i^{IV}$ (bản rõ = bản mã XOR khóa).
  - *Lộ khóa (Trudy):* $k_i^{IV} = c_i \oplus d_i$ (khóa = bản mã XOR bản rõ).
- **3 mắt xích khiến Trudy bẻ khóa WEP mà không cần biết $K_S$ (`tr. 70`):**
  1. **`IV` chỉ 24-bit nên chắc chắn phải dùng lại:** Khoảng 16,7 triệu giá trị rất nhanh cạn; cứ lặp lại `IV = 777` với cùng $K_S$ là bộ sinh khóa phun ra **y hệt dòng khóa cũ `k = 1100`**.
  2. **`IV` truyền dạng văn bản thô (không mã hóa):** Trudy ngồi bắt sóng nhìn thấy ngay lúc nào `IV = 777` lặp lại.
  3. **Suy ngược dòng khóa từ 1 mẫu đã biết:** Chỉ cần biết trước 1 đoạn bản rõ $d_i$ (*phần header cố định của gói tin mạng ARP/IP, hoặc Trudy tự gửi 1 email/gói tin mồi biết trước nội dung vào máy Alice để máy Alice phát qua sóng Wi-Fi*) và bắt được bản mã $c_i$ → tính ngay $k_i^{IV} = c_i \oplus d_i$ để giải mã sạch mọi frame bí mật tiếp theo lặp đúng `IV` đó.
- **Ví dụ minh họa XOR 4-bit (3 bước):**
  - *Gói 1:* Alice muốn gửi dữ liệu gốc `d = 1010`, chọn `IV = 777`, bộ sinh khóa phun ra dòng khóa `k = 1100`. Alice tính **`c = 1010 ⊕ 1100 = 0110`** rồi phát sóng `[Header 802.11 | IV = 777 (rõ) | c = 0110]`.
  - *Trudy moi dòng khóa:* Trudy biết trước `d = 1010` (header ARP/IP cố định hoặc gói tin mồi tự gửi) và nghe được `c = 0110`, liền tính **`k = c ⊕ d = 0110 ⊕ 1010 = 1100`** — nắm trọn dòng khóa của `IV = 777` mà không cần dò $K_S$ 40-bit.
  - *Gói 2 bí mật bị giải mã:* Lát sau Alice gửi Gói 2 mật vô tình lặp `IV = 777` với bản mã **`c_mới = 0011`**. Trudy thấy trùng `IV = 777`, lấy ngay `k = 1100` XOR lại **`0011 ⊕ 1100 = 1111`** để đọc sạch nội dung bí mật.

#### 2. Cải tiến của IEEE 802.11i & Giao thức EAP (`tr. 71–73`)

| Tiêu chí | **WEP** (`tr. 67–70`) | **IEEE 802.11i** (`tr. 71–72`) |
|---|---|---|
| **Chất lượng mã hóa** | Khóa cố định 40-bit + IV 24-bit (XOR dòng khóa, dễ lặp IV) | Nhiều dạng mã hóa **mạnh và chắc chắn hơn** |
| **Phân phối khóa** | Không có | Có hỗ trợ phân phối khóa động |
| **Kiến trúc chứng thực** | Chứng thực trực tiếp trên **AP** (chỉ cần biết khóa chung) | **Tách riêng Authentication Server (`AS`) khỏi `AP`** |

**4 giai đoạn hoạt động của 802.11i (`tr. 72`) — chuỗi khóa `MK → PMK → TK`:**
1. **Khám phá (*Discovery*):** Thiết bị đầu cuối `STA` (*client station*) và `AP` khám phá khả năng bảo mật.
2. **Chứng thực lẫn nhau tạo `MK`:** `STA` và máy chủ chứng thực `AS` chứng thực lẫn nhau, cùng tạo **Master Key (`MK`)**; lúc này `AP` chỉ làm trung chuyển (*"pass through"*).
3. **Suy ra `PMK`:** Cả `STA` và `AS` cùng suy ra **Pairwise Master Key (`PMK`)**; `AS` gửi `PMK` xuống cho `AP`.
4. **Suy ra `TK`:** `STA` và `AP` dùng chung `PMK` suy ra **Temporal Key (`TK`)** để mã hóa và bảo vệ toàn vẹn thông điệp.

**EAP (*Extensible Authentication Protocol*, `tr. 73`):** Chạy trên 2 chặng riêng biệt — **Mobile (`STA`) → `AP`** dùng **`EAP over LAN (EAPoL)`** trên nền không dây **`IEEE 802.11`**; **`AP` → `Authentication Server (AS)`** dùng **`RADIUS`** trên **`UDP/IP`** qua mạng có dây.

```mermaid
flowchart TB
    subgraph WEP["WEP — Khóa 40-bit + IV 24-bit (Lỗ hổng lặp IV & XOR)"]
        W1["K_S (40-bit) + IV rõ (24-bit) = 64-bit"] --> W2["Sinh dòng khóa k_i^IV -> c_i = d_i XOR k_i^IV"]
        W2 --> W3["IV lặp + IV lộ rõ + biết 1 mẫu d_i -> lộ k_i^IV = c_i XOR d_i"]
    end
    subgraph I11["IEEE 802.11i (4 giai đoạn) & EAP (2 chặng)"]
        I1["1. Discovery (STA <-> AP)"] --> I2["2. STA <-> AS tạo MK (AP pass through)"]
        I2 --> I3["3. STA & AS suy ra PMK -> AS gửi AP"]
        I3 --> I4["4. STA & AP suy ra TK (Mã hóa & Toàn vẹn)"]
        E1["Chặng 1: STA -> AP (EAPoL / IEEE 802.11)"] --- E2["Chặng 2: AP -> AS (RADIUS / UDP/IP)"]
    end
```

---

### Tiến trình tư duy phân biệt & Bẫy trắc nghiệm toàn bài (Mục 5.1–5.10)

#### Tiến trình tư duy phân biệt nhanh
1. **Phân biệt hướng dùng khóa trong Mã hóa khóa công cộng:**
   - Muốn giữ **bí mật** khi gửi cho Bob → dùng **khóa công cộng của người nhận ($K_B^+$)** để mã hóa; chỉ Bob có **$K_B^-$** mới đọc được (`tr. 15`).
   - Muốn **chứng thực** danh tính của Alice (như ở `ap5.0`) → Alice dùng **khóa riêng của chính mình ($K_A^-$)** tác động lên nonce $R$; Bob dùng **$K_A^+$** để kiểm tra khớp ngược lại $R$ (`tr. 26`).
2. **Xác định nhanh điểm gãy của từng đời `ap`:**
   - Gửi mỗi tên → gãy vì tự xưng (`ap1.0`).
   - Thêm IP nguồn → gãy vì IP Spoofing (`ap2.0`).
   - Thêm mật khẩu (dù rõ hay **đã mã hóa**) → vẫn gãy vì **Replay Attack** (`ap3.0`, `ap3.1`).
   - Thêm **nonce $R$** + khóa đối xứng → hết Replay nhưng vướng **chia sẻ khóa trước** (`ap4.0`).
   - Thêm **nonce $R$** + khóa công cộng tự gửi → hết chia sẻ khóa trước nhưng gãy vì **MITM đánh tráo khóa công cộng** (`ap5.0`).
3. **Phân biệt DES vs AES trong 1 giây:**
   - Thấy khóa **56-bit** / khối **64-bit** / `NIST 1993` / **3-DES** → **DES**.
   - Thấy khóa **128, 192, 256-bit** / khối **128-bit** / `NIST 11/2001` → **AES**.
4. **Phân biệt chiều dùng khóa giữa Mã hóa bí mật & Chữ ký số:**
   - Gửi **bí mật** cho Bob → dùng **$K_B^+$** (khóa công cộng của người nhận); Bob mở bằng **$K_B^-$**.
   - **Ký số** do Bob tạo → dùng **$K_B^-$** (khóa riêng của người gửi); Alice kiểm tra bằng **$K_B^+$**.
5. **Phân biệt KDC vs CA trong 1 giây:**
   - Thấy cấp **khóa đối xứng chung $K_{A,B}$** / 2 phong bì niêm phong → **KDC** (giải quyết bài toán phân phối khóa $N$ thay vì $N(N-1)/2$).
   - Thấy ký **chứng chỉ số gắn tên với $K_B^+$** / chống MITM → **CA** (Bob tự tạo cặp khóa, chỉ nộp $K_B^+$ đi chứng thực).
6. **Phân biệt `ACK = 0` trong lọc gói tin:**
   - Gói khởi tạo kết nối mới (`SYN`) có `ACK = 0`; gói phản hồi/duy trì kết nối có `ACK = 1`. Chặn **`ACK = 0` chiều vào** = cấm bên ngoài mở kết nối mới vào, nhưng bên trong vẫn mở ra được.
7. **Phân biệt Firewall vs IDS/IPS:**
   - Firewall lọc theo **chính sách cổng/IP/ứng dụng** ở biên; IDS/IPS **giám sát dấu hiệu xâm nhập sâu** (cả mạng `NIDS` lẫn host `HIDS`), ghi log, cảnh báo và chặn (IPS).
8. **Ánh xạ giao thức đúng lớp mạng:**
   - Email → **PGP** (Application); TCP/Web/IMAP → **SSL/TLS** (Transport); IP datagram → **IPsec AH/ESP** (Network); Wi-Fi → **WEP / 802.11i / EAP** (Link).
9. **Đếm đúng số khóa Alice dùng trong E-mail (`tr. 56–59`):**
   - Chỉ bí mật → 2 khóa ($K_S, K_B^+$); chỉ toàn vẹn + chứng thực → 1 khóa ($K_A^-$); đủ cả 3 → **3 khóa** ($K_A^-, K_S, K_B^+$).
10. **Phân biệt AH vs ESP & chuỗi khóa 802.11i:**
   - **`51` = AH** (không mã hóa); **`50` = ESP** (có mã hóa + chứng thực).
   - 802.11i: **`MK`** (`STA ↔ AS`) → **`PMK`** (`AS` chuyển cho `AP`) → **`TK`** (`STA ↔ AP` mã hóa thực tế).

#### Các bẫy trắc nghiệm thường gặp
1. **Bẫy `ap3.1` mã hóa mật khẩu là chống được phát lại:** Trudy **không cần giải mã**, chỉ cần ghi nhớ và phát lại nguyên vẹn bản mã cố định đó vẫn đăng nhập thành công (`tr. 24`).
2. **Bẫy đánh đồng vai trò của Nonce $R$ và CA:** Nonce $R$ chỉ giải quyết **tấn công phát lại (Replay Attack)** và chứng minh đối tác đang "sống" (`ap4.0`), **không** chống được MITM nếu khóa công cộng không được kiểm chứng (`ap5.0`, `tr. 27`).
3. **Bẫy nhầm kích thước khối và độ dài khóa DES/AES:** Khối vào của DES là **64-bit** nhưng khóa chỉ **56-bit**; còn AES khối cố định **128-bit**, chỉ có khóa thay đổi 3 mức **128 / 192 / 256-bit** (`tr. 12–13`).
4. **Bẫy nhầm cặp khóa của Alice và Bob:** Trong `ap5.0`, Alice dùng **$K_A^-$** (khóa riêng của Alice) để đóng dấu $R$; còn khi Bob gửi dữ liệu mật cho Alice sau đó, Bob mã hóa bằng **$K_A^+$** (khóa công cộng của Alice) — rất dễ đảo lộn chỉ số $A/B$ và dấu $+/-$.
5. **Bẫy thuật ngữ dịch của slide:** *"tấn công ngược lại"* ở `ap3.0` (`tr. 22`) hiểu là **Replay Attack (phát lại)**; *"kẻ tấn công ẩn"* ở `ap5.0` (`tr. 27`) hiểu là **Man-in-the-Middle (MITM)**; *"cướp"* ở `tr. 7` hiểu là **Connection/Session Hijacking**; *"phân loại thông điệp"* (`tr. 33–36`) hiểu là **message digest (giá trị băm)**.
6. **Bẫy ký số trực tiếp vs ký lên hàm băm:** Chữ ký số thực tế **không** ký trực tiếp lên thông điệp dài $m$ (vì quá đắt) mà băm ra **$H(m)$ rồi mới ký $K_B^-(H(m))$** (`tr. 33, 35`); thông điệp gốc $m$ vẫn phải gửi kèm vì không thể giải ngược $H(m)$ ra $m$.
7. **Bẫy Internet Checksum là hàm băm mật mã:** Sai! Dù cố định **16-bit** và **nhiều – một**, Internet Checksum dễ tạo thông điệp khác trùng mã (vd `IOU100.99BOB` vs `IOU900.19BOB` cùng mã `B2 C1 D2 AC`, `tr. 34`).
8. **Bẫy nhầm độ dài MD5 và SHA-1:** **MD5 = 128-bit** (`RFC 1321`, 4 bước); **SHA-1 = 160-bit** (`FIPS PUB 180-1`) (`tr. 36`).
9. **Bẫy nguồn gốc khóa & chữ ký trên chứng chỉ số:** **Chính Bob tự tạo cặp khóa $(K_B^+, K_B^-)$** (không phải CA hay nhà mạng cấp); và trong 5 thành phần `tr. 42`, chữ ký số trên chứng chỉ là của **CA** ký bằng **$K_{CA}^-$**, không phải chữ ký của Bob.
10. **Bẫy 4 điểm yếu của Firewall:** Firewall **không** chặn được mã độc nén/mã hóa, **không** chặn được Social Engineering, **không** chặn được tấn công hướng dữ liệu/lỗ hổng phần mềm và **không** chặn được tấn công từ nhân viên nội bộ (`tr. 51`).
11. **Bẫy nhầm `protocol = 17` và `ACK = 0`:** `IP protocol = 17` là **UDP** (còn Telnet port `23` chạy TCP `protocol = 6`); `ACK = 0` là gói khởi tạo kết nối TCP (không phải gói phản hồi).
12. **Bẫy gộp 2 trục phân loại IDS/IPS:** **NIDS/HIDS** phân theo *nguồn dữ liệu*, còn **Signature/Anomaly** phân theo *phương pháp phân tích dữ liệu* (`tr. 54`) — không được xếp 4 loại đó ngang hàng chung 1 tiêu chí.
13. **Bẫy 3 khóa trong bảo mật email toàn diện (`tr. 59`):** Alice dùng **$K_A^-$** (ký), **$K_S$** (mã hóa thông điệp + chữ ký) và **$K_B^+$** (mã hóa $K_S$) — không dùng $K_B^-$ hay $K_A^+$.
14. **Bẫy phạm vi SSL & tùy chọn chứng thực client:** SSL chạy trên **TCP** (không phải UDP), dùng được cả cho ứng dụng không phải Web như **IMAP** (`tr. 62`), và **chứng thực client là tùy chọn**.
15. **Bẫy "không tin cậy" ở IPsec AH & phạm vi ESP (`tr. 64–65`):** `AH` (`51`) không mã hóa bí mật (*no confidentiality*); trong `ESP` (`50`), `ESP header` được **chứng thực** nhưng **không mã hóa**, chỉ `TCP/UDP segment + ESP trailer` mới nằm trong vùng mã hóa.
16. **Bẫy chiều & định danh SA (`tr. 63`):** Mỗi `SA` chỉ theo **1 chiều duy nhất**; slide ghi định danh bởi `AH/ESP`, `IP nguồn` và `ID 32-bit` (chuẩn RFC 4301 dùng `IP đích`).
17. **Bẫy độ dài WEP & cơ chế lộ khóa (`tr. 68–70`):** Khóa $K_S$ dài **40-bit**, IV dài **24-bit** (gửi **dạng rõ** không mã hóa) ghép thành **64-bit**; lỗ hổng đến từ **lặp IV 24-bit + IV lộ rõ + phép XOR** suy ngược $k_i^{IV} = c_i \oplus d_i$.
18. **Bẫy 2 chặng giao thức EAP (`tr. 73`):** Mobile → AP dùng **`EAPoL` trên `IEEE 802.11`**; AP → AS dùng **`RADIUS` trên `UDP/IP`** (không phải TCP).
