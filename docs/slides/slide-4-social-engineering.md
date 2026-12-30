# Bài 3: Social Engineering (Kỹ nghệ xã hội)

[← Mục lục 7 Slide](../on-tap-theo-slide.md)

**Tệp nguồn:** `bai_3._social_engineering.pdf` (74 trang PDF; biên soạn từ giáo trình gốc *CEH — Social Engineering*)
**Trạng thái:** ✅ Đã chốt & đưa lên Web (24 câu trắc nghiệm, ID `4001–4024`)

---

### Mục 4.1 — Bản chất, lỗ hổng con người & Vì sao Social Engineering hiệu quả (`tr. 4–9`)

Slide mở đầu bằng câu châm ngôn nổi tiếng: ***"Không có bất kỳ bản vá lỗi nào đối với một con người ngu ngốc"*** (`tr. 4`). Trong khi phần mềm có bản vá (*patch*) và hệ thống mạng có tường lửa, **Social Engineering (Kỹ nghệ xã hội)** đánh trực diện vào mắt xích không thể vá bằng mã lệnh — đó là tâm lý con người.

Về bản chất, Social Engineering là **nghệ thuật thuyết phục mọi người tiết lộ thông tin bí mật**, dựa trên những thứ mà nạn nhân không biết rõ tầm quan trọng và bất cẩn trong việc bảo vệ (`tr. 5`). Ba nhóm đích nhắm cốt lõi gồm: **thông tin bí mật** (*confidential information*), **chi tiết việc ủy quyền** (*authorization details*) và **chi tiết truy cập** (*access details* — mật khẩu, thẻ ra vào, tài khoản đăng nhập).

Kẻ tấn công khai thác được con người do sự cộng hưởng giữa **tâm lý cá nhân** và **điểm yếu quản trị của tổ chức**:
- **5 hành vi / cơ chế tâm lý dễ bị tấn công (`tr. 6`):** **Sự tin tưởng** là nền tảng cơ bản nhất của mọi cuộc tấn công SE; kết hợp với **sự thiếu hiểu biết** của đội ngũ nhân viên về SE và tác động của nó. Từ nền tảng đó, kẻ tấn công tung ra 3 đòn tâm lý: **đe dọa** tổn thất nghiêm trọng nếu không tuân thủ (*fear/intimidation*), **hấp dẫn bằng một điều gì đó đầy hứa hẹn** (*greed/enticement*), hoặc **nhờ trợ giúp để nạn nhân tuân theo cảm giác nghĩa vụ** (*helpfulness/obligation*).
- **4 yếu tố làm doanh nghiệp dễ bị tấn công (`tr. 7`):** Thiếu đào tạo an ninh; thiếu chính sách an ninh rõ ràng; thông tin dễ dàng bị truy cập; và cơ cấu có **nhiều đơn vị tổ chức** phân tán (khiến nhân viên không biết hết mặt nhau và khó xác minh người gọi từ bộ phận/chi nhánh khác).
- **4 lý do khiến Social Engineering đặc biệt hiệu quả (`tr. 8`):** Không có phần mềm hay phần cứng nào một mình chống được SE; hệ thống bảo mật mạnh đến đâu cũng bị xuyên thủng ở mắt xích yếu nhất là con người; tấn công SE rất khó phát hiện vì ẩn dưới giao tiếp đời thường; và không có phương pháp đơn lẻ nào đảm bảo an ninh tuyệt đối trước SE.

> **Lưu ý 2 tầng — Câu "liên kết yếu nhất" (`tr. 8`):**
> - **Slide ghi gì:** *"Chính sách bảo mật mạnh cũng sẽ là liên kết yếu nhất và con người là yếu tố nhạy cảm nhất."*
> - **Bản chất chuẩn:** Lỗi dịch gãy câu từ nguyên tắc kinh điển *"A security policy is only as strong as its weakest link, and humans are the weakest/most susceptible link"* — nghĩa đúng là **chính sách bảo mật chỉ mạnh ngang bằng với mắt xích yếu nhất của nó**, và **con người chính là mắt xích yếu nhất / nhạy cảm nhất**.

**6 dấu hiệu nhận biết sớm một cuộc tấn công SE (`tr. 9`):**
1. **Không cung cấp số gọi lại** (tránh bị xác minh ngược qua tổng đài chính thức).
2. **Yêu cầu phi chính thức** (bỏ qua quy trình chuẩn, nhờ xử lý gấp ngoài luồng).
3. **Viện dẫn thẩm quyền và đe dọa** nếu không cung cấp thông tin.
4. **Thường gắn với tình huống khẩn cấp** (ép thời gian để nạn nhân không kịp kiểm chứng).
5. **Bất ngờ khen tặng hoặc ca ngợi** (đánh vào cái tôi nhằm hạ thấp cảnh giác).
6. **Tỏ ra khó chịu khi bị đặt câu hỏi** (cản trở nỗ lực xác minh danh tính của nạn nhân).

**Ví dụ tình huống thực tế:** Một người gọi cho kế toán lúc 17h15 chiều thứ Sáu, xưng là trợ lý Giám đốc chi nhánh phía Nam (lợi dụng cơ cấu *nhiều đơn vị tổ chức*), mở lời khen nhân viên làm việc chuyên nghiệp (*khen tặng*), báo sếp đang ký gấp hợp đồng cần xác nhận thông tin tài khoản trong 5 phút kẻo công ty mất khách (*khẩn cấp + đe dọa*), nhưng khi kế toán xin số nội bộ gọi lại xác minh thì gắt gỏng rằng sếp đang bận không nghe máy (*khó chịu khi bị hỏi + không cho số gọi lại*).

---

### Mục 4.2 — Tiến trình tấn công & Hậu quả lên tổ chức (`tr. 10–11`)

Một cuộc tấn công Social Engineering bài bản diễn ra theo **3 pha lớn** (`Nghiên cứu → Phát triển → Khai thác`) cụ thể hóa thành **4 bước liên hoàn** (`tr. 10`):

| Pha lớn | Bước cụ thể | Mục tiêu & Hành động cốt lõi (`tr. 10`) | Ví dụ minh họa |
|---|---|---|---|
| **Nghiên cứu** | **1. Nghiên cứu công ty mục tiêu** | Thu thập dữ liệu nền qua *Dumpster diving* (bới rác), website công ty, danh sách nhân sự, lịch trình làm việc... | Đọc cơ cấu lãnh đạo trên website, nhặt lịch trực và hóa đơn vứt bỏ không hủy. |
| **Nghiên cứu / Chuẩn bị** | **2. Lựa chọn nạn nhân** | Xác định những cá nhân dễ khai thác nhất, đặc biệt là **nhân viên không hài lòng / bất mãn** với chính sách công ty. | Khoanh vùng nhân viên IT vừa bị cắt thưởng, hay than phiền trên mạng xã hội. |
| **Phát triển** | **3. Phát triển mối quan hệ** | Chủ động tiếp cận, tạo thiện cảm và xây dựng lòng tin với nhân viên đã lựa chọn. | Giả làm người cùng ngành đồng cảm, trò chuyện và mời cà phê nhiều ngày để thân quen. |
| **Khai thác** | **4. Khai thác mối quan hệ** | Lợi dụng lòng tin để thu thập thông tin tài khoản nhạy cảm, thông tin tài chính và kiến trúc công nghệ hiện tại. | Nhờ nạn nhân gửi cấu hình mạng hoặc tiết lộ phần mềm bảo mật, cổng VPN công ty đang dùng. |

```mermaid
flowchart LR
    subgraph P1["Pha 1: Nghiên cứu"]
        S1["1. Nghiên cứu công ty mục tiêu<br/>(Dumpster diving, web, nhân sự, lịch trình)"]
        S2["2. Lựa chọn nạn nhân<br/>(Nhân viên bất mãn chính sách)"]
        S1 --> S2
    end
    subgraph P2["Pha 2: Phát triển"]
        S3["3. Phát triển mối quan hệ<br/>(Xây dựng lòng tin với nạn nhân)"]
    end
    subgraph P3["Pha 3: Khai thác"]
        S4["4. Khai thác mối quan hệ<br/>(Tài khoản nhạy cảm, tài chính, công nghệ)"]
    end
    S2 --> S3 --> S4
    S4 --> IMP["6 Hậu quả lên tổ chức (tr. 11)<br/>Tâm: Mất sự riêng tư<br/>Kinh tế • Uy tín • Kiện tụng<br/>Đóng cửa • Nguy cơ khủng bố*"]
```

Khi tấn công thành công, **6 hậu quả** có thể xảy ra đối với tổ chức (`tr. 11`), xoay quanh tâm điểm **mất sự riêng tư** (*Loss of privacy*): **mất mát về kinh tế**, **tổn hại uy tín**, **các vụ kiện và thủ tục pháp lý**, **tạm thời hoặc vĩnh viễn đóng cửa**, và nguy cơ bị lợi dụng cho mục đích phá hoại/khủng bố.

> **Lưu ý 2 tầng — "Chính sách khủng bố" (`tr. 11`):**
> - **Slide ghi gì:** Một ô trong sơ đồ 6 ảnh hưởng lên tổ chức ghi là *"chính sách khủng bố"*.
> - **Bản chất chuẩn:** Bản gốc giáo trình CEH ghi **"Terrorism"** (nguy cơ dữ liệu/hạ tầng bị khai thác phục vụ mục đích khủng bố, phá hoại). Cụm *"chính sách khủng bố"* là lỗi dịch chữ trên slide — cần nhớ đúng nhãn khi thi theo slide nhưng hiểu đúng bản chất là nguy cơ bị lợi dụng cho hành vi khủng bố/phá hoại.

---

### Mục 4.3 — 3 kênh tiếp cận & Các nhóm mục tiêu phổ biến (`tr. 12–15`)

Kẻ tấn công thực hiện tiếp cận thu thập thông tin qua **3 kênh chính** (`tr. 12`):

| Kênh tiếp cận (`tr. 12`) | Cơ chế thực hiện | Ví dụ minh họa |
|---|---|---|
| **Online** *(Trực tuyến)* | Tiếp cận nhân viên qua Internet từ nguồn ẩn danh và thuyết phục họ cung cấp thông tin thông qua vỏ bọc một người dùng đáng tin cậy. | Gửi email/tin nhắn mạo danh đồng nghiệp nhờ gửi danh bạ hoặc đường dẫn nội bộ. |
| **Telephone** *(Điện thoại)* | Giả mạo người dùng hợp pháp (có quyền truy cập hệ thống điện thoại hoặc truy cập máy tính từ xa) để yêu cầu cấp thông tin/mật khẩu. | Gọi điện tới IT Help Desk giả làm nhân viên đi công tác cần đặt lại mật khẩu VPN. |
| **Personal Approaches** *(Tiếp cận trực tiếp)* | Tiếp cận trực tiếp đối tượng mục tiêu và đặt câu hỏi để moi thông tin. | Bắt chuyện với lễ tân tại sảnh hoặc nhân viên ở căn-tin để dò tên quản lý, quy trình ra vào. |

> **Lưu ý 2 tầng — Tiêu đề "Tấn công bằng các câu lệnh Injection" (`tr. 12`):**
> - **Slide ghi gì:** Trang `tr. 12` đặt tiêu đề *"Tấn công bằng các câu lênh Injection"*, nhưng nội dung bên dưới lại là 3 kênh *Online*, *Telephone*, *Personal Approaches* để thuyết phục/hỏi thông tin.
> - **Bản chất chuẩn:** Đây là **lỗi đánh máy/ghép nhầm tiêu đề** trên slide (bản gốc CEH là *Information Gathering / Social Engineering Approaches*). Nội dung hoàn toàn thuộc Social Engineering, **không liên quan** đến *SQL Injection* hay *Command Injection*.

Một thủ thuật kinh điển là **mượn tên nội bộ để tạo lòng tin chéo** (ví dụ *"Rebecca" và "Jessica"*, `tr. 13`): kẻ tấn công tìm hiểu thông tin về Rebecca (nhân viên ngân hàng), sau đó tiếp cận mục tiêu dễ lừa hơn là Jessica (tiếp tân) và hỏi xác nhận (*"Có phải trong công ty cô có chị Rebecca không?"*). Chỉ một cái tên thật đủ để đối phương tin rằng kẻ hỏi là người quen nội bộ và tiếp tục tiết lộ thông tin.

**Các nhóm mục tiêu phổ biến (`tr. 14–15`):**
1. **Nhân viên tiếp tân và nhân viên hỗ trợ** (*Receptionists & Help Desk*): Nghề nghiệp đòi hỏi luôn niềm nở, sẵn lòng giúp đỡ nên rất dễ bị khai thác thiện chí.
2. **Giám đốc hỗ trợ kỹ thuật** (*Technical Support Executives*) & **Người quản trị hệ thống** (*System Administrators*): Nắm quyền hạn cao, cấu trúc mạng và tài khoản quản trị.
3. **Người bán hàng của tổ chức mục tiêu** (*Vendors of the target organization*): Đối tác bên ngoài nhưng nắm thông tin quy trình, thiết bị hoặc có quyền ra vào.
4. **User và Client** (*Người dùng và Khách hàng*): Số lượng đông đảo, trình độ nhận thức bảo mật không đồng đều.
5. **Nhân viên văn phòng nói chung (`tr. 15`):** Dù tổ chức có tường lửa, IDS và diệt virus tốt nhất, kẻ tấn công chỉ cần giả làm nhân viên hợp pháp để thu thập trực tiếp từ nhân viên văn phòng **4 nhóm dữ liệu nhạy cảm**: *chính sách bảo mật, tài liệu nhạy cảm, cấu trúc mạng văn phòng và mật khẩu*.

> **Lưu ý 2 tầng — "Người bán hàng của tổ chức mục tiêu" (`tr. 14`):**
> - **Slide ghi gì:** *"Người bán hàng của tổ chức mục tiêu."*
> - **Bản chất chuẩn:** Dịch sát chữ từ *"Vendors of the target organization"* — bản chất là **nhà cung cấp / đối tác cung ứng dịch vụ, thiết bị** cho tổ chức mục tiêu (bảo trì, phần mềm, điện lạnh, chuyển phát...), không chỉ là nhân viên bán hàng.

```mermaid
flowchart LR
    subgraph CH["3 Kênh tiếp cận (tr. 12)"]
        C1["Online<br/>(Ẩn danh qua Internet)"]
        C2["Telephone<br/>(Giả mạo qua điện thoại)"]
        C3["Personal Approaches<br/>(Hỏi trực tiếp)"]
    end
    subgraph TG["5 Nhóm mục tiêu chung (tr. 14)"]
        T1["Tiếp tân & Hỗ trợ<br/>(Help Desk)"]
        T2["Giám đốc HTKT &<br/>Quản trị hệ thống"]
        T3["Nhà cung cấp (Vendors)<br/>của tổ chức"]
        T4["User & Client /<br/>Nhân viên văn phòng"]
    end
    subgraph DT["4 Dữ liệu văn phòng bị đánh cắp (tr. 15)"]
        D1["Chính sách bảo mật"]
        D2["Tài liệu nhạy cảm"]
        D3["Cấu trúc mạng văn phòng"]
        D4["Mật khẩu"]
    end
    C1 & C2 & C3 --> T1 & T2 & T3 & T4
    T4 --> D1 & D2 & D3 & D4
```

---

### Mục 4.4 — Kỹ thuật Social Engineering dựa trên con người (`Human-based`, `tr. 17–28`)

Slide chia toàn bộ kỹ thuật Social Engineering thành **2 nhánh lớn** (`tr. 17`): **Human-based** (thu thập thông tin nhạy cảm trực tiếp qua tương tác con người bằng cách khai thác *sự tin tưởng, sự sợ hãi và lòng muốn giúp đỡ*) và **Computer-based** (thực hiện với sự trợ giúp của máy tính, phần mềm và mạng).

Với nhánh **Human-based**, thủ đoạn phổ biến nhất là **mạo danh vai trò** (*Impersonation*, `tr. 18–22, 25`). Dù thay đổi vỏ bọc nào, kẻ tấn công đều đánh vào **1 trong 3 đòn tâm lý cốt lõi**: *lòng thương cảm* (sợ mất dự án, sợ bị đuổi việc), *nỗi sợ quyền lực / kiểm tra bất ngờ* (VIP, kiểm soát viên, Giám đốc tài chính), hoặc *vỏ bọc chuyên môn* (chủ đích dùng thuật ngữ kỹ thuật như **HVAC** để tạo uy tín giả):
- **Giả làm người dùng đầu cuối hợp pháp (`tr. 18–19`):** Gọi cho bàn trợ giúp (Help Desk) kêu quên mật khẩu, thêm áp lực cảm xúc (sợ mất dự án quảng cáo lớn, sợ bị sếp đuổi việc — `tr. 19`) khiến nhân viên động lòng reset mật khẩu và vô tình mở cửa vào mạng nội bộ.
- **Giả làm người dùng quan trọng / VIP (`tr. 18`):** Đóng vai thư ký giám đốc kinh doanh hoặc khách hàng VIP đang làm dự án cấp bách bị mất mật khẩu để ép xử lý vượt quy trình.
- **Giả làm nhân viên hỗ trợ kỹ thuật (`tr. 18`):** Gọi cho nhân viên báo tối qua hệ thống bị sập và yêu cầu cung cấp ID cùng Password để kiểm tra/khôi phục dữ liệu.
- **Giả mạo cơ quan/đơn vị hỗ trợ & đối tác (`tr. 20–22`):** Ba kịch bản điển hình trên slide gồm: (1) giả kiểm soát viên tiến hành kiểm tra bất ngờ kế hoạch khắc phục thảm họa, ép trả lời trong 10 phút (`tr. 20`); (2) giả đại diện bán hàng văn phòng New York dẫn đoàn khách hàng tham quan để dò hỏi biện pháp an ninh sau vụ xâm nhập website (`tr. 21`); (3) giả kỹ thuật viên *Aircon* đến kiểm tra hệ thống **HVAC** (*Heating, Ventilation, and Air Conditioning* — sưởi, thông gió, điều hòa) vì phòng máy quá nóng nhằm lẻn vào phòng máy chủ (`tr. 22`).
- **Mạo danh bên ủy quyền thứ ba (`tr. 25`):** Viện dẫn tên lãnh đạo cấp cao (*"Mr. George, Giám đốc tài chính, đã yêu cầu tôi lấy bản báo cáo tài chính"*) để ép giao tài liệu không qua xác minh.

Bên cạnh mạo danh, slide hệ thống hóa **7 kỹ thuật thu thập thụ động, xâm nhập vật lý và đảo ngược** (`tr. 23–26`):

| Kỹ thuật | Cơ chế cốt lõi (theo Slide) | Ví dụ minh họa |
|---|---|---|
| **Eavesdropping** (`tr. 23`) | Nghe lén hoặc đọc trộm trái phép hội thoại, tin nhắn dưới mọi hình thức (âm thanh, video, văn bản) qua đường dây điện thoại, email, tin nhắn tức thời. | Đứng sát bàn nghe nhân viên trao đổi thông tin mật qua điện thoại, hoặc chặn đọc tin nhắn tức thời. |
| **Shoulder Surfing** (`tr. 23`) | Nhìn trộm qua vai hoặc quan sát từ xa bằng ống nhòm để lấy mật khẩu, số CMND, số tài khoản... | Đứng phía sau quan sát nạn nhân gõ mật khẩu tại quán cà phê hoặc bàn làm việc. |
| **Dumpster Diving** (`tr. 24`) | *"Tìm kiếm kho báu của người khác trong thùng rác"* — lục thùng rác, hộp thư, thùng giấy máy in, mảnh ghi chú để gom hóa đơn điện thoại, thông tin liên lạc, hoạt động và tài chính. | Nhặt bảng in danh sách máy chủ hỏng hoặc hóa đơn giao dịch bị vứt nguyên vẹn chưa qua máy hủy giấy. |
| **In Person** (`tr. 25`) | Trực tiếp xuất hiện và khảo sát tại công ty để thu thập thông tin về công nghệ hiện tại và thông tin liên lạc. | Đóng vai khách đến liên hệ công tác để quan sát thiết bị mạng, nhãn máy in và bảng danh bạ treo hành lang. |
| **Tailgating** (`tr. 25`) | Kẻ giả mạo bám theo người có thẩm quyền (slide mô tả kèm đeo thẻ ID giả) để lọt qua cánh cửa kiểm soát an ninh vào khu vực bảo vệ chặt chẽ. | Đi sát sau lưng nhân viên vừa quẹt thẻ từ và lách vào trước khi cửa kịp đóng khóa. |
| **Piggybacking** (`tr. 26`) | Người có thẩm quyền **chủ động cho phép** người không có thẩm quyền đi vào bằng cách giữ cửa mở sau khi bị thuyết phục (*"Tôi quên thẻ ID ở nhà. Vui lòng hãy giúp tôi"*). | Ôm thùng tài liệu vờ bận tay, nhờ nhân viên quẹt thẻ và giữ cửa thang máy/phòng máy giúp. |
| **Reverse Social Engineering** (`tr. 26`) | Đảo ngược thế chủ động: kẻ tấn công đóng giả người ở vị trí quyền lực/chuyên gia kỹ thuật qua **3 bước: phá hoại (*sabotage*) → tiếp thị (*advertising*) → hỗ trợ công nghệ (*assisting*)**, khiến chính nhân viên tự tìm đến và giao thông tin. | Lén làm gián đoạn mạng nội bộ, rồi để lại số hotline hỗ trợ kỹ thuật để nhân viên tự gọi cầu cứu và đọc mật khẩu. |

> **Lưu ý 2 tầng — Phân biệt `Tailgating` (`tr. 25`) vs `Piggybacking` (`tr. 26`):**
> - **Slide ghi gì:** `Tailgating` mô tả người giả mạo đeo thẻ ID giả đi qua cửa an ninh cùng/như người có thẩm quyền; `Piggybacking` mô tả người có thẩm quyền chủ động giữ cửa mở cho người nói *"quên thẻ ID ở nhà"*.
> - **Bản chất chuẩn:** Theo chuẩn CEH/quốc tế, ranh giới phân biệt cốt lõi là **sự đồng thuận (consent)**: **Tailgating** là bám đuôi lẻn vào mà người có thẩm quyền **không biết / không đồng ý**; còn **Piggybacking** là người có thẩm quyền **biết rõ và chủ động giúp/giữ cửa** do bị thuyết phục.

> **Lưu ý 2 tầng — Vị trí của `Eavesdropping` (`tr. 23`):**
> - **Slide ghi gì:** Xếp `Eavesdropping` trong nhánh **Human-based** nhưng ghi mở rộng *"cũng sử dụng với đường dây điện thoại, email, tin nhắn tức thời"*.
> - **Bản chất chuẩn:** Khi thi theo slide vẫn xếp `Eavesdropping` vào nhóm **Human-based**, nhưng cần hiểu nó là **thu thập thụ động** (không cần giao tiếp thuyết phục nạn nhân) và khi áp dụng lên email/đường truyền thì đã giao thoa sang kỹ thuật chặn bắt mạng (*Sniffing / Wiretapping*).

Slide cũng giới thiệu 3 bộ phim kinh điển minh họa tâm lý thao túng SE (`tr. 27–28`): *The Italian Job*, *Catch Me If You Can*, và *Matchstick Men* (2003, Nicolas Cage đóng vai kẻ lừa bán xổ số và máy lọc nước giá cắt cổ thu hơn 1 triệu USD).

---

### Mục 4.5 — Kỹ thuật Social Engineering dựa trên máy tính & Di động (`Computer-based`, `tr. 29–34`)

Nhánh **Computer-based** khai thác email, cửa sổ bật lên, trò chuyện trực tuyến và tin nhắn di động để tấn công trên quy mô rộng:

| Kỹ thuật | Cơ chế thực hiện | Mục tiêu / Ví dụ minh họa |
|---|---|---|
| **Pop-up Windows** (`tr. 29–30`) | Cửa sổ tự bật lên khi lướt web yêu cầu đăng nhập/đăng ký, hoặc giả trúng thưởng / cảnh báo virus giả (*Scareware*) khi bấm liên kết. | Pop-up *"1 Millionth visitor"* hoặc *"Internet Antivirus Pro Warning"* chuyển hướng sang web giả hoặc dụ tải *Keylogger, Trojan, Spyware*. |
| **Hoax Letters** (`tr. 29`) | Email cảnh báo giả về virus, Trojan, sâu máy tính có thể làm hại máy người dùng. | Gây hoang mang để nạn nhân tự xóa tệp hệ thống hoặc phát tán tin giả. |
| **Chain Letters** (`tr. 29`) | Thư dây chuyền hứa tặng quà miễn phí (tiền, phần mềm) kèm điều kiện người nhận phải **chuyển tiếp cho nhiều người khác**. | Thu thập địa chỉ email thật và gây nghẽn băng thông/hộp thư. |
| **Instant Chat Messenger** (`tr. 29`) | Trò chuyện trực tuyến với mục tiêu đã lựa chọn sẵn. | Khai thác dần thông tin cá nhân như họ tên, ngày sinh... qua hội thoại thân mật. |
| **Spam Email** (`tr. 29`) | Email rác không mong muốn, không liên quan gửi hàng loạt. | Thu thập thông tin tài chính, số an sinh xã hội và thông tin mạng. |
| **Phishing** (`tr. 31–32`) | Email giả mạo hợp pháp tự nhận từ ngân hàng/tổ chức uy tín kèm link hoặc pop-up dẫn sang trang web giả mạo giống hệt trang thật. | Giả mạo Citibank, MasterCard, HSBC, NatWest, Barclays yêu cầu *"re-validate account"* để cướp tài khoản và số thẻ. |
| **Tấn công qua SMS / Smishing** (`tr. 33`) | Gửi SMS khẩn cấp giả danh bộ phận bảo mật ngân hàng để lừa nạn nhân tự gọi vào số tổng đài ghi âm giả (*Smishing* kết hợp *Vishing*). | Tình huống chị Sang nhận SMS giả ngân hàng ACB yêu cầu gọi gấp rồi đọc số thẻ tín dụng/debit cho hệ thống ghi âm giả. |
| **Công cụ gián điệp SMS giả (`Fake SMS Spying Tool`)** (`tr. 34`) | Gửi email spam (*Baiting*) dụ người dùng tò mò tải ứng dụng hứa hẹn đọc trộm SMS của người khác để cài mã độc Trojan. | Gói tải về chứa các tệp thực thi độc hại xen kẽ như `SMS.exe`, `freetraial.exe`, `smstrrap.exe`. |

> **Lưu ý 2 tầng — "Face SMS Spying Tool" (`tr. 34`):**
> - **Slide ghi gì:** Tiêu đề ghi *"Face SMS Spying Tool"*, các tệp thực thi ghi `SMS.exe`, `freetraial.exe`, `smstrrap.exe`.
> - **Bản chất chuẩn:** Lỗi gõ chữ của **"Fake SMS Spying Tool"** (công cụ gián điệp SMS giả mạo) — đánh vào tính tò mò để lừa tải Trojan qua email spam (*Screenshot of a spammed email*).

```mermaid
flowchart TB
    SE["Kỹ thuật Social Engineering (tr. 17)"] --> HB["Human-based<br/>(Tin tưởng • Sợ hãi • Giúp đỡ)"]
    SE --> CB["Computer-based<br/>(Hỗ trợ bởi máy tính & mạng)"]
    HB --> H1["Mạo danh (Impersonation)<br/>User • VIP • HTKT • Đối tác HVAC • Bên thứ 3"]
    HB --> H2["Thu thập thụ động<br/>Eavesdropping • Shoulder Surfing<br/>Dumpster Diving • In Person"]
    HB --> H3["Xâm nhập vật lý<br/>Tailgating (không đồng thuận)<br/>Piggybacking (giữ cửa giúp)"]
    HB --> H4["Reverse SE<br/>Phá hoại → Tiếp thị → Hỗ trợ"]
    CB --> C1["Web & Email<br/>Pop-up • Hoax • Chain Letters<br/>Spam • Phishing"]
    CB --> C2["Chat & Di động<br/>Instant Chat • SMS/Smishing<br/>Fake SMS Spying Tool (Trojan)"]
```

---

### Mục 4.6 — Mối đe dọa nội bộ (`Insider Threat`) & Ma trận xâm nhập – phòng chống (`tr. 35–38`)

Slide nhấn mạnh thống kê then chốt: **`60%` các cuộc tấn công xảy ra phía sau tường lửa**; tấn công từ bên trong dễ khởi động, dễ thành công và rất khó phòng chống (`tr. 35`).

**2 động cơ chính của tấn công nội bộ (`tr. 35–36`):**
1. **Gián điệp (*Spying*):** Đối thủ cạnh tranh cài người vượt qua vòng phỏng vấn để thâm nhập hợp pháp vào doanh nghiệp nhằm đánh cắp bí mật hoặc phá hoại.
2. **Trả thù (*Revenge*) / Nhân viên bất mãn (`tr. 35–36`):** Thường khởi nguồn từ cá nhân sống nội tâm, khó đối phó căng thẳng/xung đột và thất vọng với công việc. Họ có thể tuồn bí mật công ty và sở hữu trí tuệ ra ngoài cho đối thủ — sơ đồ `tr. 36` minh họa nhân viên bất mãn đưa dữ liệu qua mạng công ty bằng kỹ thuật giấu tin ***Steganography*** để vượt mặt bộ lọc.

**6 biện pháp ngăn chặn mối đe dọa nội bộ (`tr. 37`):** *Tách biệt và luân phiên nhiệm vụ* (*Separation & Rotation of Duties*), *Tối thiểu đặc quyền* (*Least Privilege*), *Kiểm soát truy cập* (*Access Control*), *Ghi nhật ký và kiểm toán* (*Logging & Auditing*), *Pháp lý và chính sách* (*Legal, Policies*), và *Lưu trữ dữ liệu quan trọng*. Kết luận: **Không có một giải pháp đơn lẻ nào** ngăn chặn triệt để được mối đe dọa nội bộ.

> **Lưu ý 2 tầng — "Đăng nhập và kiểm toán" (`tr. 37`):**
> - **Slide ghi gì:** Một trong 6 biện pháp chống mối đe dọa nội bộ ghi *"Đăng nhập và kiểm toán"*.
> - **Bản chất chuẩn:** Lỗi dịch máy từ **"Logging and Auditing"** — trong ATTT, *Logging* là **Ghi nhật ký hệ thống** (lưu vết hành vi để kiểm tra/điều tra), KHÔNG phải hành động "đăng nhập" (*Login*).

```mermaid
flowchart LR
    subgraph INS["Mối đe dọa nội bộ — 60% xảy ra sau tường lửa (tr. 35–36)"]
        I1["Gián điệp (Spying)<br/>Đối thủ cài người qua phỏng vấn"]
        I2["Trả thù (Revenge)<br/>Nhân viên bất mãn tuồn bí mật<br/>(dùng Steganography ra ngoài)"]
    end
    subgraph DEF["6 Lớp ngăn chặn nội bộ (tr. 37 — không có 1 giải pháp duy nhất)"]
        D1["Tách biệt & Luân phiên nhiệm vụ"]
        D2["Tối thiểu đặc quyền (Least Privilege)"]
        D3["Kiểm soát truy cập (Access Control)"]
        D4["Ghi nhật ký & Kiểm toán (Logging & Auditing)*"]
        D5["Pháp lý & Chính sách"]
        D6["Lưu trữ dữ liệu quan trọng"]
    end
    I1 & I2 --> DEF
```

**Bảng đối ứng 8 cặp chiến thuật xâm nhập phổ biến và chiến lược phòng chống theo lĩnh vực rủi ro (`tr. 38`):**

| Lĩnh vực rủi ro | Chiến thuật của kẻ tấn công (`tr. 38`) | Chiến lược phòng chống tương ứng (`tr. 38`) |
|---|---|---|
| **Điện thoại (bàn trợ giúp)** | Mạo danh hoặc thuyết phục | Đào tạo nhân viên bàn trợ giúp không tiết lộ mật khẩu cũng như các thông tin khác qua điện thoại. |
| **Lối ra vào** | Truy cập vật lý trái phép *(slide ghi: "Không được phép truy cập vật lý")* | Quản lý thẻ an ninh chặt chẽ, đào tạo nhân viên và nhân viên an ninh. |
| **Văn phòng** | Shoulder surfing | Không gõ mật khẩu khi có người đứng gần (nếu buộc phải gõ thì thao tác thật nhanh). |
| **Điện thoại (bàn trợ giúp)** | Mạo danh các cuộc gọi trợ giúp | Gán một **mã PIN** cho mỗi nhân viên mà bàn hỗ trợ phục vụ *(xem lưu ý 2 tầng bên dưới)*. |
| **Văn phòng** | Lang thang qua các phòng tìm phòng đang mở | **Hộ tống tất cả các khách** ra vào công ty. |
| **Mail room (Phòng thư tín)** | Chèn các bản ghi nhớ giả mạo | Khóa và theo dõi chặt Mail Room. |
| **Phòng máy / Phòng điện thoại riêng** | Truy cập trái phép, tháo dỡ thiết bị hoặc gắn thiết bị phân tích giao thức / nghe lén *(slide ghi: "đính kèm một số giao thức")* để lấy dữ liệu mật | Luôn khóa phòng server, phòng điện thoại riêng và cập nhật kiểm kê thiết bị. |
| **Điện thoại và hệ thống PBX** | Ăn cắp số điện thoại để truy cập | Kiểm soát cuộc gọi quốc tế/đường dài, truy vết cuộc gọi và từ chối chuyển tiếp cuộc gọi. |

> **Lưu ý 2 tầng — Các lỗi dịch trong Bảng `tr. 38`:**
> - **"Gán một mã PIN cho mỗi nhân viên bàn hỗ trợ giúp đỡ":** Gốc CEH là *"Assign a PIN to each employee that the help desk supports"* — nghĩa là cấp **mã PIN xác thực cho từng nhân viên (người dùng) mà bàn hỗ trợ phục vụ**, để khi gọi lên xin cấp lại mật khẩu thì Help Desk hỏi mã PIN xác minh người gọi, chứ không phải cấp PIN cho riêng người trực tổng đài.
> - **"Không được phép truy cập vật lý" & "đính kèm một số giao thức":** Lần lượt dịch gãy từ *"Unauthorized physical access"* (**Truy cập vật lý trái phép**) và *"attach a protocol analyzer"* (**gắn thiết bị phân tích giao thức / nghe lén mạng**).

---

### Mục 4.7 — Mạo danh trên Mạng xã hội & Ăn cắp danh tính (`Identity Theft`, `tr. 39–57`)

Mạng xã hội chứa lượng lớn dữ liệu cá nhân (họ tên, quê quán, trường lớp, bạn bè, chức vụ, lịch sử công tác). Kẻ tấn công lập tài khoản giả danh bạn bè, đồng nghiệp hoặc nhân sự để kết bạn, kéo nhân viên vào nhóm giả và thu thập dần thông tin phục vụ các bước xâm nhập tiếp theo (`tr. 40`).

Slide minh họa cách thông tin bị rò rỉ trên **5 nền tảng mạng xã hội** (`tr. 41–45`):
- **LinkedIn (`tr. 41`):** Phơi bày hồ sơ nghề nghiệp chi tiết như vị trí hiện tại, quá khứ công tác, học vấn và danh sách đồng nghiệp đề xuất (ví dụ hồ sơ *Chris Stone*).
- **Facebook (`tr. 42`):** Tạo nhóm giả mạo *"nhân viên của công ty"*, dùng danh tính giả mời hoặc kết bạn với nhân viên thật để moi ngày sinh, trường lớp, quê quán, vợ/chồng... rồi ghép thành vỏ bọc nhân viên nhằm xâm nhập trụ sở tòa nhà.
- **Twitter (`tr. 43`), Orkut (`tr. 44`), MySpace (`tr. 45`):** Lộ số điện thoại di động (tính năng *"Let others find me by my phone number"* trên Twitter), địa chỉ email, ngày sinh, tình trạng hôn nhân, nơi ở và mạng lưới bạn bè.

Đối với doanh nghiệp, mạng xã hội kéo theo **2 rủi ro kép** (`tr. 46`): nhân viên có xu hướng tin tưởng các thông điệp đến từ tài khoản giống đồng nghiệp nên dễ vô tình lộ thông tin mật (mã nguồn phần mềm, lịch trình, quy trình), đồng thời mạng xã hội trở thành kênh phát tán mã độc tốc độ cao (slide nêu đích danh sâu **Koobface** nhắm vào người dùng mạng xã hội, hoặc tải phải phần mềm độc hại chứa cửa hậu vào mạng nội bộ).

**Ăn cắp danh tính (`Identity Theft`, `tr. 47–57`)** xảy ra khi kẻ gian đánh cắp tên và thông tin nhận dạng cá nhân (như **số an sinh xã hội — SSN**, **bằng lái xe**...) để sử dụng cho mục đích gian lận (`tr. 50`). Không gian ảo khiến việc thu thập và lạm dụng danh tính dễ dàng hơn nhiều. Slide trích **5 con số thống kê** (`tr. 49`, nguồn `spendonlife.com`): **`11.1 triệu`** người trưởng thành là nạn nhân; tổng thiệt hại gian lận **`$54 tỷ`**; **`75%`** các cuộc tấn công lừa đảo nhắm vào **tài khoản thẻ tín dụng**; chỉ **`13%`** nạn nhân biết mình đã bị mất cắp danh tính; và **`4.8%`** phần trăm số lượng nạn nhân bị lừa đảo Identity.

Quy trình ăn cắp danh tính được minh họa qua **Case study *Steven Charles*** (`San Diego CA 92130`, `tr. 51–56`) gồm **3 bước liên hoàn**:

| Bước | Hành động của kẻ tấn công (`tr. 52–56`) | Kết quả đạt được |
|---|---|---|
| **Bước 1 — Thu thập bằng chứng phụ** (`tr. 52`) | Lấy hóa đơn điện thoại, điện, nước của Steven qua *Dumpster Diving*, trộm thư tín giấy (*Stolen Mail* — slide gõ nhầm **"Sotolen Email"**), hoặc trộm tại chỗ. | Có tên đầy đủ, địa chỉ gốc và hóa đơn tiện ích mang tên Steven làm bằng chứng phụ. |
| **Bước 2 — Hợp thức hóa giấy tờ tùy thân** (`tr. 53–54`) | Đến Sở giao thông (*DMV*) báo mất bằng lái xe, đưa hóa đơn trộm được làm bằng chứng, khai vừa chuyển địa chỉ mới, điền **2 mẫu đơn** (cấp lại bằng lái + đổi địa chỉ) và chụp ảnh mặt mình. | Nhận được **bằng lái xe thật** mang *tên Steven Charles + địa chỉ mới + ảnh gương mặt kẻ tấn công*. |
| **Bước 3 — Khai thác tài chính** (`tr. 55–56`) | Tới ngân hàng nơi Steven đã có tài khoản, báo *"không nhớ số tài khoản"* nhờ tìm theo tên và địa chỉ, xuất trình bằng lái xe mới (khớp ảnh mặt kẻ tấn công) để mở thẻ tín dụng mới. | Mua sắm hàng ngàn USD, vay mua xe, xin hộ chiếu mới, mở tài khoản ngân hàng hoặc đóng dịch vụ tiện ích; Steven thật nhận sao kê nợ thẻ **`$40,000`** (`tr. 56`). |

> **Lưu ý 2 tầng — "Sotolen Email" (`tr. 52`):**
> - **Slide ghi gì:** *"sử dụng Dumpster Diving, Sotolen Email, hoặc ăn chộm tại chỗ."*
> - **Bản chất chuẩn:** Lỗi chính tả của **"Stolen Mail"** (trộm thư tín giấy gửi qua hộp thư vật lý chứa hóa đơn điện, nước, điện thoại — không chỉ là email điện tử).

```mermaid
flowchart LR
    S1["Bước 1: Trộm hóa đơn phụ<br/>(Dumpster Diving • Stolen Mail*<br/>trộm tại chỗ — tr. 52)"] --> S2["Bước 2: Đổi bằng lái thật tại DMV<br/>(2 đơn: cấp lại + đổi địa chỉ<br/>tên Steven + ảnh kẻ gian — tr. 53–54)"]
    S2 --> S3["Bước 3: Mở thẻ tín dụng tại NH<br/>(Báo quên STK, chìa bằng lái mới<br/>→ Steven nợ $40,000 — tr. 55–56)"]
    S3 --> ST["Thống kê tr. 49:<br/>11.1M nạn nhân • $54B gian lận<br/>75% thẻ tín dụng • 13% tự biết • 4.8%"]
```

---

### Mục 4.8 — Hệ thống biện pháp đối phó Social Engineering & Ăn cắp danh tính (`tr. 58–66`)

Vì con người là mắt xích không thể vá bằng phần mềm, tổ chức phải phối hợp đồng bộ **3 tầng phòng thủ** (`tr. 59–62`):

| Tầng đối phó | Biện pháp cụ thể theo Slide (`tr. 59–62`) | Mục đích & Ví dụ áp dụng |
|---|---|---|
| **Chính sách & Đào tạo** (`tr. 59–60`) | Xây dựng chính sách bảo mật rõ ràng (phân quyền, xác minh danh tính trước khi cung cấp thông tin, tiêu hủy tài liệu); tổ chức **đào tạo nhận thức SE** định kỳ; thiết lập **nguyên tắc hoạt động** bảo vệ thông tin nhạy cảm và ủy quyền tài nguyên. | Giúp nhân viên nhận diện kịch bản mạo danh, hiểu đúng quy trình xác minh và không xử lý ngoài luồng. |
| **4 trụ cột quản trị vận hành** (`tr. 61`) | (1) **Phân loại thông tin** theo 4 mức: *tối mật, độc quyền, sử dụng nội bộ, sử dụng công cộng*; (2) **Đặc quyền truy cập** — tài khoản quản trị và người dùng phải được ủy quyền thích hợp; (3) **Kiểm tra nhân viên & xử lý đình chỉ đúng đắn** (kiểm tra lý lịch hình sự, thu hồi quyền khi thôi việc vì nhân viên bị sa thải dễ bị mua chuộc); (4) **Ứng phó sự cố thích hợp** *(slide ghi: "tần xuất phản hồi thích hợp")*. | Ngăn người không đủ thẩm quyền tiếp cận tài liệu mật và bịt nhanh lỗ hổng nhân sự nghỉ việc/bị kỷ luật. |
| **3 lớp kỹ thuật & Quản lý thay đổi** (`tr. 62`) | (1) **Xác thực hai thành phần (*2FA*)** thay mật khẩu tĩnh cho dịch vụ mạng nguy cơ cao như **VPN** và **Modem Pool**; (2) **Anti-Virus / Anti-Phishing nhiều lớp** tại cả **đầu cuối (endpoint)** và **Mail Gateway**; (3) **Quản lý thay đổi có văn bản hóa (*Change Management*)**, bảo mật hơn quy trình tự phát (**ad-hoc**). | Kể cả khi mật khẩu tĩnh bị lừa mất, kẻ xấu vẫn không vào được VPN; lọc email độc hại trước khi tới hộp thư nhân viên. |

**Giải thích sâu — Vì sao `2FA` bảo vệ `VPN` và `Modem Pool` khi lộ mật khẩu tĩnh (`tr. 62`)?**

1. **Phân biệt mật khẩu tĩnh (1 yếu tố) và Xác thực hai thành phần (`2FA`):**
   - **Mật khẩu tĩnh** chỉ là xác thực **1 yếu tố** (*thứ bạn biết* — *Something you know*): chuỗi mật khẩu cố định, ai biết là đăng nhập được.
   - **Xác thực hai thành phần (`2FA` — Two-Factor Authentication)** bắt buộc kết hợp **2 yếu tố thuộc 2 nhóm khác nhau** trong 3 nhóm chuẩn:
     - *Thứ bạn biết:* mật khẩu, mã PIN.
     - *Thứ bạn có:* điện thoại nhận mã OTP (đổi mỗi 30 giây), thẻ thông minh, hoặc thiết bị phần cứng (*hard token* / USB bảo mật).
     - *Thứ thuộc về bạn:* vân tay, khuôn mặt.
2. **Vì sao `VPN` và `Modem Pool` là dịch vụ mạng nguy cơ cao?**
   - **VPN (*Virtual Private Network*):** Là "cổng đường hầm" cho phép kết nối từ Internet bên ngoài đi thẳng vào **mạng nội bộ doanh nghiệp** (nơi đặt máy chủ, cơ sở dữ liệu). Kẻ xấu vào được VPN coi như đã ngồi sẵn bên trong văn phòng.
   - **Modem Pool (*cụm modem quay số*):** Công nghệ truy cập từ xa thời trước (xuất hiện trong giáo trình CEH gốc) — doanh nghiệp đặt dãy modem nối đường dây điện thoại để nhân viên đi công tác quay số (*dial-up*) vào thẳng mạng nội bộ, thậm chí **đi vòng qua tường lửa Internet**.
   - **Điểm chung:** Cả hai đều là **cửa ngõ truy cập từ xa trực tiếp vào lõi mạng nội bộ**, chỉ cần bị xuyên thủng là kẻ xấu kiểm soát sâu từ xa mà không cần đột nhập vật lý vào tòa nhà.
3. **Tại sao kể cả khi mật khẩu tĩnh bị lừa mất, kẻ xấu vẫn không vào được VPN?**
   - Trong tấn công Social Engineering (gọi điện giả IT Help Desk, nhìn trộm *Shoulder Surfing*, gửi email *Phishing*), thứ kẻ tấn công dễ lấy được nhất là **mật khẩu tĩnh** (*thứ nạn nhân biết*).
   - *Nếu chỉ dùng mật khẩu tĩnh:* Kẻ xấu lừa được mật khẩu lúc sáng → tối về nhà tự gõ vào cổng VPN → **vào thẳng mạng công ty**.
   - *Nếu bật `2FA` (Mật khẩu + OTP/Token):* Khi kẻ xấu nhập đúng mật khẩu vừa lừa được, cổng VPN lập tức chặn ở **lớp khóa thứ hai** và yêu cầu mã OTP 6 số ngẫu nhiên (chỉ có hiệu lực 30–60 giây trên điện thoại hoặc thiết bị token vật lý đang nằm trong tay nhân viên). Vì kẻ xấu **không sở hữu thiết bị vật lý đó**, mật khẩu tĩnh một mình trở nên vô dụng và phiên đăng nhập bị từ chối.
4. **Mở rộng thực tế (vì sao `2FA` không bất bại 100%):**
   - `2FA` chặn cực tốt kịch bản *lộ mật khẩu tĩnh*, nhưng vẫn có thể bị vượt qua nếu kẻ tấn công lừa **theo thời gian thực** (gọi điện/tạo web Phishing dụ nạn nhân đọc luôn mã OTP ngay lúc đó, hoặc gửi liên tục thông báo xác nhận *MFA Fatigue* để nạn nhân bấm nhầm *"Đồng ý"*). Vì vậy phải kết hợp đồng bộ **đào tạo nhận thức con người + `2FA` + phòng thủ nhiều lớp**, không dựa vào một biện pháp đơn lẻ.

> **Lưu ý 2 tầng — Lỗi dịch trên `tr. 61–62`:**
> - **"Tần xuất phản hồi thích hợp" (`tr. 61`):** Dịch nhầm chữ *Incident* trong **"Proper Incident Response"** — bản chất là **Ứng phó sự cố thích hợp**, không phải "tần suất".
> - **"Thay đổi công tác quản lý: thay đổi quy trình quản lý tài liệu..." (`tr. 62`):** Gốc CEH là **"Change Management: A documented change management process is more secure than an ad-hoc process"** — nghĩa là **quy trình quản lý thay đổi được văn bản hóa** bảo mật hơn xử lý tùy tiện (*ad-hoc*).

Riêng với email giả mạo, slide nêu **5 dấu hiệu phát hiện Email Phishing** (`tr. 63`): (1) chứa liên kết dẫn tới trang web giả yêu cầu nhập thông tin cá nhân (mẹo kiểm tra trong ảnh `tr. 63`: di chuột qua link hiển thị `www.hsbc.com/user/verification.aspx` sẽ lộ địa chỉ IP thật là `108.214.65.147`); (2) trông như đến từ ngân hàng, tổ chức tài chính, công ty hoặc mạng xã hội; (3) trông như đến từ người quen trong danh bạ email; (4) yêu cầu gọi một số điện thoại để đọc số tài khoản, số điện thoại, mật khẩu; (5) chèn logo và nội dung sao chép trực tiếp từ trang web hợp pháp.

**2 công cụ chống lừa đảo (`tr. 64–65`):**
- **Netcraft** (`netcraft.com`, `tr. 64`): Thanh công cụ trình duyệt giúp đánh giá mức độ rủi ro, tuổi đời và máy chủ lưu trữ của trang web đang mở.
- **PhishTank** (`phishtank.com`, `tr. 65`): Cơ sở dữ liệu cộng đồng cho phép người dùng **gửi (*Submit*)** liên kết nghi ngờ, **xác minh chéo (*Verify*)**, tra cứu nhanh *"Is it a phish?"* và tích hợp qua API miễn phí.

**9 biện pháp cá nhân đối phó đánh cắp Identity (`tr. 66`):** (1) bảo quản hoặc **xé nhỏ** mọi tài liệu chứa thông tin cá nhân; (2) giữ hòm thư an toàn, lấy và dọn thư nhanh; (3) bảo đảm tên không nằm trong danh sách người tiếp thị; (4) nghi ngờ và xác minh lại mọi yêu cầu dữ liệu cá nhân; (5) kiểm tra sao kê thẻ tín dụng thường xuyên; (6) không bao giờ để thẻ tín dụng ngoài tầm nhìn; (7) bảo vệ thông tin cá nhân khi công bố công khai; (8) không đưa thông tin cá nhân qua điện thoại; (9) không hiển thị số tài khoản hay thông tin liên lạc trừ khi bắt buộc.

```mermaid
flowchart TB
    L1["Tầng 1: Chính sách & Đào tạo (tr. 59–60)<br/>Chính sách rõ ràng • Đào tạo nhận thức SE • Nguyên tắc hoạt động"]
    L2["Tầng 2A: 4 trụ cột quản trị (tr. 61)<br/>Phân loại 4 mức • Đặc quyền • Lý lịch & Đình chỉ • Ứng phó sự cố*"]
    L2B["Tầng 2B: 3 lớp kỹ thuật (tr. 62)<br/>2FA (VPN & Modem Pool) • AV/Anti-Phishing (Endpoint + Mail GW) • Change Mgmt văn bản hóa"]
    L3["Tầng 3: Phát hiện Email & Cá nhân (tr. 63–66)<br/>Hover link soi URL/IP • Netcraft & PhishTank • 9 nguyên tắc chống Identity Theft"]
    L1 --> L2 & L2B
    L2 & L2B --> L3
```

---

### Mục 4.9 — Thử nghiệm xâm nhập Social Engineering (`Penetration Testing`, `tr. 67–74`)

Thử nghiệm xâm nhập SE (*SE PenTest*) được thực hiện nhằm **thử nghiệm sức mạnh của yếu tố con người** trong chuỗi bảo mật tổ chức và **nâng cao nhận thức bảo mật cho nhân viên** (`tr. 68`). Vì quá trình thử nghiệm đụng chạm trực tiếp đến **pháp lý, quyền riêng tư** và có thể gây tình huống lúng túng cho doanh nghiệp, người kiểm thử (*Pen Tester*) phải hết sức cẩn trọng, chuyên nghiệp và hội tụ **4 kỹ năng**: *kỹ năng làm việc tốt giữa các cá nhân*, *kỹ năng giao tiếp tốt*, *trò chuyện thân thiện tự nhiên*, và *sáng tạo*.

Trước khi triển khai kịch bản tấn công giả lập, Pen Tester bắt buộc đi qua **quy trình chuẩn bị chuẩn** (`tr. 69`): **Có được sự ủy quyền quản lý rõ ràng** (ghi rõ phạm vi phòng ban, nhân viên, mức xâm nhập vật lý) → **Xác định phạm vi thử nghiệm** → Nhận danh sách email và thông tin liên lạc định trước → Nếu dữ liệu chưa đủ hoặc chưa hợp lệ thì thu thập bổ sung bằng *Dumpster diving*, đoán email, USENET, công cụ tìm kiếm, **Email Extractor** và kỹ thuật **Footprinting** cho tới khi hợp lệ → **Tạo kịch bản với bối cảnh cụ thể**.

**3 phương thức thực thi thử nghiệm SE (`tr. 70–72`):**

| Kênh thử nghiệm | Các kịch bản triển khai trên Slide | Công cụ / Ghi nhận kết quả |
|---|---|---|
| **Sử dụng Email** (`tr. 70`) | (1) Gửi email giả quản trị mạng, HTKT hoặc bộ phận khác viện lý do khẩn cấp xin mật khẩu; (2) Gửi email đính kèm tệp độc hại giả lập và theo dõi ai mở tệp; (3) Gửi email lừa đảo giả ngân hàng (phải có sự cho phép). | Dùng **ReadNotify** theo dõi phản ứng mở email/tệp đính kèm; lập tài liệu ghi nhận toàn bộ thông tin trích xuất và nạn nhân tương ứng. |
| **Sử dụng Điện thoại** (`tr. 71`) | Lần lượt 7 kịch bản: giả đồng nghiệp → giả người dùng quan trọng (VIP) → giả nhân viên HTKT → viện dẫn người quan trọng trong tổ chức → hứa phần thưởng đổi thông tin cá nhân → đe dọa hậu quả nghiêm trọng (vô hiệu hóa tài khoản) → áp dụng **Reverse Social Engineering** để nạn nhân tự mang thông tin tới. | Đánh giá mức độ tuân thủ quy trình xác minh danh tính qua điện thoại của nhân viên và Help Desk. |
| **Trực tiếp (`In Person`)** (`tr. 72`) | 5 kịch bản: kết bạn tại quán ăn tự phục vụ (*cafeteria*) để moi tin → giả kiểm toán viên bên ngoài vào trụ sở → giả nhân viên kỹ thuật vào trụ sở → vượt cổng sau bằng thẻ ID giả hoặc **Piggyback** → nghe trộm (*Eavesdropping*) và **Shoulder Surfing**. | Tổng hợp toàn bộ bằng chứng tìm thấy thành **một báo cáo hoàn chỉnh**; luôn kiểm tra tính hợp pháp của từng bước. |

> **Lưu ý 2 tầng — "Tất cả các tài liệu được phục hồi thông tin" (`tr. 70`):**
> - **Slide ghi gì:** Nhánh `YES` trên `tr. 70` ghi *"Tất cả các tài liệu được phục hồi thông tin và tương ứng với từng nạn nhân"*.
> - **Bản chất chuẩn:** Lỗi dịch máy động từ *"Document"* trong **"Document all extracted info and corresponding targets"** — nghĩa đúng là **ghi chép / lập tài liệu báo cáo toàn bộ thông tin trích xuất được gắn với từng nạn nhân** để tổ chức khắc phục và đào tạo lại.

```mermaid
flowchart TB
    P1["1. Ủy quyền quản lý & Phạm vi (tr. 69)"] --> P2["2. Thu thập thông tin<br/>(Footprinting • Dumpster Diving • Email Extractor)"]
    P2 --> P3["3. Tạo kịch bản cụ thể"]
    P3 --> E1["Email (tr. 70)<br/>Giả HTKT / File độc / Ngân hàng<br/>Theo dõi: ReadNotify"]
    P3 --> E2["Điện thoại (tr. 71)<br/>7 kịch bản giả danh • Hứa thưởng<br/>Đe dọa • Reverse SE"]
    P3 --> E3["Trực tiếp In-Person (tr. 72)<br/>Cafeteria • Kiểm toán/Kỹ thuật<br/>Thẻ giả/Piggyback • Shoulder Surfing"]
    E1 & E2 & E3 --> R["Tổng hợp báo cáo bằng chứng (Document*) & Đào tạo lại"]
```

---

### Tổng hợp 12 bẫy trắc nghiệm trọng tâm Bài 3

1. **Tường lửa, IDS, antivirus có chặn được SE không? (`tr. 8, 15`):** KHÔNG — không có phần mềm/phần cứng nào một mình chặn triệt để được SE vì nó đánh vào yếu tố con người hợp pháp.
2. **"Nhiều đơn vị tổ chức" (`tr. 7`) & Thứ tự 4 bước (`tr. 10`):** Nhiều chi nhánh/phòng ban làm doanh nghiệp **dễ bị tấn công hơn**; thứ tự đúng là *Nghiên cứu công ty → Lựa chọn nạn nhân (bất mãn) → Phát triển quan hệ → Khai thác quan hệ*.
3. **Tiêu đề nhầm "Injection" (`tr. 12`):** Bộ 3 *Online, Telephone, Personal Approaches* thuộc **Social Engineering**, không phải SQL/Command Injection.
4. **`Tailgating` vs `Piggybacking` (`tr. 25–26`):** Không đồng thuận / lẻn bám đuôi = **Tailgating**; có đồng thuận / nhân viên giữ cửa giúp (*"quên thẻ ID ở nhà"*) = **Piggybacking**.
5. **`Reverse Social Engineering` (`tr. 26`):** Không phải nạn nhân lừa ngược hacker — kẻ tấn công tạo sự cố trước (*phá hoại → tiếp thị → hỗ trợ*) để nạn nhân tự tìm đến giao thông tin.
6. **`Hoax` vs `Chain Letters` & 2 kịch bản SMS (`tr. 29, 33–34`):** Hoax = cảnh báo virus giả; Chain = quà tặng miễn phí ép chuyển tiếp; SMS `tr. 33` (ACB) = *Smishing + Vishing* đọc số thẻ; `tr. 34` (*Fake SMS Spying Tool*) = Email spam dụ tải Trojan.
7. **Insider Threat `60%` & `Steganography` (`tr. 35–36`):** **`60%`** các cuộc tấn công xảy ra phía sau tường lửa; nhân viên bất mãn có thể giấu dữ liệu bí mật bằng *Steganography*.
8. **Lỗi dịch `"Đăng nhập và kiểm toán"` (`tr. 37`) & `"mã PIN"` (`tr. 38`):** `"Đăng nhập"` dịch nhầm từ *Logging* (**Ghi nhật ký & kiểm toán**). `"Mã PIN"` cấp cho **từng nhân viên mà bàn hỗ trợ phục vụ** (*each employee that the help desk supports*).
9. **Case study *Steven Charles* (`tr. 52–56`) & `"Sotolen Email"`:** Dùng hóa đơn trộm qua *Dumpster Diving / Stolen Mail* (không phải Photoshop) ra Sở GTVT (DMV) cấp **bằng lái xe thật** gắn ảnh kẻ gian.
10. **Lỗi dịch `"tần xuất phản hồi"` & `ad-hoc` (`tr. 61–62`):** Bản chất là **Ứng phó sự cố thích hợp** (*Proper Incident Response*); quy trình *Change Management* **có văn bản hóa** bảo mật hơn quy trình tự phát (*ad-hoc*).
11. **2 dịch vụ ưu tiên `2FA` & 4 mức phân loại thông tin (`tr. 61–62`):** 2 dịch vụ 2FA = **VPN & Modem Pool**; AV/Anti-Phishing đặt ở **Endpoint & Mail Gateway**; 4 mức phân loại = *tối mật, độc quyền, sử dụng nội bộ, sử dụng công cộng*.
12. **Điều kiện tiên quyết PenTest & 4 công cụ (`tr. 64–65, 69–70`):** Bước 1 bắt buộc là **ủy quyền quản lý rõ ràng**. *Email Extractor* = thu thập email (`tr. 69`); *ReadNotify* = theo dõi mở email/file (`tr. 70`); *Netcraft* = thanh công cụ đánh giá web (`tr. 64`); *PhishTank* = CSDL cộng đồng chống Phishing (`tr. 65`).
