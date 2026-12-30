# Chương 2.3: Phần mềm mã độc (Malware)

[← Mục lục 7 Slide](../on-tap-theo-slide.md)

**Tệp nguồn:** `chuong_2_-_3._phan_mem_ma_doc.pdf` (68 trang PDF; trang 2 là danh sách đề tài bài tập lớn mật mã ghép nhầm nên bỏ qua)
**Trạng thái:** ✅ Đã chốt & đưa lên Web (24 câu trắc nghiệm, ID `3001–3024`)

---

### Mục 3.1 — Khái quát về phần mềm mã độc & Hệ thống phân loại (`tr. 6–10`)

**Malware** (*Malicious software*) hay **mã độc** (*Malicious code*) là tên gọi chung cho các phần mềm được thiết kế, lập trình chủ đích nhằm gây hại cho máy tính hoặc làm gián đoạn môi trường hoạt động mạng (`tr. 6`). Thay vì phải thao tác thủ công từng bước, kẻ tấn công dùng các "trợ thủ" như virus, worm, trojan, backdoor theo chuỗi 4 bước: hacker thiết kế mã độc → gửi đến máy đích → mã độc tự đánh cắp dữ liệu gửi về → hacker khai thác để tấn công sâu hơn vào hệ thống đích (`tr. 8`). Biểu đồ so sánh lịch sử trên `tr. 7` cũng cho thấy các họ mã độc vốn phát triển trong hơn 15 năm trên PC (từ Worm `Morris` 1988, Ransomware `PC Cyborg` 1989, Adware `Zango` 1992, `NTRootkit` 1999 đến Data Stealer `ZeuS` 2000) đã tái diễn dồn dập trên thiết bị di động (Android) chỉ trong chưa đầy 2 năm (`2010–2012`).

> **Lưu ý 2 tầng — "Mã độc thực thi tự chủ" (`tr. 8`):**
> - **Slide ghi gì:** Mã độc là *"tập mã thực thi tự chủ, không đòi hỏi sự can thiệp của hacker"*.
> - **Bản chất chuẩn:** "Tự chủ" ở đây nghĩa là mã độc tự động chạy các lệnh đã lập trình sẵn sau khi xâm nhập, **không** có nghĩa là luôn tự kích hoạt mà không cần người dùng tương tác (Trojan, Email virus vẫn cần người dùng mở tệp), và cũng **không** có nghĩa là tách rời hacker hoàn toàn (RAT Trojan, Botnet vẫn duy trì kênh nhận lệnh từ xa).

Slide phân loại mã độc dựa trên **2 trục tiêu chí** (`tr. 9–10`):
1. **Theo đặc trưng thi hành:** *Lệ thuộc ứng dụng chủ / Cần vật chủ* (`need to host` — phải bám vào chương trình, tệp tin hoặc vùng khởi động mới chạy được) hay *Thực thi độc lập* (`standalone` — tự đứng riêng thành một chương trình hoàn chỉnh).
2. **Theo khả năng tự sao:** *Tự sao* (tự nhân bản để lây lan) hay *Không tự sao* (chỉ chạy tác vụ tại nơi được cài đặt).

```mermaid
flowchart TB
    M["Mã độc (Malware)"] --> H["Cần vật chủ (Need host)"]
    M --> S["Độc lập (Standalone)"]
    H --> TD["Trapdoor / Backdoor<br/>(Cửa sập • Không tự sao)"]
    H --> LB["Logic Bomb<br/>(Bom hẹn giờ • Không tự sao)"]
    H --> TJ["Trojan Horse<br/>(Ngựa thành Troa • Không tự sao)"]
    subgraph REP["Nhóm Tự sao (theo sơ đồ tr. 10)"]
        direction LR
        V["Virus<br/>(Cần vật chủ)"]
        W["Worm / Sâu<br/>(Độc lập)"]
        Z["Zombie / Bot*<br/>(Độc lập • xem lưu ý 2 tầng)"]
    end
    H --> V
    S --> W
    S --> Z
```

| Họ mã độc (`tr. 10`) | Đặc trưng thi hành | Khả năng tự sao (theo `tr. 10`) | Nguồn gốc / Nguyên nhân bị nhiễm | Cơ chế cốt lõi & Ví dụ |
|---|---|---|---|---|
| **Trapdoor / Backdoor** (Cửa sập) | Cần vật chủ | Không tự sao | Lập trình viên cài để gỡ lỗi rồi quên xóa khi phát hành, hoặc hacker cấy thêm sau khi xâm nhập (`tr. 11`). | Lối vào bí mật bỏ qua thủ tục xác thực trong phần mềm (cổng gỡ lỗi ẩn). |
| **Logic Bomb** (Bom hẹn giờ) | Cần vật chủ | Không tự sao | Nội gián/lập trình viên nhúng vào phần mềm hợp lệ, hoặc hacker cài trước khi thoát hệ thống để xóa dấu vết (`tr. 12`). | Đoạn mã ẩn trong phần mềm hợp lệ, kích hoạt phá hoại khi thỏa điều kiện ngày/giờ/sự kiện. |
| **Trojan Horse** (Ngựa thành Troa) | Cần vật chủ | Không tự sao | Người dùng tự tải và chạy phần mềm ngụy trang hấp dẫn (trò chơi, crack, bản nâng cấp giả) từ nguồn không tin cậy (`tr. 13`). | Ngụy trang bề ngoài hấp dẫn nhưng chạy ngầm tác vụ độc hại (`Zeus`, `Back Orifice`). |
| **Virus** | Cần vật chủ | **Tự sao** | Chạy tệp thực thi nhiễm, khởi động từ đĩa/USB nhiễm boot sector, hoặc mở tệp đính kèm/tài liệu chứa macro (`tr. 19–22`). | Ghép mã vào tệp thực thi, boot sector hoặc tài liệu; nhân bản khi vật chủ chạy (`Melissa`, `Chernobyl`). |
| **Worm** (Sâu) | Độc lập | **Tự sao** | Hệ thống chưa vá lỗ hổng dịch vụ mạng, lạm dụng quyền hạn người dùng, hoặc lan qua email, chat room, Internet, P2P (`tr. 23`). | Tự nhân bản và phát tán qua mạng/lỗ hổng không cần tệp chủ (`Morris`, `CodeRed`). |
| **Zombie** (Bot) | Độc lập | **Tự sao** *(xem lưu ý 2 tầng)* | Máy bị nhiễm virus/worm mang theo *payload* cài chương trình bot, hoặc bị chiếm quyền do lỗ hổng/mật khẩu yếu (`tr. 28`). | Chương trình bot chạy ngầm trên máy nạn nhân, chờ lệnh điều khiển từ xa trong mạng Botnet. |

> **Lưu ý 2 tầng — Vai trò của `Zombie / Bot` giữa sơ đồ `tr. 10` và thực tế (`tr. 28`):**
> - **Slide ghi gì:** Sơ đồ cây `tr. 10` (theo giáo trình William Stallings) đặt **3 loại** trong nhóm **`Tự sao`**: `Virus`, `Worm` và **`Zombie`** (nhánh `Độc lập`).
> - **Bản chất chuẩn:** Cần tách bạch hai câu chuyện hay bị lẫn là **cách đi lây lan** và **việc ngồi chờ lệnh**. Khi một máy bị cài chương trình **bot**, máy đó biến thành một **zombie** ("xác sống") nằm im chờ lệnh từ kẻ tấn công (ví dụ: *"Đúng 20h đồng loạt gửi truy vấn làm sập web A"* hoặc *"Gửi 5.000 thư rác"*). Bản thân một chương trình **bot thuần túy** chỉ biết nhận lệnh và làm theo — nó **không tự đi tìm máy khác để chép mình sang**. Trong thực tế có 2 cách tạo hàng trăm nghìn zombie:
>   1. *Tách đôi vai trò (đúng như `tr. 28` mô tả):* Một con **Worm hoặc Virus** đóng vai trò "xe chở" đi lây lan, mang theo *payload* là chương trình **Bot** để thả xuống từng máy — lúc này thứ tự sao là Worm/Virus, còn Bot chỉ là phần mềm bị thả xuống để nhận lệnh.
>   2. *Gộp 2-trong-1 (lý do `tr. 10` xếp Zombie vào nhóm Tự sao):* Một số dòng botnet (như **Mirai** tấn công camera/router IoT năm 2016) tích hợp sẵn module sâu mạng ngay trong chương trình bot để máy nạn nhân vừa chờ lệnh DDoS vừa tự động quét thiết bị xung quanh và nhân bản sang máy mới.
> - **Khi đi thi:** Hỏi bám sát sơ đồ cây `tr. 10` (*"nhóm vừa Độc lập vừa Tự sao"*) → chọn **Worm và Zombie**; hỏi cơ chế hình thành Botnet (`tr. 28`) → nhớ Bot được cài bởi *payload* của Virus/Worm, và bản chất Zombie là máy bị điều khiển từ xa.

---

### Mục 3.2 — Nhóm cần vật chủ, không tự sao: Backdoor, Logic Bomb & Trojan (`tr. 11–15`)

Bộ ba này không có khả năng tự nhân bản sang máy khác; chúng chỉ phát huy tác hại tại nơi được lập trình sẵn hoặc được kẻ tấn công/người dùng đưa vào hệ thống.

- **Cửa sập (`Trapdoor / Backdoor`, `tr. 11`):** Là "cửa vào" bí mật ẩn trong chương trình, cho phép người biết lối đi này truy cập thẳng vào hệ thống mà **bỏ qua toàn bộ thủ tục xác thực và an ninh thông thường**. Nguồn gốc không chỉ do hacker cấy vào mà từng được chính nhà phát triển dùng phổ biến để kiểm thử/gỡ lỗi rồi vô tình để sót khi phát hành. Vì nằm ngay trong logic phần mềm hợp lệ, backdoor **rất khó chặn ở tầng hệ điều hành**; giải pháp căn cơ là quy trình phát triển an toàn và cập nhật bản vá phần mềm tốt.
  - *Ví dụ tình huống:* Lập trình viên viết sẵn tài khoản bí mật `debug_admin / 123456` trong firmware bộ định tuyến để tiện bảo trì nhưng quên gỡ trước khi xuất xưởng; kẻ tấn công dịch ngược firmware phát hiện chuỗi này và đăng nhập thẳng quyền quản trị mà không cần mật khẩu người dùng.

- **Bom hẹn giờ (`Logic Bomb`, `tr. 12`):** Là đoạn mã độc được nhúng trong chương trình hợp lệ, nằm im cho tới khi **thỏa mãn một điều kiện định trước** (ngày tháng, thời gian hoặc một sự kiện cụ thể) mới tự kích hoạt để sửa đổi/xóa tệp tin hoặc phá hỏng đĩa. Hacker thường cài bom hẹn giờ trước khi rút khỏi hệ thống nhằm **xóa mọi chứng cứ, dấu vết thâm nhập**; đồng thời kỹ thuật bom hẹn giờ cũng được virus máy tính khai thác phổ biến làm bộ kích hoạt theo ngày như `Friday`, `Chernobyl` (`24/04`), `Michelangelo` (`06/03`), `Valentine`.
  - *Ví dụ tình huống:* Quản trị viên bất mãn chèn đoạn script vào tác vụ sao lưu hằng đêm: *"Nếu mã nhân viên của tôi không còn trong bảng lương công ty quá 7 ngày, tự động xóa sạch cơ sở dữ liệu khách hàng"*.

- **Ngựa thành Troa (`Trojan Horse`, `tr. 13–15`):** Là chương trình mang bề ngoài hấp dẫn hoặc hữu ích (trò chơi, công cụ bẻ khóa, bản nâng cấp phần mềm) nhưng ẩn tác dụng phụ độc hại khi chạy: mở quyền truy cập gián tiếp cho hacker, truyền bá virus/worm, cài backdoor hoặc trực tiếp phá hủy dữ liệu. Slide chia **7 loại Trojan** theo chức năng: *(1) truy cập từ xa (RAT), (2) gửi dữ liệu, (3) hủy hoại, (4) proxy, (5) FTP, (6) tắt phần mềm an ninh, (7) DoS* — ví dụ `Zeus`, `Clampi` (`tr. 13`) và `Back Orifice`, `NetBus`, `QAZ` (`tr. 15`).
  - Về cơ chế liên lạc (`tr. 14–15`), slide trình bày mô hình Trojan dùng cổng `Port(s)` (`trjPort(s)`) làm dấu hiệu nhận dạng, báo cáo tình hình hệ thống và nhận nhiệm vụ từ hacker; kết hợp kỹ thuật quét cổng (`0–65535`) trên máy đích để thu thập danh sách cổng chuẩn, dịch vụ (ví dụ cổng `80` mở → HTTP), hệ điều hành và tình trạng an ninh.
  - *Ví dụ tình huống:* Nhân viên tải "phần mềm tối ưu tốc độ PC miễn phí" từ trang không chính thống; giao diện dọn rác chạy bình thường nhưng ngầm mở RAT Trojan (như `Back Orifice`) cho kẻ tấn công theo dõi màn hình và đánh cắp thông tin ngân hàng (như `Zeus`).

> **Lưu ý 2 tầng — Trojan & Cổng mở (`tr. 14–15`):**
> - **Slide ghi gì:** Mỗi Trojan sử dụng cổng `Port(s)` (`trjPort(s)`) làm dấu hiệu nhận dạng và liên lạc với hacker.
> - **Bản chất chuẩn:** Đặc điểm này đúng với các **Trojan/RAT cổ điển kiểu mở cổng lắng nghe (bind-shell)** trên máy nạn nhân (như `Back Orifice` cổng 31337, `NetBus` cổng 12345). Đa số Trojan hiện đại dùng **kết nối ngược (reverse connection)** từ máy nạn nhân đi ra máy chủ C2 qua cổng web thông dụng (`80`, `443`) để vượt tường lửa, nên quét cổng `LISTENING` trên máy nạn nhân không phải lúc nào cũng thấy cổng lạ.

| Mã độc | Nguồn gốc / Nguyên nhân bị nhiễm | Cơ chế & Đặc điểm nhận diện | Biện pháp phòng ngừa trọng tâm |
|---|---|---|---|
| **Trapdoor / Backdoor** (`tr. 11`) | Lập trình viên để sót cổng gỡ lỗi hoặc hacker cấy thêm sau khi xâm nhập. | Bỏ qua thủ tục xác thực thông thường; rất khó chặn ở tầng HĐH. | Quy trình phát triển an toàn (review mã) và cập nhật phần mềm tốt. |
| **Logic Bomb** (`tr. 12`) | Nội gián/lập trình viên nhúng vào phần mềm hợp lệ hoặc hacker cài trước khi thoát để xóa chứng cứ. | Nằm im đợi đúng điều kiện (ngày giờ, sự kiện) mới kích hoạt phá hoại. | Kiểm soát mã nguồn, giám sát thay đổi/toàn vẹn hệ thống, gỡ quyền nhân sự nghỉ việc. |
| **Trojan Horse** (`tr. 13–15`) | Người dùng tự tải & chạy phần mềm ngụy trang (game, crack, nâng cấp giả) từ nguồn không tin cậy. | 7 loại theo chức năng; ví dụ `Zeus`, `Clampi`, `Back Orifice`, `NetBus`, `QAZ`; liên lạc qua `Port(s)` / `trjPort(s)`. | Không chạy phần mềm không rõ nguồn gốc; giám sát cổng mở, tiến trình & dịch vụ lạ. |

---

### Mục 3.3 — Virus máy tính: Vòng đời 4 pha & Phân loại các kiểu virus (`tr. 16–22`)

**Virus máy tính** là đoạn mã thực thi tự ghép vào một chương trình chủ và giành quyền điều khiển khi chương trình chủ thực thi, nhằm nhân bản, né tránh phát hiện, phá hỏng/thay đổi dữ liệu, hiển thị thông điệp hoặc làm hệ điều hành hoạt động sai lệch (`tr. 16`).

Một con virus điển hình trải qua **4 pha hoạt động** (`tr. 17`), chi tiết phụ thuộc vào từng máy và hệ điều hành cụ thể:
1. **Không hoạt động (`Dormant`):** Nằm chờ sự kiện kích hoạt *(không phải virus nào cũng có pha này)*.
2. **Lan truyền (`Propagation`):** Tự sao chép bản thân tới các chương trình hoặc vùng đĩa khác.
3. **Kích hoạt (`Triggering`):** Gặp sự kiện/điều kiện định trước để kích hoạt phần tác vụ độc hại.
4. **Thực thi (`Execution`):** Chạy phần mã phá hoại (*payload*).

```mermaid
flowchart TB
    subgraph LIFE["Vòng đời 4 pha của Virus (tr. 17)"]
        direction LR
        P1["1. Không hoạt động<br/>(Chờ sự kiện)"] --> P2["2. Lan truyền<br/>(Tự sao chép)"] --> P3["3. Kích hoạt<br/>(Gặp điều kiện)"] --> P4["4. Thực thi<br/>(Chạy payload)"]
    end
    subgraph HOST["Cơ chế Virus ký sinh trong file thực thi (tr. 19)"]
        direction LR
        H1["Chạy ứng dụng chủ<br/>(Nhiễm ở đầu / giữa / cuối file)"] --> H2["Pay-load nắm CPU"] --> H3["Vir-code phá hoại<br/>(dùng Vir-data)"] --> H4["Trả CPU về ứng dụng chủ"]
    end
```

> **Lưu ý 2 tầng — Phân loại các kiểu Virus (`tr. 18–22`):**
> - **Slide ghi gì:** Liệt kê chung 6 kiểu ở `tr. 18` (*ký sinh, thường trú bộ nhớ, boot sector, lén lút, đa hình, macro*) và mở rộng thêm `Multi-partite`, `Email virus` ở `tr. 20, 22` dưới cùng một mục *"Các kiểu virus theo cách tấn công"*.
> - **Bản chất chuẩn:** **Lưu ý: *Thường trú bộ nhớ*, *Lén lút* và *Đa hình* là 3 kiểu hoàn toàn khác nhau — không phải 1 kiểu gộp.** Các tên gọi này thực chất chia theo **3 góc nhìn độc lập** (vật chủ bị lây, kỹ thuật cư trú & né tránh, kênh phát tán), nên một con virus thực tế có thể kết hợp nhiều kiểu cùng lúc (ví dụ vừa ký sinh `.exe`, vừa thường trú RAM, vừa đa hình). Ba bảng dưới tách riêng từng kiểu rõ ràng và đánh dấu phần `[Mở rộng chuẩn]` ngoài slide (ghi trong ngoặc đơn sau tên kiểu) để vừa đi thi đúng giáo trình vừa hiểu đủ bản chất.

#### A. Theo vật chủ bị lây nhiễm
| Kiểu virus | Nguồn gốc / Nguyên nhân bị nhiễm | Cơ chế hoạt động cốt lõi | Ví dụ / Dấu hiệu nhận diện |
|---|---|---|---|
| **Virus ký sinh** (`Slide tr. 19`) | Tải/chép và chạy tệp thực thi (`.com, .exe, .pif, .scr, .dll`) từ nguồn không tin cậy, hoặc lây chéo từ chương trình nhiễm trên máy. | Ghép mã vào đầu, giữa hoặc cuối tệp thực thi. Khi chạy host: `Pay-load` nắm CPU → `Vir-code` thực thi phá hoại dùng `Vir-data` → trả CPU về ứng dụng chủ. | File `.exe` tăng kích thước bất thường hoặc có độ trễ ngắn trước khi ứng dụng mở lên. |
| **Boot virus** (`Slide tr. 20`) | Khởi động (boot) máy tính khi còn cắm đĩa mềm, USB hoặc ổ cứng ngoài có boot sector bị nhiễm. | Nhiễm vào mẫu tin khởi động (`boot record` — **512 byte**): đĩa mềm tại `side 0, track 0, sector 0`; đĩa cứng tại **MBR** (`side 0, track 0, sector 0`) hoặc **Partition Boot Record** (sector đầu mỗi phân khu luận lý). | Chạy trước cả khi HĐH nạp xong; lây lan ngay khi boot từ thiết bị nhiễm. |
| **Multi-partite** (`Slide tr. 20`) | Chạy tệp thực thi bị nhiễm **hoặc** khởi động từ thiết bị có boot sector nhiễm; dễ tái nhiễm khi diệt sót một bên. | Tổ hợp cả **virus ký sinh** lẫn **boot virus**, nhiễm đồng thời cả tệp thực thi lẫn boot sector nên khó diệt triệt để hơn. | Diệt sạch file `.exe` nhưng quên làm sạch MBR → khởi động lại máy vẫn tái nhiễm. |
| **Macro / Data virus** (`Slide tr. 21`) | Mở tệp tài liệu/script (từ email, mạng, USB) và cho phép ứng dụng chạy Macro/Script nhúng sẵn. | Đính vào tệp dữ liệu có sử dụng macro/script; tự động thực thi khi tệp dữ liệu nhiễm được mở bởi ứng dụng chủ. | `.doc` (Word), `.xls` (Excel), `.ppt` (PowerPoint), `.pdf` (Adobe Reader), `.vbs`, `.js`, `.bat`. |

#### B. Theo kỹ thuật cư trú & né tránh phát hiện
| Kiểu virus | Cơ chế hoạt động cốt lõi | Ví dụ / Ý nghĩa thực tế |
|---|---|---|
| **Thường trú bộ nhớ** (`Memory-resident` — `Slide tr. 18`) | Tự nạp vào RAM ngay khi vật chủ chạy và nằm lì trong bộ nhớ để liên tục lây sang mọi tệp hợp lệ được mở sau đó *(ngược với **Không thường trú / Direct-action**: chạy xong lây vài tệp rồi thoát RAM)*. | Chạy nhầm 1 tệp nhiễm đầu ngày → cả ngày mở chương trình nào lên cũng bị lây theo. |
| **Lén lút** (`Stealth` — `Slide tr. 18`) | Can thiệp/chặn lời gọi hệ thống (*system calls*) để che giấu dấu vết sửa đổi trước HĐH và phần mềm diệt virus. | Khi trình diệt virus đọc kích thước/nội dung file nhiễm, virus chặn lại và trả về ảnh của file sạch ban đầu. |
| **Đa hình** (`Polymorphic` — `Slide tr. 18`) | Mỗi lần nhân bản sang tệp mới, tự mã hóa thân mã bằng khóa khác nhau và đổi cấu trúc đoạn giải mã (*decryptor*) để né quét chữ ký tĩnh. | Hai máy nhiễm cùng một họ virus nhưng mã nhị phân (hash MD5/SHA) hoàn toàn khác nhau. |
| **Mã hóa** (`Encrypted` — *Mở rộng chuẩn*) | Tiền thân đơn giản hơn của đa hình: mã hóa phần thân mã độc nhưng **giữ nguyên một đoạn giải mã cố định** qua mọi lần lây. | Dễ bị AV phát hiện hơn đa hình vì chỉ cần nhận diện chữ ký của đoạn giải mã cố định. |
| **Biến hình** (`Metamorphic` — *Mở rộng chuẩn*) | Cao cấp hơn đa hình: **viết lại toàn bộ cấu trúc mã máy** sau mỗi lần lây (đảo lệnh, chèn lệnh rác, đổi thanh ghi) mà không cần lớp mã hóa + giải mã cố định. | Hình dạng mã đổi hoàn toàn cả trên đĩa lẫn trong RAM, cực khó bắt bằng chữ ký. |
| **Không tệp** (`Fileless / In-memory` — *Mở rộng chuẩn*) | Không ghi tệp thực thi lên ổ đĩa mà sống trực tiếp trong RAM, registry hoặc lạm dụng công cụ có sẵn của HĐH (PowerShell, WMI). | Qua mặt trình diệt virus chỉ quét tệp trên đĩa; phải giám sát hành vi bộ nhớ/tiến trình. |

#### C. Theo kênh phát tán
| Kênh phát tán | Cơ chế lây lan | Ví dụ thực tế |
|---|---|---|
| **Email virus** (`Slide tr. 22`) | Lan qua tệp đính kèm nhiễm macro hoặc kích hoạt **ngay khi xem thư** nhờ tính năng kịch bản (*script*) trong email client (đặc biệt Microsoft Outlook). | Virus **`Melissa`** tự gửi tệp Word nhiễm macro tới danh bạ Outlook của nạn nhân. |
| **Thiết bị lưu trữ rời — USB / Ổ ngoài** (*Mở rộng chuẩn*, liên hệ `tr. 37`) | Tự kích hoạt khi cắm USB qua cơ chế `Autorun / AutoPlay` hoặc ngụy trang shortcut thư mục trên USB. | Nhóm mã độc lây qua USB (*Conficker*, *Stuxnet*); VNCERT khuyến nghị tắt Autorun Windows (`tr. 37`). |
| **Web & Tải xuống tự động** (`Drive-by download` — *Mở rộng chuẩn*) | Chèn mã khai thác vào web bị chiếm quyền hoặc quảng cáo độc hại (*malvertising*); trình duyệt có lỗ hổng truy cập vào sẽ tự tải và chạy mã độc ngầm. | Vào trang web có mã khai thác trình duyệt bị tiêm mã độc âm thầm không cần bấm tải. |
| **Chia sẻ mạng nội bộ & P2P** (*Mở rộng chuẩn*, liên hệ `tr. 23, 40`) | Phát tán qua thư mục chia sẻ mạng nội bộ (SMB mở quyền ghi rộng) hoặc đính kèm trong tệp crack tải qua mạng ngang hàng (P2P/Torrent). | Tải phần mềm lậu qua Torrent nhiễm virus rồi lan tiếp vào thư mục dùng chung phòng ban. |

- *Ví dụ tình huống (Email + Macro Virus):* Nhân viên nhận email tiêu đề *"Bảng lương quý 4"* trên Outlook kèm tệp `BangLuong.doc`. Khi mở tệp và bật Macro, mã độc tự chạy, đọc sổ địa chỉ Outlook rồi gửi bản sao tệp này tới hàng loạt đồng nghiệp — đúng cơ chế của **`Melissa`** (`tr. 22`).

---

### Mục 3.4 — Nhóm Mã độc Độc lập & Hiện đại: Worm, Rootkit, Spyware/Adware & Ransomware (`tr. 23–27`)

Khác với nhóm Virus luôn phải bám vào tệp hoặc vùng khởi động chủ, các nhóm mã độc này tập trung vào khả năng **lây lan độc lập qua mạng**, **chiếm đặc quyền lõi để tàng hình**, **do thám/quảng cáo** và **tống tiền trực tiếp người dùng**.

- **Sâu mạng (`Worm`, `tr. 23`):** Là chương trình độc hại có khả năng **tự nhân bản và tự lây nhiễm trong hệ thống mà không cần file chủ**. Mục tiêu của worm là làm lãng phí băng thông mạng, xóa tệp, tạo backdoor, thả keylogger và **được hacker dùng rộng rãi để tạo zombie** xây dựng botnet. Worm xâm nhập nhờ lợi dụng quyền hạn người dùng hoặc khai thác lỗ hổng hệ thống, rồi phát tán qua **email, chat room, Internet, P2P**. Slide chia thành **2 loại**:
  1. **Network service worm** *(sâu dịch vụ mạng)*: tự động quét mạng và khai thác lỗ hổng dịch vụ mạng để lây sang máy khác mà không cần người dùng bấm gì (vd *Morris*, *Code Red*, *WannaCry* qua SMB).
  2. **Mass Mailing worm** *(sâu gửi thư hàng loạt)*: tự thu thập sổ địa chỉ email trên máy nạn nhân và gửi hàng loạt bản sao qua thư điện tử (vd *ILOVEYOU*, *MyDoom*).

> **Lưu ý 2 tầng — "Không thể dùng phần mềm quét virus diệt worm" (`tr. 23`):**
> - **Slide ghi gì (`tr. 23`):** *"không thể dùng các phần mềm quét virus diệt worm"*.
> - **Bản chất chuẩn:** Câu này phản ánh bối cảnh trình quét virus (AV) cổ điển chỉ quét tệp thực thi tĩnh trên đĩa nên khó xử lý sâu mạng chạy trên RAM (*Code Red*, *SQL Slammer*) hoặc liên tục lây lại qua lỗ hổng mạng. Thực tế hiện nay, AV/EDR hiện đại kết hợp phân tích hành vi và tường lửa hoàn toàn có thể phát hiện và loại bỏ nhiều loại worm; tuy nhiên để cắt lây lan triệt để vẫn bắt buộc **vá lỗ hổng hệ thống và chặn lưu lượng qua firewall/IPS** (`tr. 44–46`).

- **Rootkit (`tr. 24`):** Là bộ công cụ (`kit`) giúp hacker **khống chế hệ thống ở mức cao nhất (`root`)** và ẩn mình trước hệ điều hành lẫn phần mềm bảo mật qua hai hướng kỹ thuật chính:
  1. Sửa đổi các khối cơ sở của OS như **kernel**, **driver liên lạc**, hoặc thay thế các chương trình hệ thống dùng chung (như `ps`, `netstat`) bằng phiên bản rootkit để che giấu tiến trình và kết nối độc hại.
  2. Cài đặt như một **công cụ quản trị máy ảo (hypervisor)** rồi nạp toàn bộ OS nạn nhân chạy bên trong máy ảo đó (kiểu *Blue Pill*), khiến anti-virus chạy bên trong OS không thể phát hiện. Từ nền tảng này hacker cài các công cụ điều khiển từ xa mạnh mẽ.
  - *Ví dụ tình huống:* Sau khi chiếm quyền quản trị máy chủ Linux, kẻ tấn công cài rootkit tầng kernel sửa hàm đọc tiến trình và cổng mạng; quản trị viên chạy `ps` hay `netstat` không thấy dấu hiệu bất thường dù máy chủ vẫn đang âm thầm rò rỉ dữ liệu.

- **Spyware & Adware (`tr. 25`):** **Spyware** (phần mềm gián điệp) rất đa dạng, thường lây nhiễm khi người dùng **tải xuống (download) phần mềm**, gây **3 tác hại**: *(1) rò rỉ thông tin cá nhân, (2) tiêu thụ tài nguyên máy đích, (3) làm hệ thống mất ổn định*. **Adware** được slide định nghĩa ngắn gọn là **"spyware quảng cáo"**.
  > **Lưu ý 2 tầng (`tr. 25`):** Slide xếp gọn *Adware là spyware quảng cáo*. Về chuẩn thực tế, hai nhóm hay giao thoa (cùng theo dõi thói quen lướt web), nhưng không phải mọi Adware đều đánh cắp dữ liệu nhạy cảm — một số phần mềm miễn phí hợp pháp dùng Adware minh bạch để thu doanh thu (nhóm *PUP — Potentially Unwanted Program*), còn Spyware bí mật thu thập thông tin cá nhân không có sự đồng ý.

- **Phần mềm tống tiền (`Ransomware`, `tr. 26–27`):** Lây nhiễm tương tự sâu mạng và **hạn chế người dùng truy cập vào máy tính hoặc các tập tin** (khóa màn hình hoặc mã hóa dữ liệu), sau đó **đòi tiền chuộc** để gỡ bỏ hạn chế. Hình minh họa **`CryptoLocker`** (`tr. 27`) hiển thị *"Your personal files are encrypted!"*, đếm ngược thời gian hủy khóa bí mật và đòi **$300** qua Bitcoin hoặc MoneyPak.
  - Hai lưu ý quan trọng (`tr. 26`): *(1)* Một số ransomware **không thực sự hạn chế truy cập**, chỉ hiển thị thông điệp hù dọa giả (*scareware*) để lừa người dùng trả tiền; *(2)* Với một số ransomware, **trả tiền chuộc cũng không loại bỏ được hạn chế**, trong khi ở trường hợp khác có thể gỡ bỏ mà **không cần trả tiền** (nhờ bản sao lưu ngoại tuyến hoặc công cụ giải mã công khai).

| Nhóm mã độc (`tr. 23–31`) | Nguồn gốc / Nguyên nhân bị nhiễm | Cơ chế cốt lõi | Tác hại / Mục tiêu chính | Ví dụ tình huống / Minh họa trên slide |
|---|---|---|---|---|
| **Worm (Sâu)** (`tr. 23`) | Hệ thống chưa vá lỗ hổng dịch vụ mạng (`Network service worm`), lạm dụng quyền hạn người dùng, hoặc lan qua email hàng loạt (`Mass Mailing worm`), chat room, Internet, P2P. | Tự nhân bản & tự lây độc lập mà không cần file chủ. | Ngốn băng thông, xóa file, mở backdoor, thả keylogger, **tạo zombie**. | Sâu khai thác lỗ hổng dịch vụ mạng tự lây sang cả phòng máy dù không ai mở file đính kèm. |
| **Rootkit** (`tr. 24`) | Hacker đã xâm nhập/chiếm quyền quản trị cài vào để tàng hình bám trụ, hoặc đi kèm trình điều khiển/phần mềm từ nguồn không tin cậy (`tr. 55–56`). | Sửa kernel/driver, thay công cụ hệ thống hoặc chạy ở tầng quản trị máy ảo (hypervisor) để chiếm quyền cao nhất (`root`). | Che giấu mã độc, vô hiệu hóa phát hiện của AV, duy trì điều khiển từ xa lâu dài. | Rootkit nạp cả HĐH nạn nhân vào máy ảo nên AV chạy trong HĐH không phát hiện được. |
| **Spyware & Adware** (`tr. 25`) | Người dùng **tải xuống (download)** và cài phần mềm miễn phí/không rõ nguồn gốc bị đính kèm ngầm, hoặc truy cập web/quảng cáo không tin cậy. | Âm thầm thu thập thông tin cá nhân hoặc nhúng quảng cáo (Adware — "spyware quảng cáo"). | Rò rỉ thông tin cá nhân, tiêu thụ tài nguyên máy, làm hệ thống mất ổn định. | Tải bộ cài phần mềm miễn phí bị cài ngầm thanh công cụ quảng cáo và trình ghi lịch sử duyệt web. |
| **Ransomware** (`tr. 26–27`) | Lây nhiễm giống sâu mạng (khai thác lỗ hổng mạng chưa vá), mở tệp đính kèm/liên kết email lừa đảo, hoặc tải phần mềm nhiễm mã độc. | Khóa quyền truy cập máy/tệp (mã hóa dữ liệu) hoặc hiện thông điệp hù dọa giả (*scareware*) để đòi tiền chuộc. | Tê liệt quyền truy cập dữ liệu; mất tiền chuộc mà chưa chắc gỡ được hạn chế. | **`CryptoLocker`** (`tr. 27`) mã hóa tệp cá nhân, đếm ngược hủy khóa và đòi `$300` qua Bitcoin/MoneyPak. |
| **Bot / Zombie / Botnet** (`tr. 28–31`) | Máy bị nhiễm **virus hoặc worm mang theo payload cài chương trình bot**, hoặc bị chiếm quyền qua lỗ hổng/mật khẩu yếu. | Chương trình bot chạy ngầm biến máy thành **zombie** đợi lệnh điều khiển từ xa; hàng trăm nghìn zombie họp thành **botnet**. | Thực hiện tấn công **DDoS** (ngập lụt mạng) và gửi **Spam** từ hàng nghìn nguồn khó chặn. | Hàng trăm nghìn PC zombie nhận lệnh đồng loạt đánh sập `www.store.com` hoặc phát tán thư `"Viagra!"`. |

---

### Mục 3.5 — Bot, Zombie & Mạng Botnet (`tr. 28–31`)

**Bot**, **Zombie** và **Botnet** tạo thành một chuỗi liên kết rõ ràng (`tr. 28–29`): *payload* của một con **virus hoặc worm** cài đặt **chương trình bot** xuống máy nạn nhân; máy nạn nhân biến thành một **zombie** — chạy ngầm chương trình bot và đợi lệnh từ chương trình điều khiển của kẻ tấn công (*Botmaster / C2*); tập hợp rất nhiều zombie (thường **hàng trăm nghìn PC**) tạo thành mạng **botnet**.

```mermaid
flowchart LR
    P["Payload của Virus / Worm<br/>(Cài đặt chương trình Bot)"] --> Z["Hàng trăm nghìn máy Zombie<br/>(Tạo thành mạng Botnet)"]
    C["Chương trình điều khiển<br/>của kẻ tấn công (C2)"] -->|"Gửi lệnh từ xa"| Z
    Z -->|"Lệnh: Tấn công www.store.com"| D["Tấn công DDoS (tr. 30)<br/>Làm ngập lụt mạng bằng lượng dữ liệu cực lớn"]
    Z -->|"Lệnh: Gửi tin tiêu đề Viagra!"| S["Gửi Spam (tr. 31)<br/>Khó bị chặn vì có hàng nghìn người gửi khác nhau"]
```

Slide nêu **2 lý do phổ biến nhất** để tạo mạng Botnet (`tr. 30–31`):
1. **Tấn công DDoS (`tr. 30`):** Phát một lệnh đồng loạt (*"Tấn công `www.store.com`"*), hàng trăm nghìn zombie đổ lượng dữ liệu cực lớn làm **ngập lụt mạng/máy chủ** của nạn nhân.
2. **Gửi Spam (`tr. 31`):** Phát tán hàng loạt thư rác (*"Gửi bản tin này: Tiêu đề: Viagra!..."*). Điểm nguy hiểm khiến thư rác từ botnet **rất khó bị chặn** là vì xuất phát từ **hàng nghìn địa chỉ IP / người gửi khác nhau** thay vì một nguồn đơn lẻ.

- *Ví dụ tình huống:* Một sàn thương mại điện tử bị sập đúng ngày khuyến mãi do hàng trăm nghìn PC gia đình bị nhiễm worm cài bot đồng loạt gửi yêu cầu truy cập; đội vận hành không thể chặn từng IP vì lưu lượng đến từ khắp nơi và thuộc về người dùng thật không biết máy mình đã thành zombie.

---

### Mục 3.6 — Giải pháp tổng thể phòng chống mã độc: 4 trụ cột & 5 lớp kỹ thuật (`tr. 32–47`)

Thay vì trông chờ duy nhất vào một phần mềm diệt virus, giáo trình xây dựng hệ thống phòng chống mã độc tổng thể trên **4 trụ cột bổ trợ nhau** (`tr. 33`), đi từ con người/quy định đến vá lỗ hổng và dựng tuyến 5 lớp kỹ thuật:

1. **Chính sách (`tr. 34`):** Ban hành và phổ biến quy định bắt buộc: mọi phương tiện truyền tin (USB, ổ rời) phải **quét mã độc trước khi mang vào công ty**; tệp đính kèm email phải **lưu lại và quét trước khi mở**; ứng dụng và HĐH phải **cập nhật bản vá liên tục, kịp thời**.
2. **Nhận thức người dùng (`tr. 35–39`):** Đào tạo định kỳ để giảm cả khả năng xảy ra lẫn mức độ nghiêm trọng của sự cố (không mở email/đuôi thực thi `.com, .exe, .pif, .bat, .vbs...`, không vào web đen). Đặc biệt kèm **4 khuyến nghị thực tế của VNCERT (`tr. 36–39`)**:
   - *Cảnh giác thư giả mạo (`tr. 36`):* Minh họa thư giả dùng Gmail cá nhân (`phungngocminh2@gmail.com`) gửi vào hộp thư cơ quan `@vncert.vn` / `@mic.gov.vn` với tiêu đề nội bộ (*"De xuat mu sam, sua chua thiet bi CNTT"*) kèm tệp `.xls` và `.doc` để dụ mở mã độc.
   - *Tắt chức năng `Autorun / AutoPlay` trên Windows (`tr. 37`):* Tắt trong `Control Panel → AutoPlay` để ngăn mã độc tự thực thi khi cắm USB, thẻ nhớ hay đĩa rời.
   - *Cảnh giác lừa đảo trên mạng xã hội / Facebook (`tr. 38`):* Tránh các chiêu trò đánh vào tâm lý tò mò/hiếu kỳ như dụ bấm `F12` mở **Console** trình duyệt rồi dán (`Ctrl + V`) đoạn mã JavaScript để *"tăng hàng ngàn subscriber"* (kỹ thuật *Self-XSS*), đồng thời tỉnh táo với các link lạ trên Facebook.
   - *Cảnh giác ứng dụng câu view giả mạo (`tr. 39`):* Tránh nhấn vào các ứng dụng đánh vào tâm lý hiếu kỳ kiểu *"Top 10 người hay lén lút vào tường bạn"*.
3. **Loại bỏ điểm yếu (`tr. 40`):** **Quản lý bản vá** (*cách phổ biến nhất* loại bỏ lỗi phần mềm/HĐH); **Cấp quyền tối thiểu** (ngăn mã độc đòi quyền quản trị); bảo vệ khác gồm bỏ dịch vụ thừa, bỏ chia sẻ file, bỏ tài khoản mặc định, xác thực trước khi truy cập.
4. **Loại bỏ các nguy cơ — 5 lớp kỹ thuật (`tr. 41–47`):** Kết hợp phòng thủ theo chiều sâu từ biên mạng (Internet) vào tới ứng dụng trên máy trạm.

```mermaid
flowchart TB
    subgraph PILLARS["4 trụ cột phòng chống mã độc (tr. 33–47)"]
        direction LR
        P1["1. Chính sách<br/>(tr. 34)"]
        P2["2. Nhận thức & VNCERT<br/>(tr. 35–39)"]
        P3["3. Loại bỏ điểm yếu<br/>(Quản lý bản vá • Quyền tối thiểu, tr. 40)"]
        P4["4. Loại bỏ nguy cơ<br/>(5 lớp kỹ thuật, tr. 41–47)"]
    end
    subgraph LAYERS["Tuyến 5 lớp kỹ thuật (Internet → Ứng dụng)"]
        direction LR
        L1["Router<br/>(Đứng trước FW • Lọc vào/ra, tr. 46)"] --> L2["Firewall<br/>(Chặn IP • Host FW chặn lan, tr. 45)"] --> L3["IPS<br/>(Chữ ký + Mạng • Bảo vệ DNS/Worm, tr. 44)"] --> L4["AV & Công cụ chuyên biệt<br/>(Quét thực • Trị Spyware/Rootkit, tr. 42–43)"] --> L5["Cấu hình ứng dụng<br/>(Đính kèm, Spam, Cookie, Pop-up, tr. 47)"]
    end
    P4 --> LAYERS
```

| Lớp kỹ thuật (`tr. 42–47`) | Vị trí & Vai trò bảo vệ | Điểm đặc trưng / Ví dụ trên slide |
|---|---|---|
| **1. Bộ định tuyến (`Router`, `tr. 46`)** | Thường **đứng trước tường lửa** để kết nối Internet. | Kiểm tra đơn giản lọc đầu vào/đầu ra; cấu hình chặn một số hành vi phát tán worm qua dịch vụ mạng cụ thể. |
| **2. Tường lửa (`Firewall`, `tr. 45`)** | Bảo vệ mạng/hệ thống khỏi đe dọa ngoài và mục tiêu AV/IPS không theo dõi. | Chặn mã độc theo **IP cụ thể** (vd worm tải Trojan); **Host Firewall** ngăn mã độc phát tán (vd gửi nhiều email đồng thời). |
| **3. Hệ thống IPS (`tr. 44`)** | Phân tích lưu lượng bằng **chữ ký + phân tích mạng/giao thức**. | Phát hiện/chặn mối đe dọa chưa biết; bảo vệ thành phần **AV không bảo vệ như DNS**; chặn **lưu lượng lớn** do worm sinh ra. |
| **4. Phần mềm diệt virus (`AV`, `tr. 42`) & Công cụ chuyên biệt (`tr. 43`)** | *AV* là **phương pháp phổ biến nhất** loại bỏ nguy cơ mã độc; *công cụ chuyên biệt* lấp khoảng trống AV bỏ sót. | *AV*: `Windows Defender, KasperskyAV, Avira, Norton, BKAV`. *Chuyên biệt* trị **Spyware, Rootkit**: `SrvMan, ProcessHacker, netstat, Autorun, Starter, currport, TCPView`. |
| **5. Cấu hình ứng dụng (`tr. 47`)** | Khóa chặt tính năng thừa trên email client, trình duyệt Web, trình soạn thảo. | Chặn file đính kèm đáng ngờ, lọc spam, lọc nội dung Web, hạn chế Web cookie, chặn Web pop-up. |

- *Ví dụ phối hợp 4 trụ cột tại Công ty X:* Quy định quét USB & vá lỗi hằng tuần (Chính sách + Loại bỏ điểm yếu) + tập huấn nhận diện thư giả mạo và tắt AutoPlay (Nhận thức + VNCERT) + tuyến kỹ thuật `Router lọc cổng SMB → Firewall chặn IP C2 → IPS phát hiện lưu lượng worm → AV + chặn Macro/đính kèm trên Outlook` (Loại bỏ nguy cơ).

---

### Mục 3.7 — 11 kỹ thuật nhận biết hệ thống bị nhiễm mã độc & Bản đồ công cụ (`tr. 49–57`)

Khi nghi ngờ hệ thống đã bị lọt mã độc (đặc biệt Trojan, Rootkit ẩn mình), cần rà soát theo **11 hạng mục kiểm tra** (`tr. 50–51`). Slide gắn trực tiếp công cụ thực hành cho 8 nhóm đầu (`tr. 52–57`) và nêu 3 nhóm quét tổng thể cuối cùng (`tr. 51`):

| STT | Hạng mục rà soát (`tr. 50–57`) | Lý do phải kiểm tra (Hành vi mã độc) | Công cụ đặc trưng trên slide |
|---:|---|---|---|
| 1 | **Cổng mở đáng ngờ** (`tr. 52`) | Trojan mở cổng rảnh rỗi duy trì kết nối tới địa chỉ IP lạ. | `netstat`, `currport`, `TCPView` |
| 2 | **Tiến trình chạy đáng ngờ** (`tr. 53`) | Trojan ngụy trang dịch vụ hoặc tiêm mã vào tiến trình khác tạo tiến trình ẩn. | `Task Manager` *(slide gõ `"Tast manager"`)*, `What is running?` |
| 3 | **Registry đáng ngờ** (`tr. 54`) | Windows tự chạy lệnh trong khóa Registry khi khởi động; Trojan chèn mục vào đây. | `regshot` |
| 4 | **Trình điều khiển thiết bị — Driver** (`tr. 55`) | Trojan cài kèm driver từ nguồn không tin cậy; cần xác minh chính hãng. | `Driverview`, `Driverscanner` |
| 5 | **Dịch vụ đang chạy — Service** (`tr. 56`) | Trojan tạo service đổi tên giống chuẩn; dùng **rootkit khóa registry** ẩn tiến trình. | `SrvMan`, `Process Hacker` |
| 6 | **Chương trình khởi động — Startup** (`tr. 57`) | Mã độc cài vào danh sách khởi động cùng HĐH để bám trụ sau reboot. | `Autorun`, `Starter` |
| 7 | **Tập tin và thư mục đáng ngờ** (`tr. 57`) | Kiểm tra **tính toàn vẹn (integrity)** xem file có bị sửa/chèn mã không. | `Tripwire`, `Sigverif`, `WinMD5` |
| 8 | **Hoạt động mạng đáng ngờ** (`tr. 57`) | Theo dõi lưu lượng mạng và kết nối tới địa chỉ đáng ngờ. | `Capsa NetworkAnalyzer` |
| 9 | **File hệ điều hành bị thay đổi** (`tr. 51`) | Phát hiện file lõi của HĐH bị rootkit/virus chỉnh sửa hoặc thay thế. | *(Kiểm tra toàn vẹn file hệ thống)* |
| 10 | **Quét Trojan chuyên dụng** (`tr. 51`) | Quét bằng chương trình chuyên phát hiện Trojan. | *(Chương trình phát hiện Trojan)* |
| 11 | **Quét Virus tổng thể** (`tr. 51`) | Quét bằng phần mềm diệt virus. | *(Phần mềm diệt virus — AV)* |

- *Ví dụ rà soát thực tế:* Máy trạm chạy chậm bất thường → mở `TCPView` / `netstat` thấy kết nối IP lạ → dùng `Process Hacker` / `SrvMan` lần ra dịch vụ giả giống `svchost` → kiểm tra `Autorun` và `regshot` thấy khóa khởi động bị chèn → đối chiếu toàn vẹn bằng `WinMD5` / `Tripwire`.

---

### Mục 3.8 — Vòng đời ứng phó, xử lý và loại trừ phần mềm mã độc: 4 Pha (`tr. 58–68`)

Vòng đời ứng phó sự cố mã độc gồm **4 pha khép kín** (`tr. 58`), trong đó kết quả của Pha 4 quay vòng cải thiện Pha 1:

```mermaid
flowchart LR
    A["1. Chuẩn bị<br/>(tr. 59–60)"] --> B["2. Phát hiện & Phân tích<br/>(9 dấu hiệu • 3 nguồn, tr. 61–63)"]
    B --> C["3. Ngăn chặn • Loại bỏ • Khôi phục<br/>(tr. 64–67)"]
    C --> D["4. Hoạt động sau sự cố<br/>(Rút bài học • Sửa chính sách/cấu hình, tr. 68)"]
    D -->|"Cải tiến liên tục"| A
```

| Pha ứng phó (`tr. 58–68`) | Mục tiêu trọng tâm | Hành động cốt lõi cần nhớ |
|---|---|---|
| **1. Chuẩn bị** (`tr. 59–60`) | Sẵn sàng năng lực *trước* sự cố | Chính sách/vai trò, đào tạo định kỳ, nhóm điều phối, **điểm liên lạc xác minh cảnh báo**, công cụ sẵn sàng. |
| **2. Phát hiện & Phân tích** (`tr. 61–63`) | Nhận biết sớm & xác nhận đúng sự cố | Bắt **9 nhóm dấu hiệu** (web sập, máy/đĩa chậm, AV báo sâu, tên file lạ, đổi cấu hình kiểm tra, mở trình duyệt tự reboot, nhiều email trả về, **AV/FW cá nhân bị vô hiệu hóa**, lưu lượng lệch chuẩn) và **tương quan 3 nguồn** (người dùng, nhân viên IT, AV/IDS). |
| **3A. Ngăn chặn** (`tr. 64–65`) | Chặn lây lan & chặn thiệt hại thêm | Người dùng tham gia, công cụ tự động *(chuẩn bị công cụ khác nếu chưa có bản cập nhật AV)*, vô hiệu hóa dịch vụ *(hiểu rõ hậu quả)*, vô hiệu hóa kết nối mạng. |
| **3B. Loại bỏ** (`tr. 66`) | Xóa sạch mã độc khỏi hệ thống nhiễm | Kết hợp nhiều biện pháp đồng thời (có thể kéo dài **hàng tuần**); cấu hình lại HĐH/ứng dụng & khôi phục từ nguồn sạch. |
| **3C. Khôi phục** (`tr. 67`) | Đưa hệ thống trở lại vận hành an toàn | Khôi phục chức năng/dữ liệu *(xét kịch bản xấu nhất)* + xác định khi nào **dỡ bỏ các biện pháp ngăn chặn tạm thời**. |
| **4. Hoạt động sau sự cố** (`tr. 68`) | Củng cố phòng thủ (vòng lặp về Pha 1) | Rút bài học, đổi chính sách bảo mật, đổi cấu hình phần mềm, nâng cấp phát hiện & phòng chống. |

- *Ví dụ xuyên suốt 4 pha (Ransomware qua SMB):* Pha 1 có sẵn kịch bản & nhóm điều phối → Pha 2 tương quan báo cáo người dùng và cảnh báo IPS thấy lưu lượng SMB tăng vọt, tường lửa cá nhân bị tắt → Pha 3 ngắt mạng phân đoạn nhiễm & khóa SMB (**Ngăn chặn**), quét đa công cụ & cài lại HĐH máy nhiễm (**Loại bỏ**), khôi phục từ backup ngoại tuyến & mở lại kết nối sau khi vá (**Khôi phục**) → Pha 4 họp rút kinh nghiệm, bổ sung quy định sao lưu và vá tự động.

---

### Bẫy trắc nghiệm & Cách tư duy chọn đáp án (Chương 2.3)
1. **Trojan không tự sao (`tr. 10, 13`):** Trojan thuộc nhóm cần vật chủ, **không tự nhân bản**; nó chỉ có thể mang/tải Virus hoặc Worm vào hệ thống.
2. **Nhánh `Zombie` trên sơ đồ `tr. 10` vs `tr. 28`:** Hỏi theo cây phân loại `tr. 10` (*Độc lập + Tự sao*) chọn **Worm và Zombie**; hỏi cơ chế tạo Botnet `tr. 28` thì bot được cài bởi *payload* Virus/Worm.
3. **Logic Bomb vs Virus hẹn ngày (`tr. 12`):** `Chernobyl (24/04)`, `Michelangelo (06/03)`, `Friday`, `Valentine` là **virus** dùng kỹ thuật bom hẹn giờ (tự sao); Logic Bomb thuần túy không tự sao.
4. **Macro virus & Email virus (`tr. 21–22`):** Tài liệu `.doc/.xls/.ppt/.pdf` vẫn nhiễm Macro virus; Email virus (`Melissa`) có thể kích hoạt ngay khi **chỉ xem thư** nếu trình đọc thư bật script.
5. **Boot record & Multi-partite (`tr. 20`):** Boot record = **512 byte** ở `side 0, track 0, sector 0`; đĩa cứng có **1 MBR** + các partition boot record; **Multi-partite** = Virus ký sinh + Boot virus.
6. **Worm vs Virus & lưu ý `tr. 23`:** Worm không cần file chủ, chỉ có 2 loại (`Network service worm`, `Mass Mailing worm`). Slide ghi *"không thể dùng phần mềm quét virus diệt worm"* (thực tế AV/EDR hiện đại hỗ trợ được nhưng vẫn cần vá lỗi & FW/IPS).
7. **Hypervisor Rootkit (`tr. 24`):** Cài như công cụ quản trị máy ảo nạp HĐH nạn nhân vào trong khiến AV không phát hiện chính là **Rootkit**.
8. **Ransomware (`tr. 26`):** Có dạng chỉ hù dọa giả để lừa trả tiền; trả tiền vẫn có thể không gỡ được hạn chế; đôi khi gỡ được không cần trả tiền.
9. **Bot – Zombie – Botnet & Spam (`tr. 28–31`):** Bot = chương trình; Zombie = máy nạn nhân; Botnet = hàng trăm nghìn zombie. Spam khó chặn vì **hàng nghìn người gửi/IP khác nhau**.
10. **Cặp "phổ biến nhất" (`tr. 40` vs `tr. 42`):** Loại bỏ **lỗi phần mềm/HĐH (điểm yếu)** phổ biến nhất = **Quản lý bản vá**; loại bỏ **nguy cơ mã độc** phổ biến nhất = **Phần mềm diệt virus**.
11. **Router/FW/IPS & Công cụ rà soát (`tr. 44–46, 52–57`):** Router đứng trước FW; IPS bảo vệ cả **DNS** & chặn đe dọa chưa biết. Ghép đúng: `regshot` (Registry) • `Tripwire/Sigverif/WinMD5` (toàn vẹn file) • `Autorun/Starter` (khởi động) • `SrvMan/Process Hacker` (service) • `netstat/currport/TCPView` (cổng mở).
12. **Vòng đời xử lý sự cố (`tr. 58, 64–68`):** Tắt dịch vụ/ngắt mạng = **Ngăn chặn**; cài lại HĐH = **Loại bỏ**; gỡ chặn tạm = **Khôi phục**; **Pha 4 (Hoạt động sau sự cố)** luôn quay vòng về **Pha 1**.
