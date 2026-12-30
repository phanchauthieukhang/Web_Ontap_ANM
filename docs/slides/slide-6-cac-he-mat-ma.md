# Bài 4: Các hệ mật mã

[← Mục lục 7 Slide](../on-tap-theo-slide.md)

**Tệp nguồn:** `bai_4_cac_he_mat_ma.pdf` (122 trang PDF; trang mục lục `tr. 2` liệt kê 6 chương nhưng nội dung thực tế trình bày 3 chương đầu: Tổng quan ATTT & Nhập môn hệ mật mã, Các phương pháp mã hóa cổ điển & Mã dòng/OTP, Chuẩn mã dữ liệu DES)
**Trạng thái:** ✅ Đã chốt & đưa lên Web (24 câu trắc nghiệm, ID `6001–6024`)

---

### Mục 6.1 — Hệ thống, mối đe dọa, mục tiêu ATTT & chiến lược bảo vệ (`tr. 4–18`)

Trong bối cảnh Internet mở rộng khả năng truy cập, thông tin trở thành tài sản cốt lõi của tổ chức; bất kỳ tổn hại nào lên thông tin đều không chỉ ảnh hưởng một cá nhân hay ứng dụng mà kéo theo hệ lụy cho toàn tổ chức (`tr. 4`). Slide định nghĩa **hệ thống** là tập hợp các máy tính gồm phần cứng, phần mềm và dữ liệu tích lũy theo thời gian, với **6 nhóm tài sản** cần bảo vệ: phần cứng, phần mềm, dữ liệu, truyền thông giữa các máy tính, môi trường làm việc và con người (`tr. 5`).

Các mối đe dọa đến từ **3 nhóm đối tượng**: người bên trong có quyền hợp pháp (*insider*), kẻ tấn công bên ngoài qua kết nối mạng (*hacker/cracker*) và phần mềm độc hại chạy trên hệ thống như spyware, adware (`tr. 7`). Về hình thức tác động, slide gom thành **3 nhóm đe dọa chủ yếu** (`tr. 6`): **phá hoại** (làm hỏng phần cứng/phần mềm), **sửa đổi** (thay đổi trái phép tài sản như mật khẩu, phân quyền khiến hệ thống sai lệch chức năng) và **can thiệp** (truy cập trái phép hoặc ngăn chặn, sửa đổi luồng truyền thông). Để ngăn chặn, tổ chức kết hợp **3 hướng điều khiển**: qua **phần mềm** (cơ chế bảo mật hệ điều hành, thuật toán mật mã), qua **phần cứng** (cứng hóa thuật toán mật mã thành thiết bị chuyên dụng) và qua **chính sách của tổ chức** (`tr. 9`).

> **Lưu ý 2 tầng — Phân loại đe dọa (`tr. 6` & `tr. 8`):**
> - **Slide ghi gì:** Ở `tr. 6`, *"Can thiệp"* gộp cả hành vi truy cập trái phép lẫn ngăn chặn, sửa đổi đường truyền. Sang `tr. 8`, slide đặt thêm hình khối 3D gồm 3 mức (*người sử dụng, kiểm soát, quản lý*) × 3 lớp (*hạ tầng, dịch vụ, ứng dụng*) đối ứng 8 chiều bảo mật chống lại 5 nguy cơ (*Phá hủy, Sửa đổi, Cắt bỏ, Bóc/tiết lộ, Gián đoạn*).
> - **Bản chất chuẩn:** Hình `tr. 8` thực chất là kiến trúc bảo mật **ITU-T X.805**, còn 3 nhóm ở `tr. 6` là cách gom rút gọn của 4 dạng đe dọa cổ điển (*Interruption – gián đoạn, Interception – nghe lén/đọc trộm, Modification – sửa đổi, Fabrication – giả mạo*). Đi thi nhớ 3 tên `Phá hoại – Sửa đổi – Can thiệp` khi hỏi theo `tr. 6`, và hiểu rõ nghe lén (vi phạm bí mật) khác với sửa đổi (vi phạm toàn vẹn).

Về **mục tiêu của ATTT** (`tr. 10–12`), nền tảng vẫn là tam giác **CIA** — **Tính bí mật** (*Confidentiality*, dùng thuật ngữ *privacy* khi gắn với dữ liệu cá nhân), **Tính toàn vẹn** (*Integrity*) và **Tính sẵn dùng** (*Availability*) — kèm 2 thuộc tính bổ sung đánh giá độ chính xác/trách nhiệm là **Tính xác thực** (*Authentication*) và **Tính không thể chối bỏ** (*Non-repudation*).

> **Lưu ý 2 tầng — Định nghĩa Tính xác thực (`tr. 12`):**
> - **Slide ghi gì:** *"Tính xác thực (Authentication): Đảm bảo rằng dữ liệu nhận được chắc chắn là dữ liệu gốc ban đầu."*
> - **Bản chất chuẩn:** Xác thực (*Authentication*) cốt lõi là chứng minh **danh tính chủ thể hoặc nguồn gốc hợp pháp** của thông điệp (*"đúng người gửi/đúng tài khoản"*), còn đảm bảo nội dung không bị chỉnh sửa so với bản gốc thuộc về **Tính toàn vẹn** (*Integrity*). Vì trong mật mã học, chữ ký số và MAC thường bảo đảm đồng thời nguồn gốc lẫn toàn vẹn nên slide diễn đạt gộp như trên; khi làm trắc nghiệm cần chú ý cả câu chữ của slide lẫn bản chất phân biệt giữa *ai gửi* (Authentication) và *có bị sửa không* (Integrity).

Để đạt các mục tiêu trên, slide tách rõ hai hướng tiếp cận: **6 chiến lược/nguyên tắc thiết kế** (`tr. 13–14`) định hướng tư duy xây dựng hệ thống, và **6 mức bảo vệ trên mạng** (`tr. 15–17`) là các lớp kiểm soát triển khai thực tế.

#### Bảng 1: 6 chiến lược an toàn hệ thống (`tr. 13–14`)

| Chiến lược (theo slide) | Bản chất & Cách áp dụng | Ghi chú thuật ngữ / Điểm dễ nhầm |
|---|---|---|
| **Giới hạn quyền hạn tối thiểu** *(slide ghi: Last Privilege)* | Mỗi đối tượng chỉ được cấp đúng quyền cần thiết trên tài nguyên, không cấp thừa. | Tên chuẩn là **Least Privilege** (*Last Privilege* là lỗi chính tả trên slide). |
| **Bảo vệ theo chiều sâu** *(Defence In Depth)* | Không đặt cược vào một cơ chế duy nhất dù rất mạnh; dựng nhiều lớp bảo vệ tương hỗ lẫn nhau. | Nếu lớp ngoài bị xuyên thủng, lớp trong vẫn chặn hoặc làm chậm kẻ tấn công. |
| **Nút thắt** *(Choke Point)* | Tạo một "cửa khẩu" hẹp duy nhất ép toàn bộ lưu lượng đi qua để dễ giám sát và lọc. | Ví dụ đặt tường lửa biên hoặc proxy tại cổng ra vào duy nhất của mạng nội bộ. |
| **Điểm nối yếu nhất** *(Weakest Link)* | Độ vững của hệ thống bị quyết định bởi khâu yếu nhất, không phải khâu mạnh nhất. | Slide gõ *"chắc tại mắt duy nhất"*; chuẩn ngữ nghĩa là **chỉ chắc bằng mắt xích yếu nhất** (kẻ địch luôn đánh vào khâu yếu nhất như mật khẩu yếu). |
| **Tính toàn cục** | An toàn phải bao quát đồng bộ toàn hệ thống, không thể chỉ bảo vệ rời rạc từng cụm cục bộ. | Một nhánh mạng cục bộ lỏng lẻo sẽ kéo sụp an toàn chung của cả hệ thống. |
| **Tính đa dạng bảo vệ** | Dùng các biện pháp/công nghệ khác nhau cho các hệ thống khác nhau để tránh lỗi dây chuyền. | Nếu dùng đồng nhất một phần mềm, kẻ địch vượt được 1 máy sẽ đánh sập hàng loạt. |

#### Bảng 2: 6 mức bảo vệ trên mạng (`tr. 15–17`)

| Mức bảo vệ | Vai trò & Phạm vi kiểm soát |
|---|---|
| **Quyền truy nhập** | Lớp bảo vệ **trong cùng**, kiểm soát chi tiết tài nguyên mạng và quyền thao tác trên tài nguyên đó (đọc/ghi/xóa). |
| **Đăng ký tên / mật khẩu** | Kiểm soát truy nhập ở **mức hệ thống** (xác minh người dùng trước khi vào hệ thống, khác với mức thông tin chi tiết ở trên). |
| **Mã hóa dữ liệu** | Biến đổi dữ liệu sang dạng không đọc được trên đường truyền/lưu trữ và giải mã ngược tại nơi nhận. |
| **Bảo vệ vật lý** | Ngăn chặn tiếp cận trái phép trực tiếp vào máy chủ, dây cáp, phòng máy. |
| **Tường lửa (Firewall)** | Chặn thâm nhập trái phép và lọc bỏ gói tin không mong muốn để bảo vệ một máy hoặc cả mạng nội bộ (*intranet*). |
| **Quản trị mạng** | Vận hành khoa học: duy trì hoạt động giờ làm việc, hệ thống dự phòng, sao lưu (*backup*) định kỳ, bảo dưỡng định kỳ, phân quyền và tổ chức nhóm làm việc. |

**Ví dụ tình huống:** Một ngân hàng đặt duy nhất một cụm cổng ra vào có tường lửa lọc lưu lượng (**Choke Point**), yêu cầu nhân viên đăng nhập bằng tài khoản phân quyền vừa đủ công việc (**Least Privilege**), mã hóa dữ liệu truyền đi đồng thời khóa chặt phòng máy chủ (**Defense in Depth** + nhiều mức bảo vệ). Nếu ngân hàng đầu tư tường lửa hàng tỷ đồng nhưng để nhân viên dùng chung mật khẩu `123456`, mật khẩu đó chính là **Weakest Link** khiến toàn bộ hệ thống sụp đổ.

---

### Mục 6.2 — Mật mã học & Mô hình toán học Hệ mật mã (`tr. 18–27`)

Trong các phương pháp bảo mật cốt lõi (`tr. 18`), slide nhấn mạnh hai trụ cột: **viết mật mã** (giữ bí mật truyền thông) và **xác thực quyền** (xác minh danh tính và quyền hạn của các bên tham gia).

**Mật mã học** là ngành khoa học nghiên cứu phương pháp truyền tin bí mật, chia làm hai nhánh đối lập nhưng song hành (`tr. 19`):
- **Lập mã (*Cryptography*):** Gồm hai quá trình **mã hóa** và **giải mã**, tạo ra hệ mật mã, hàm băm, chữ ký điện tử, cơ chế phân phối/quản lý khóa và giao thức mật mã.
- **Phá mã (*Cryptanalysis*):** Nghiên cứu cách phá mã hoặc tạo mã giả, cho ra các phương pháp thám mã, giả mạo chữ ký và tấn công hàm băm/giao thức.

Mọi kỹ thuật biến đổi dữ liệu đều khởi nguồn từ **2 phương thức mã hóa cơ bản** (`tr. 22`): **thay thế (*substitution*)** — đổi từng ký tự hoặc nhóm ký tự bản rõ sang ký hiệu khác theo quy tắc và khóa; và **hoán vị (*transposition/permutation*)** — giữ nguyên tập ký tự nhưng sắp xếp lại vị trí của chúng. Trên thực tế, một **hệ mật mã** không chỉ che giấu nội dung bản rõ (*Plaintext*) mà còn đảm nhận hai vai trò nữa là **tạo yếu tố xác thực thông tin** (*Authenticity*) và **tổ chức sơ đồ chữ ký điện tử** chống giả mạo (`tr. 23`).

#### Hiểu nhanh ký hiệu bộ 5 `(P, C, K, E, D)` (`tr. 24–27`)

Để đọc các phần sau nhẹ đầu, bạn chỉ cần nắm **1 quy tắc viết hoa – viết thường** và **3 ký hiệu toán học**:
- **Chữ IN HOA (`P, C, K, E, D`)** là **cả cái "tập hợp / chiếc túi"** chứa toàn bộ các khả năng có thể có.
- **Chữ thường (`x, y, k, e_k, d_k`)** là **1 thứ cụ thể** bạn bốc ra từ cái túi đó để dùng ngay lúc này.
- **`∈`** đọc là **"thuộc / lấy từ"** (ví dụ `x ∈ P`: *lấy 1 bản rõ `x` nằm trong túi `P`*).
- **`→`** đọc là **"biến thành"** (ví dụ `e_k : P → C`: *hàm `e_k` lấy đầu vào từ túi `P` rồi biến thành đầu ra trong túi `C`*).
- **`∀`** đọc là **"với mọi"**.

Giả sử bạn và người nhận nhắn tin bằng **26 chữ cái tiếng Anh `A–Z`** theo quy tắc dịch vòng (mã Caesar):

| Ký hiệu | Tên gọi | Nghĩa dễ hiểu | Ví dụ cụ thể (Mã Caesar) |
|---|---|---|---|
| **`P`** và **`x`** | Không gian bản rõ (*Plaintext*) | **`P`** là túi chứa mọi nội dung gốc hợp lệ; **`x`** là 1 chữ/tin gốc cụ thể bạn sắp gửi. | `P = {A, B, ..., Z}`. Bạn chọn gửi `x = A`. |
| **`C`** và **`y`** | Không gian bản mã (*Ciphertext*) | **`C`** là túi chứa mọi kết quả sau khi mã hóa; **`y`** là 1 kết quả cụ thể thu được. | `C = {A, B, ..., Z}`. Sau khi mã hóa ra `y = D`. |
| **`K`** và **`k`** | Không gian khóa (*Key*) | **`K`** là túi chứa mọi chìa khóa có thể chọn; **`k`** là 1 chìa khóa cụ thể hai bên thống nhất dùng. | `K = {0, 1, 2, ..., 25}` (số bước dịch). Hai bên chọn `k = 3` (dịch 3 bước). |
| **`E`** và **`e_k`** | Tập quy tắc mã hóa (*Encrypt*) | **`E`** là cả bộ công thức mã hóa cho mọi khóa; cắm khóa `k` vào thì được **1 hàm mã hóa cụ thể `e_k`**. | Với `k = 3`, hàm `e_3` là *"dịch tiến 3 chữ"*: `e_3(A) = D`. |
| **`D`** và **`d_k`** | Tập quy tắc giải mã (*Decrypt*) | **`D`** là cả bộ công thức giải mã; cắm khóa `k` vào thì được **1 hàm giải mã cụ thể `d_k`**. | Với `k = 3`, hàm `d_3` là *"dịch lùi 3 chữ"*: `d_3(D) = A`. |

*(Câu "khóa độc lập với bản rõ" có nghĩa là: dù bạn nhắn chữ `A`, `B` hay `Z`, chìa khóa `k = 3` vẫn đứng riêng, không phụ thuộc nội dung bạn gõ.)*

Điều kiện khôi phục chính xác bắt buộc của mọi hệ mật mã là:

$$d_k(e_k(x)) = x \quad \forall x \in P$$

Đọc công thức **từ trong ngoặc ra ngoài**: lấy bản rõ `x` đem mã hóa bằng khóa `k` (`e_k(x)`) ra bản mã `y`; sau đó lấy chính bản mã đó giải mã lại bằng khóa `k` (`d_k(...)`) — bắt buộc phải trả về **đúng nguyên vẹn bản rõ `x` ban đầu, đúng cho mọi chữ `x` trong túi `P`**. Ví dụ với Caesar `k = 3`: `e_3(A) = D`, `d_3(D) = A`, gộp lại là `d_3(e_3(A)) = A`.

- **Ánh xạ ngược (`d_k` ngược của `e_k`):** Hai phép làm *"chiều đi"* và *"chiều về"* khử nhau hoàn toàn — giống như cộng 3 rồi trừ 3, hoặc khóa cửa rồi mở khóa về đúng trạng thái cũ.
- **Đơn ánh (không được "đụng hàng" đầu ra):** Tưởng tượng một quy tắc mã hóa bị lỗi biến cả **`A` → `X`** lẫn **`B` → `X`**. Khi bên nhận thấy chữ **`X`**, họ không thể biết ban đầu bạn viết **`A`** hay **`B`**, nên không có hàm giải mã `d_k` nào khôi phục chính xác được. Vì vậy, với cùng một khóa `k`, **mỗi bản rõ khác nhau bắt buộc phải cho ra một bản mã khác nhau** (nếu túi `P` và `C` bằng kích thước nhau thì thành tương ứng 1–1 trọn vẹn, gọi là **song ánh**).

> **Lưu ý 2 tầng — Kích thước bản mã (`tr. 24`):**
> - **Slide ghi gì:** Thường xét phương pháp mã hóa không làm thay đổi kích thước bản rõ (bản rõ và bản mã có cùng độ dài).
> - **Bản chất chuẩn:** Điều này đúng với các mã cổ điển và mã dòng cơ bản; tuy nhiên ở các hệ mật hiện đại, bản mã thường dài hơn bản rõ vì phải thêm đệm (*padding* để tròn khối), vector khởi tạo (*IV/Nonce*) hoặc thẻ xác thực (*MAC/Tag*).

```mermaid
flowchart LR
    S["Sender (Người gửi)"] -->|"Bản rõ x ∈ P"| ENC["Mã hóa e_K (Encrypt)"]
    K1["Khóa K₁"] --> ENC
    ENC -->|"Bản mã y ∈ C"| CH["Kênh truyền không an toàn (Insecured Channel)"]
    E["Enemy / Eve (Nghe trộm, can thiệp)"] -.-> CH
    CH -->|"Bản mã y ∈ C"| DEC["Giải mã d_K (Decrypt)"]
    K2["Khóa K₂"] --> DEC
    DEC -->|"Bản rõ x = d_K(e_K(x))"| R["Receiver (Người nhận)"]
```

---

### Mục 6.3 — Phân loại phương pháp mật mã & Cơ chế xác thực quyền (`tr. 28–37`)

Slide phân loại hệ mật mã theo cấu trúc khóa thành **2 nhóm hệ mật** (`tr. 28`) và mở rộng sang **3 phương pháp xử lý mật mã chính** (`tr. 29–35`) gồm mã hóa đối xứng, mã hóa bất đối xứng và hàm băm một chiều (kèm ứng dụng tạo chữ ký số).

#### Bảng 3: So sánh 3 phương pháp mật mã cốt lõi (`tr. 28–35`)

| Tiêu chí | Mã hóa đối xứng *(Khóa bí mật)* | Mã hóa bất đối xứng *(Khóa công khai)* | Hàm băm một chiều *(Hash Function)* |
|---|---|---|---|
| **Cơ chế khóa** | Dùng **cùng 1 khóa** `K` cho cả mã hóa và giải mã; khóa phải giữ bí mật tuyệt đối. | Dùng **1 cặp khóa** khác nhau nhưng tương ứng nhau (*Public Key* & *Private Key*), không suy ngược được khóa này từ khóa kia. | **Không dùng khóa**; biến đầu vào `m` độ dài bất kỳ thành chuỗi băm `h = H(m)` độ dài cố định. |
| **Khả năng giải ngược** | Giải mã được về bản rõ bằng đúng khóa bí mật `K`. | Giải mã được bằng khóa còn lại trong cùng cặp khóa. | **Một chiều** — không thể tính ngược lại `m` từ `h`. |
| **Ví dụ thuật toán (trên slide)** | DES, Triple DES / DESX / GDES / RDES (`168 bit`), RC2 / RC4 / RC5 (tới `2048 bit`), IDEA (`128 bit`, nền tảng PGP), AES. | RSA (Rivest–Shamir–Adleman, 1978), Diffie-Hellman *(xem lưu ý 2 tầng)*. | MD5, SHA *(xem tr. 34–35)*. |
| **Vai trò thực tế** | Bảo mật dữ liệu khối lượng lớn nhờ tốc độ nhanh. | Trao đổi khóa, mã hóa gói tin nhỏ, tạo chữ ký số. | Kiểm tra toàn vẹn dữ liệu, tạo giá trị đại diện cho chữ ký số. |

Trong sơ đồ **tạo chữ ký số** (`tr. 35`), thông điệp gốc trước hết đi qua **hàm băm** (SHA, MD5) để rút gọn thành một giá trị đại diện kích thước nhỏ (slide dịch nhầm thành *"thông báo sau khi luật hóa"* — bản gốc là *message digest*), sau đó dùng **Private Key của người ký** mã hóa bất đối xứng (như RSA) lên giá trị băm đó để ra **chữ ký số**, rồi gắn kèm chữ ký vào văn bản gốc tạo thành tài liệu đã ký (*Signed Document*).

> **Lưu ý 2 tầng — 4 điểm kỹ thuật dễ bẫy trong Mục 6.3 (`tr. 28–35`):**
> 1. **Hàm băm không phải "mã hóa":** Slide (`tr. 29`) liệt kê hàm băm trong *"3 phương pháp chính cho việc mã hóa và giải mã"*, nhưng bản chất chuẩn thì hàm băm **không có khóa và không giải mã được** (`tr. 34` cũng nêu rõ tính một chiều). Nó thuộc nhóm nguyên thủy mật mã phục vụ toàn vẹn, không phải thuật toán mã hóa dữ liệu.
> 2. **Diffie-Hellman không dùng để mã hóa dữ liệu:** Slide (`tr. 28`) xếp *Diffie-Hellman* (viết nhầm *"Diffle-Hellman"*) cùng RSA là *"thuật toán mã hóa công khai"*. Chuẩn mật mã học: Diffie-Hellman là giao thức **trao đổi khóa công khai** (tạo ra khóa phiên đối xứng chung qua kênh mở), không trực tiếp mã hóa bản tin như RSA.
> 3. **Khóa Private thuộc về ai (`tr. 28` vs `tr. 33`):** `tr. 28` ghi Public để mã hóa, Private để giải mã; nhưng `tr. 33` lại viết *"Khóa private chỉ được biết đến bởi người gửi"* và *"Khóa public được dùng bởi nhóm người đáng tin cậy"*. Bản chất chuẩn:
>    - Khi **mã hóa bảo mật**: mã hóa bằng **Public Key của người nhận**, giải mã bằng **Private Key của người nhận**.
>    - Khi **ký số** (`tr. 35`): ký bằng **Private Key của người gửi**, kiểm tra bằng **Public Key của người gửi**.
>    - Khóa công khai có thể công bố rộng rãi cho mọi người, không chỉ riêng một nhóm nhỏ.
> 4. **Thông số khóa & kích thước chữ ký:** `tr. 31` ghi Triple DES dùng khóa `168 bit` (ứng với biến thể 3 khóa độc lập `3 × 56`, độ an toàn thực tế ~`112 bit` do tấn công *meet-in-the-middle*), trong khi `tr. 121` chính slide này mô tả Triple-DES dùng **2 khóa 56 bit** (`112 bit`). Ngoài ra `tr. 35` ghi `(Typically 128 bits)` là độ dài **mã băm MD5**, không phải độ dài chữ ký RSA (chữ ký RSA dài bằng kích thước modulus, ví dụ `1024–2048 bit`).

Song song với mã hóa là nhóm phương pháp **xác thực quyền** (`tr. 36–37`) nhằm xác minh tư cách và quyền hạn của thành viên tham gia truyền thông, trải dài từ mức cơ bản đến hạ tầng khóa công khai: **Password**; **Kerberos** (mã hóa & xác thực trong Active Directory của Windows); **SRP** (*Secure Remote Password* — xác thực truy cập từ xa); **Hardware Token**; **SSL/TLS Certificate Based Client Authentication** (cho VPN, Web); các chuẩn chứng thư/khóa công khai **X.509**, **PGP**, **SPKI**, **XKMS** và **XML Digital Signature**.

```mermaid
flowchart TB
    subgraph SYM["1. Mã hóa đối xứng (1 khóa bí mật)"]
        S1["Bản rõ x"] --> S2["Mã hóa bằng K"]
        S2 -->|"Bản mã y"| S3["Giải mã bằng cùng K"]
        S3 --> S4["Bản rõ x"]
    end
    subgraph ASYM["2. Mã hóa bất đối xứng (Cặp Public / Private)"]
        A1["Bảo mật: Bản rõ x"] --> A2["Mã hóa: Public Key người nhận"]
        A2 --> A3["Giải mã: Private Key người nhận"]
        A4["Ký số: Thông điệp m"] --> A5["Băm: SHA / MD5"]
        A5 --> A6["Mã hóa băm: Private Key người gửi"]
        A6 --> A7["Chữ ký số gắn kèm m"]
    end
    subgraph HASH["3. Hàm băm một chiều (Không khóa)"]
        H1["Thông điệp m (độ dài bất kỳ)"] --> H2["Hàm băm H(m)"]
        H2 --> H3["Chuỗi băm h (độ dài cố định, không giải ngược)"]
    end
```

---

### Mục 6.4 — Tiêu chuẩn đánh giá, Nguyên lý Kerckhoffs & Các kiểu tấn công (`tr. 38–43`)

Một hệ mật mã được đánh giá qua **3 tiêu chí chính** (`tr. 38–39`):
1. **Độ an toàn (tiêu chí đầu tiên):** Chỉ dựa vào sự bí mật của khóa trong khi thuật toán công khai; bản mã `C` không để lộ đặc điểm bất thường gây nghi ngờ. Trên thực tế, một thuật toán được coi là **tạm thời an toàn** tại một thời điểm nếu thỏa mãn các ngưỡng thực dụng: **chi phí phá mã** lớn hơn giá trị thông tin cần bảo vệ, **thời gian phá mã** quá lâu (vượt quá vòng đời hữu ích của dữ liệu), hoặc **lượng dữ liệu cần thu thập** để phá mã quá lớn so với lượng dữ liệu được mã hóa.
2. **Tốc độ mã hóa và giải mã:** Xử lý càng nhanh càng tốt để đáp ứng truyền thông thực tế.
3. **Phân phối khóa:** Khóa bí mật (đối xứng) tốn chi phí phân phối và bảo vệ cao hơn so với hệ mật khóa công khai — yếu tố quyết định khi chọn hệ mật.

Triết lý cốt lõi của mật mã học hiện đại được đúc kết trong **Nguyên lý Kerckhoffs (1835–1903)** (`tr. 40–41`): toàn bộ cơ chế mã hóa và giải mã — ngoại trừ khóa — đều phải được coi là công khai, kẻ địch đều biết rõ. Do đó, độ an toàn của hệ mật không nằm ở việc giấu thuật toán hay làm thuật toán rối rắm một cách bí mật, mà nằm ở **khóa bí mật**.

> **Lưu ý 2 tầng — Tên và diễn đạt Nguyên lý Kerckhoffs (`tr. 41`):**
> - **Slide ghi gì:** Ghi là **"luật Kirchoff (1835–1903)"** và nêu ý nghĩa: *"sự an toàn của các hệ mã mật không phải dựa vào sự phức tạp của thuật toán mã hóa sử dụng"*.
> - **Bản chất chuẩn:** Tác giả đúng là nhà mật mã học **Auguste Kerckhoffs** (1835–1903) — không phải *Kirchhoff* trong định luật mạch điện. Ý nghĩa cốt lõi của nguyên lý là **không dựa vào việc giữ bí mật thuật toán** (*security through obscurity*), mà dựa hoàn toàn vào **tính bí mật của khóa** (thuật toán công khai sẽ được cộng đồng kiểm chứng lỗ hổng kỹ hơn nhiều).

Dựa trên lượng thông tin mà kẻ nghe trộm Eve (`E`) nắm được từ kênh truyền không an toàn (`tr. 40, 42`), slide chia **3 kiểu tấn công thám mã** tăng dần theo lợi thế của kẻ tấn công:

#### Bảng 4: So sánh các kiểu tấn công thám mã theo quyền hạn của kẻ tấn công (`tr. 42`)

| Kiểu tấn công | Kẻ tấn công Eve (`E`) biết / làm được gì? | Ví dụ tình huống thực tế | Mức độ nguy hiểm / Khó phá |
|---|---|---|---|
| **Ciphertext-only attack (COA)** *(Chỉ biết bản mã)* | Chỉ chặn thu được các bản mã `Y` trên kênh truyền. | Kẻ nghe lén bắt gói tin đã mã hóa trên mạng Wi-Fi mà không biết nội dung gốc. | Kẻ địch có **ít thông tin nhất** → khó phá nhất; hệ mật để lọt COA bị coi là quá yếu. |
| **Known-plaintext attack (KPA)** *(Biết bản rõ)* | Biết trước một số cặp `(X, Y)` (bản rõ và bản mã tương ứng). | Biết các file mã hóa luôn mở đầu bằng phần tiêu đề cố định như `PDF-1.7` hoặc `From:`. | Kẻ địch có lợi thế trung bình; dùng cặp `(X, Y)` để dò tìm khóa `K`. |
| **Chosen-plaintext attack (CPA)** *(Chọn bản rõ)* | Tự soạn bản rõ `X` bất kỳ và ép hệ thống trả về bản mã `Y` (*cryptogram*) tương ứng. | Kẻ địch gửi email chứa chuỗi văn bản mình tự chọn để hệ thống mã hóa tự động chuyển tiếp, rồi thu bản mã ra. | Kẻ địch **chủ động nhất** trong 3 kiểu của slide → dễ khai thác điểm yếu thuật toán nhất. |

*(Mở rộng chuẩn mật mã học: còn mức thứ 4 mạnh hơn là **Chosen-ciphertext attack – CCA**, khi kẻ địch tự chọn bản mã `Y` và nhận được bản rõ giải mã tương ứng.)*

Cuối Chương 1 (`tr. 43`), slide điểm qua **5 ứng dụng phổ biến của mã hóa** trong thực tế: bảo mật thư điện tử (*Securing Email*), hệ thống xác thực (*Authentication System*), thương mại điện tử an toàn (*Secure E-commerce*), mạng riêng ảo (*VPN*) và mã hóa mạng không dây (*Wireless Encryption*).

---

### Mục 6.5 — Số học Modulo, `gcd` & Số nghịch đảo (`tr. 45–50, 71–72`)

Các hệ mật mã không dùng số thực vô hạn mà **"cuộn tròn"** mọi phép tính vào một tập hữu hạn `Z_N = {0, 1, ..., N-1}` gọi là **số học modulo** (giống mặt đồng hồ 12 giờ: 14 giờ quay vòng về 2 giờ, tức `14 mod 12 = 2`). Trên "mặt đồng hồ" này, `0` là phần tử trung hòa phép cộng và `1` là phần tử đơn vị phép nhân (`tr. 48–49`). Khi gặp **số âm** (ví dụ `-42 mod 9`), chỉ cần cộng thêm bội của `9` cho đến khi kết quả dương: `-42 ≡ -6 ≡ -6 + 9 = 3 (mod 9)` (`tr. 46`).

> **Lưu ý 2 tầng — Cách diễn đạt phần dư (`tr. 45`):**
> - **Slide ghi gì:** *"Nếu a và b dương và a nhỏ hơn n, chúng ta có thể gọi a là phần dư của b khi chia cho n."*
> - **Bản chất chuẩn:** Hai chữ `a` và `b` trong câu giải thích bị ghi hơi ngược so với thói quen viết $a \equiv b \pmod{n}$. Hiểu chuẩn: khi $0 \le b < n$ thì **`b`** mới là phần dư (thặng dư) của **`a`** khi chia cho `n` (ví dụ `42 ≡ 6 (mod 9)` thì `6` là phần dư).

#### Hiểu nhanh `gcd` & Số nghịch đảo
- **`gcd`** (*Greatest Common Divisor*) là **Ước số chung lớn nhất (ƯCLN)** của hai số (`tr. 50`):
  - Ví dụ: `gcd(6, 9) = 3` (cả 6 và 9 đều chia hết cho 3).
  - Ví dụ: `gcd(5, 26) = 1` (5 và 26 không cùng chia hết cho số nào ngoài 1 → gọi là **nguyên tố cùng nhau**).
- **Tại sao mật mã hay bắt buộc `gcd(a, 26) = 1`?** Nếu `gcd` khác `1` (ví dụ chọn `a = 2`, có chung ước `2` với `26`), thử mã hóa bằng công thức `y = 2x mod 26`: chữ `A (0)` ra `0 (A)`, nhưng chữ `N (13)` cũng ra `26 mod 26 = 0 (A)`! Hai chữ khác nhau bị đụng hàng thành một → người nhận thấy chữ `A` sẽ bó tay không giải ngược được.
- **Số nghịch đảo `a⁻¹` & Euclide mở rộng:** Trên "mặt đồng hồ" không có phép chia phân số; khi mã hóa bằng phép nhân với `a`, muốn giải ngược lại ta phải nhân với **số nghịch đảo `a⁻¹`** sao cho `(a × a⁻¹) mod N = 1` (`tr. 50`). Nghịch đảo duy nhất chỉ tồn tại khi **`gcd(a, N) = 1`**. **Thuật toán Euclide mở rộng** (`tr. 71–72`) được dùng để vừa kiểm tra `gcd(a, N) = 1`, vừa tính nhanh ra số nghịch đảo `a⁻¹` khi `N` lớn.
- **Ví dụ thực tế:** Bảng chữ cái tiếng Anh 26 chữ (`A = 0, ..., Z = 25`) chính là "mặt đồng hồ 26 số" (`Z_26`). Nếu mã hóa bằng cách nhân vị trí chữ với `5`, máy giải mã dùng Euclide mở rộng tìm ra số nghịch đảo của `5` trên `Z_26` là **`21`** (vì `5 × 21 = 105 = 4×26 + 1`, dư đúng `1`) để quay ngược về chữ gốc.

---

### Mục 6.6 — Nhóm mã thay thế đơn bảng: Shift (Caesar), Substitution & Affine (`tr. 51–70`)

Cả 3 kỹ thuật này có chung một đặc trưng: **mỗi chữ bản rõ luôn bị đổi sang đúng một chữ bản mã cố định** từ đầu đến cuối văn bản. Về phạm vi, chúng lồng vào nhau theo đúng chuỗi: **Shift ⊂ Affine ⊂ Substitution** (`tr. 64`).

#### 1. Mã dịch vòng — Shift Cipher (`tr. 51–55`)
Xoay đều toàn bộ bảng chữ cái tiến thêm `k` vị trí (giải mã thì lùi `k` vị trí). Trường hợp **`k = 3`** chính là **mã Caesar**. Điểm yếu chí mạng là chỉ có **26 chìa khóa** (`Z_26`), nên kẻ tấn công chỉ cần thử từng khóa một (vét cạn), trung bình **13 lần thử** là đọc được toàn bộ nội dung (`tr. 53`).
- **Ví dụ thực tế:** Thời La Mã, Julius Caesar gửi lệnh hành quân bằng cách dịch mỗi chữ tiến 3 nấc (`A → D`, `B → E`). Trên slide (`tr. 55`), với khóa `k = 17`, mệnh lệnh **`ATTACK`** xoay từng chữ tiến 17 nấc trở thành **`RKKRTB`**; người nhận xoay lùi 17 nấc là khôi phục nguyên vẹn `ATTACK`. *(Lưu ý: `tr. 54–55` có lỗi đánh máy nhỏ ghi `d_k(x)` thay vì `d_k(y)` và ghi nhầm `ATTACK` là "bản mã".)*

#### 2. Mã thay thế tổng quát — Substitution Cipher (`tr. 56–63`)
Khác với Shift phải đẩy **cả bảng đều nhau** (đẩy `A → D` thì `B` buộc phải `→ E`, `C → F`...), **Substitution** cho phép bạn **tự tráo lộn xộn** bảng chữ cái thành một "bảng quy đổi riêng" không theo quy luật cộng đều nào (`tr. 61`), ví dụ: `E → Q`, `T → M`, `H → Z`, `A → K`, ... Số lượng bảng hoán vị bùng nổ lên **`26! = 26 × 25 × ... × 1 ≈ 4 × 10²⁶`**, khiến cách thử từng khóa một (*vét cạn*) máy tính chạy hàng tỷ năm cũng không xong (`tr. 58, 62`).

Tuy nhiên nó vẫn bị phá nhanh bằng **phân tích tần suất** vì xuyên suốt cả bức thư, **1 chữ gốc luôn đổi thành đúng 1 chữ mã cố định**: trong tiếng Anh, chữ `E` xuất hiện nhiều nhất và cụm 3 chữ `THE` lặp lại dày đặc (`tr. 59–63`). Khi mã hóa một đoạn văn dài bằng bảng trên, chữ **`Q`** sẽ xuất hiện dày đặc nhất bản mã và cụm **`MZQ`** cứ lặp đi lặp lại khắp nơi — kẻ thám mã chẳng cần thử `26!` khóa, chỉ cần đếm số lần xuất hiện là đoán ngay `Q = E`, `MZQ = THE`, rồi lần lượt đoán ra cả bức thư như giải trò chơi ô chữ (giống kiểu mật thư trong *Hình nhân nhảy múa* của Sherlock Holmes).

> **Lưu ý 2 tầng — Thứ tự tần suất ký tự đơn tiếng Anh (`tr. 63`):**
> - **Slide ghi gì:** Ký tự đơn `E > T > R > N > I > O > A > S` (nhóm 2 ký tự `TH > HE > IN > ER > RE > ON > AN > EN`, nhóm 3 ký tự `THE > AND > TIO > ATI > FOR > THA > TER > RES`).
> - **Bản chất chuẩn:** Thống kê tiếng Anh chuẩn phổ biến là `E > T > A > O > I > N > S > H > R`. Điểm cốt lõi chung là `E` và `T` luôn đứng đầu bảng.

#### 3. Mã tuyến tính — Affine Cipher (`tr. 64–70`)
Mở rộng mã dịch vòng bằng **cặp khóa `(a, b)`** — vừa nhân hệ số `a` vừa dịch thêm `b` (`(ax + b) mod 26`; khi `a = 1` quay về Shift). Để không bị tình trạng hai chữ khác nhau mã ra trùng một chữ (phải là **song ánh** mới giải mã được), bắt buộc **`gcd(a, 26) = 1`**. Trên bảng 26 chữ chỉ có `12` giá trị `a` hợp lệ (`φ(26) = 12`), nên tổng số khóa là **`26 × 12 = 312`** (`tr. 70`) — vẫn quá nhỏ nên dễ bị cả vét cạn lẫn phân tích tần suất.
- **Ví dụ hoạt động (`tr. 68`):** Chọn cặp khóa hợp lệ `(a = 5, b = 3)` (vì `gcd(5, 26) = 1`). Khi mã hóa chữ `N` (vị trí `13`), máy tính `5×13 + 3 = 68`, quay vòng đồng hồ 26 chữ ra `16` là chữ `Q`. Đầu nhận dùng nghịch đảo của `5` là `21` để tính ngược `21 × (16 - 3) mod 26 = 13` → ra lại chữ `N`.

---

### Mục 6.7 — Mã đa bảng Vigenère & Mã khối tuyến tính Hill (`tr. 73–81`)

#### 1. Mã đa bảng Vigenère (`tr. 73–75`)
Do Blaise de Vigenère đặt tên từ thế kỷ 16, dùng một **từ khóa dài `m` chữ** lặp lại theo chu kỳ để dịch mỗi vị trí bằng một độ lệch khác nhau (thực chất là chạy luân phiên `m` mã Shift). Không gian khóa tăng theo hàm mũ **`nᵐ`** (với `m = 5` đã có `26⁵ ≈ 1,1 × 10⁷` khóa). Ưu điểm lớn nhất: **cùng một chữ gốc ở các vị trí khác nhau sẽ ra những chữ mã khác nhau**, làm phẳng tần suất ký tự đơn nên đánh bại cách phân tích tần suất đơn giản.

- **Ví dụ ngắn minh họa (`HELLO` + từ khóa `KEY`, `m = 3`, quy đổi `A=0, ..., Z=25`):**

| Vị trí | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|
| **Bản rõ** | `H` (7) | `E` (4) | `L` (11) | `L` (11) | `O` (14) |
| **Từ khóa `KEY` lặp lại** | `K` (+10) | `E` (+4) | `Y` (+24) | `K` (+10) | `E` (+4) |
| **Cộng mod 26 → Bản mã** | `17` = **`R`** | `8` = **`I`** | `35 mod 26 = 9` = **`J`** | `21` = **`V`** | `18` = **`S`** |

Hai chữ **`L`** giống hệt nhau trong `HELLO` nhưng chữ đầu thành **`J`**, chữ sau thành **`V`** nên việc đếm tần suất trên cả chuỗi mã `RIJVS` bị nhiễu hoàn toàn. (Trong ví dụ trên slide `tr. 75`, từ khóa 6 chữ `CIPHER` mã hóa `thiscryptosystemisnotsecure` thành `vpxzgiaxivwoubttmjpwizitwzt`.)

- **Tại sao *"Lộ độ dài `m` sẽ quy về `m` bài toán Shift"*?** Nếu kẻ tấn công đoán ra từ khóa dài **`m = 3`** (tức cứ cách 3 chữ lại dùng chung một chữ khóa), họ chỉ việc **nhặt tách bức thư mã thành 3 nhóm riêng**:
  - **Nhóm 1** (chữ ở vị trí `1, 4, 7, 10...`): tất cả đều bị dịch đúng `+10` (chữ `K`) → hệt như **1 bài toán Shift Cipher đơn lẻ**.
  - **Nhóm 2** (chữ ở vị trí `2, 5, 8, 11...`): tất cả đều bị dịch `+4` (chữ `E`) → **bài toán Shift thứ 2**.
  - **Nhóm 3** (chữ ở vị trí `3, 6, 9, 12...`): tất cả đều bị dịch `+24` (chữ `Y`) → **bài toán Shift thứ 3**.
  Mỗi nhóm chỉ có đúng 26 kiểu dịch nên phá từng nhóm là lộ ngay 3 chữ khóa `K`, `E`, `Y`.

#### 2. Mã khối tuyến tính Hill (`tr. 76–81`)
Do Lester S. Hill đề xuất năm 1929. Thay vì đổi từng chữ rời rạc, Hill **cắt bản rõ thành từng khối `m` chữ** rồi trộn chúng với nhau bằng một **ma trận khóa vuông `m × m`** (bắt buộc khả nghịch trên `Z_n`, tức **`gcd(det(K), n) = 1`**).

- **Ví dụ thực tế (`tr. 78–81`):** Với bảng khóa 2×2 `K = [[3, 3], [2, 5]]` (cột 1 là `(3, 2)`, cột 2 là `(3, 5)`), từ **`HELP`** được cắt thành 2 cặp **`HE`** và **`LP`**:
  - Lấy cặp **`HE`** (`H = 7, E = 4`): chữ mã thứ nhất = `(7 × 3 + 4 × 2) = 29 ≡ 3` → **`D`**; chữ mã thứ hai = `(7 × 3 + 4 × 5) = 41 ≡ 15` → **`P`**. Vậy **`HE → DP`** (tương tự **`LP → LE`**, tạo bản mã **`DPLE`**). Đầu nhận dùng ma trận nghịch đảo `K⁻¹` tách ngược `DP → HE`, `LE → LP`.
  - Nếu bạn đổi nhẹ `HE` thành `HF` (chỉ đổi 1 chữ `E → F`), **cả 2 chữ mã** đều biến đổi (`DP → FU`), nên đếm tần suất từng chữ đơn không còn tác dụng.
- **Tại sao *"Tuyến tính nên dễ bị phá bằng KPA"*?**
  - **`KPA`** (*Known-Plaintext Attack*, Mục 6.4): kẻ tấn công biết sẵn một vài cặp **bản rõ – bản mã** (ví dụ biết `"HELP"` tương ứng `"DPLE"`).
  - **"Tuyến tính"** nghĩa là công thức tạo bản mã chỉ dùng phép **nhân với hệ số rồi cộng** (y hệt **hệ phương trình bậc nhất**). Vì khóa 2×2 chỉ có 4 số bí mật `(k₁₁, k₁₂, k₂₁, k₂₂)`, biết `HE (7, 4) → DP (3, 15)` và `LP (11, 15) → LE (11, 4)` là đặt ẩn giải hệ `7·k₁₁ + 4·k₂₁ ≡ 3 (mod 26)` và `11·k₁₁ + 15·k₂₁ ≡ 11 (mod 26)` → ra ngay `k₁₁ = 3, k₂₁ = 2` (tương tự `k₁₂ = 3, k₂₂ = 5`). Chỉ cần lộ `m` cặp độc lập là **giải hệ phương trình lấy sạch khóa `K`**.

> **Lưu ý 2 tầng — Lỗi in số trên slide (`tr. 81`):**
> - **Slide ghi gì:** Kết quả giải mã `"DP"` in là `(3, 15) = "HE"`.
> - **Bản chất chuẩn:** `(3, 15)` là bản mã `"DP"`, còn phép nhân đúng với `K⁻¹` trả về **`(7, 4) = "HE"`**.

#### Bảng 5: So sánh nhanh 5 hệ mã cổ điển trên bảng chữ cái `Z_26` (`tr. 51–81`)

| Hệ mã | Đặc trưng hoạt động | Điều kiện khóa | Không gian khóa `\|K\|` | Điểm yếu chí mạng |
|---|---|---|---|---|
| **Shift (Caesar `k=3`)** | Xoay đều cả bảng chữ tiến `k` bước | `k ∈ {0..25}` | **`26`** | Vét cạn cực nhanh (~13 lần thử). |
| **Substitution** | Tráo tự do từng chữ theo bảng hoán vị | Hoán vị 26 chữ | **`26! ≈ 4 × 10²⁶`** | Dễ gãy trước **phân tích tần suất**. |
| **Affine** | Nhân `a` rồi dịch `b` trên từng chữ | **`gcd(a, 26) = 1`** | **`26 × 12 = 312`** | Khóa nhỏ + dễ bị phân tích tần suất. |
| **Vigenère** | Dịch vòng luân phiên theo từ khóa dài `m` | Từ khóa dài `m` | **`26ᵐ`** | Lộ độ dài `m` sẽ quy về `m` bài toán Shift. |
| **Hill** | Gom khối `m` chữ, trộn bằng ma trận `m × m` | **`gcd(det(K), 26) = 1`** | Tập ma trận khả nghịch | Tuyến tính nên dễ bị phá bằng **KPA**. |

```mermaid
flowchart TB
    SUB["Substitution Cipher (|K| = 26! ≈ 4×10²⁶) — Yếu: Phân tích tần suất"]
    AFF["Affine Cipher: (ax+b) mod 26, gcd(a,26)=1 (|K| = 312)"]
    SHF["Shift / Caesar (k=3): (x+k) mod 26 (|K| = 26) — Yếu: Vét cạn ~13 lần"]
    VIG["Vigenère (đa bảng chu kỳ m, |K| = 26ᵐ) — Yếu: Lộ m quy về m bài Shift"]
    HIL["Hill (khối tuyến tính m×m, gcd(det,26)=1) — Yếu: KPA giải hệ phương trình"]
    SHF -->|"Là trường hợp riêng (a = 1)"| AFF
    AFF -->|"Là trường hợp riêng tuyến tính"| SUB
    SHF -.->|"Xoay vòng m khóa để làm phẳng tần suất"| VIG
    SUB -.->|"Trộn khối m chữ để giấu tần suất đơn"| HIL
```

---

### Mục 6.8 — Mã dòng (Stream Cipher), One-Time Pad (OTP), Confusion / Diffusion & 2 mức độ an toàn (`tr. 82–93`)

#### 1. Mã dòng — Stream Cipher (`tr. 82–86`)
Khác với **mã khối** (như Hill, DES) giống **xe tải chở hàng** — phải đợi gom đủ một thùng dữ liệu rồi mới khóa lại gửi đi — **mã dòng** giống **băng chuyền**: dữ liệu chảy tới bit nào (`0` hay `1`), máy **mã hóa ngay bit đó tức thì** (nên rất hợp cho gọi thoại, livestream, Wi-Fi). Từ mật khẩu gốc `K`, một bộ sinh khóa (`F`) nhả ra liên tục từng bit khóa (`L`) chạy song song với dữ liệu (so với bộ 5 `(P, C, K, E, D)`, mã dòng mở rộng thành **bộ 7 `(P, C, K, L, F, E, D)`**).

Trên dữ liệu nhị phân, **phép XOR** (cộng mod 2) giống hệt **công tắc đèn** (2 bit **giống nhau → `0`**, **khác nhau → `1`**): bấm 1 lần thì đảo (mã hóa), bấm thêm lần nữa với đúng dòng khóa đó sẽ bật về trạng thái cũ (giải mã). Ví dụ chữ **`'A'`** (`65 = 1000001₂`) XOR với dòng khóa `0101101` (`tr. 86`):

```text
Mã hóa:                                Giải mã:
Bản rõ 'A' :  1 0 0 0 0 0 1            Bản mã 'l' :  1 1 0 1 1 0 0
Dòng khóa  :  0 1 0 1 1 0 1            Dòng khóa  :  0 1 0 1 1 0 1
--------------------------- (XOR)      --------------------------- (XOR)
Bản mã 'l' :  1 1 0 1 1 0 0            Bản rõ 'A' :  1 0 0 0 0 0 1  → đúng chữ 'A'!
```

#### 2. One-Time Pad — OTP / Vernam Cipher (`tr. 87–89`)
Là mã dòng XOR ở trạng thái lý tưởng nhất, được mệnh danh là **"chén thánh" của ngành mã hóa** — thuật toán **duy nhất** chứng minh được về lý thuyết là **an toàn không điều kiện**. Để đạt mức này, OTP bắt buộc thỏa **đồng thời 3 điều kiện vàng** (`tr. 87`):
1. **Khóa dài đúng bằng văn bản cần mã hóa (`|P| = |C| = |K|`)**: Ở mã thường, khóa rất ngắn nên phải lặp lại hoặc giãn ra; ở OTP, nếu văn bản dài **4 chữ** (hoặc **10 GB**) thì khóa cũng phải dài **đúng 4 chữ** (hoặc **10 GB**) ngẫu nhiên hoàn toàn, mỗi ký tự/bit có 1 khóa riêng. Ký hiệu `|P| = |C| = |K|` nghĩa là số lượng khóa có thể chọn bằng đúng số lượng bản rõ có thể có. Khi kẻ địch bắt được bản mã 4 chữ `XQZM` và vét cạn mọi khóa, khóa này giải ra `"LOVE"`, khóa khác ra `"HATE"`, `"BANK"`, `"KILL"`... mọi từ có nghĩa dài 4 chữ đều hợp lý ngang nhau nên không có manh mối nào phân biệt tin thật.
2. **Khóa chỉ dùng đúng 1 lần duy nhất** (dùng lại cho 2 bản tin sẽ lộ ngay quan hệ giữa hai bản rõ).
3. **Khóa là số ngẫu nhiên thực**, sinh từ thiết bị **TRNG** (*True Random Number Generator* dựa vào nguồn vật lý như phân rã hạt nhân, bức xạ nền vũ trụ). Nếu thay bằng bộ giả ngẫu nhiên **PRNG**, mức độ an toàn tụt xuống gần bằng không hoặc cùng lắm chỉ ngang mã dòng thường như **RC4** (`tr. 89`).

**OTP trong thực tế ngày nay:**
- **Không ứng dụng rộng rãi đại trà:** Vì file **10 GB** đòi hỏi khóa ngẫu nhiên thật nặng đúng **10 GB** chuyển giao an toàn trước rồi hủy ngay (`tr. 89`, slide cũng kết luận *"không khả thi"*). Ngày nay OTP gần như chỉ dùng làm chuẩn mực lý thuyết hoặc trong vài kênh tối mật quân sự/ngoại giao đặc biệt (đường dây nóng Moscow – Washington thời Chiến tranh Lạnh, hoặc kết hợp thử nghiệm với phân phối khóa lượng tử QKD cho tin cực ngắn).
- **Tránh nhầm với "OTP ngân hàng":** **`One-Time Pad`** (Bài 4) là thuật toán **mã hóa dữ liệu**; còn **`One-Time Password`** (SMS / Google Authenticator, 6 số hết hạn sau 30–60 giây) là **mật khẩu dùng một lần để xác thực đăng nhập (2FA)**, không dùng để mã hóa file.
- **Cách thời nay mã hóa file 10 GB cho gọn nhẹ:** Chấp nhận hạ một bậc xuống **an toàn tính toán** để đổi lấy tính thực tế — **mã dòng hiện đại** (*ChaCha20, AES-CTR/GCM*) chỉ cần **1 khóa ngắn 128 hoặc 256 bit** + số *Nonce* không lặp lại rồi tự "giãn nở" thành dòng bit giả ngẫu nhiên dài đúng 10 GB để XOR với file; kết hợp **mã hóa lai (*Hybrid Encryption*)** trong HTTPS/VPN (dùng RSA/Diffie-Hellman trao đổi khóa ngắn, sau đó dùng khóa ngắn chạy AES/ChaCha20).

#### 3. Hai nguyên lý thiết kế của Shannon: Confusion & Diffusion (`tr. 90–92`)
Mọi hệ mật hiện đại (như DES, AES) đều kết hợp chặt chẽ hai kỹ thuật:
- **Confusion** *(slide dịch: "kỹ thuật lộn xộn")* — gắn với **Thay thế**: Che giấu dấu vết liên hệ giữa bản mã và khóa (giống pha trộn đổi chất để nhìn thành phẩm không đoán được công thức).
- **Diffusion** *(slide dịch: "kỹ thuật rườm rà")* — gắn với **Hoán vị / đổi chỗ**: Lan tỏa sự thay đổi của từng ký tự bản rõ ra khắp bản mã (giống nhỏ 1 giọt mực rồi khuấy đều cả chậu nước — chỉ sửa 1 chữ gốc là hàng loạt vị trí bản mã đổi theo).

> **Lưu ý 2 tầng — Dịch thuật ngữ & đối tượng che giấu (`tr. 91–92`):**
> - **Slide ghi gì:** Dịch *Confusion* là **"lộn xộn"** (và gõ nhầm *"mối quan hệ giữa bản rõ và gốc"*) và dịch *Diffusion* là **"rườm rà"**.
> - **Bản chất chuẩn:** **Confusion (Xáo trộn)** làm mờ quan hệ giữa **bản mã và khóa** (qua phép thay thế phi tuyến như `S-box`); **Diffusion (Khuếch tán)** dàn trải cấu trúc thống kê của **bản rõ** ra khắp bản mã (qua phép hoán vị). Đi thi nhớ đúng cặp neo: *Confusion = lộn xộn = thay thế*, *Diffusion = rườm rà = hoán vị*.

#### 4. Hai cấp độ an toàn (`tr. 93`)

#### Bảng 6: Độ an toàn tính toán vs Độ an toàn không điều kiện (`tr. 93`)

| Tiêu chí | Độ an toàn tính toán (*Computational*) | Độ an toàn không điều kiện (*Unconditional*) |
|---|---|---|
| **Hình ảnh dễ hiểu** | Két sắt có mật khẩu quá dài: **phá được về lý thuyết**, nhưng gom siêu máy tính thử hàng tỷ năm cũng không kịp trước khi bí mật hết giá trị. | Két sắt **không chứa manh mối phân biệt thật/giả**: dù thử xong mọi khóa trong 0,0001 giây (như `XQZM` ra cả `"LOVE"` và `"HATE"`) vẫn không biết đâu là tin thật. |
| **Phụ thuộc sức mạnh máy tính** | **Có** — máy tính mạnh lên hoặc có thuật toán phá mới sẽ làm sụp đổ (vd DES 56-bit ngày nay bị phá nhanh). | **Không** — an toàn tuyệt đối kể cả với năng lực tính toán vô hạn. |
| **Ví dụ thực tế** | Các hệ mật dùng hằng ngày: `AES`, `RSA`, `RC4` (và `DES` trước đây). | Duy nhất **One-Time Pad (OTP)** khi đủ cả 3 điều kiện vàng. |

```mermaid
flowchart LR
    subgraph OTP["Mã dòng & One-Time Pad (XOR mod 2)"]
        P["Bản rõ x_i (vd 'A' = 1000001)"] --> XOR1(("XOR ⊕"))
        K["Dòng khóa z_i (OTP: dài=tin, 1 lần, TRNG)"] --> XOR1
        XOR1 --> C["Bản mã y_i ('l' = 1101100)"]
        C --> XOR2(("XOR ⊕"))
        K2["Cùng dòng khóa z_i"] --> XOR2
        XOR2 --> P2["Khôi phục x_i ('A' = 1000001)"]
    end
    subgraph SH["Nguyên lý Shannon cho mã hiện đại"]
        CF["Confusion ('lộn xộn' — Thay thế phi tuyến, vd S-box)"]
        DF["Diffusion ('rườm rà' — Hoán vị / đổi chỗ bit)"]
    end
```

---

### Mục 6.9 — Bối cảnh ra đời, thông số & Ý tưởng "Xào 2 nửa bộ bài" của DES (`tr. 95–102, 118`)

#### 1. Bối cảnh thực tế: Vì sao phải tạo ra DES? (`tr. 95–96`)
Đầu thập niên 1970, các ngân hàng, hãng hàng không và cơ quan chính phủ Mỹ bắt đầu truyền dữ liệu tài chính qua mạng máy tính. Lúc đó xảy ra thế kẹt: các mã cổ điển (Caesar, Vigenère, Hill) đều bị máy tính bẻ khóa quá nhanh, còn One-Time Pad thì bất khả thi ngoài đời (file 10 GB cần chìa khóa 10 GB). Ngày `13/5/1973`, Ủy ban Quốc gia về Tiêu chuẩn của Mỹ (NBS) kêu gọi xây dựng **một chuẩn mã hóa dùng chung toàn quốc** vừa khó bẻ, vừa chạy cực nhanh trực tiếp trên vi mạch phần cứng. **IBM** đã phát triển từ hệ mã **Lucifer** của mình và công bố **DES** (*Data Encryption Standard*) vào năm **`1975`** (`tr. 95`).

#### Bảng 7: Bộ thông số cốt lõi của DES (`tr. 96, 114`)

| Thông số | Giá trị cần nhớ | Ý nghĩa dễ hiểu |
|---|---|---|
| **Loại thuật toán** | **Mã hóa khối đối xứng** | Cắt dữ liệu thành từng "thùng" cố định; mã hóa & giải mã dùng chung 1 khóa. |
| **Kích thước khối vào / ra** | **`64 bit`** | Nhận từng khối `64 bit` (tương đương 8 ký tự), nhả ra bản mã cũng đúng `64 bit`. |
| **Độ dài khóa gốc `K`** | **`64 bit` (`56 bit` thực dùng + `8 bit` kiểm lỗi)** | `8 bit` ở vị trí **`8, 16, 24, ..., 64`** là **bit kiểm tra lẻ (*parity*)** (mỗi byte chứa số lẻ bit `1`) để phát hiện lỗi byte khi truyền/chép khóa; kiểm xong thì **bỏ đi** khi sinh khóa vòng. |
| **Số vòng lặp** | **`16 vòng`** | Trộn dữ liệu lặp đi lặp lại 16 lượt (*kiến trúc Feistel*). |
| **Khóa con mỗi vòng `K_i`** | **`48 bit`** | Sinh ra `K₁..K₁₆` từ `56 bit` khóa thực dùng. |
| **Môi trường thiết kế tối ưu** | **Phần cứng** | Các bảng đảo bit (`IP, P, PC-1, PC-2`) chạy cực nhanh trên vi mạch phần cứng. |

#### 2. Ba giai đoạn hoạt động của DES (`tr. 97–102, 118`)

1. **Bước 1 — Hoán vị khởi tạo `IP` & Tách đôi `L₀ / R₀` (`tr. 99–100`):** Khối `64 bit` bản rõ đi qua bảng đổi chỗ cố định **`IP`** (*Initial Permutation* — không có khóa bí mật, chủ yếu giúp nối dây phần cứng thời 1970s cho gọn), sau đó **cắt đôi** thành nửa Trái (**`L₀`**, 32 bit) và nửa Phải (**`R₀`**, 32 bit).
   - **Cách đọc bảng `IP` — Ví dụ thu nhỏ với 4 ghế ngồi:**
     - Ban đầu 4 người (bản rõ) ngồi theo thứ tự: Ghế `1 = A`, Ghế `2 = B`, Ghế `3 = C`, Ghế `4 = D`.
     - Bảng đổi chỗ `IP` ghi 4 con số: **`[3, 1, 4, 2]`**.
     - Ô đầu tiên ghi số **`3`** nghĩa là **"nhấc người ở ghế số 3 (`C`) đưa lên ngồi ghế số 1"** của chuỗi kết quả sau `IP` (kết quả thành `C, A, D, B`).
   - **Áp vào bảng `IP` 64 bit của DES (`tr. 100`):** Ô đầu tiên ghi **`58`**, ô thứ hai ghi **`50`**, ô thứ ba ghi **`42`**... Nghĩa là máy **nhấc bit thứ 58 của bản rõ đặt vào vị trí số 1 của chuỗi trung gian sau `IP`**. Lưu ý: đây **chưa phải** bản mã cuối cùng — sau khi xếp lại 64 bit xong mới cắt đôi `L₀ / R₀`, chạy **16 vòng trộn** rồi qua `IP⁻¹` thì **lúc đó mới ra bản mã cuối cùng**.
   > **Lưu ý 2 tầng — Chiều đọc bảng `IP` (`tr. 100`):**
   > - **Slide ghi gì:** *"chuyển bit 1 thành bit 58, bit 2 thành bit 50, bit 3 thành bit 42..."*
   > - **Bản chất chuẩn:** Bảng `IP` thực chất **nhấc bit vị trí 58 của bản rõ đưa lên vị trí 1** của chuỗi sau `IP` (còn bit vị trí 1 của bản rõ bị đẩy xuống tận vị trí 40). Ngoài ra cả `IP` lẫn `IP⁻¹` đều không dùng khóa nên không làm tăng độ mật.

2. **Bước 2 — 16 vòng "Xào chéo" (*Feistel*, `tr. 97–98, 101, 118`):** Ở mỗi vòng thứ `i` (`i = 1..16`), nửa phải cũ đi thẳng sang làm nửa trái mới (`L_i = R_{i-1}`), còn nửa phải mới được tạo bằng cách lấy nửa trái cũ **XOR** với kết quả hàm trộn `f` (`R_i = L_{i-1} ⊕ f(R_{i-1}, K_i)`).
   - **Ví dụ thu nhỏ 4-bit giải thích vì sao giải mã không cần làm máy mới** (giả sử ban đầu **Trái = `1010`**, **Phải = `0110`**):
     - **Chiều mã hóa:** Nửa Trái mới = giữ nguyên nửa Phải cũ (**`0110`**). Nửa Phải mới = lấy bản sao nửa Phải cũ (`0110`) + chìa khóa vòng này đưa vào "máy xay `f`" (giả sử ra **`1100`**), rồi lấy nửa Trái cũ (`1010`) **XOR** với **`1100`** → ra **`0110`**.
     - **Chiều gỡ ngược (giải mã):** Khi bên nhận muốn tìm lại Trái cũ (`1010`), họ đã có sẵn Phải cũ (**`0110`**, chính là Trái mới đang nằm ngay đó!). Họ chỉ cần cho `0110` chạy lại qua **đúng "máy xay `f`"** đó → lại ra y hệt **`1100`**, đem XOR ngược với Phải mới (`0110 ⊕ 1100`) → **bật nguyên vẹn về `1010`**!
   - **Ý nghĩa thực tế:** Nhờ phép XOR giống **công tắc đèn** (bấm 1 lần đổi, bấm 2 lần bật về cũ), dù hàm `f` bên trong có phức tạp và không đảo ngược được đi nữa, **khi giải mã DES kỹ sư không phải chế tạo bộ mạch ngược**. Chỉ cần đưa bản mã chạy vào **đúng y hệt bộ máy mã hóa**, nhưng nạp 16 khóa vòng theo **thứ tự ngược từ `K₁₆` về `K₁`** (`K_{17-i}`, `tr. 118`).

3. **Bước 3 — Đổi chỗ cuối `R₁₆ L₁₆` & Hoán vị ngược `IP⁻¹` (`tr. 102`):** Sau vòng 16, máy **đổi chỗ nửa Phải lên trước nửa Trái** (ghép `R₁₆ L₁₆` thay vì `L₁₆ R₁₆` để khớp đối xứng với chiều giải mã), rồi đi qua bảng đảo ngược **`IP⁻¹`** (hủy bước sắp dây `IP` ban đầu) để xuất ra **bản mã `64 bit`**.

```mermaid
flowchart LR
    P["Bản rõ (64 bit)"] --> IP["Hoán vị khởi tạo IP (không khóa)"]
    IP --> SPLIT["Tách đôi: L₀ (32b) | R₀ (32b)"]
    SPLIT --> F16["16 vòng xào chéo Feistel\nLᵢ = Rᵢ₋₁ • Rᵢ = Lᵢ₋₁ ⊕ f(Rᵢ₋₁, Kᵢ)"]
    K["Lịch khóa: Mã hóa K₁ → K₁₆\n(Giải mã nạp ngược K₁₆ → K₁)"] -.-> F16
    F16 --> SWAP["Đổi chỗ cuối: R₁₆ L₁₆"]
    SWAP --> IPINV["Hoán vị ngược IP⁻¹"]
    IPINV --> C["Bản mã (64 bit)"]
```

---

### Mục 6.10 — "Máy xay `f`" (Mở rộng `E`, 8 hộp `S-box`, Hoán vị `P`) & Bộ xoay 16 khóa vòng (`tr. 103–117`)

#### 1. Bốn công đoạn bên trong hàm `f(R_{i-1}, K_i)` (`tr. 103–113`)
Mã Hill chỉ dùng phép nhân và cộng tuyến tính nên kẻ địch lập hệ phương trình là giải sạch khóa. DES khắc phục triệt để bằng cách phối hợp **Thay thế phi tuyến (*Confusion*)** và **Đổi chỗ (*Diffusion*)** trong đúng **4 bước** của hàm `f` (nhận `R_{i-1}` **32 bit** + khóa vòng `K_i` **48 bit** → xuất **32 bit**):

1. **Mở rộng `E` (`32 → 48 bit`, `tr. 104–105`):** Lặp lại 16 bit biên để kéo giãn 32 bit thành `48 bit` vừa khớp chiều dài khóa `K_i`, đồng thời giúp 1 bit đầu vào ảnh hưởng sang 2 hộp S-box liền kề.
2. **XOR với khóa vòng `K_i` & chia 8 mẩu (`tr. 106`):** Tính `E(R_{i-1}) ⊕ K_i` ra `48 bit`, sau đó cắt đều thành **8 mẩu nhỏ, mỗi mẩu `6 bit`** (`B₁..B₈`).
3. **Thay thế phi tuyến qua 8 hộp `S-box` (`48 → 32 bit`, `tr. 106–112`) — linh hồn của DES:** Đây là **bộ phận phi tuyến duy nhất** của toàn thuật toán DES (tạo **Confusion**, chặn đứng cách giải hệ phương trình như mã Hill). Có **8 hộp `S₁..S₈`**, mỗi hộp là bảng **4 hàng (`0..3`) × 16 cột (`0..15`)** nén mỗi mẩu **`6 bit → 4 bit`** (`8 × 4 = 32 bit`).
   - **Quy tắc tra bảng (`tr. 107`):** Với 6 bit `b₁ b₂ b₃ b₄ b₅ b₆`, ghép **2 bit ngoài cùng (`b₁ b₆`)** làm **số hàng** (`0..3`), ghép **4 bit kẹp ở giữa (`b₂ b₃ b₄ b₅`)** làm **số cột** (`0..15`).
   - **Ví dụ từ slide (`tr. 112`):** Mẩu `B₁ = 011000` đi vào hộp `S₁`: 2 bit ngoài `00₂` = **hàng `0`**, 4 bit giữa `1100₂` = **cột `12`** → tra ô `(0, 12)` của `S₁` gặp số **`5`**, đổi sang nhị phân 4 bit là **`0101`**.
4. **Hoán vị `P` (`32 → 32 bit`, `tr. 113`):** Ghép 8 mẩu 4 bit thành `32 bit` rồi đảo lộn vị trí qua bảng cố định `P` để tạo **Diffusion** — đảm bảo bit ra từ một hộp S-box sẽ bắn tản sang nhiều hộp khác ở vòng kế tiếp.

#### 2. Bộ xoay sinh 16 khóa vòng (`tr. 114–118`)
Hoạt động giống **xoay ổ khóa vali số** để mỗi vòng dùng một tổ hợp bit khác nhau:
1. Khóa gốc **`K` (64 bit)** đi qua bảng chọn **`PC-1`**: **bỏ 8 bit kiểm tra lẻ** (vị trí `8, 16, ..., 64`), giữ lại **`56 bit` thực dùng** rồi tách đôi thành **`C₀` (28 bit)** và **`D₀` (28 bit)**.
2. Ở mỗi vòng `i`, **dịch vòng trái** cả hai băng (`LS_i`) để tạo cặp `C_i, D_i`.
3. Rút chọn đúng **`48 bit`** qua bảng nén **`PC-2`** làm khóa vòng **`K_i`**. Khi **giải mã**, dùng đúng 16 khóa đó theo thứ tự ngược `K_{17-i}` (`K₁₆ → K₁`, `tr. 118`).

```mermaid
flowchart TB
    subgraph FUNC["Hàm f(Rᵢ₋₁, Kᵢ) — 32b + 48b → 32b (tr. 103–113)"]
        R["Rᵢ₋₁ (32 bit)"] --> E["Mở rộng E (32 → 48 bit)"]
        E --> X(("XOR ⊕ Kᵢ"))
        X --> B["Chia 8 mẩu 6 bit (B₁..B₈)"]
        B --> S["8 hộp S-box (4×16, 6→4b)\nPhi tuyến duy nhất (Confusion)\nVd: 0[1100]0 → Hàng 0, Cột 12 → 0101"]
        S --> P["Hoán vị P (32 → 32 bit)\nKhuếch tán (Diffusion)"]
        P --> OUT["f(Rᵢ₋₁, Kᵢ) (32 bit)"]
    end
    subgraph KEY["Lịch sinh 16 khóa vòng (tr. 114–117)"]
        K0["Khóa gốc K (64 bit)"] --> PC1["PC-1: bỏ 8 bit parity → 56 bit"]
        PC1 --> CD["Tách C₀ (28b) | D₀ (28b)"]
        CD --> LS["Dịch vòng trái LSᵢ (mỗi vòng)"]
        LS --> PC2["PC-2: nén chọn 48 bit → Kᵢ"]
    end
    PC2 -.->|"Kᵢ (48 bit)"| X
```

---

### Mục 6.11 — 3 đặc điểm nội tại của DES & Bản vá Triple-DES (`tr. 119–121`)

#### Bảng 8: Tóm tắt 3 đặc điểm nội tại của DES & Bản vá Triple-DES (`tr. 119–121`)

| Đặc điểm | Bản chất & Công thức | Hệ quả thực tế |
|---|---|---|
| **1. Tính chất bù** (`tr. 119`) | $E_K(P) = C \iff E_{\overline{K}}(\overline{P}) = \overline{C}$ *(dấu gạch ngang là đảo mọi bit `0 ↔ 1`)*. | Nếu kẻ địch **chọn được bản rõ (CPA)**, công sức vét cạn **giảm 2 lần** (bớt `1 bit`, từ `2⁵⁶` còn `2⁵⁵`). |
| **2. 4 khóa yếu** (*Weak Keys*, `tr. 120`) | Cả 16 khóa vòng giống hệt nhau nên $E_K(E_K(P)) = P$ (`E_K = D_K`). | Mã hóa 2 lần liên tiếp bằng đúng khóa đó lại tự mở về bản rõ gốc; dễ né khi chọn khóa. |
| **3. 6 cặp khóa nửa yếu** (*Semi-Weak Keys*, `tr. 120`) | Chuỗi 16 khóa vòng của `K₁` ngược y hệt `K₂`, nên $E_{K_1}(E_{K_2}(P)) = P$ (`E_{K_1} = D_{K_2}`). | Gồm 12 khóa riêng lẻ; đưa chung với 4 khóa yếu vào danh sách đen (`16` khóa trên `2⁵⁶`). |
| **4. Triple-DES / 3DES** (`tr. 121`) | Chạy 3 trạm **`Mã(K₁) → Giải(K₂) → Mã(K₁)`** (*E – D – E*) trên chip DES sẵn có. | Tăng độ dài khóa mà vẫn **tương thích ngược** với DES đơn khi đặt `K₁ = K₂`. |

#### 1. Tính chất bù (*Complementation*, `tr. 119`) — "Lật ngược `0 ↔ 1` giúp hacker bớt một nửa công sức"
- **"Phần bù / đảo bit" là gì?** Lấy một dãy `0` và `1`, đổi sạch `0 → 1` và `1 → 0`. Ví dụ dãy `1010` có phần bù là `0101`.
- **Quy luật của DES:** Nếu bản rõ **`P`** mã hóa với khóa **`K`** ra bản mã **`C`**, thì khi bạn **lật ngược sạch bit của cả bản rõ (`P̄`) lẫn khóa (`K̄`)**, máy DES chắc chắn sẽ nhả ra đúng **bản mã bị lật ngược (`C̄`)**: $E_K(P) = C \iff E_{\overline{K}}(\overline{P}) = \overline{C}$.
- **Ví dụ thu nhỏ với khóa 2 bit (`00, 01, 10, 11` — trong đó `00 ↔ 11`, `01 ↔ 10`):**
  1. Vì có quyền **chọn bản rõ (CPA)**, hacker lừa hệ thống nạn nhân mã hóa **2 bản tin ngược bit nhau**: `P₁ = 1010` (thu bản mã `C₁`) và `P₂ = 0101` (thu bản mã `C₂`).
  2. Về nhà, hacker chỉ cần thử khóa **`00`** trên `P₁ = 1010`: nếu kết quả khớp `C₁` → trúng khóa thật **`00`**; nếu không khớp, **lật ngược kết quả đó đem so luôn với `C₂`** — nếu khớp → chứng tỏ khóa thật chính là khóa ngược **`11`** mà **không cần chạy máy DES thử khóa `11`**.
  3. Thay vì chạy thử đủ 4 khóa (`00, 01, 10, 11`), hacker chỉ chạy **2 lần** (`00` và `01`) là kiểm tra xong cả 4 khóa! Với DES 56-bit, công sức vét cạn giảm đúng **2 lần** (bớt `1 bit`, từ `2⁵⁶` còn `2⁵⁵`).
- **Bằng cách nào hacker thực hiện CPA ngoài đời?** Trong thực tế, chỉ cần hệ thống **cho phép người ngoài gửi dữ liệu đầu vào, tự động mã hóa bằng khóa bí mật `K` rồi lộ bản mã ra ngoài** là hacker làm được (không cần động vào khóa `K`):
  1. **Gửi 2 email / tin nhắn vào hệ thống chuyển tiếp tự động:** Một công ty có cổng trung gian nhận email bên ngoài, mã hóa bằng khóa `K` rồi chuyển tiếp sang chi nhánh khác. Hacker nghe lén đường mạng giữa hai chi nhánh, tự gửi 2 email chứa `P₁` và `P̄₁` rồi chặn bắt `C₁` và `C₂`.
  2. **Gõ dữ liệu tự chọn vào ô nhập liệu (Web, Cookie, Ghi chú giao dịch):** Máy chủ lấy nội dung người dùng nhập (tên đăng nhập, ghi chú chuyển khoản, tham số API...), mã hóa bằng khóa `K` rồi trả ngược về trình duyệt dưới dạng *cookie / token* hoặc đẩy qua mạng. Hacker tự gửi 2 yêu cầu `P₁` và `P̄₁` rồi đọc luôn `C₁` và `C₂` trả về.
  3. **Cầm trong tay thiết bị phần cứng (Thẻ chip, USB Token, Bộ đàm quân sự):** Khóa `K` đúc cứng trong chip chống đọc. Nếu nhặt được hoặc mượn tạm vài phút, hacker nạp thẳng `P₁` cho chip chạy ra `C₁`, nạp tiếp `P̄₁` chạy ra `C₂` — rồi mang về máy tính dò khóa `K` với công sức giảm một nửa.

#### 2. 4 khóa yếu (*Weak Keys*, `tr. 120`) — "Bấm Mã hóa 2 lần lại tự thành Giải mã!"
- **Bình thường phải thế nào?** Lấy khóa `K` mã hóa tin `"CHUYEN 100TR"` ra chuỗi rối `X`. Nếu lỡ tay lấy chính `K` bấm **Mã hóa** lên `X` lần thứ hai, nó sẽ ra một chuỗi rối mù mới `Y` chứ không thể quay lại `"CHUYEN 100TR"`.
- **Vì sao 4 khóa yếu gây lỗi?** Trong DES, Mã hóa là chạy xuôi `K₁ → K₂ → ... → K₁₆`, Giải mã là chạy ngược `K₁₆ → K₁₅ → ... → K₁`. Với **4 chìa khóa đặc biệt** (ví dụ sau khi bỏ 8 bit kiểm lỗi thì **toàn bộ 56 bit đều là `0`** hoặc **đều là `1`**), xoay dịch trái bao nhiêu vòng vẫn ra y nguyên ⇒ cả **16 khóa vòng giống hệt nhau** (`K₁ = K₂ = ... = K₁₆`), khiến chiều xuôi trùng hệt chiều ngược.
- **Hậu quả:** Nút **Mã hóa** biến thành y hệt nút **Giải mã** (`E_K = D_K`). Lấy khóa yếu mã hóa `"CHUYEN 100TR"` ra `X`, bấm **Mã hóa** lần nữa lên `X` bằng chính khóa đó → nó lại **tự mở ngược** ra `"CHUYEN 100TR"`.

#### 3. 6 cặp khóa nửa yếu (*Semi-Weak Keys*, `tr. 120`) — "Khóa A mã hóa, khóa B bấm Mã hóa lại mở ra!"
- **Cơ chế:** Không phải 1 khóa tự mở chính nó mà là **2 khóa đi thành cặp `(K₁, K₂)`** (DES có đúng **6 cặp = 12 khóa**). Điểm kỳ lạ là 16 khóa vòng sinh ra từ `K₁` bị **đảo ngược thứ tự y hệt** 16 khóa vòng sinh ra từ `K₂` (vòng 1 của `K₁` trùng vòng 16 của `K₂`, vòng 2 trùng vòng 15... đến hết 16 vòng).
- **Hậu quả:** Lấy `K₁` **Mã hóa** `"CHUYEN 100TR"` ra `X`, sau đó lấy `K₂` bấm nút **Mã hóa** lên `X` → vì `K₂` chạy đúng dãy khóa vòng ngược của `K₁`, nó tự động **Giải mã** trả về nguyên văn `"CHUYEN 100TR"` (`E_{K₁} = D_{K₂}`).
- **Cách xử lý ngoài đời:** Trên tổng số `2⁵⁶` (hơn 72 triệu tỷ) khóa, chỉ có vỏn vẹn `4 + 12 = 16` khóa bị hai tật này → phần mềm chỉ cần cho 16 khóa đó vào "danh sách đen" để né ra khi chọn khóa là an toàn.

#### 4. Bản vá Triple-DES (`tr. 121`) — "Vì sao phải chạy `Mã – Giải – Mã` chứ không phải `Mã – Mã – Mã`?"
- **Bối cảnh đời thật:** Sang thập niên 1990, máy tính mạnh lên khiến khóa `56 bit` của DES dễ bị vét cạn. Nhưng các ngân hàng trên toàn thế giới đã gắn sẵn **chip phần cứng DES** trong hàng trăm nghìn cây ATM và máy chủ — vứt bỏ làm lại toàn bộ quá tốn kém.
- **Cách hoạt động 3 trạm với 2 khóa `K₁, K₂` (ví dụ gửi mã `"PIN 8899"`):**
  1. **Trạm 1 — Mã hóa bằng `K₁`:** `"PIN 8899"` biến thành chuỗi rối **`X₁`**.
  2. **Trạm 2 — Giải mã bằng `K₂`:** Vì `K₂` **khác** `K₁` (sai chìa khóa!), việc bấm "Giải mã" bằng `K₂` không hề mở được `X₁` về `"PIN 8899"` mà trái lại **làm dữ liệu rối tung thêm một lớp nữa** thành **`X₂`**.
  3. **Trạm 3 — Mã hóa lần nữa bằng `K₁`:** Trộn khóa thêm lượt 3 ra bản mã cuối cùng **`C`**. *(Đầu nhận muốn giải mã thì đi ngược 3 trạm: Giải `K₁` → Mã `K₂` → Giải `K₁` → ra đúng `"PIN 8899"`.)*
- **Lý do bước giữa là "Giải mã" (`E – D – E`):** Khi máy chủ mới chạy **Triple-DES** cần giao tiếp với **1 cây ATM đời cũ** chỉ biết **1 khóa DES đơn** (`K`), kỹ sư chỉ việc nhập **cùng khóa `K` vào cả hai ô `K₁ = K` và `K₂ = K`**:
  - **Trạm 1:** Mã hóa `"PIN 8899"` bằng `K` → ra `X₁`.
  - **Trạm 2:** **Giải mã** `X₁` bằng đúng `K` → **hủy sạch Trạm 1**, quay về đúng `"PIN 8899"`.
  - **Trạm 3:** Mã hóa `"PIN 8899"` bằng `K` → xuất ra đúng bản mã **DES đơn** mà cây ATM cũ hiểu được!
  - *(Nếu ngày xưa thiết kế `Mã – Mã – Mã` thì đặt `K₁ = K₂` sẽ thành mã hóa 3 lần, không thể tương thích ngược với máy ATM cũ được.)*

> **Lưu ý 2 tầng — Số khóa & độ dài khóa Triple-DES (`tr. 31` vs `tr. 121`):**
> - **Slide ghi gì:** Chương 1 (`tr. 31`) ghi Triple DES dùng khóa **`168 bit`**; cuối Chương 3 (`tr. 121`) mô tả Triple-DES dùng **2 khóa 56 bit (`112 bit`)**.
> - **Bản chất chuẩn:** Cả hai đều là biến thể thật của 3DES: **2-key 3DES (`K₁, K₂, K₁` → `112 bit`)** và **3-key 3DES (`K₁, K₂, K₃` → `168 bit` danh nghĩa, độ an toàn thực tế ~`112 bit` do tấn công *meet-in-the-middle*)**. Hiện nay cả DES lẫn 3DES đều đã ngừng khuyến nghị để chuyển hẳn sang **AES**.

```mermaid
flowchart LR
    subgraph TDES["Triple-DES (E–D–E với 2 khóa K₁, K₂ — tr. 121)"]
        P["'PIN 8899'"] --> E1["Trạm 1: Mã hóa E(K₁)"]
        E1 -->|"X₁"| D2["Trạm 2: Giải mã D(K₂)"]
        D2 -->|"X₂ (rối thêm nếu K₂≠K₁)"| E3["Trạm 3: Mã hóa E(K₁)"]
        E3 --> C["Bản mã C"]
        COMPAT["Nếu K₁ = K₂ = K:\nTrạm 1 & 2 tự hủy ⇒ tương thích máy ATM DES đơn!"] -.-> D2
    end
```

---

### Tiến trình tư duy phân biệt & Bẫy trắc nghiệm toàn bài (Mục 6.1–6.11)

#### Tiến trình tư duy phân biệt nhanh
1. **Phân biệt "chiến lược" vs "mức bảo vệ mạng":** Nguyên lý thiết kế (`Least Privilege`, `Defense in Depth`, `Choke Point`, `Weakest Link`, `Tính toàn cục`, `Tính đa dạng`) khác công cụ triển khai (`Quyền truy nhập`, `Tên/mật khẩu`, `Mã hóa`, `Bảo vệ vật lý`, `Tường lửa`, `Quản trị mạng`). Lớp bảo vệ **trong cùng** ở mức thông tin là **Quyền truy nhập**.
2. **Phân biệt Đối xứng / Bất đối xứng / Hàm băm / Chữ ký số:** Không giải ngược được + dài cố định → **Hàm băm**; giải ngược được bằng 1 khóa chung → **Đối xứng**; bằng cặp Public/Private → **Bất đối xứng**; băm trước rồi mã hóa bằng Private Key người gửi → **Chữ ký số**.
3. **Phân biệt COA / KPA / CPA:** Chỉ có `Y` → **COA**; tình cờ có sẵn cặp `(X, Y)` → **KPA**; tự soạn được `X` để lấy `Y` → **CPA**.
4. **Nhận diện 5 hệ mã cổ điển:** Dịch đều `k` bước → **Shift** (`k=3` Caesar); tráo tự do `26!` → **Substitution**; `ax+b` (`312` khóa, `gcd(a,26)=1`) → **Affine**; từ khóa dài `m` dịch luân phiên (`26ᵐ`) → **Vigenère**; khối `m` chữ nhân ma trận (`gcd(det,26)=1`) → **Hill**.
5. **Kiểm tra OTP chuẩn:** Đủ 3 chốt — khóa dài bằng văn bản (`|P|=|C|=|K|`), chỉ dùng 1 lần, sinh từ **TRNG** (không phải PRNG).
6. **Phân biệt cặp Shannon:** *Confusion* = "lộn xộn" = **thay thế** (`S-box`); *Diffusion* = "rườm rà" = **hoán vị / đổi chỗ** (`IP, P`).
7. **Bộ số vàng & quy tắc DES:** Khối **`64b`** | Khóa **`64b` = `56b` thật + `8b` parity** | **`16` vòng** | Khóa vòng **`48b`** | `8 S-box` (`4×16`, **`6→4b`**: 2 bit ngoài = **hàng**, 4 bit giữa = **cột**) | Giải mã nạp khóa ngược `K₁₆→K₁` | 3DES = **`E–D–E`**.

#### 14 bẫy trắc nghiệm toàn bài cần tránh
1. **Đảo vai trò khóa mã hóa vs ký số (`tr. 28, 33, 35`):** `tr. 33` ghi *"khóa private chỉ biết bởi người gửi"* chỉ đúng cho **ký số**; khi **mã hóa bảo mật** phải dùng **Public Key người nhận** để mã và **Private Key người nhận** để giải.
2. **Hiểu sai Nguyên lý Kerckhoffs / "Kirchoff" (`tr. 41`):** Độ an toàn không nằm ở việc giấu hay làm phức tạp thuật toán, mà nằm ở **tính bí mật của khóa**.
3. **Đánh đồng hàm băm là mã hóa 2 chiều (`tr. 29, 34`):** Hàm băm là **một chiều**, không có khóa và không giải ngược về `m` được.
4. **Nhầm "Quyền truy nhập" và "Đăng ký tên/mật khẩu" (`tr. 15`):** **Quyền truy nhập** là lớp trong cùng ở mức thông tin/tài nguyên; **Tên/mật khẩu** là mức hệ thống.
5. **Nhầm chiều khó–dễ của COA / KPA / CPA (`tr. 42`):** **COA** khó phá nhất cho kẻ địch (ít dữ kiện nhất); **CPA** chủ động và nguy hiểm nhất trong 3 loại trên slide.
6. **Quên điều kiện `gcd(a, 26) = 1` trong Affine (`tr. 65–70`):** Không gian khóa trên `Z_26` là **`26 × 12 = 312`** (chỉ 12 số `a` hợp lệ), không phải `676` hay `650`.
7. **Tưởng `26!` khiến Substitution an toàn (`tr. 58–63`):** Chỉ chống được vét cạn, vẫn gãy nhanh trước **phân tích tần suất**.
8. **Quên cộng bù số âm modulo & nhầm điều kiện khả nghịch Hill (`tr. 46, 77–80`):** `-42 mod 9 = 3` (không dừng ở `-6`); Hill bắt buộc **`gcd(det(K), 26) = 1`** (không chỉ `det(K) ≠ 0`) và rất dễ gãy trước **KPA** do tính tuyến tính.
9. **Đánh đồng OTP dùng PRNG & nhầm "OTP ngân hàng" (`tr. 87–89`):** Thay TRNG bằng PRNG làm OTP rớt xuống gần 0 / ngang RC4; `One-Time Pad` (mã hóa) hoàn toàn khác `One-Time Password` (xác thực 2FA).
10. **Đảo cặp thuật ngữ dịch Shannon (`tr. 90–92`):** **Confusion = "lộn xộn" = thay thế**; **Diffusion = "rườm rà" = hoán vị**.
11. **Nhầm 64 bit khóa gốc DES với 56 bit khóa thực dùng (`tr. 96, 114`):** Không gian khóa là **`2⁵⁶`** vì `8 bit` ở vị trí `8, 16, ..., 64` là bit parity kiểm lỗi.
12. **Lộn hàng và cột khi tra S-box (`tr. 107, 112`):** **2 bit ngoài cùng (`b₁ b₆`) = Hàng** (`0..3`); **4 bit kẹp giữa (`b₂ b₃ b₄ b₅`) = Cột** (`0..15`).
13. **Tưởng giải mã DES phải nghịch đảo S-box & quên tráo `R₁₆ L₁₆` (`tr. 102, 118`):** Giải mã chạy **cùng mạch mã hóa** nhưng đảo khóa **`K₁₆ → K₁`**; cuối vòng 16 phải đổi chỗ `R₁₆` lên trước `L₁₆` rồi mới qua `IP⁻¹`.
14. **Đảo số khóa yếu/nửa yếu & nhầm 3DES là `E–E–E` (`tr. 31, 120–121`):** Có **`4` khóa yếu** và **`6` cặp nửa yếu** (`12` khóa); 3DES chạy **`E – D – E`** để tương thích ngược DES đơn (`tr. 121` dùng 2 khóa `56 bit`, `tr. 31` ghi bản `168 bit`).
