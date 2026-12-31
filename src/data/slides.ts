import { SlideModule } from '../types/slides';

export const SLIDES: SlideModule[] = [
  {
    id: 'slide-1',
    order: 1,
    shortTitle: 'Bài 1',
    title: 'Tổng quan về An toàn thông tin',
    pdfFile: 'bai_1_tong_quan_ve_attt.pdf',
    pageCount: 60,
    status: 'ready',
    topology: 'governance',
    summary:
      'Khái niệm ATTT, mô hình IS/CBIS, chuỗi Threat–Weakness–Vulnerability–Risk, tam giác CIA & chỉ số Availability, 4 thành phần ATTT (PDCA, SIEM, Chính sách), 7 vùng hạ tầng CNTT và 3 mô hình phòng vệ nhiều lớp.',
    sections: [
      {
        id: 'b1-s1',
        title: '1.1 Khái quát, IS / CBIS & Chuỗi 4 khái niệm nền tảng',
        slidePages: 'tr. 3–26',
        summary:
          'Hiểu bản chất ATTT (bảo vệ cả thông tin lẫn thành phần/hệ thống xử lý thông tin), phân biệt IT Security với Information Assurance, mô hình vận hành IS/CBIS và chuỗi nhân–quả 4 khái niệm Weakness → Vulnerability → Threat → Risk.',
        bullets: [
          'ATTT (Information Security): bảo vệ chống truy nhập, sử dụng, tiết lộ, sửa đổi, hoặc phá hủy thông tin trái phép — bao gồm cả hệ thống quản lý, lưu trữ, xử lý và trao đổi thông tin (tr. 19).',
          '5 thành phần CBIS (tr. 23): Hardware (phần cứng), Software (phần mềm), Databases (CSDL), Networks (mạng truyền dẫn), Procedures (quy trình kết hợp 4 thành phần trên).',
          'Quy tắc vàng (tr. 26): Không thể triệt tiêu hết Mối đe dọa (Threat), nhưng có thể giảm thiểu Lỗ hổng (Vulnerability) để hạ Nguy cơ (Risk).',
        ],
        diagrams: [
          {
            id: 'b1-is-model',
            caption: 'Hình 1.1: Mô hình vận hành Hệ thống thông tin (IS) và tương tác môi trường (tr. 22)',
          },
          {
            id: 'b1-risk-chain',
            caption: 'Hình 1.2: Quan hệ tập con Weakness ⊃ Vulnerability kết hợp Threat tạo thành Risk (tr. 25–26)',
          },
        ],
        table: {
          headers: ['Khái niệm', 'Bản chất cốt lõi', 'Ví dụ CNTT (Web bán hàng)'],
          rows: [
            ['IT Security', 'Bảo vệ hệ thống CNTT khỏi tấn công mạng', 'Cấu hình tường lửa, vá lỗ hổng web'],
            ['Information Assurance', 'Đảm bảo thông tin không mất do sự cố (thiên tai, hỏng hóc…)', 'Sao lưu ngoại vi (offsite backup)'],
            ['Weakness (Điểm yếu)', 'Khiếm khuyết/lỗi tồn tại bên trong hệ thống', 'Code form đăng nhập không lọc ký tự đặc biệt'],
            ['Vulnerability (Lỗ hổng)', 'Điểm yếu cho phép mối đe dọa khai thác gây hại', 'Có thể chèn SQL Injection để rút bảng users'],
            ['Threat (Mối đe dọa)', 'Hành động/tác nhân có thể gây hư hại tài nguyên', 'Tin tặc / bot quét lỗ hổng tự động 24/7'],
            ['Risk (Nguy cơ)', 'Tiềm năng mối đe dọa khai thác lỗ hổng', 'Khả năng lộ 100.000 tài khoản qua SQLi'],
          ],
        },
        example: {
          title: 'Ví dụ phân biệt CBIS — Hệ thống đặt vé máy bay',
          content:
            'Hardware (máy chủ, điện thoại) + Software (app đặt vé, HĐH) + Databases (ghế trống, hồ sơ khách) + Networks (Internet, Wi-Fi) + Procedures (luật giữ ghế 15 phút, thanh toán xong mới xuất vé). Thiếu Procedures, 4 thành phần kỹ thuật không biết phối hợp để ra kết quả đúng.',
        },
        mentalModel: [
          'Bước 1 — Phân biệt tác nhân hay lỗi bên trong: Hỏi mô tả là hành động/tác nhân tấn công hay khiếm khuyết bên trong? Hành động/tác nhân = Threat.',
          'Bước 2 — Nếu là lỗi bên trong: Chỉ nêu khiếm khuyết = Weakness; nhấn mạnh kẻ xấu khai thác được = Vulnerability.',
          'Bước 3 — Nếu nói về khả năng ghép cả hai: Tiềm năng Threat khai thác Vulnerability gây hại = Risk.',
        ],
      },
      {
        id: 'b1-s2',
        title: '1.2 An toàn HTTT (ISS), Tam giác CIA & Chỉ số Availability',
        slidePages: 'tr. 24, 27–32',
        summary:
          'ISS đảm bảo 3 thuộc tính cốt lõi C–I–A cho thông tin và hệ thống. Với tính Sẵn dùng (Availability), cần thuộc công thức tính tỷ lệ phục vụ A và phân biệt rõ Uptime, Downtime, MTBF, MTTR, RTO.',
        diagrams: [
          {
            id: 'b1-availability-timeline',
            caption: 'Hình 1.3: Trục thời gian minh họa Uptime, Downtime, MTTR, RTO và MTBF (tr. 31)',
          },
        ],
        table: {
          headers: ['Thuộc tính / Chỉ số', 'Ý nghĩa & Từ khóa nhận diện', 'Hướng tối ưu'],
          rows: [
            ['Confidentiality (Bí mật)', 'Chỉ người có thẩm quyền được TRUY NHẬP (VD biện pháp: VPN)', 'Bảo vệ chống lộ lọt'],
            ['Integrity (Toàn vẹn)', 'Chỉ người có thẩm quyền được SỬA ĐỔI (gắn với validity & accuracy)', 'Không đổi / hợp lệ / chính xác'],
            ['Availability (Sẵn dùng)', 'Truy nhập được bất cứ khi nào có yêu cầu. A = Uptime / (Uptime + Downtime)', 'Càng gần 100% càng tốt'],
            ['Uptime / Downtime', 'TG cung cấp dịch vụ / TG ngừng cung cấp dịch vụ', 'Uptime ↑, Downtime ↓'],
            ['MTBF', 'TG trung bình GIỮA các sự cố (Mean Time Between Failures)', 'Càng LỚN càng tốt'],
            ['MTTR', 'TG trung bình THỰC TẾ ngừng để sửa chữa (Mean Time To Repair)', 'Càng NHỎ càng tốt'],
            ['RTO', 'TG mục tiêu tối đa cho phép để khôi phục (Recovery Time Objective)', 'Ngưỡng nghiệp vụ càng chặt càng tốt'],
          ],
        },
        example: {
          title: 'Ví dụ tính công thức A = Uptime / (Uptime + Downtime)',
          content:
            'Một website chạy trong 30 ngày (720 giờ), bị sập tổng cộng 7,2 giờ (Downtime = 7,2h), suy ra Uptime = 712,8h. Tỷ lệ phục vụ: A = 712,8 / (712,8 + 7,2) = 712,8 / 720 = 0,99 = 99%.',
        },
        mentalModel: [
          'Phân biệt MTTR vs RTO: MTTR là số đo thực tế trong quá khứ ("trung bình ta sửa mất 2 giờ"), còn RTO là mục tiêu/cam kết chịu đựng của nghiệp vụ ("sập phải khôi phục trong tối đa 1 giờ").',
          'Công thức tính Availability: Tử luôn là Uptime và mẫu là tổng (Uptime + Downtime), kết quả luôn nằm trong khoảng 0 đến 1 (0–100%).',
        ],
      },
      {
        id: 'b1-s3',
        title: '1.3 Bốn thành phần của An toàn thông tin',
        slidePages: 'tr. 33–44',
        summary:
          'Gồm 2 mảng kỹ thuật (An toàn máy tính & dữ liệu, An ninh mạng) và 2 mảng quản trị (Quản lý ATTT với chu trình PDCA, Chính sách ATTT với 3 trụ cột Vật lý–Tổ chức–Logic).',
        diagrams: [
          {
            id: 'b1-components-pdca',
            caption: 'Hình 1.4: Cây 4 thành phần ATTT & Chu trình PDCA của Hệ thống quản lý ATTT — ISMS (tr. 33–44)',
          },
        ],
        table: {
          headers: ['Thành phần / Chu trình', 'Nội dung cốt lõi trên slide'],
          rows: [
            ['Complete Network Security (tr. 37)', '5 mảng: Asset Discovery • Vulnerability Assessment • Intrusion Detection (NIDS, HIDS, FIM) • Behavioral Monitoring (Netflow, Packet Capture) • SIEM (Log Management, Event Correlation, Incident Response, Alarms)'],
            ['Plan (PDCA – tr. 41)', 'Establish the documented ISMS — Thiết lập tài liệu, phạm vi, chính sách ISMS'],
            ['Do (PDCA – tr. 41)', 'Implement and operate the ISMS — Triển khai công cụ và vận hành thực tế'],
            ['Check (PDCA – tr. 41)', 'Monitor and review the ISMS — Giám sát, kiểm toán và rà soát hiệu quả'],
            ['Act (PDCA – tr. 41)', 'Maintain and improve the effectiveness — Khắc phục sai sót, duy trì & cải tiến'],
            ['3 trụ cột Chính sách (tr. 42–43)', 'Physical (khóa cửa, camera, thẻ từ) • Organizational (nhân sự, đào tạo, kỷ luật) • Logical (mật khẩu, Biometric, phân quyền truy cập)'],
          ],
        },
        mentalModel: [
          'Bảo vệ bên trong máy/file: Thuộc mảng Máy tính & dữ liệu.',
          'Bảo vệ đường truyền/biên mạng: Thuộc mảng An ninh mạng.',
          'Hoạt động vận hành/kiểm toán/đào tạo/PDCA: Thuộc mảng Quản lý ATTT.',
          'Quy định bắt buộc (vật lý/tổ chức/logic): Thuộc mảng Chính sách ATTT.',
        ],
      },
      {
        id: 'b1-s4',
        title: '1.4 Bảy vùng hạ tầng CNTT & Đe dọa đặc trưng',
        slidePages: 'tr. 45–54',
        summary:
          'Xác định đúng "vị trí" của mỗi mối đe dọa trên đường đi dữ liệu từ người dùng → máy trạm → mạng LAN → cổng biên LAN-to-WAN → Internet WAN → truy nhập từ xa → hệ thống/ứng dụng lõi.',
        diagrams: [
          {
            id: 'b1-seven-domains',
            caption: 'Hình 1.5: Sơ đồ luồng 7 vùng cơ sở hạ tầng CNTT theo 2 nhánh nội bộ & Internet/từ xa (tr. 46–54)',
          },
        ],
        table: {
          headers: ['#', 'Vùng hạ tầng', 'Dấu vân tay nhận diện trên slide'],
          rows: [
            ['1', 'User (Người dùng)', 'Thiếu ý thức, vi phạm chính sách, nhân viên bất mãn phá hoại/tống tiền, cắm USB cá nhân'],
            ['2', 'Workstation (Máy trạm)', 'Truy nhập trái phép máy trạm, lỗ hổng HĐH/ứng dụng máy trạm, nhiễm virus/mã độc'],
            ['3', 'LAN', 'Truy nhập vật lý LAN, lỗ hổng HĐH/app máy chủ LAN, người dùng giả mạo & lộ bí mật WLAN'],
            ['4', 'LAN-to-WAN', 'Thăm dò & rà quét cổng dịch vụ (port scan), lỗ hổng router/firewall/thiết bị mạng, tải file lạ từ ngoài'],
            ['5', 'WAN', 'Môi trường công cộng mở, dữ liệu truyền rõ (cleartext/plaintext), nghe trộm, DoS/DDoS, email đính kèm mã độc'],
            ['6', 'Remote Access', 'Brute force user/password, tấn công đăng nhập/kiểm soát truy cập, rò rỉ do vi phạm phân loại dữ liệu'],
            ['7', 'Systems / Applications', 'Trung tâm dữ liệu/phòng máy/tủ cáp, máy chủ sẵn dùng cao (HA), an ninh môi trường ảo Cloud, hỏng/mất dữ liệu'],
          ],
        },
        mentalModel: [
          'Cặp 1 (User vs Workstation): Ý thức/nhân viên bất mãn = User; lỗ hổng HĐH/virus máy cá nhân = Workstation.',
          'Cặp 2 (LAN vs LAN-to-WAN vs WAN): WLAN/máy chủ nội bộ = LAN; quét cổng/router-firewall = LAN-to-WAN; plaintext/DoS/email mã độc = WAN.',
          'Cặp 3 (WAN vs Remote Access): Đường truyền công cộng = WAN; đăng nhập brute force = Remote Access.',
          'Cặp 4 (LAN vs Systems/Apps): Kết nối nội bộ = LAN; phòng máy/tủ cáp/Cloud = Systems/Apps.',
        ],
      },
      {
        id: 'b1-s5a',
        title: '1.5A Nguyên lý nền tảng & 2 Mô hình khái niệm IT',
        slidePages: 'tr. 55–59',
        summary:
          'Cấp 0 là triết lý gốc Defense in Depth (phòng vệ nhiều lớp) kèm nguyên tắc không tồn tại HTTT an toàn tuyệt đối và tam giác đánh đổi Security – Cost – Usability. Cấp 1 đặt đúng 2 mô hình cùng hệ quy chiếu CNTT chung (IT) để so sánh trực tiếp.',
        bullets: [
          'Triết lý gốc (Cấp 0): Defense in Depth (Phòng vệ nhiều lớp có chiều sâu) — không đặt cược vào một lớp/công cụ đơn lẻ; chấp nhận không có HTTT an toàn tuyệt đối vì an toàn 100% đồng nghĩa đóng kín, mất giá trị sử dụng.',
          'Hai hình tr. 58 và tr. 59 mới CÙNG HỆ QUY CHIẾU (cùng là mô hình khái niệm phân lớp cho hệ thống IT). Hình tr. 60 (DCS/SCADA) nằm ở cấp kiến trúc triển khai đặc thù OT nên được tách riêng ở mục 1.5B.',
        ],
        diagrams: [
          {
            id: 'b1-security-triangle',
            caption: 'Hình 1.6: Tam giác cân bằng đánh đổi giữa Security, Cost và Usability (tr. 57)',
          },
          {
            id: 'b1-defense-models',
            caption: 'Hình 1.7: So sánh 2 mô hình CÙNG HỆ QUY CHIẾU IT — Layered Security Model (5 lớp) và Defense in Depth Layers (7 lớp)',
          },
        ],
        table: {
          headers: ['Tiêu chí (Cấp 1 — Hệ quy chiếu IT)', 'Layered Security Model (tr. 58)', 'Defense in Depth Layers (tr. 59)'],
          rows: [
            ['Bản chất', 'Mô hình khái niệm thuần kỹ thuật – tối giản (5 lớp)', 'Mô hình khái niệm toàn diện cho doanh nghiệp IT (7 lớp)'],
            ['Thứ tự Ngoài → Trong', 'Physical → Network → Computer → Application → Device (lõi)', 'Policies, Procedures, Awareness → Physical → Perimeter → Internal Network → Host → Application → Data (lõi)'],
            ['Điểm khác biệt cốt lõi', 'Chưa tách lớp quản trị con người; gộp chung Network; dừng ở thiết bị (Device)', 'Thêm lớp Chính sách–Quy trình–Nhận thức bao ngoài; tách Perimeter vs Internal Network; đặt đúng tài sản tối thượng là Data ở lõi'],
            ['Bối cảnh áp dụng', 'Minh họa nhanh tư duy phân tầng phần cứng/mạng/ứng dụng cơ bản', 'Quy hoạch tổng thể kiến trúc ATTT doanh nghiệp IT (rủi ro rò rỉ dữ liệu & lỗi con người)'],
          ],
        },
        mentalModel: [
          'Điểm chung: Cả hai mô hình đều theo triết lý Defense in Depth nhưng khác nhau về độ chi tiết.',
          'Layered Security Model (5 lớp): Thuần kỹ thuật từ Physical ngoài cùng đến Device ở lõi.',
          'Defense in Depth Layers (7 lớp): Thêm lớp Policies, Procedures, Awareness bao ngoài cùng và đặt Data ở lõi.',
        ],
      },
      {
        id: 'b1-s5b',
        title: '1.5B Kiến trúc triển khai đặc thù OT: Bảo vệ DCS / SCADA',
        slidePages: 'tr. 60',
        summary:
          'Khác hệ quy chiếu với mục 1.5A: DCS (Distributed Control System) và SCADA (Supervisory Control and Data Acquisition) KHÔNG phải tên mô hình bảo mật, mà là hệ thống điều khiển công nghiệp (OT) cần được bảo vệ ở lõi.',
        bullets: [
          'Bối cảnh OT khác IT: IT doanh nghiệp thường ưu tiên Bí mật & Toàn vẹn dữ liệu (Data). Trong OT/nhà máy (điện, nước, lọc dầu, dây chuyền sản xuất), dừng máy hoặc sai lệnh điều khiển có thể gây mất an toàn tính mạng & hư hại vật lý → ưu tiên sống còn là Sẵn dùng liên tục (Availability) & Toàn vẹn vận hành (Integrity/Safety).',
          'Kiến trúc tr. 60 áp dụng triết lý Defense in Depth cho lõi DCS/SCADA thông qua 3 nhóm biện pháp vận hành thực tế từ ngoài vào trong.',
        ],
        diagrams: [
          {
            id: 'b1-dcs-scada',
            caption: 'Hình 1.8: Kiến trúc Defense in Depth 3 nhóm biện pháp bảo vệ hệ thống công nghiệp DCS / SCADA (tr. 60)',
          },
        ],
        table: {
          headers: ['Nhóm biện pháp (Ngoài → Trong)', 'Thành phần cụ thể trên slide tr. 60', 'Ý nghĩa vận hành trong nhà máy OT'],
          rows: [
            ['1. Plant Security (An ninh nhà máy)', 'Physical Security • Policies & Procedures (quản lý an ninh, hướng dẫn vận hành, BCM & DR)', 'Ngăn tiếp cận vật lý cơ sở hạ tầng & đảm bảo duy trì sản xuất liên tục / khôi phục thảm họa'],
            ['2. Network Security (An ninh mạng công nghiệp)', 'Security cells & DMZ (network segmentation) • Firewalls & VPN', 'Chia nhỏ mạng thành các ô an ninh cô lập sự cố; tường lửa là cổng ra/vào duy nhất của từng ô'],
            ['3. System Integrity (Toàn vẹn hệ thống — sát lõi)', 'System Hardening • User Account Management • Patch Management • Anti-Virus & Whitelisting', 'Khóa chặt cấu hình, vá lỗi có kiểm soát (tránh reboot làm dừng dây chuyền), chỉ cho chạy phần mềm điều khiển đã phê duyệt'],
          ],
        },
        example: {
          title: 'Tại sao OT dùng Whitelisting mạnh hơn Anti-Virus truyền thống?',
          content:
            'Máy tính văn phòng (IT) cài nhiều app thay đổi liên tục nên khó lập danh sách cố định. Ngược lại, máy trạm điều khiển nhà máy (DCS/SCADA) chỉ chạy một tập rất nhỏ phần mềm cố định quanh năm — nên Whitelisting (chặn tất cả, chỉ cho phép đúng phần mềm đã phê duyệt) giúp ngăn mã độc lạ mà không làm gián đoạn dây chuyền.',
        },
        mentalModel: [
          'Defense in Depth: Là triết lý phòng vệ nhiều lớp nền tảng.',
          'Layered 5 lớp & Defense in Depth 7 lớp: Là 2 mô hình khái niệm cho hệ thống IT.',
          'Kiến trúc OT (DCS/SCADA): Nhận diện qua từ khóa Plant Security, BCM/DR, Security cells & DMZ, Hardening, Patch Mgmt, Whitelisting.',
        ],
      },
    ],
    examTraps: [
      {
        trap: 'Nhầm Offsite backup / khôi phục thiên tai thuộc IT Security',
        howToThink: 'IT Security chống tấn công mạng; chống mất dữ liệu do sự cố/thiên tai bằng offsite backup là Information Assurance.',
        slidePage: 'tr. 20',
      },
      {
        trap: 'Gọi hành động tấn công là "lỗ hổng" hoặc nghĩ có thể triệt tiêu hết mối đe dọa',
        howToThink: 'Hành động/tác nhân = Threat (không thể triệt tiêu hết). Lỗi bên trong = Weakness. Lỗi khai thác được = Vulnerability (giảm được). Khả năng kết hợp = Risk.',
        slidePage: 'tr. 25–26',
      },
      {
        trap: 'Nhầm Bí mật (C) và Toàn vẹn (I) trong câu hỏi tình huống',
        howToThink: 'Hỏi động từ cuối cùng lên dữ liệu: Đọc/Xem/Lộ = Confidentiality; Sửa/Giả mạo/Sai lệch = Integrity; Chặn/Sập/Không vào được = Availability.',
        slidePage: 'tr. 28–31',
      },
      {
        trap: 'Sai công thức Availability thành Uptime / Downtime',
        howToThink: 'A là tỷ lệ thời gian CHẠY trên TỔNG thời gian: tử = Uptime, mẫu = Uptime + Downtime, kết quả luôn ≤ 1 (0–100%).',
        slidePage: 'tr. 31',
      },
      {
        trap: 'Nhầm MTTR với RTO hoặc MTBF',
        howToThink: 'Chẻ chữ cuối: F (Failures) = giữa các lần hỏng (càng lớn càng tốt); R (Repair) = TG thực tế sửa (càng nhỏ càng tốt); O (Objective) = mục tiêu khôi phục tối đa.',
        slidePage: 'tr. 31',
      },
      {
        trap: 'Dịch máy móc Act = "thực thi" trong chu trình PDCA của ISMS',
        howToThink: 'Do = Implement & Operate (triển khai/vận hành); Check = Monitor & Review; Act = Maintain & Improve (duy trì & cải tiến).',
        slidePage: 'tr. 41',
      },
      {
        trap: 'Đặt nhầm WLAN sang WAN, hoặc quét cổng/router-firewall sang WAN',
        howToThink: 'WLAN là mạng cục bộ không dây → LAN. Quét cổng và router/firewall nằm ở cửa biên → LAN-to-WAN. DoS/DDoS và plaintext → WAN. Brute force đăng nhập → Remote Access. Phòng máy/tủ cáp & Cloud → Systems/Apps.',
        slidePage: 'tr. 50–54',
      },
      {
        trap: 'Nhầm lớp ngoài/trong của Defense in Depth 7 lớp với Layered 5 lớp',
        howToThink: 'Cùng hệ quy chiếu IT: Defense in Depth 7 lớp có Policies/Procedures/Awareness ngoài cùng và Data trong cùng; Layered 5 lớp có Physical ngoài cùng và Device trong cùng.',
        slidePage: 'tr. 58–59',
      },
      {
        trap: 'Coi "DCS/SCADA" là tên một mô hình bảo mật ngang hàng với Layered Security Model',
        howToThink: 'DCS/SCADA là HỆ THỐNG MỤC TIÊU ở lõi (bối cảnh điều khiển công nghiệp OT). Cơ chế bảo vệ nó vẫn là Defense in Depth qua 3 nhóm: Plant Security → Network Security → System Integrity (nổi bật: DMZ/Security cells, Hardening, Patch Mgmt, Whitelisting).',
        slidePage: 'tr. 60',
      },
    ],
  },
  {
    id: 'slide-2',
    order: 2,
    shortTitle: 'Bài 2.1',
    title: 'Khái quát kỹ thuật tấn công HTTT',
    pdfFile: 'bai_2_-_1._khai_quat_ky_thuat_tan_cong_he_thong_thong_tin.pdf',
    pageCount: 61,
    status: 'ready',
    topology: 'threats',
    summary:
      'Nguy cơ mất ATTT và tài sản cần bảo vệ, 5 hồ sơ tội phạm mạng, 5 nhóm công cụ tấn công và Cookies, các kiểu tấn công gây hại (mật khẩu, IP Spoofing, nghe lén, Hijacking, Social Engineering, Phishing/Pharming), 5 mô hình ẩn danh và quy trình tấn công 5 giai đoạn / 8 bước.',
    sections: [
      {
        id: 'b2-s1',
        title: '2.1.1 Nguy cơ, Thách thức & Tài sản cần bảo vệ',
        slidePages: 'tr. 6–10',
        summary:
          'Công nghệ càng ưu tiên giao diện thân thiện, số lượng ứng dụng mạng càng tăng và hạ tầng càng phức tạp thì bề mặt tấn công càng rộng và việc bảo mật hệ thống lớn càng khó; một vi phạm an ninh đánh thẳng vào uy tín, tài sản và kéo theo rủi ro pháp lý (tr. 6). Số liệu lỗ hổng ở tr. 8 (Android 2563, Linux kernel 2357, Mac OSX 2212, Windows 10 1111) là thống kê theo mốc lịch sử để chứng minh mọi hệ điều hành lớn đều tồn tại lỗ hổng — không hệ thống nào miễn nhiễm tuyệt đối.',
        bullets: [
          '5 nhóm nguy cơ (tr. 7) gồm 3 nguồn — Tấn công cố ý: Phần mềm độc hại, Hacker xâm nhập; Lỗi kỹ thuật: Lỗi thiết bị (phần cứng), Lỗi ứng dụng (phần mềm); Tự nhiên: Thảm họa tự nhiên.',
          'Ví dụ nguy cơ nổi bật (tr. 9): Trojan/keylogger, mạng máy tính ma botnet, thất thoát dữ liệu, mối đe dọa nội bộ (insider), lỗ hổng zero-day, chợ đen trên mạng, tống tiền trên mạng, copy dữ liệu dễ dàng qua USB/điện thoại, lỗ hổng ở mạng xã hội, công nghệ ảo hóa và điện toán đám mây.',
          'Hệ quả kinh tế (tr. 13–15): thiệt hại trung bình 2,2 triệu USD/năm với công ty lớn (theo Symantec); tấn công DoS/DDoS làm gián đoạn dịch vụ mất doanh thu; hack trang chủ/lộ dữ liệu khách hàng làm mất uy tín; rò rỉ hợp đồng quan trọng cho đối thủ.',
        ],
        table: {
          headers: ['Nhóm tài sản cần bảo vệ (tr. 10)', 'Ý nghĩa & thiệt hại khi bị xâm phạm'],
          rows: [
            ['Hạ tầng mạng, IT', 'Mạng lưới, máy chủ, thiết bị vận hành bị tê liệt hoặc chiếm quyền kiểm soát'],
            ['Tài sản trí tuệ', 'Chiếm đoạt bí mật hợp đồng, mã nguồn, bản quyền, tài liệu nghiên cứu'],
            ['Dữ liệu tài chính', 'Thất thoát trực tiếp tiền bạc, hồ sơ giao dịch và thông tin thanh toán'],
            ['Dịch vụ sẵn sàng', 'Chịu đủ 2 khoản thiệt hại: chi phí cơ hội + chi phí cho thời gian dịch vụ không hoạt động'],
            ['Danh tiếng', 'Suy giảm niềm tin khách hàng sau sự cố lộ dữ liệu hoặc hack trang chủ'],
          ],
        },
        mentalModel: [
          'Thiệt hại của "Dịch vụ sẵn sàng": Nhớ tìm đủ 2 khoản trên tr. 10 là chi phí cơ hội và chi phí cho thời gian dịch vụ không hoạt động.',
          'Số liệu lỗ hổng OS (tr. 8): Không suy diễn Windows 10 an toàn tuyệt đối hơn Linux/Android; đó chỉ là thống kê tại một mốc lịch sử.',
        ],
      },
      {
        id: 'b2-s2',
        title: '2.1.2 Nhận dạng 5 hồ sơ tội phạm & Phân loại Hacker',
        slidePages: 'tr. 13–20',
        summary:
          'Slide đưa ra 5 hồ sơ tội phạm qua tình huống mô tả hành vi và động cơ. Ba hồ sơ gắn với hành vi xâm nhập kỹ thuật vào hệ thống (mũ trắng, mũ xám, mũ đen) được phân biệt rõ nhờ hai câu hỏi: có được tổ chức ủy quyền hay không, và ý định là giúp đỡ hay gây hại. Hai hồ sơ còn lại không dựa vào việc xâm nhập kỹ thuật.',
        bullets: [
          'Hồ sơ số 1 — Lừa đảo trên Internet / Internet Scammer (tr. 16): gửi email khẩn cầu giúp đỡ bằng cách quyên tiền tới nạn nhân, không dựa vào xâm nhập hệ thống, động cơ là lợi ích kinh tế.',
          'Hồ sơ số 2 — Giao dịch chợ đen hàng cấm vì tiền (tr. 17) [Lưu ý 2 tầng]: Slide ghi đáp án là "Khủng bố" cho hành vi buôn bán thuốc phiện, vũ khí, hàng cấm trên chợ đen vì lợi ích kinh tế; trong thực tế tội phạm học và chuẩn quốc tế, hành vi buôn bán hàng cấm vì tiền thuộc Tội phạm mạng có tổ chức (Organized Cybercrime), còn Khủng bố mạng có động cơ chính trị hoặc ý thức hệ.',
        ],
        diagrams: [
          {
            id: 'b2-hacker-matrix',
            caption: 'Hình 2.1: Phân loại 3 loại Hacker theo ủy quyền & ý định, tách cạnh 2 hồ sơ không dựa vào xâm nhập (tr. 16–20)',
          },
        ],
        table: {
          headers: ['Loại Hacker', 'Làm cho công ty / Có phép?', 'Hành vi & Ý định', 'Động cơ theo slide (tr. 18–20)'],
          rows: [
            ['Mũ trắng (White Hat — HS 5)', 'Có (công ty hoặc khách hàng)', 'Xâm nhập để kiểm tra, xác nhận ATTT; không định gây hại', 'Nghề nghiệp, "có ích"'],
            ['Mũ xám (Grey Hat — HS 3)', 'Không (xâm nhập trái phép)', 'Tự ý xâm nhập rồi cảnh báo lỗ hổng; không định gây hại', 'Bốc đồng, tỏ ra là "có ích"'],
            ['Mũ đen / Cracker (HS 4)', 'Không (xâm nhập trái phép)', 'Lợi dụng lỗ hổng để gây hại, không muốn giúp đỡ', 'Từ cộng đồng tội phạm tham gia'],
          ],
        },
        example: {
          title: 'Tình huống phân biệt nhanh Mũ xám với Mũ trắng',
          content:
            'Một sinh viên tự ý dò lỗ hổng website của ngân hàng A mà không có hợp đồng hay ủy quyền, tìm thấy lỗi SQL Injection rồi gửi email báo cho ngân hàng vá mà không lấy dữ liệu. Dù có ý tốt, đây vẫn là Hacker mũ xám (thiếu ủy quyền); chỉ khi ngân hàng thuê công ty kiểm thử thực hiện pentest theo hợp đồng thì mới là Hacker mũ trắng.',
        },
        mentalModel: [
          'Bước 1 — Có hành vi xâm nhập kỹ thuật không?: Nếu không, xét Internet Scammer (email xin quyên tiền) hoặc Hồ sơ chợ đen (đáp án slide là Khủng bố).',
          'Bước 2 — Nếu có xâm nhập, có được ủy quyền không?: Làm cho công ty hoặc khách hàng (có phép) → Hacker mũ trắng.',
          'Bước 3 — Nếu xâm nhập trái phép, ý định là gì?: Gây hại/trục lợi → Hacker mũ đen (Cracker); bốc đồng, không định gây hại, cảnh báo lại → Hacker mũ xám.',
        ],
      },
      {
        id: 'b2-s3',
        title: '2.1.3 5 nhóm công cụ tấn công & Nguy cơ Cookies',
        slidePages: 'tr. 21–27',
        summary:
          'Trước và trong khi tấn công, kẻ xấu dùng 5 nhóm công cụ chuyên biệt để rà tìm cổng mở, lỗ hổng, lưu lượng mạng, phím gõ hoặc đường dial-up. Slide cũng nhắc một số nguy cơ khác như nghe trộm đường truyền, thư rác (spam) và làm rõ bản chất thật sự của Cookies.',
        bullets: [
          'Keylogger (tr. 26) có 2 dạng đều có khả năng lưu trữ hoặc truyền dữ liệu đi, nhưng riêng Keylogger phần cứng bắt buộc phải truy cập vật lý vào máy nạn nhân để lắp đặt; còn phần mềm dễ lây qua máy tính hoặc Wi-Fi công cộng.',
          'Cookies (tr. 27) là các tệp văn bản (text files) lưu thông tin nhạy cảm như số thẻ tín dụng, địa chỉ hoặc tham số phiên trên máy người dùng; bản thân Cookies KHÔNG thể tự phát tán virus hay lây nhiễm vào các tệp khác.',
        ],
        diagrams: [
          {
            id: 'b2-attack-tools',
            caption: 'Hình 2.2: 5 nhóm công cụ tấn công nối với bề mặt mục tiêu tương ứng (tr. 21–26)',
          },
        ],
        table: {
          headers: ['Nhóm công cụ', 'Mục tiêu thu thập', 'Công cụ nêu trên slide', 'Ghi chú nhận diện'],
          rows: [
            ['Port Scanner (tr. 23–24)', 'Cổng TCP & UDP đang mở, dịch vụ đang lắng nghe', 'Nmap, Netcat, Umit, Autoscan, NmapFE', 'Hình tr. 24 minh họa Umit quét dải LAN ra cổng 21, 25, 80, 443…'],
            ['Vulnerability Scanner (tr. 21–22)', 'Lỗ hổng bảo mật của hệ thống / website', 'Nessus; Web: Acunetix, AppScan, Paros, WebScarab, Havij', 'Thực tế Paros/WebScarab là Intercepting Proxy; Havij chuyên khai thác SQLi'],
            ['Sniffer (tr. 25)', 'Gói tin đang lưu thông trên mạng', 'Wireshark, Ettercap', 'Nghe trộm lưu lượng truyền rõ'],
            ['Keylogger (tr. 26)', 'Thao tác gõ phím trên máy nạn nhân', 'Dạng phần cứng & dạng phần mềm', 'Chỉ dạng phần cứng bắt buộc tiếp cận vật lý'],
            ['Wardialer (tr. 21)', 'Số điện thoại có modem trực', 'Phần mềm quét số điện thoại', 'Kỹ thuật dò đường dây dial-up cổ điển'],
          ],
        },
        example: {
          title: 'Chuỗi kết hợp công cụ trong tình huống thực tế',
          content: [
            'Trên máy chủ web mục tiêu: Kẻ tấn công chạy Nmap (Port Scanner) thấy cổng 80 và 443 đang mở, sau đó dùng Acunetix (Vulnerability Scanner) quét tìm lỗ hổng trên ứng dụng web chạy ở cổng đó.',
            'Tại quán cà phê hoặc máy công cộng: Kẻ xấu cùng mạng LAN có thể bật Wireshark/Ettercap (Sniffer) để bắt gói tin truyền rõ, hoặc cài Keylogger trên máy dùng chung để ghi lại mật khẩu trước khi truyền đi.',
          ],
        },
        mentalModel: [
          'Đầu ra là cổng TCP/UDP đang mở & dịch vụ lắng nghe: Port Scanner (Nmap, Netcat, Umit).',
          'Đầu ra là danh sách điểm yếu/lỗ hổng hệ thống hoặc web: Vulnerability Scanner (Nessus, Acunetix, AppScan…).',
          'Đầu ra là gói tin đang truyền trên mạng: Sniffer (Wireshark, Ettercap).',
          'Đầu ra là phím người dùng gõ trên thiết bị đầu cuối: Keylogger (phần cứng cần tiếp cận vật lý; phần mềm thì không).',
        ],
      },
      {
        id: 'b2-s4',
        title: '2.1.4 Tấn công mật khẩu & Nền tảng Hash / Salt',
        slidePages: 'tr. 29–36',
        summary:
          'Tấn công mật khẩu là kiểu tấn công cổ điển chiếm quyền truy cập máy tính nạn nhân bằng cách tìm ra mật khẩu để đăng nhập (tr. 29). Trước khi đi vào từng kiểu bẻ mật khẩu, cần hiểu cách hệ thống lưu giữ mật khẩu trong cơ sở dữ liệu.',
        bullets: [
          'Mã hóa (Encryption) — đi 2 chiều như két sắt có chìa: mật khẩu "Abc@123" khóa lại thành chuỗi rối mắt, ai có chìa khóa vẫn mở ngược đọc lại được nguyên văn; nếu lộ cả CSDL lẫn chìa thì toàn bộ mật khẩu gốc bị lộ.',
          'Hàm băm (Hashing) — đi 1 chiều như máy xay sinh tố: "Abc@123" biến thành chuỗi cố định 9f86d081... và không thể giải ngược; khi đăng nhập máy chủ băm lại chuỗi người dùng vừa gõ rồi so sánh. (Slide tr. 36 viết nôm na là "mã hóa sử dụng hàm băm", nhưng bản chất mật mã thì băm là 1 chiều khác mã hóa 2 chiều.)',
          'Tại sao cần thêm Salt ("Muối"): không có Salt thì hai người cùng đặt "123456" sẽ ra 2 chuỗi hash giống hệt nhau (e10adc39...), tra bảng tính sẵn là lộ ngay. Khi hệ thống trộn thêm chuỗi ngẫu nhiên riêng cho từng tài khoản (vd: x7#kP cho User A, m9@zQ cho User B) trước khi băm thì Hash("123456" + "x7#kP") ≠ Hash("123456" + "m9@zQ"), nên hai chuỗi hash lưu trong CSDL hoàn toàn khác nhau, làm vô hiệu hóa bảng Rainbow Table tính sẵn.',
          'Tại sao slide tr. 32 đặt tên là "Kết hợp" và khác gì Hybrid (tr. 31): slide gộp ý "có file lưu sẵn" của Từ điển với "bao phủ mọi tổ hợp ký tự" của Vét cạn nên gọi là "Kết hợp" (ngoài thực tế giới ATTT gọi là Rainbow Table / Precomputed Hash Table); khác với Hybrid ở tr. 31 là lấy từ trong từ điển rồi thêm hoặc đảo ký tự (vd: vietnam → Vietnam@2026).',
          '4 biện pháp phòng chống (tr. 36): đặt mật khẩu đủ mạnh, định kỳ đổi mật khẩu, lưu mật khẩu bằng hàm băm (thực tế kết hợp Salt), và hạn chế trao đổi thông tin trên kênh không được mã hóa.',
        ],
        table: {
          headers: ['Kiểu bẻ mật khẩu', 'Cách hoạt động', 'Ví dụ minh họa', 'Tốc độ & điều kiện hiệu quả'],
          rows: [
            [
              'Vét cạn — Brute-force (tr. 30)',
              'Thử máy móc mọi tổ hợp ký tự, băm từng chuỗi rồi so sánh với hash bị đánh cắp',
              'Trộm được hash e10adc39..., cho máy thử tuần tự a, b, ..., aa, ..., 123456; mật khẩu 4–6 ký tự ra nhanh nhưng 12+ ký tự phức tạp mất hàng năm đến hàng thế kỷ',
              'Thành công tuyệt đối nếu đủ thời gian; thực tế chỉ tốt cho mật khẩu ngắn',
            ],
            [
              'Từ điển & Hybrid (tr. 31)',
              'Dùng file danh sách từ/mật khẩu phổ biến để so khớp; chế độ Hybrid (slide ghi nhầm "Hybird") tự thêm số/ký tự hoặc đảo chữ',
              'Nạp danh sách vietnam, iloveyou, password, 123456; chế độ Hybrid từ vietnam tự sinh thêm vietnam123, Vietnam@2026, manteiv',
              'Nhanh khi người dùng đặt từ thông thường; phụ thuộc chất lượng từ điển',
            ],
            [
              'Kết hợp — bảng hash tính sẵn (tr. 32)',
              'Tính sẵn ở nhà bảng khổng lồ lưu hàng tỷ cặp [Mật khẩu ↔ Hash] của mọi tổ hợp, lúc phá chỉ việc tra cứu (chuẩn ATTT gọi Rainbow Table)',
              'Chuẩn bị sẵn sổ tra cứu lưu ra ổ cứng nhiều TB; khi trộm được e10adc39... không cần băm lại mà tra ngược ra ngay mật khẩu gốc',
              'Rất nhanh (vài phút) nếu có sẵn bảng hash và hệ thống không dùng Salt',
            ],
          ],
        },
        example: {
          title: '2 hình thức tấn công mật khẩu khác trên slide (giao thức mạng & vật lý)',
          content: [
            'Phá mật khẩu qua giao thức mạng & Nghe trộm (tr. 29, 34–35): Router nội bộ TP-Link 192.168.10.1 dùng HTTP Basic Authentication ("Xác thực đơn giản") không có HTTPS — hacker dùng Hydra hoặc Medusa bắn liên tục hàng nghìn cặp username/password (rất dễ trúng admin/admin), hoặc nghe trộm trực tiếp gói tin vì Basic Auth chỉ dùng Base64.',
            'Truy cập vật lý (tr. 33): Máy văn phòng không khóa phòng/không mã hóa ổ cứng — kẻ xấu cắm USB/đĩa khởi động (boot disk) bỏ qua màn hình đăng nhập Windows/Linux để tạo tài khoản Admin mới, reset mật khẩu hoặc sao chép thẳng dữ liệu.',
          ],
        },
        mentalModel: [
          'Thử mọi tổ hợp ký tự từ đầu: Vét cạn (Brute-force).',
          'Dùng file từ thông dụng (có thể thêm/đảo ký tự = Hybrid): Từ điển (Dictionary).',
          'Tạo sẵn bảng hash mọi tổ hợp để tra vài phút: Slide gọi "Kết hợp" (chuẩn quốc tế: Rainbow Table).',
          'Dùng boot disk trực tiếp trên máy: Truy cập vật lý.',
        ],
      },
      {
        id: 'b2-s5',
        title: '2.1.5 Giả mạo IP, Nghe lén & Chiếm quyền (Hijacking)',
        slidePages: 'tr. 37–43',
        summary:
          'Ba nhóm tấn công nhắm thẳng vào địa chỉ mạng, dữ liệu lưu thông trên đường truyền và phiên giao tiếp giữa hai bên sau khi kết nối đã được thiết lập.',
        bullets: [
          'Giả mạo địa chỉ — IP Spoofing (tr. 37–39): Công ty có mạng nội bộ dải 100.0.0.x và tường lửa đặt quy tắc cho phép máy nội bộ gửi yêu cầu tới máy chủ 100.0.0.75 nhưng hạn chế máy từ Internet ngoài vào. Kẻ xấu ở ngoài Internet có IP thật 192.168.0.25 sửa trường Source IP trên vỏ gói tin thành 100.0.0.80 (IP giả thuộc nội bộ LAN) rồi gửi tới 100.0.0.75; tường lửa tưởng nhầm là máy nội bộ tin cậy nên mở cửa cho lọt vào. Cách chặn là bật quy tắc lọc (Ingress Filter) tại firewall/router biên: bất kỳ gói tin nào đi từ mạng ngoài vào LAN mà có Source IP thuộc chính dải nội bộ LAN đó thì chắc chắn là giả mạo và phải chặn ngay.',
          'Tấn công nghe lén — Sniffing / Eavesdropping (tr. 40–41): Khi bạn dùng Wi-Fi công cộng hoặc mạng LAN công ty để đăng nhập website chỉ dùng HTTP (không mã hóa), kẻ xấu đặt thiết bị phần cứng hoặc chạy phần mềm (Wireshark, Ettercap) trên card mạng, hub, switch, router nằm trên đường đi để bắt trọn gói tin đang chạy ngang qua. Vì gói tin truyền dưới dạng văn bản rõ, chúng đọc nguyên văn tên đăng nhập, mật khẩu, số thẻ thanh toán mà nạn nhân không hề thấy dấu hiệu bất thường nào. Ngăn chặn bằng 3 biện pháp: bảo vệ vật lý thiết bị mạng và đường truyền, dùng xác thực người dùng mạnh, và mã hóa đường truyền (HTTPS, SSH, VPN) để dù bắt được gói tin kẻ xấu cũng chỉ thấy chuỗi mã vô nghĩa.',
          'Phòng chống Chiếm quyền — Hijacking (tr. 43): Hai bên tham gia truyền thông phải xác thực thông tin nhận dạng của nhau và xác thực tính toàn vẹn của các thông điệp trao đổi (ngoài thực tế gắn thêm mã số dùng 1 lần/dấu thời gian để vô hiệu hóa gói phát lại).',
        ],
        diagrams: [
          {
            id: 'b2-ip-spoofing',
            caption: 'Hình 2.3: Cách sửa Source IP vượt tường lửa và nguyên tắc chặn gói giả mạo đi từ ngoài vào LAN (tr. 38–39)',
          },
        ],
        table: {
          headers: ['Kiểu Hijacking (tr. 42)', 'Cách kẻ tấn công can thiệp & hậu quả', 'Dấu hiệu nhận diện nhanh'],
          rows: [
            ['Man-in-the-Middle (MITM)', 'Chèn mình vào giữa hai đầu liên lạc, đọc/sửa rồi chuyển tiếp gói tin giữa nạn nhân và máy chủ', 'Nạn nhân vẫn tưởng có kết nối an toàn trực tiếp'],
            ['Session Hijacking', 'Đánh cắp mã phiên đang hoạt động để tiếp quản cuộc liên lạc đồng thời ngắt kết nối ban đầu của nạn nhân', 'Không cần biết mật khẩu; nạn nhân bị đá văng khỏi phiên'],
            ['Browser Hijacking', 'Sửa thiết lập trình duyệt bằng phần mềm/tiện ích lạ khiến nạn nhân bị đẩy tới trang web khác ngoài ý muốn', 'Trình duyệt tự chuyển hướng sang web quảng cáo / giả mạo'],
            ['Replaying (Phát lại)', 'Ghi lại gói tin hoặc cuộc liên lạc hợp lệ trước đó rồi gửi lặp lại để máy chủ thực thi thêm lần nữa', 'Không cần giải mã nội dung; tái sử dụng gói tin cũ'],
          ],
        },
        example: {
          title: 'Ví dụ thực tế phân biệt 4 kiểu Hijacking',
          content: [
            'MITM: Dùng Wi-Fi quán cà phê để vào web ngân hàng; kẻ xấu giả làm router đứng giữa chuyển tiếp toàn bộ gói tin để đọc hoặc sửa giao dịch trong khi bạn vẫn tưởng đang kết nối trực tiếp an toàn.',
            'Session Hijacking: Vừa đăng nhập xong, kẻ xấu đánh cắp cookie/Session ID phiên của bạn, đá bạn văng ra ngoài (ngắt kết nối ban đầu) rồi toàn quyền thao tác bằng tài khoản của bạn mà không cần mật khẩu.',
            'Browser Hijacking: Cài nhầm phần mềm miễn phí hoặc extension độc hại tự ý sửa trang chủ và luật chuyển hướng, khiến mỗi lần mở trình duyệt hoặc tìm kiếm đều bị đẩy sang website lạ.',
            'Replaying (Phát lại): Trên hệ thống cửa điện tử hoặc cổng thanh toán cũ xác thực bằng một gói tin cố định gửi qua mạng, kẻ xấu không cần giải mã nội dung mà chỉ chụp nguyên gói tin hợp lệ "Chuyển 5 triệu" bạn vừa gửi rồi phát lại thêm nhiều lần để máy chủ thực thi lặp lại.',
          ],
        },
        mentalModel: [
          'Phân biệt 4 kiểu Hijacking: Đứng giữa chuyển tiếp = MITM; tiếp quản phiên & ngắt kết nối nạn nhân = Session Hijacking; bẻ hướng trình duyệt = Browser Hijacking; gửi lại gói cũ = Replaying.',
          'Phân biệt phòng chống Sniffing vs Hijacking: Chống nghe lén (tr. 41) = vật lý + xác thực mạnh + mã hóa truyền; chống chiếm quyền (tr. 43) = xác thực nhận dạng hai bên + xác thực toàn vẹn thông điệp.',
        ],
      },
      {
        id: 'b2-s6',
        title: '2.1.6 Social Engineering, Phishing / Pharming & 6 dạng mã độc',
        slidePages: 'tr. 44–47',
        summary:
          'Khác với các đòn khai thác lỗi phần mềm, Social Engineering (tr. 44–45) là tấn công phi kỹ thuật lợi dụng bốn điểm yếu tâm lý cố hữu của con người: tính cả tin, ngây thơ, tò mò và lòng tham.',
        bullets: [
          'Mục tiêu thường nhắm tới trong Social Engineering (tr. 44): thẻ ID, mật khẩu, quyền truy nhập nhà cung cấp, thông tin web công khai, yêu cầu đặt lại mật khẩu, thông tin tài khoản ngân hàng.',
          '6 dạng phần mềm độc hại điểm danh ở cuối phần tổng quan (mục 1.3.4, tr. 47 — sẽ đào sâu ở Chương 2.3): Viruses, Worms, Trojan Horses & Backdoor, Rootkits, Adware & Spyware, và Zombies.',
        ],
        diagrams: [
          {
            id: 'b2-phishing-pharming',
            caption: 'Hình 2.4: Điểm bẻ lái giữa Phishing (đánh vào thao tác người dùng) và Pharming (đầu độc DNS) (tr. 46)',
          },
        ],
        table: {
          headers: ['Tiêu chí (tr. 46)', 'Phishing', 'Pharming'],
          rows: [
            ['Cách thức hoạt động', 'Dựng website giả mạo (vd: đổi đuôi .com thành .org) và dụ người dùng bấm link giả vì tò mò hoặc thiếu hiểu biết', 'Dùng DNS xấu / giả mạo tên miền khiến ngay cả khi người dùng tự gõ đúng địa chỉ thật vẫn bị bẻ sang IP giả'],
            ['Điểm yếu bị khai thác', 'Thao tác và sự mất cảnh giác của con người', 'Hạ tầng phân giải tên miền (DNS)'],
            ['Dấu hiệu kiểm tra', 'Nhìn thanh địa chỉ sẽ thấy tên miền khác lạ so với trang thật', 'Thanh địa chỉ vẫn hiện đúng tên miền thật nên rất khó phát hiện'],
          ],
        },
        example: {
          title: 'Ví dụ thực tế Social Engineering, Phishing và Pharming',
          content: [
            'Social Engineering (hình tr. 45): Trang web hiện banner cảnh báo đỏ "Has your credit card number been STOLEN on the Internet?" giục nhập số thẻ và ngày hết hạn để kiểm tra miễn phí; hoặc kẻ xấu giả danh nhân viên IT gọi điện yêu cầu bạn đọc mật khẩu để "khắc phục lỗi khẩn cấp", khiến nạn nhân tự tay giao nộp thông tin.',
            'Phishing: Nhận email báo tài khoản sắp bị khóa, bảo bấm link vietcombank-baomat.org (hoặc đổi .com thành .org) để xác nhận; nhìn thanh địa chỉ vẫn thấy tên miền lạ.',
            'Pharming: Bình thường trình duyệt phải hỏi hệ thống DNS (cuốn danh bạ đổi tên miền vietcombank.com.vn sang địa chỉ IP máy chủ). Kẻ xấu đầu độc DNS (DNS xấu) hoặc sửa tệp hosts trên máy/router khiến DNS trả về IP máy chủ giả mạo; vì vậy dù bạn cẩn thận tự tay gõ đúng 100% vietcombank.com.vn thì trình duyệt vẫn âm thầm đưa bạn vào trang giả.',
          ],
        },
        mentalModel: [
          'Hỏi nạn nhân có phải tự bấm vào link/tên miền giả không: Nếu có (nhìn kỹ sẽ thấy sai đuôi .org thay .com) → Phishing.',
          'Nếu tự gõ đúng địa chỉ thật mà vẫn bị bẻ sang web giả: Do DNS xấu / giả mạo tên miền → Pharming.',
        ],
      },
      {
        id: 'b2-s7',
        title: '2.1.7 Đảm bảo môi trường ẩn danh (Tor, VPN, Proxy Chaining)',
        slidePages: 'tr. 49–54',
        summary:
          'Trước khi chạm vào mục tiêu, kẻ tấn công không bao giờ kết nối thẳng từ IP nhà mình vì nhật ký (log) trên máy chủ nạn nhân sẽ tố cáo ngay danh tính. Do đó bước mở đầu của quy trình là dựng lớp che giấu đường đi gói tin qua 5 mô hình trong slide.',
        bullets: [
          'VPN Tunnel (tr. 51): Máy kẻ tấn công (Endpoint A) dựng đường hầm mã hóa xuyên Internet tới máy chủ VPN (Endpoint B). ISP không đọc được nội dung và mục tiêu chỉ thấy IP của VPN; đổi lại, nhà cung cấp VPN vẫn biết cả IP thật lẫn nơi truy cập nếu có lưu log.',
          'Proxy Chaining (tr. 52): Lưu lượng từ Client đi nối đuôi qua một chuỗi nhiều máy chủ Proxy (Proxy 1 → Proxy 2 → Proxy 3 → Web Server). Đích chỉ thấy IP Proxy cuối; muốn truy ngược phải lần log qua từng Proxy ở nhiều nơi khác nhau.',
          'Mạng Tor — The Onion Router (tr. 50): Gói tin bọc nhiều lớp mã hóa giống vỏ củ hành đi qua các nút ngẫu nhiên trong mạng Tor (hình tr. 50 minh họa máy tính ma Zombie liên lạc với máy chủ C&C ẩn trong Tor). Mỗi nút chỉ bóc đúng một lớp nên không nút đơn lẻ nào biết đồng thời cả người gửi lẫn đích đến.',
          'Tor to VPN (tr. 53): Đi vào mạng Tor trước rồi mới ra máy chủ VPN (Máy → Tor → VPN → Đích). Giúp giấu IP thật khỏi nhà cung cấp VPN và tránh web đích chặn nút ra Tor; tuy nhiên ISP tại nhà vẫn thấy bạn đang kết nối vào Tor.',
          'VPN to Tor (tr. 54): Đi qua đường hầm VPN trước rồi từ VPN mới vào mạng Tor (Máy → VPN → Tor → Bob). Nhờ đó ISP chỉ thấy dùng VPN (giấu việc dùng Tor) và vẫn vào được dịch vụ ẩn Tor; bù lại nhà cung cấp VPN biết IP thật của bạn.',
        ],
        diagrams: [
          {
            id: 'b2-anonymity-paths',
            caption: 'Hình 2.5: Đường đi gói tin và góc nhìn của ISP / máy chủ đích qua 5 mô hình ẩn danh (tr. 50–54)',
          },
        ],
        table: {
          headers: ['Mô hình', 'Đường đi gói tin', 'ISP tại nhà thấy gì?', 'Đích thấy IP nào / lưu ý chính'],
          rows: [
            ['VPN Tunnel (tr. 51)', 'Máy → VPN → Đích', 'Kết nối mã hóa tới VPN', 'Đích thấy IP VPN; nhà cung cấp VPN vẫn biết IP thật lẫn đích'],
            ['Proxy Chaining (tr. 52)', 'Máy → Proxy 1 → … → Proxy N → Đích', 'Kết nối tới Proxy 1', 'Đích thấy Proxy cuối; khó truy ngược vì log nằm rải qua nhiều máy'],
            ['Tor (tr. 50)', 'Máy → Các nút Tor → Đích', 'Kết nối vào mạng Tor', 'Đích thấy nút ra Tor; không nút nào biết cả nguồn lẫn đích'],
            ['Tor to VPN (tr. 53)', 'Máy → Tor → VPN → Đích', 'Vẫn thấy dùng Tor', 'Đích thấy IP VPN (tránh web chặn Tor); VPN không biết IP thật'],
            ['VPN to Tor (tr. 54)', 'Máy → VPN → Tor → Đích', 'Chỉ thấy VPN (giấu Tor)', 'Đích thấy nút ra Tor; vào được dịch vụ ẩn Tor nhưng VPN biết IP thật'],
          ],
        },
        example: {
          title: 'Ví dụ chọn giữa VPN to Tor và Tor to VPN',
          content: [
            'Khi chọn VPN to Tor (tr. 54): Người dùng ở nơi nhà mạng (ISP) theo dõi hoặc chặn kết nối trực tiếp vào mạng Tor → cho lưu lượng đi qua đường hầm VPN trước để ISP chỉ thấy kết nối VPN thông thường, rồi từ VPN mới đi vào Tor để truy cập dịch vụ ẩn (.onion).',
            'Khi chọn Tor to VPN (tr. 53): Người dùng không muốn nhà cung cấp VPN biết địa chỉ IP thật của mình, đồng thời muốn truy cập các website hay chặn IP nút ra Tor (Exit Node) → đi qua mạng Tor trước để VPN chỉ thấy IP nút ra Tor, rồi ra Internet bằng IP của máy chủ VPN.',
          ],
        },
        mentalModel: [
          'Đọc đúng thứ tự "A to B" theo chiều rời khỏi máy bạn: A là thứ nằm gần máy bạn nhất nên ISP nhìn thấy A; B là thứ nằm cuối cùng trước đích nên máy chủ đích thấy IP của B.',
          'Muốn giấu ISP việc dùng Tor: Đặt VPN sát máy mình trước → VPN to Tor (tr. 54).',
          'Muốn giấu IP thật khỏi nhà cung cấp VPN (và tránh web chặn Tor): Đi Tor trước → Tor to VPN (tr. 53).',
        ],
      },
      {
        id: 'b2-s8',
        title: '2.1.8 Quy trình tấn công 5 giai đoạn & Sơ đồ 8 bước',
        slidePages: 'tr. 55–61',
        summary:
          'Slide ghép 2 khung quy trình từ 2 tài liệu khác nhau: mô hình 5 giai đoạn (tr. 55, 57–61 — theo chuẩn CEH) và sơ đồ 8 bước gom vào 3 chặng lớn (tr. 56 — theo chuẩn Hacking Exposed). Hai khung không cắt khớp 1–1 tại bước Pilfering: trên tr. 56, Pilfering nằm ở cuối GĐ 2 (ngay trước Creating Backdoors), còn trên tr. 60, ý "khai thác dữ liệu trên hệ thống đã kiểm soát" lại được xếp chung vào GĐ 4 (Duy trì truy cập).',
        bullets: [
          '1. Trinh sát (tr. 57) | FootPrinting — In dấu ấn (tr. 56): Thu thập mọi "dấu ấn số" và thông tin nền về mục tiêu — gồm hoạt động của công ty, khách hàng, nhân viên và hệ thống thông tin. Nếu chỉ gom gián tiếp từ nguồn công khai mà không cần tiếp xúc với mục tiêu thì là trinh sát thụ động; còn hễ có tương tác trực tiếp (ví dụ gọi điện thoại dò hỏi nhân viên) thì là trinh sát chủ động.',
          '2. Dò quét hệ thống (tr. 58) | Scanning → Enumeration (tr. 56): Dựa trên thông tin đã thu thập ở GĐ 1, kẻ tấn công rà soát kỹ thuật qua hai lớp tăng dần độ sâu: Scanning (Quét mạng) gửi gói tin quét cổng, quét số điện thoại, lập bản đồ mạng và quét lỗ hổng để biết máy nào sống, cửa nào mở; tiếp đó Enumeration (Điểm danh mạng) chủ động kết nối vào các dịch vụ mở để rút ra danh sách cụ thể gồm tên máy tính, địa chỉ IP và các tài khoản người dùng sẽ tấn công.',
          '3. Truy cập hệ thống (tr. 59) | Gaining Access → Privilege Escalation (tr. 56): Đột nhập vào hệ điều hành hoặc phần mềm qua các lỗ hổng an ninh ở 3 mức (hệ điều hành, ứng dụng hoặc mạng) — 3 ví dụ trên slide là bẻ mật khẩu, tràn bộ đệm và cài Trojan đánh cắp tài khoản (Gaining Access). Vì lúc mới vào thường chỉ có quyền thấp, kẻ xấu lập tức thực hiện Privilege Escalation (Nâng quyền hệ thống) để tiến tới kiểm soát toàn bộ hệ thống.',
          '4. Duy trì truy cập (tr. 60) | Giao thoa Pilfering (cuối GĐ 2) & Creating Backdoors (đầu GĐ 3 ở tr. 56): Sau khi đã có quyền kiểm soát, kẻ tấn công cài backdoor, rootkit hoặc Trojan để giữ quyền ra vào lâu dài ngay cả khi lỗ hổng cũ bị vá (Creating Backdoors), khai thác dữ liệu/tài nguyên trên hệ thống đã chiếm như file nhạy cảm hay cấu hình mạng (Pilfering), và biến máy đã kiểm soát thành bàn đạp tấn công sang các hệ thống khác. (Lưu ý: tr. 56 xếp Pilfering ở cuối GĐ 2 trước Creating Backdoors; tr. 60 gộp ý khai thác dữ liệu vào GĐ 4.)',
          '5. Xóa dấu vết (tr. 61) | Covering Tracks (tr. 56): Nhằm mục đích kép là không bị phát hiện/chú ý VÀ từ đó có thể tiếp tục truy cập vào hệ thống đã kiểm soát. Hai cách làm chính là xóa các bản ghi log trên hệ thống lẫn trong ứng dụng, và ẩn giấu các phần mềm độc hại dùng để duy trì truy cập.',
        ],
        diagrams: [
          {
            id: 'b2-attack-lifecycle',
            caption: 'Hình 2.6: Đối chiếu quy trình 5 giai đoạn (tr. 55, 57–61) với sơ đồ 8 bước gom vào 3 chặng (tr. 56) — lưu ý vùng giao thoa Pilfering',
          },
        ],
        table: {
          headers: ['5 giai đoạn (tr. 55, 57–61)', 'Tương ứng trên sơ đồ 8 bước / 3 chặng (tr. 56)', 'Trọng tâm hành vi & từ khóa cần nhớ'],
          rows: [
            ['1. Trinh sát', 'GĐ 1: FootPrinting (In dấu ấn)', 'Thu thập thông tin hoạt động công ty, khách hàng, nhân viên, HTTT. Tách rõ: Thụ động (không tiếp xúc mục tiêu) vs Chủ động (tương tác trực tiếp, vd: gọi điện thoại).'],
            ['2. Dò quét hệ thống', 'GĐ 1: Scanning (Quét mạng) → Enumeration (Điểm danh mạng)', 'Dựa trên thông tin GĐ 1: quét cổng, quét số điện thoại, lập bản đồ mạng, quét lỗ hổng (Scanning); rút ra tên máy tính, địa chỉ IP, tài khoản người dùng sẽ tấn công (Enumeration).'],
            ['3. Truy cập hệ thống', 'GĐ 2: Gaining Access (Đột nhập) → Privilege Escalation (Nâng quyền)', 'Khai thác lỗ hổng an ninh ở 3 mức (HĐH, ứng dụng, mạng); 3 ví dụ trên slide: bẻ mật khẩu, tràn bộ đệm, cài Trojan đánh cắp tài khoản; sau đó nâng quyền kiểm soát toàn bộ hệ thống.'],
            ['4. Duy trì truy cập', 'Giao thoa: Pilfering (cuối GĐ 2 — Khai thác) & Creating Backdoors (đầu GĐ 3 — Tạo cổng hậu)', 'Dùng backdoor, rootkit, Trojan giữ quyền kiểm soát; khai thác dữ liệu trên máy đã chiếm (Pilfering); biến máy đó thành bàn đạp tấn công hệ thống khác.'],
            ['5. Xóa dấu vết', 'GĐ 3: Covering Tracks (slide ghi "Corvering Tracks")', 'Mục đích kép: không bị phát hiện/chú ý VÀ tiếp tục truy cập được. 2 cách làm: xóa log trên hệ thống/ứng dụng + ẩn giấu mã độc duy trì truy cập.'],
          ],
        },
        example: {
          title: 'Ví dụ chuỗi tấn công hoàn chỉnh nối liền GĐ 1 → GĐ 5',
          content: [
            'GĐ 1 (FootPrinting): Đọc website và tin tuyển dụng công ty X để biết họ dùng máy chủ Windows và phần mềm kế toán Y (thụ động), rồi giả đối tác gọi điện thoại hỏi nhân viên về hệ thống đăng nhập từ xa (chủ động).',
            'GĐ 2 (Scanning → Enumeration): Chạy Nmap/Nessus thấy máy chủ 10.0.1.5 mở cổng web và SMB có lỗ hổng (Scanning), rồi kết nối dò ra tên máy KE-TOAN-01 cùng danh sách tài khoản ketoan1, admin (Enumeration).',
            'GĐ 3 (Gaining Access → Privilege Escalation): Khai thác lỗi ứng dụng hoặc bẻ mật khẩu tài khoản ketoan1 để vào được máy với quyền thường (Gaining Access), rồi lợi dụng lỗi HĐH leo lên quyền Administrator (Privilege Escalation).',
            'GĐ 4 (Pilfering & Creating Backdoors): Rút báo cáo tài chính và file mật khẩu nội bộ (Pilfering), cài thêm backdoor/rootkit để quay lại bất cứ lúc nào (Creating Backdoors), rồi dùng máy kế toán làm bàn đạp quét sang máy chủ CSDL lõi.',
            'GĐ 5 (Covering Tracks): Xóa nhật ký đăng nhập trên Windows Event Log và log ứng dụng web, đồng thời ẩn tiến trình của backdoor để quản trị viên không phát hiện và hacker tiếp tục vào lại được về sau.',
          ],
        },
        mentalModel: [
          'Phân biệt Trinh sát thụ động vs chủ động: Không tiếp xúc mục tiêu = thụ động; hễ có tương tác trực tiếp (như gọi điện thoại) = chủ động.',
          'Phân biệt Scanning vs Enumeration: Scanning xem máy nào sống/cổng nào mở/lỗ hổng nào có; Enumeration rút sâu ra tên máy tính, địa chỉ IP và tài khoản người dùng (cả hai đều ở cuối GĐ 1 trên tr. 56).',
          'Nhớ ranh giới giao thoa ở Pilfering: Trên tr. 56, Pilfering nằm cuối GĐ 2 ngay sau Privilege Escalation và trước Creating Backdoors; còn trên tr. 60, ý "khai thác dữ liệu" gộp chung trong GĐ 4 (Duy trì truy cập).',
          'Phân biệt Trojan ở GĐ 3 vs GĐ 4: Cài Trojan đánh cắp tài khoản để đột nhập lần đầu = GĐ 3 (tr. 59); cài backdoor/rootkit/Trojan giữ quyền và làm bàn đạp = GĐ 4 (tr. 60).',
          'Mục đích kép của Xóa dấu vết (GĐ 5): Vừa không bị phát hiện/chú ý, vừa tiếp tục truy cập được vào hệ thống đã kiểm soát (xóa log + ẩn mã độc).',
        ],
      },
    ],
    examTraps: [
      {
        trap: 'Suy diễn Windows 10 an toàn tuyệt đối hơn Android/Linux vì số lỗ hổng trên slide ít hơn',
        howToThink: 'Số liệu tr. 8 chỉ phản ánh thống kê tại một mốc lịch sử nhất định nhằm chứng minh mọi HĐH lớn đều có lỗ hổng.',
        slidePage: 'tr. 8',
      },
      {
        trap: 'Nhầm đáp án Hồ sơ tội phạm số 2 (buôn bán hàng cấm, ma túy, vũ khí vì tiền)',
        howToThink: 'Đáp án giáo trình tr. 17 là "Khủng bố" — đi thi chọn đúng theo slide; thực tế chuẩn quốc tế phân loại là Tội phạm mạng có tổ chức.',
        slidePage: 'tr. 17',
      },
      {
        trap: 'Chọn nhầm Hacker mũ trắng cho người tự ý xâm nhập rồi báo lỗi giúp công ty vá',
        howToThink: 'Thiện chí chưa đủ: thiếu yếu tố được công ty/khách hàng ủy quyền thì là Hacker mũ xám (động cơ bốc đồng).',
        slidePage: 'tr. 18–20',
      },
      {
        trap: 'Nghĩ Cookies có thể tự phát tán virus hoặc Keylogger nào cũng cần truy cập vật lý',
        howToThink: 'Cookies là text file nên KHÔNG thể phát tán virus hay lây nhiễm sang file khác; chỉ Keylogger phần cứng bắt buộc tiếp cận vật lý.',
        slidePage: 'tr. 26–27',
      },
      {
        trap: 'Nhầm kiểu tấn công "Hybrid" (tr. 31) với kiểu "Kết hợp" (tr. 32)',
        howToThink: 'Hybrid là lấy từ điển rồi thêm/đảo ký tự; kiểu "Kết hợp" trên tr. 32 là tạo sẵn bảng hash của mọi tổ hợp để tra vài phút (chuẩn ATTT gọi Rainbow Table).',
        slidePage: 'tr. 31–32',
      },
      {
        trap: 'Đánh đồng Hàm băm (Hashing) với Mã hóa 2 chiều (Encryption)',
        howToThink: 'Slide tr. 36 viết "mã hóa sử dụng hàm băm" theo nghĩa nôm na; bản chất mật mã thì Hash là một chiều không giải ngược và thực tế cần thêm Salt.',
        slidePage: 'tr. 36',
      },
      {
        trap: 'Đảo chiều lọc gói tin hoặc nhầm Source IP thành Destination IP khi chống IP Spoofing',
        howToThink: 'Luật lọc tr. 39 chặn gói đi từ MẠNG NGOÀI vào LAN có SOURCE IP thuộc chính dải nội bộ của LAN đó.',
        slidePage: 'tr. 39',
      },
      {
        trap: 'Lẫn lộn biện pháp phòng chống Sniffing (nghe lén) với Hijacking (chiếm quyền)',
        howToThink: 'Chống Sniffing = vật lý + xác thực mạnh + mã hóa đường truyền (tr. 41); chống Hijacking = xác thực nhận dạng lẫn nhau + xác thực toàn vẹn thông điệp (tr. 43).',
        slidePage: 'tr. 41–43',
      },
      {
        trap: 'Nhầm Phishing với Pharming khi gặp tình huống đổi đuôi .com → .org hoặc DNS xấu',
        howToThink: 'Đổi tên miền lừa người dùng bấm = Phishing; gõ đúng URL nhưng bị đầu độc DNS/tên miền = Pharming.',
        slidePage: 'tr. 46',
      },
      {
        trap: 'Đảo ngược Tor to VPN với VPN to Tor, hoặc xếp nhầm Enumeration / Trojan vào sai giai đoạn',
        howToThink: 'Đi VPN trước (VPN to Tor) để giấu ISP chuyện dùng Tor; đi Tor trước (Tor to VPN) để VPN không biết IP thật. Enumeration nằm cuối Giai đoạn 1 (tr. 56); dùng Trojan đánh cắp tài khoản để đột nhập = GĐ 3, cài backdoor/Trojan giữ quyền & làm bàn đạp = GĐ 4.',
        slidePage: 'tr. 53–60',
      },
    ],
  },
  {
    id: 'slide-3',
    order: 3,
    shortTitle: 'Chương 2.3',
    title: 'Phần mềm mã độc (Malware)',
    pdfFile: 'chuong_2_-_3._phan_mem_ma_doc.pdf',
    pageCount: 68,
    status: 'ready',
    topology: 'threats',
    summary:
      'Khái quát & 2 trục phân loại mã độc, nhóm cần vật chủ (Backdoor, Logic Bomb, Trojan), Virus (4 pha & phân loại 3 góc nhìn), nhóm độc lập/hiện đại (Worm, Rootkit, Spyware/Adware, Ransomware, Botnet), 4 trụ cột phòng chống, 11 kỹ thuật rà soát hệ thống và vòng đời ứng phó sự cố 4 pha.',
    sections: [
      {
        id: 'b3-s1',
        title: '3.1 Khái quát về phần mềm mã độc & Hệ thống phân loại',
        slidePages: 'tr. 6–10',
        summary:
          'Malware (Malicious software) hay mã độc (Malicious code) là tên gọi chung cho các phần mềm được thiết kế, lập trình chủ đích nhằm gây hại cho máy tính hoặc làm gián đoạn môi trường hoạt động mạng (tr. 6). Thay vì thao tác thủ công từng bước, kẻ tấn công dùng các "trợ thủ" như virus, worm, trojan, backdoor theo chuỗi 4 bước: thiết kế mã độc → gửi đến máy đích → mã độc tự đánh cắp dữ liệu gửi về → hacker khai thác để tấn công sâu hơn vào hệ thống đích (tr. 8).',
        blocks: [
          {
            title: 'Bản chất mã độc & Xu hướng lịch sử PC vs Android',
            badge: 'tr. 6–8',
            items: [
              {
                label: 'Chuỗi 4 bước tấn công bằng mã độc (tr. 8)',
                text: 'Hacker thiết kế mã độc → Hacker gửi mã độc đến máy đích → Mã độc đánh cắp dữ liệu máy đích, gửi về cho hacker → Hacker tấn công hệ thống đích.',
              },
              {
                tone: 'sky',
                label: 'Xu hướng lịch sử PC vs Android (tr. 7)',
                text: 'Các họ mã độc vốn phát triển dần suốt hơn 15 năm trên PC (từ Worm Morris 1988, Ransomware PC Cyborg 1989, Adware Zango 1992, NTRootkit 1999 đến Data Stealer ZeuS 2000) đã tái diễn dồn dập trên thiết bị di động (Android) chỉ trong chưa đầy 2 năm (2010–2012).',
              },
            ],
            twoLayerNotes: [
              {
                title: 'Hiểu đúng cụm "mã độc thực thi tự chủ" (tr. 8)',
                slideSays: 'Mã độc là "tập mã thực thi tự chủ, không đòi hỏi sự can thiệp của hacker".',
                standardTruth:
                  '"Tự chủ" ở đây nghĩa là mã độc tự động chạy các lệnh đã lập trình sẵn sau khi xâm nhập, KHÔNG có nghĩa là luôn tự kích hoạt mà không cần người dùng tương tác (Trojan, Email virus vẫn cần người dùng mở tệp), và cũng KHÔNG có nghĩa là tách rời hacker hoàn toàn (RAT Trojan, Botnet vẫn duy trì kênh nhận lệnh từ xa).',
              },
            ],
          },
          {
            title: 'Hai trục tiêu chí phân loại & 6 họ mã độc',
            badge: 'tr. 9–10',
            intro:
              'Để phân biệt các họ mã độc mà không rối tên gọi, slide dựa trên 2 trục: (1) Đặc trưng thi hành — lệ thuộc ứng dụng chủ / cần vật chủ (need to host) hay thực thi độc lập (standalone); (2) Khả năng tự sao — tự sao (tự nhân bản để lây lan) hay không tự sao (chỉ chạy tác vụ tại nơi được cài đặt).',
            table: {
              headers: ['Họ mã độc (tr. 10)', 'Đặc trưng thi hành', 'Khả năng tự sao (theo tr. 10)', 'Nguồn gốc / Nguyên nhân bị nhiễm', 'Cơ chế cốt lõi & Ví dụ'],
              rows: [
                ['Trapdoor / Backdoor (Cửa sập)', 'Cần vật chủ', 'Không tự sao', 'Lập trình viên cài để gỡ lỗi rồi quên xóa khi phát hành, hoặc hacker cấy thêm sau khi xâm nhập (tr. 11).', 'Lối vào bí mật bỏ qua thủ tục xác thực trong phần mềm (cổng gỡ lỗi ẩn).'],
                ['Logic Bomb (Bom hẹn giờ)', 'Cần vật chủ', 'Không tự sao', 'Nội gián/lập trình viên nhúng vào phần mềm hợp lệ, hoặc hacker cài trước khi thoát hệ thống để xóa dấu vết (tr. 12).', 'Đoạn mã ẩn trong phần mềm hợp lệ, kích hoạt phá hoại khi thỏa điều kiện ngày/giờ/sự kiện.'],
                ['Trojan Horse (Ngựa thành Troa)', 'Cần vật chủ', 'Không tự sao', 'Người dùng tự tải và chạy phần mềm ngụy trang hấp dẫn (trò chơi, crack, bản nâng cấp giả) từ nguồn không tin cậy (tr. 13).', 'Ngụy trang bề ngoài hấp dẫn nhưng chạy ngầm tác vụ độc hại (Zeus, Back Orifice).'],
                ['Virus', 'Cần vật chủ', 'Tự sao', 'Chạy tệp thực thi nhiễm, khởi động từ đĩa/USB nhiễm boot sector, hoặc mở tệp đính kèm/tài liệu chứa macro (tr. 19–22).', 'Ghép mã vào tệp thực thi, boot sector hoặc tài liệu; nhân bản khi vật chủ chạy (Melissa, Chernobyl).'],
                ['Worm (Sâu)', 'Độc lập', 'Tự sao', 'Hệ thống chưa vá lỗ hổng dịch vụ mạng, lạm dụng quyền hạn người dùng, hoặc lan qua email, chat room, Internet, P2P (tr. 23).', 'Tự nhân bản và phát tán qua mạng/lỗ hổng không cần tệp chủ (Morris, CodeRed).'],
                ['Zombie (Bot)', 'Độc lập', 'Tự sao (xem lưu ý 2 tầng)', 'Máy bị nhiễm virus/worm mang theo payload cài chương trình bot, hoặc bị chiếm quyền do lỗ hổng/mật khẩu yếu (tr. 28).', 'Chương trình bot chạy ngầm trên máy nạn nhân, chờ lệnh điều khiển từ xa trong mạng Botnet.'],
              ],
            },
            twoLayerNotes: [
              {
                title: 'Vai trò của Zombie / Bot giữa sơ đồ tr. 10 và thực tế (tr. 28)',
                slideSays:
                  'Sơ đồ cây tr. 10 (lấy từ giáo trình William Stallings) đặt 3 loại trong nhóm Tự sao: Virus, Worm và Zombie (trong đó Zombie nằm dưới nhánh Độc lập).',
                standardTruth:
                  'Cần tách bạch hai câu chuyện hay bị lẫn là cách đi lây lan và việc ngồi chờ lệnh. Khi một máy bị cài chương trình bot, máy đó biến thành zombie ("xác sống") nằm im chờ lệnh từ kẻ tấn công (ví dụ: "Đúng 20h đồng loạt gửi truy vấn làm sập web A" hoặc "Gửi 5.000 thư rác"). Bản thân một chương trình bot thuần túy chỉ biết nhận lệnh và làm theo — nó KHÔNG tự đi tìm máy khác để chép mình sang. Trong thực tế có 2 cách tạo hàng trăm nghìn zombie: (1) Tách đôi vai trò (đúng mô tả tr. 28): Worm/Virus đóng vai trò "xe chở" đi lây lan, mang theo payload là chương trình Bot để thả xuống từng máy — lúc này thứ tự sao là Worm/Virus, còn Bot chỉ ngồi chờ lệnh; (2) Gộp 2-trong-1 (lý do sơ đồ tr. 10 xếp Zombie vào nhóm Tự sao): một số dòng botnet (như Mirai tấn công camera/router IoT năm 2016) tích hợp sẵn module sâu mạng ngay trong bot để máy nạn nhân vừa chờ lệnh DDoS vừa tự quét và nhân bản sang thiết bị khác. Khi đi thi: hỏi sát sơ đồ cây tr. 10 ("nhóm vừa Độc lập vừa Tự sao") → chọn Worm và Zombie; hỏi cơ chế hình thành Botnet (tr. 28) → nhớ Bot được cài bởi payload của Virus/Worm.',
              },
            ],
          },
        ],
        diagrams: [
          {
            id: 'b3-malware-taxonomy',
            caption: 'Hình 3.1: Hệ thống phân loại mã độc theo đặc trưng thi hành và khả năng tự sao (tr. 9–10)',
          },
        ],
        example: {
          title: 'Ví dụ tách bạch "cách đi lây lan" (Worm) và "vai trò chờ lệnh" (Bot / Zombie)',
          content: [
            'Tách đôi vai trò (đúng mô tả tr. 28): Một con Worm hoặc Virus đóng vai trò "xe chở" đi lây lan, mang theo payload là chương trình Bot để thả xuống từng máy — thứ tự sao là Worm/Virus, còn Bot chỉ nằm chờ lệnh ("Đúng 20h gửi truy vấn sập web A" hoặc "Gửi 5.000 thư rác").',
            'Gộp 2-trong-1 (lý do sơ đồ tr. 10 đặt Zombie trong nhóm Tự sao): Một số dòng botnet như Mirai (tấn công camera/router IoT năm 2016) tích hợp sẵn module sâu mạng ngay trong chương trình bot để thiết bị vừa chờ lệnh DDoS vừa tự quét và lây sang thiết bị IoT khác.',
          ],
        },
        mentalModel: [
          'Bước 1 — Hỏi "Có cần vật chủ để chạy không?": Nếu đứng riêng thành tiến trình độc lập không bám file/ứng dụng khác → loại Backdoor, Logic Bomb, Trojan, Virus (xét Worm/Zombie).',
          'Bước 2 — Hỏi "Có tự sao chép sang đối tượng khác không?": Cần vật chủ và tự sao → Virus. Cần vật chủ và không tự sao → Backdoor, Logic Bomb hoặc Trojan.',
          'Bước 3 — Kiểm tra ngữ cảnh đề thi với Zombie: Hỏi theo cây phân loại tr. 10 ("nhóm vừa Độc lập vừa Tự sao") → chọn Worm và Zombie; hỏi cơ chế tạo Botnet tr. 28 → Bot được cài bởi payload của Virus/Worm.',
        ],
      },
      {
        id: 'b3-s2',
        title: '3.2 Nhóm cần vật chủ, không tự sao: Backdoor, Logic Bomb & Trojan',
        slidePages: 'tr. 11–15',
        summary:
          'Bộ ba này không có khả năng tự nhân bản sang máy khác; chúng chỉ phát huy tác hại tại nơi được lập trình sẵn hoặc được kẻ tấn công/người dùng đưa vào hệ thống.',
        blocks: [
          {
            title: 'Phân tích chi tiết 3 họ mã độc không tự sao',
            badge: 'tr. 11–15',
            items: [
              {
                tone: 'sky',
                label: 'Cửa sập (Trapdoor / Backdoor — tr. 11)',
                text: 'Là "cửa vào" bí mật ẩn trong chương trình, cho phép người biết lối đi truy cập thẳng vào hệ thống mà bỏ qua toàn bộ thủ tục xác thực và an ninh thông thường. Nguồn gốc không chỉ do hacker cấy vào mà còn từng được chính nhà phát triển dùng phổ biến để kiểm thử/gỡ lỗi rồi vô tình để sót khi phát hành. Vì nằm ngay trong logic phần mềm hợp lệ, backdoor rất khó chặn ở tầng HĐH; giải pháp căn cơ là quy trình phát triển an toàn và cập nhật bản vá phần mềm tốt.',
              },
              {
                tone: 'amber',
                label: 'Bom hẹn giờ (Logic Bomb — tr. 12)',
                text: 'Là đoạn mã độc được nhúng trong chương trình hợp lệ, nằm im cho tới khi thỏa mãn điều kiện định trước (ngày tháng, thời gian, sự kiện) mới tự kích hoạt để sửa đổi/xóa tệp hoặc phá hỏng đĩa. Trước khi rút khỏi hệ thống, hacker thường cài bom hẹn giờ nhằm xóa mọi chứng cứ, dấu vết thâm nhập; kỹ thuật này cũng được virus máy tính khai thác phổ biến làm bộ kích hoạt theo ngày như Friday, Chernobyl (24/04), Michelangelo (06/03), Valentine.',
              },
              {
                tone: 'rose',
                label: 'Ngựa thành Troa (Trojan Horse — tr. 13–15)',
                text: 'Chương trình mang bề ngoài hấp dẫn hoặc hữu ích (trò chơi, công cụ bẻ khóa, bản nâng cấp phần mềm) nhưng ẩn tác dụng phụ độc hại khi chạy: mở quyền truy cập gián tiếp cho hacker, truyền bá virus/worm, cài backdoor hoặc trực tiếp phá hủy dữ liệu. Slide chia 7 loại Trojan theo chức năng: (1) truy cập từ xa (RAT), (2) gửi dữ liệu, (3) hủy hoại, (4) proxy, (5) FTP, (6) tắt phần mềm an ninh, (7) DoS — tiêu biểu Zeus, Clampi (tr. 13) và Back Orifice, NetBus, QAZ (tr. 15). Slide mô tả Trojan liên lạc qua Port(s)/trjPort(s) kết hợp quét cổng (0–65535) để dò dịch vụ (vd cổng 80 mở → HTTP), HĐH và tình trạng an ninh máy đích.',
              },
            ],
            twoLayerNotes: [
              {
                title: 'Trojan & Cổng mở (tr. 14–15)',
                slideSays: 'Mỗi Trojan sử dụng cổng Port(s) (trjPort(s)) làm dấu hiệu nhận dạng và liên lạc với hacker.',
                standardTruth:
                  'Đặc điểm này đúng với các Trojan/RAT cổ điển hoạt động theo kiểu mở cổng lắng nghe (bind-shell) trên máy nạn nhân (như Back Orifice cổng 31337, NetBus cổng 12345). Đa số Trojan hiện đại dùng kết nối ngược (reverse connection) từ máy nạn nhân đi ra máy chủ C2 qua cổng web thông dụng (80, 443) để vượt tường lửa, nên quét cổng LISTENING trên máy nạn nhân không phải lúc nào cũng thấy cổng lạ.',
              },
            ],
            table: {
              headers: ['Mã độc', 'Nguồn gốc / Nguyên nhân bị nhiễm', 'Cơ chế & Đặc điểm nhận diện', 'Biện pháp phòng ngừa trọng tâm'],
              rows: [
                ['Trapdoor / Backdoor (tr. 11)', 'Lập trình viên để sót cổng gỡ lỗi hoặc hacker cấy thêm sau khi xâm nhập.', 'Bỏ qua thủ tục xác thực thông thường; rất khó chặn ở tầng HĐH.', 'Quy trình phát triển an toàn (review mã) và cập nhật phần mềm tốt.'],
                ['Logic Bomb (tr. 12)', 'Nội gián/lập trình viên nhúng vào phần mềm hợp lệ hoặc hacker cài trước khi thoát để xóa chứng cứ.', 'Nằm im đợi đúng điều kiện (ngày giờ, sự kiện) mới kích hoạt phá hoại.', 'Kiểm soát mã nguồn, giám sát thay đổi/toàn vẹn hệ thống, gỡ quyền nhân sự nghỉ việc.'],
                ['Trojan Horse (tr. 13–15)', 'Người dùng tự tải & chạy phần mềm ngụy trang (game, crack, nâng cấp giả) từ nguồn không tin cậy.', '7 loại theo chức năng; ví dụ Zeus, Clampi, Back Orifice, NetBus, QAZ; liên lạc qua Port(s)/trjPort(s).', 'Không chạy phần mềm không rõ nguồn gốc; giám sát cổng mở, tiến trình & dịch vụ lạ.'],
              ],
            },
          },
        ],
        example: {
          title: 'Ví dụ tình huống thực tế cho từng loại trong nhóm không tự sao',
          content: [
            'Backdoor: Lập trình viên viết sẵn tài khoản debug_admin/123456 trong firmware router để bảo trì nhưng quên gỡ trước khi xuất xưởng; kẻ tấn công dịch ngược firmware phát hiện chuỗi này và đăng nhập thẳng quyền quản trị mà không cần mật khẩu người dùng.',
            'Logic Bomb: Quản trị viên bất mãn chèn đoạn script vào tác vụ sao lưu hằng đêm: "Nếu mã nhân viên của tôi không còn trong bảng lương công ty quá 7 ngày, tự động xóa sạch cơ sở dữ liệu khách hàng".',
            'Trojan Horse: Nhân viên tải "phần mềm tối ưu tốc độ PC miễn phí" từ trang không chính thống; giao diện dọn rác vẫn chạy bình thường nhưng ngầm mở RAT Trojan (như Back Orifice) cho kẻ tấn công theo dõi màn hình và đánh cắp mật khẩu ngân hàng (như Zeus).',
          ],
        },
        mentalModel: [
          'Lối tắt bí mật bỏ qua xác thực nằm trong code phần mềm → Trapdoor / Backdoor.',
          'Nằm im đợi đúng ngày/giờ/sự kiện mới nổ phá hoại hoặc xóa chứng cứ → Logic Bomb (chú ý phân biệt với virus khai thác bom hẹn giờ).',
          'Đội lốt phần mềm hữu ích/hấp dẫn để lừa người dùng tự chạy rồi thực hiện tác vụ ngầm → Trojan Horse.',
        ],
      },
      {
        id: 'b3-s3',
        title: '3.3 Virus máy tính: Vòng đời 4 pha & Phân loại các kiểu virus',
        slidePages: 'tr. 16–22',
        summary:
          'Virus máy tính là đoạn mã thực thi tự ghép vào chương trình chủ và giành quyền điều khiển khi vật chủ thực thi, nhằm nhân bản, né tránh phát hiện, phá hỏng/thay đổi dữ liệu, hiển thị thông điệp hoặc làm HĐH chạy sai lệch (tr. 16).',
        blocks: [
          {
            title: 'Vòng đời 4 pha hoạt động của Virus',
            badge: 'tr. 17',
            ordered: true,
            intro: 'Một con virus điển hình trải qua 4 pha (chi tiết phụ thuộc vào từng máy và hệ điều hành cụ thể):',
            items: [
              {
                label: 'Không hoạt động (Dormant)',
                text: 'Nằm im trong hệ thống, chờ sự kiện kích hoạt (không phải virus nào cũng có pha này).',
              },
              {
                label: 'Lan truyền (Propagation)',
                text: 'Tự sao chép bản thân (hoặc biến thể) tới các chương trình hoặc vùng đĩa khác.',
              },
              {
                label: 'Kích hoạt (Triggering)',
                text: 'Gặp sự kiện/điều kiện định trước (ngày tháng, số lần chạy, hành động người dùng) để chuyển sang phá hoại.',
              },
              {
                label: 'Thực thi (Execution)',
                text: 'Chạy phần mã tác vụ độc hại (payload) — xóa file, mã hóa, hiện thông điệp hoặc gây lỗi hệ thống.',
              },
            ],
          },
          {
            title: 'Phân loại các kiểu Virus theo 3 góc nhìn độc lập',
            badge: 'tr. 18–22',
            twoLayerNotes: [
              {
                title: 'Thường trú bộ nhớ, Lén lút, Đa hình là 3 kiểu riêng biệt — và 3 góc nhìn độc lập',
                slideSays:
                  'Liệt kê chung 6 kiểu ở tr. 18 (ký sinh, thường trú bộ nhớ, boot sector, lén lút, đa hình, macro) và mở rộng thêm Multi-partite, Email virus ở tr. 20, 22 dưới cùng một mục "Các kiểu virus theo cách tấn công".',
                standardTruth:
                  'Lưu ý: Thường trú bộ nhớ, Lén lút và Đa hình là 3 kiểu hoàn toàn khác nhau — không phải 1 kiểu gộp. Thực tế các tên gọi này chia theo 3 góc nhìn độc lập (vật chủ bị lây, kỹ thuật cư trú & né tránh, kênh phát tán), nên một con virus có thể kết hợp nhiều kiểu cùng lúc (vd vừa ký sinh .exe, vừa thường trú RAM, vừa đa hình). Ba bảng dưới tách riêng từng kiểu rõ ràng và bổ sung các kiểu Mở rộng chuẩn (ghi nguồn trong ngoặc đơn sau tên kiểu) để vừa đi thi đúng slide vừa hiểu đủ thực tế.',
              },
            ],
            tables: [
              {
                title: 'A. Theo vật chủ bị lây nhiễm',
                headers: ['Kiểu virus', 'Nguồn gốc / Nguyên nhân bị nhiễm', 'Cơ chế hoạt động cốt lõi', 'Ví dụ / Dấu hiệu nhận diện'],
                rows: [
                  ['Virus ký sinh (Slide tr. 19)', 'Tải/chép và chạy tệp thực thi (.com, .exe, .pif, .scr, .dll) từ nguồn không tin cậy, hoặc lây chéo từ chương trình nhiễm trên máy.', 'Ghép mã vào đầu, giữa hoặc cuối tệp thực thi. Khi chạy host: Pay-load nắm CPU → Vir-code thực thi phá hoại dùng Vir-data → trả CPU về ứng dụng chủ.', 'File .exe tăng kích thước bất thường hoặc có độ trễ ngắn trước khi ứng dụng mở lên.'],
                  ['Boot virus (Slide tr. 20)', 'Khởi động (boot) máy tính khi còn cắm đĩa mềm, USB hoặc ổ cứng ngoài có boot sector bị nhiễm.', 'Nhiễm vào mẫu tin khởi động (boot record — 512 byte): đĩa mềm tại side 0, track 0, sector 0; đĩa cứng tại MBR (side 0, track 0, sector 0) hoặc Partition Boot Record (sector đầu mỗi phân khu luận lý).', 'Chạy trước cả khi HĐH nạp xong; lây lan ngay khi boot từ thiết bị nhiễm.'],
                  ['Multi-partite (Slide tr. 20)', 'Chạy tệp thực thi bị nhiễm hoặc khởi động từ thiết bị có boot sector nhiễm; dễ tái nhiễm khi diệt sót một bên.', 'Tổ hợp cả virus ký sinh lẫn boot virus, nhiễm đồng thời cả tệp thực thi lẫn boot sector nên khó diệt triệt để hơn.', 'Diệt sạch file .exe nhưng quên làm sạch MBR → khởi động lại máy vẫn tái nhiễm.'],
                  ['Macro / Data virus (Slide tr. 21)', 'Mở tệp tài liệu/script (từ email, mạng, USB) và cho phép ứng dụng chạy Macro/Script nhúng sẵn.', 'Đính vào tệp dữ liệu có sử dụng macro/script; tự động thực thi khi tệp dữ liệu nhiễm được mở bởi ứng dụng chủ.', '.doc (Word), .xls (Excel), .ppt (PowerPoint), .pdf (Adobe Reader), .vbs, .js, .bat.'],
                ],
              },
              {
                title: 'B. Theo kỹ thuật cư trú & né tránh phát hiện',
                headers: ['Kiểu virus', 'Cơ chế hoạt động cốt lõi', 'Ví dụ / Ý nghĩa thực tế'],
                rows: [
                  ['Thường trú bộ nhớ (Memory-resident — Slide tr. 18)', 'Tự nạp vào RAM ngay khi vật chủ chạy và nằm lì trong bộ nhớ để liên tục lây sang mọi tệp hợp lệ được mở sau đó (ngược với Không thường trú / Direct-action: chạy xong lây vài tệp rồi thoát RAM).', 'Chạy nhầm 1 tệp nhiễm đầu ngày → cả ngày mở chương trình nào lên cũng bị lây theo.'],
                  ['Lén lút (Stealth — Slide tr. 18)', 'Can thiệp/chặn lời gọi hệ thống (system calls) để che giấu dấu vết sửa đổi trước HĐH và phần mềm diệt virus.', 'Khi trình diệt virus đọc kích thước/nội dung file nhiễm, virus chặn lại và trả về ảnh của file sạch ban đầu.'],
                  ['Đa hình (Polymorphic — Slide tr. 18)', 'Mỗi lần nhân bản sang tệp mới, tự mã hóa thân mã bằng khóa khác nhau và đổi cấu trúc đoạn giải mã (decryptor) để né quét chữ ký tĩnh.', 'Hai máy nhiễm cùng một họ virus nhưng mã nhị phân (hash MD5/SHA) hoàn toàn khác nhau.'],
                  ['Mã hóa (Encrypted — Mở rộng chuẩn)', 'Tiền thân đơn giản hơn của đa hình: mã hóa phần thân mã độc nhưng giữ nguyên một đoạn giải mã cố định qua mọi lần lây.', 'Dễ bị AV phát hiện hơn đa hình vì chỉ cần nhận diện chữ ký của đoạn giải mã cố định.'],
                  ['Biến hình (Metamorphic — Mở rộng chuẩn)', 'Cao cấp hơn đa hình: viết lại toàn bộ cấu trúc mã máy sau mỗi lần lây (đảo lệnh, chèn lệnh rác, đổi thanh ghi) mà không cần lớp mã hóa + giải mã cố định.', 'Hình dạng mã đổi hoàn toàn cả trên đĩa lẫn trong RAM, cực khó bắt bằng chữ ký.'],
                  ['Không tệp (Fileless / In-memory — Mở rộng chuẩn)', 'Không ghi tệp thực thi lên ổ đĩa mà sống trực tiếp trong RAM, registry hoặc lạm dụng công cụ có sẵn của HĐH (PowerShell, WMI).', 'Qua mặt trình diệt virus chỉ quét tệp trên đĩa; phải giám sát hành vi bộ nhớ/tiến trình.'],
                ],
              },
              {
                title: 'C. Theo kênh phát tán',
                headers: ['Kênh phát tán', 'Cơ chế lây lan', 'Ví dụ thực tế'],
                rows: [
                  ['Email virus (Slide tr. 22)', 'Lan qua tệp đính kèm nhiễm macro hoặc kích hoạt ngay khi xem thư nhờ tính năng kịch bản (script) trong email client (đặc biệt Microsoft Outlook).', 'Virus Melissa tự gửi tệp Word nhiễm macro tới danh bạ Outlook của nạn nhân.'],
                  ['Thiết bị lưu trữ rời — USB / Ổ ngoài (Mở rộng chuẩn, liên hệ tr. 37)', 'Tự kích hoạt khi cắm USB qua cơ chế Autorun / AutoPlay hoặc ngụy trang shortcut thư mục trên USB.', 'Nhóm mã độc lây qua USB (Conficker, Stuxnet); VNCERT khuyến nghị tắt Autorun Windows (tr. 37).'],
                  ['Web & Tải xuống tự động (Drive-by download — Mở rộng chuẩn)', 'Chèn mã khai thác vào web bị chiếm quyền hoặc quảng cáo độc hại (malvertising); trình duyệt có lỗ hổng truy cập vào sẽ tự tải và chạy mã độc ngầm.', 'Vào trang web có mã khai thác trình duyệt bị tiêm mã độc âm thầm không cần bấm tải.'],
                  ['Chia sẻ mạng nội bộ & P2P (Mở rộng chuẩn, liên hệ tr. 23, 40)', 'Phát tán qua thư mục chia sẻ mạng nội bộ (SMB mở quyền ghi rộng) hoặc đính kèm trong tệp crack tải qua mạng ngang hàng (P2P/Torrent).', 'Tải phần mềm lậu qua Torrent nhiễm virus rồi lan tiếp vào thư mục dùng chung phòng ban.'],
                ],
              },
            ],
          },
        ],
        diagrams: [
          {
            id: 'b3-virus-lifecycle',
            caption: 'Hình 3.2: Vòng đời 4 pha của Virus (tr. 17) và cơ chế chiếm/trả CPU của Virus ký sinh (tr. 19)',
          },
        ],
        example: {
          title: 'Ví dụ Email + Macro Virus — Cơ chế của Melissa (tr. 22)',
          content:
            'Nhân viên nhận email tiêu đề "Bảng lương quý 4" trên Microsoft Outlook kèm tệp BangLuong.doc. Khi mở tệp và bật Macro, mã độc tự chạy, đọc sổ địa chỉ Outlook rồi gửi bản sao tệp này tới 50 đồng nghiệp đầu tiên. Nguy hiểm hơn, một số email virus có thể kích hoạt ngay khi xem thư nếu trình đọc thư bật tính năng kịch bản (script).',
        },
        mentalModel: [
          'Hỏi "Virus bám vào vật chủ nào?": .exe/.dll/.com → Ký sinh; boot record 512 byte (MBR/Partition) → Boot virus; cả hai → Multi-partite; .doc/.xls/.ppt/.pdf → Macro/Data virus.',
          'Hỏi "Nó cư trú và né AV bằng cách nào?": Nằm lì trong RAM → Thường trú; chặn system call giấu vết sửa → Lén lút (Stealth); đổi khóa & decryptor → Đa hình (Polymorphic).',
          'Lưu ý kỹ thuật đề thi: Không có "loại trừ lẫn nhau" giữa 3 bảng — một con virus thực tế hoàn toàn có thể vừa là virus ký sinh, vừa thường trú RAM, vừa đa hình.',
        ],
      },
      {
        id: 'b3-s4',
        title: '3.4 Nhóm Mã độc Độc lập & Hiện đại: Worm, Rootkit, Spyware/Adware & Ransomware',
        slidePages: 'tr. 23–27',
        summary:
          'Khác với nhóm Virus phải bám tệp hoặc vùng khởi động chủ, nhóm mã độc này tập trung vào lây lan độc lập qua mạng (Worm), chiếm đặc quyền lõi để tàng hình (Rootkit), do thám/quảng cáo (Spyware/Adware) và tống tiền trực tiếp người dùng (Ransomware).',
        blocks: [
          {
            title: 'Phân tích chi tiết 4 nhóm mã độc độc lập & hiện đại',
            badge: 'tr. 23–27',
            items: [
              {
                tone: 'sky',
                label: 'Sâu mạng (Worm — tr. 23)',
                text: 'Chương trình độc hại có khả năng tự nhân bản và tự lây nhiễm trong hệ thống mà không cần file chủ. Mục tiêu: lãng phí băng thông, xóa tệp, tạo backdoor, thả keylogger và được hacker dùng rộng rãi để tạo zombie. Lan truyền qua email, chat room, Internet, P2P bằng cách lợi dụng quyền người dùng hoặc khai thác lỗ hổng hệ thống. Chia 2 loại:',
                subItems: [
                  'Network service worm (sâu dịch vụ mạng): tự quét mạng và khai thác lỗ hổng dịch vụ để lây mà không cần người dùng bấm gì (vd Morris, Code Red, WannaCry qua SMB).',
                  'Mass Mailing worm (sâu gửi thư hàng loạt): tự thu thập sổ địa chỉ email trên máy nạn nhân và đồng loạt phát tán bản sao qua thư điện tử (vd ILOVEYOU, MyDoom).',
                ],
              },
              {
                tone: 'rose',
                label: 'Rootkit (tr. 24)',
                text: 'Bộ công cụ (kit) giúp hacker khống chế hệ thống ở mức cao nhất (root) và ẩn mình trước HĐH lẫn phần mềm bảo mật qua 2 kỹ thuật điển hình:',
                subItems: [
                  'Sửa đổi các khối cơ sở của OS như kernel, driver liên lạc, hoặc thay thế các chương trình hệ thống dùng chung (như ps, netstat) bằng phiên bản rootkit để che giấu tiến trình và kết nối độc hại.',
                  'Cài đặt ở tầng thấp hơn cả HĐH như công cụ quản trị máy ảo (hypervisor), sau đó nạp toàn bộ OS nạn nhân vào chạy bên trong máy ảo đó (kiểu Blue Pill), khiến anti-virus chạy bên trong OS không thể phát hiện.',
                ],
              },
              {
                tone: 'amber',
                label: 'Spyware & Adware (tr. 25)',
                text: 'Spyware (phần mềm gián điệp) rất đa dạng, thường lây nhiễm khi người dùng tải xuống (download) phần mềm không rõ nguồn gốc, gây 3 tác hại: (1) rò rỉ thông tin cá nhân, (2) tiêu thụ tài nguyên máy đích, (3) làm hệ thống mất ổn định. Adware được slide định nghĩa ngắn gọn là "spyware quảng cáo".',
              },
              {
                tone: 'rose',
                label: 'Phần mềm tống tiền (Ransomware — tr. 26–27)',
                text: 'Lây nhiễm tương tự sâu mạng rồi hạn chế người dùng truy cập vào máy tính hoặc các tập tin (khóa màn hình hoặc mã hóa dữ liệu) để đòi tiền chuộc (vd CryptoLocker tr. 27 hiện "Your personal files are encrypted!", đếm ngược thời gian hủy khóa và đòi $300 qua Bitcoin/MoneyPak). Slide nhấn mạnh 2 thực tế rất hay ra thi:',
                subItems: [
                  'Một số hình thức ransomware không thực sự hạn chế truy cập hay mã hóa tệp, chỉ hiện thông điệp đe dọa giả (scareware) để lừa người dùng trả tiền.',
                  'Với một số ransomware, trả tiền chuộc vẫn không giúp gỡ bỏ hạn chế; ngược lại trong một số trường hợp có thể khắc phục mà không cần trả tiền (nhờ bản sao lưu ngoại tuyến hoặc công cụ giải mã công khai).',
                ],
              },
            ],
            twoLayerNotes: [
              {
                title: 'Câu "không thể dùng các phần mềm quét virus diệt worm" (tr. 23)',
                slideSays: 'Slide tr. 23 ghi nguyên văn "(không thể dùng các phần mềm quét virus diệt worm)".',
                standardTruth:
                  'Câu này phản ánh bối cảnh trình quét virus (AV) cổ điển chỉ quét tệp thực thi tĩnh trên ổ đĩa nên bất lực trước sâu mạng chỉ chạy trên RAM (như Code Red, SQL Slammer) hoặc liên tục lây lại qua lỗ hổng mạng. Thực tế hiện nay, AV/EDR hiện đại kết hợp phân tích hành vi và tường lửa hoàn toàn có thể phát hiện và loại bỏ nhiều loại worm; tuy nhiên để cắt lây lan triệt để vẫn bắt buộc vá lỗ hổng hệ thống và chặn lưu lượng qua Firewall/IPS (tr. 44–46).',
              },
              {
                title: 'Adware có đồng nhất hoàn toàn với Spyware không? (tr. 25)',
                slideSays: 'Slide tr. 25 xếp gọn Adware là "spyware quảng cáo".',
                standardTruth:
                  'Hai nhóm thường giao thoa (cùng theo dõi thói quen duyệt web), nhưng không phải mọi Adware đều bí mật đánh cắp dữ liệu nhạy cảm — một số phần mềm miễn phí hợp pháp dùng Adware minh bạch để thu doanh thu (nhóm PUP — Potentially Unwanted Program), còn Spyware cố ý ẩn mình thu thập dữ liệu cá nhân không có sự đồng ý.',
              },
            ],
          },
        ],
        table: {
          headers: ['Nhóm mã độc (tr. 23–31)', 'Nguồn gốc / Nguyên nhân bị nhiễm', 'Cơ chế cốt lõi', 'Tác hại / Mục tiêu chính', 'Ví dụ tình huống / Minh họa trên slide'],
          rows: [
            ['Worm (Sâu) (tr. 23)', 'Hệ thống chưa vá lỗ hổng dịch vụ mạng (Network service worm), lạm dụng quyền người dùng, hoặc lan qua email hàng loạt (Mass Mailing worm), chat room, Internet, P2P.', 'Tự nhân bản & tự lây độc lập mà không cần file chủ.', 'Ngốn băng thông, xóa file, mở backdoor, thả keylogger, tạo zombie.', 'Sâu khai thác lỗ hổng dịch vụ mạng tự lây sang cả phòng máy dù không ai mở file đính kèm.'],
            ['Rootkit (tr. 24)', 'Hacker đã chiếm quyền quản trị cài vào để tàng hình bám trụ, hoặc đi kèm trình điều khiển/phần mềm từ nguồn không tin cậy (tr. 55–56).', 'Sửa kernel/driver, thay công cụ hệ thống hoặc chạy ở tầng hypervisor chiếm quyền cao nhất (root).', 'Che giấu mã độc, vô hiệu hóa phát hiện của AV, duy trì điều khiển từ xa lâu dài.', 'Rootkit nạp cả HĐH nạn nhân vào máy ảo nên AV chạy trong HĐH không phát hiện được.'],
            ['Spyware & Adware (tr. 25)', 'Người dùng tải xuống (download) và cài phần mềm miễn phí/không rõ nguồn gốc bị đính kèm ngầm, hoặc truy cập web/quảng cáo không tin cậy.', 'Âm thầm thu thập thông tin cá nhân hoặc nhúng quảng cáo (Adware — "spyware quảng cáo").', 'Rò rỉ thông tin cá nhân, tiêu thụ tài nguyên máy, làm hệ thống mất ổn định.', 'Tải bộ cài phần mềm miễn phí bị cài ngầm thanh công cụ quảng cáo và trình ghi lịch sử duyệt web.'],
            ['Ransomware (tr. 26–27)', 'Lây nhiễm giống sâu mạng (khai thác lỗ hổng mạng chưa vá), mở tệp đính kèm/liên kết email lừa đảo, hoặc tải phần mềm nhiễm mã độc.', 'Khóa quyền truy cập máy/tệp (mã hóa dữ liệu) hoặc hiện thông điệp hù dọa giả (scareware) để đòi tiền chuộc.', 'Tê liệt quyền truy cập dữ liệu; mất tiền chuộc mà chưa chắc gỡ được hạn chế.', 'CryptoLocker (tr. 27) mã hóa tệp cá nhân, đếm ngược hủy khóa và đòi $300 qua Bitcoin/MoneyPak.'],
            ['Bot / Zombie / Botnet (tr. 28–31)', 'Máy bị nhiễm virus hoặc worm mang theo payload cài chương trình bot, hoặc bị chiếm quyền qua lỗ hổng/mật khẩu yếu.', 'Bot chạy ngầm biến máy thành zombie đợi lệnh điều khiển từ xa; hàng trăm nghìn zombie họp thành botnet.', 'Thực hiện tấn công DDoS (ngập lụt mạng) và gửi Spam từ hàng nghìn nguồn khó chặn.', 'Hàng trăm nghìn PC zombie nhận lệnh đồng loạt đánh sập www.store.com hoặc phát tán thư "Viagra!".'],
          ],
        },
        example: {
          title: 'Ví dụ phân biệt Rootkit tầng kernel & Ransomware tống tiền',
          content: [
            'Rootkit: Sau khi chiếm quyền quản trị máy chủ Linux, kẻ tấn công cài rootkit tầng kernel sửa hàm đọc tiến trình và kết nối; quản trị viên gõ ps hay netstat không thấy tiến trình backdoor lẫn cổng lạ nào dù máy chủ vẫn đang âm thầm rò rỉ dữ liệu.',
            'Ransomware (CryptoLocker tr. 27): Màn hình khóa hiển thị "Your personal files are encrypted!", đồng hồ đếm ngược hủy khóa bí mật và đòi $300 qua Bitcoin hoặc MoneyPak — nhưng nộp tiền vẫn không có gì đảm bảo sẽ nhận được khóa.',
          ],
        },
        mentalModel: [
          'Tự nhân bản và lan qua mạng/email không cần file chủ → Worm (lỗ hổng dịch vụ = Network service; gửi thư hàng loạt = Mass Mailing).',
          'Sửa kernel/driver hoặc nạp cả OS vào máy ảo (hypervisor) để tàng hình trước AV → Rootkit.',
          'Do thám rò rỉ dữ liệu cá nhân/tốn tài nguyên/mất ổn định (thường qua download phần mềm) → Spyware (quảng cáo = Adware).',
          'Khóa máy/mã hóa file (hoặc dọa giả) để đòi tiền chuộc → Ransomware.',
        ],
      },
      {
        id: 'b3-s5',
        title: '3.5 Bot, Zombie & Mạng Botnet',
        slidePages: 'tr. 28–31',
        summary:
          'Payload của virus hoặc worm cài đặt chương trình bot xuống máy nạn nhân, biến máy đó thành zombie âm thầm đợi lệnh điều khiển từ xa. Tập hợp rất nhiều zombie (thường hàng trăm nghìn PC) tạo thành mạng botnet phục vụ hai mục tiêu chính: tấn công DDoS và gửi Spam.',
        blocks: [
          {
            title: 'Chuỗi hình thành & 2 mục tiêu tạo mạng Botnet',
            badge: 'tr. 28–31',
            items: [
              {
                tone: 'sky',
                label: 'Chuỗi Bot → Zombie → Botnet (tr. 28–29)',
                text: 'Payload của Virus hoặc Worm cài chương trình bot lên máy nạn nhân → máy biến thành zombie chạy ngầm chờ lệnh từ chương trình điều khiển của kẻ tấn công (Botmaster / C2) → hàng trăm nghìn PC zombie kết nối chung tạo thành mạng botnet.',
              },
              {
                tone: 'rose',
                label: '1. Tấn công DDoS (tr. 30)',
                text: 'Kẻ tấn công phát một lệnh đồng loạt ("Tấn công www.store.com"), hàng trăm nghìn zombie đổ lưu lượng dữ liệu cực lớn làm ngập lụt băng thông và đánh sập máy chủ nạn nhân.',
              },
              {
                tone: 'amber',
                label: '2. Gửi thư rác — Spam (tr. 31)',
                text: 'Kẻ tấn công đẩy mẫu thư ("Gửi bản tin này: Tiêu đề: Viagra!...") xuống mạng botnet để đồng loạt phát tán. Lý do rất khó bị chặn là vì thư xuất phát từ hàng nghìn địa chỉ IP / người gửi hợp pháp khác nhau thay vì một nguồn đơn lẻ.',
              },
            ],
          },
        ],
        diagrams: [
          {
            id: 'b3-botnet-attacks',
            caption: 'Hình 3.3: Chuỗi hình thành mạng Botnet và 2 kịch bản tấn công DDoS / Spam (tr. 28–31)',
          },
        ],
        example: {
          title: 'Ví dụ thực tế — Sàn thương mại điện tử bị đánh sập ngày khuyến mãi',
          content:
            'Hàng trăm nghìn PC gia đình bị nhiễm worm cài sẵn bot đồng loạt gửi yêu cầu truy cập tới www.store.com theo lệnh từ máy chủ điều khiển. Đội vận hành không thể chặn từng IP đơn lẻ vì lưu lượng đến từ hàng nghìn người dùng thật trên khắp thế giới không hề biết máy mình đã biến thành zombie.',
        },
        mentalModel: [
          'Bot = chương trình mã độc chạy ngầm cài lên máy nạn nhân.',
          'Zombie = bản thân máy tính nạn nhân bị chương trình bot điều khiển từ xa.',
          'Botnet = tập hợp hàng trăm nghìn PC zombie cùng nghe lệnh hacker (DDoS làm ngập lụt mạng; Spam khó chặn vì hàng nghìn người gửi khác nhau).',
        ],
      },
      {
        id: 'b3-s6',
        title: '3.6 Giải pháp tổng thể phòng chống mã độc — 4 trụ cột & 5 lớp kỹ thuật',
        slidePages: 'tr. 32–47',
        summary:
          'Thay vì trông chờ duy nhất vào một phần mềm diệt virus, giáo trình xây dựng hệ thống phòng chống mã độc tổng thể trên 4 trụ cột bổ trợ nhau (tr. 33): Chính sách, Nhận thức người dùng (kèm 4 khuyến nghị VNCERT), Loại bỏ điểm yếu và Loại bỏ nguy cơ qua 5 lớp kỹ thuật.',
        blocks: [
          {
            title: 'Trụ cột 1 — Chính sách',
            badge: 'tr. 34',
            items: [
              {
                text: 'Quét các phương tiện truyền tin (USB, ổ đĩa rời) để loại bỏ mã độc trước khi mang vào công ty sử dụng.',
              },
              {
                text: 'Các tệp đính kèm trong email phải được lưu lại và quét mã độc trước khi mở trên máy tính.',
              },
              {
                text: 'Các ứng dụng và hệ điều hành phải được cập nhật bản vá liên tục, kịp thời.',
              },
            ],
          },
          {
            title: 'Trụ cột 2 — Nhận thức người dùng & 4 khuyến nghị thực tế của VNCERT',
            badge: 'tr. 35–39',
            items: [
              {
                label: 'Đào tạo định kỳ & nguyên tắc cơ bản (tr. 35)',
                text: 'Giảm cả khả năng xảy ra lẫn mức độ nghiêm trọng của sự cố: không mở email/file đính kèm đáng ngờ, không vào trang web đen/không tin cậy, và không mở các tệp có đuôi thực thi được (.com, .exe, .pif, .bat, .vbs...).',
              },
              {
                tone: 'amber',
                label: '4 khuyến nghị thực tế của VNCERT (tr. 36–39)',
                text: 'Các tình huống lừa đảo và lây nhiễm điển hình tại Việt Nam được trích trực tiếp trong slide:',
                subItems: [
                  'Cảnh giác thư giả mạo (tr. 36): Minh họa thư giả dùng Gmail cá nhân (phungngocminh2@gmail.com) gửi vào hộp thư cơ quan @vncert.vn / @mic.gov.vn với tiêu đề nội bộ "De xuat mu sam, sua chua thiet bi CNTT" kèm tệp .xls và .doc để dụ mở mã độc.',
                  'Tắt chức năng Autorun / AutoPlay Windows (tr. 37): Tắt trong Control Panel → AutoPlay để ngăn mã độc tự thực thi khi cắm USB, thẻ nhớ hay đĩa rời.',
                  'Lừa đảo trên mạng xã hội / Facebook (tr. 38): Tránh chiêu trò đánh vào tâm lý tò mò/hiếu kỳ dụ nhấn F12 mở Console trình duyệt rồi dán (Ctrl + V) đoạn mã JavaScript để "tăng hàng ngàn subscriber" (kỹ thuật Self-XSS), đồng thời tỉnh táo với link lạ trên Facebook.',
                  'Ứng dụng câu view giả mạo (tr. 39): Tránh nhấn vào các app đánh vào tính hiếu kỳ kiểu "Top 10 người hay lén lút vào tường bạn".',
                ],
              },
            ],
          },
          {
            title: 'Trụ cột 3 — Loại bỏ điểm yếu (Hardening)',
            badge: 'tr. 40',
            items: [
              {
                tone: 'emerald',
                label: 'Quản lý bản vá (Patch Management)',
                text: 'Là cách phổ biến nhất để loại bỏ các lỗi đã phát hiện trên phần mềm hoặc hệ điều hành.',
              },
              {
                tone: 'sky',
                label: 'Cấp quyền tối thiểu (Least Privilege)',
                text: 'Chỉ duy trì mức cấp phép vừa đủ cho người dùng và tiến trình hoạt động — ngăn mã độc vì chúng thường cần quyền quản trị hệ thống.',
              },
              {
                label: 'Các phương pháp bảo vệ hệ thống khác',
                text: 'Loại bỏ các dịch vụ không cần thiết, bỏ các chia sẻ file, bỏ các tài khoản mặc định, và yêu cầu xác thực trước khi truy cập dịch vụ/tài nguyên.',
              },
            ],
          },
          {
            title: 'Trụ cột 4 — Loại bỏ nguy cơ qua 5 lớp kỹ thuật',
            badge: 'tr. 41–47',
            intro: 'Kết hợp phòng thủ theo chiều sâu từ biên mạng (Internet) vào tới từng ứng dụng trên máy trạm:',
            table: {
              headers: ['Lớp kỹ thuật (tr. 42–47)', 'Vị trí & Vai trò bảo vệ', 'Điểm đặc trưng / Ví dụ trên slide'],
              rows: [
                ['1. Bộ định tuyến (Router, tr. 46)', 'Thường đứng trước tường lửa để kết nối Internet.', 'Kiểm tra đơn giản lọc đầu vào/đầu ra; cấu hình chặn một số hành vi phát tán worm qua dịch vụ mạng cụ thể.'],
                ['2. Tường lửa (Firewall, tr. 45)', 'Bảo vệ mạng/hệ thống khỏi đe dọa ngoài và mục tiêu AV/IPS không theo dõi.', 'Chặn mã độc theo IP cụ thể (vd worm tải Trojan); Host Firewall ngăn mã độc phát tán (vd gửi nhiều email đồng thời).'],
                ['3. Hệ thống IPS (tr. 44)', 'Phân tích lưu lượng bằng chữ ký + phân tích mạng và giao thức.', 'Chặn mối đe dọa chưa biết; bảo vệ thành phần AV không bảo vệ như DNS; chặn lưu lượng lớn do worm sinh ra.'],
                ['4. Phần mềm diệt virus (AV, tr. 42) & Công cụ chuyên biệt (tr. 43)', 'AV là phương pháp phổ biến nhất loại bỏ nguy cơ mã độc; công cụ chuyên biệt lấp khoảng trống AV bỏ sót.', 'AV: Windows Defender, KasperskyAV, Avira, Norton, BKAV. Chuyên biệt trị Spyware/Rootkit: SrvMan, ProcessHacker, netstat, Autorun, Starter, currport, TCPView.'],
                ['5. Cấu hình ứng dụng (tr. 47)', 'Khóa chặt tính năng thừa trên email client, trình duyệt Web, soạn thảo văn bản.', 'Chặn file đính kèm đáng ngờ, lọc spam, lọc nội dung Web, hạn chế Web cookie, chặn Web pop-up.'],
              ],
            },
          },
        ],
        diagrams: [
          {
            id: 'b3-defense-layers',
            caption: 'Hình 3.4: 4 trụ cột phòng chống mã độc và tuyến 5 lớp kỹ thuật bảo vệ (tr. 33–47)',
          },
        ],
        example: {
          title: 'Ví dụ phối hợp 4 trụ cột tại Công ty X',
          content:
            'Quy định quét USB & vá lỗi hằng tuần (Chính sách + Loại bỏ điểm yếu) + tập huấn nhận diện thư giả mạo và tắt AutoPlay (Nhận thức + VNCERT) + tuyến kỹ thuật Router lọc cổng SMB → Firewall chặn IP C2 → IPS phát hiện lưu lượng worm bất thường → AV + cấu hình chặn Macro/đính kèm trên Outlook (Loại bỏ nguy cơ).',
        },
        mentalModel: [
          'Phân biệt cặp "phổ biến nhất": Cách phổ biến nhất để loại bỏ lỗi phần mềm/HĐH (điểm yếu) = Quản lý bản vá (tr. 40); phương pháp phổ biến nhất để loại bỏ nguy cơ mã độc = Phần mềm diệt virus (tr. 42).',
          'Nhận diện trụ cột qua hành động: Văn bản quy định → Chính sách; đào tạo hành vi/VNCERT → Nhận thức; vá lỗi/quyền tối thiểu/gỡ dịch vụ thừa → Loại bỏ điểm yếu; Router/FW/IPS/AV/Cấu hình app → Loại bỏ nguy cơ.',
          'Nhớ vị trí & phạm vi riêng: Router đứng trước Firewall (lọc đơn giản); IPS bảo vệ cả DNS & chặn mối đe dọa chưa biết; Host Firewall chặn máy nhiễm phát tán ra ngoài.',
        ],
      },
      {
        id: 'b3-s7',
        title: '3.7 11 kỹ thuật nhận biết hệ thống bị nhiễm mã độc & Bản đồ công cụ',
        slidePages: 'tr. 49–57',
        summary:
          'Khi nghi ngờ hệ thống đã bị lọt mã độc (đặc biệt Trojan, Rootkit ẩn mình), quản trị viên cần rà soát theo 11 hạng mục kiểm tra (tr. 50–51). Slide gắn trực tiếp công cụ thực hành cho 8 nhóm rà soát đầu tiên (tr. 52–57) và nêu 3 nhóm quét tổng thể cuối cùng.',
        table: {
          headers: ['STT', 'Hạng mục rà soát (tr. 50–57)', 'Hành vi mã độc cần phát hiện', 'Công cụ đặc trưng trên slide'],
          rows: [
            ['1', 'Cổng mở đáng ngờ (tr. 52)', 'Trojan mở cổng rảnh rỗi duy trì kết nối tới địa chỉ IP lạ.', 'netstat, currport, TCPView'],
            ['2', 'Tiến trình chạy đáng ngờ (tr. 53)', 'Trojan ngụy trang dịch vụ hoặc tiêm mã vào tiến trình khác tạo tiến trình ẩn.', 'Task Manager (slide gõ "Tast manager"), What is running?'],
            ['3', 'Registry đáng ngờ (tr. 54)', 'Trojan chèn lệnh vào khóa tự chạy của Windows khi khởi động.', 'regshot'],
            ['4', 'Trình điều khiển thiết bị — Driver (tr. 55)', 'Trojan cài kèm driver từ nguồn không tin cậy; cần xác minh chính hãng.', 'Driverview, Driverscanner'],
            ['5', 'Dịch vụ đang chạy — Service (tr. 56)', 'Trojan tạo service giả giống tên chuẩn; dùng rootkit khóa registry ẩn tiến trình.', 'SrvMan, Process Hacker'],
            ['6', 'Chương trình khởi động — Startup (tr. 57)', 'Mã độc cài vào danh sách tự chạy cùng HĐH sau khi reboot.', 'Autorun, Starter'],
            ['7', 'Tập tin & thư mục đáng ngờ (tr. 57)', 'Kiểm tra tính toàn vẹn (integrity) xem file có bị sửa/chèn mã không.', 'Tripwire, Sigverif, WinMD5'],
            ['8', 'Hoạt động mạng đáng ngờ (tr. 57)', 'Theo dõi lưu lượng mạng và kết nối tới địa chỉ đáng ngờ.', 'Capsa NetworkAnalyzer'],
            ['9', 'File hệ điều hành bị thay đổi (tr. 51)', 'Phát hiện tệp lõi của HĐH bị virus/rootkit chỉnh sửa hoặc thay thế.', '(Kiểm tra toàn vẹn file hệ thống)'],
            ['10', 'Quét Trojan chuyên dụng (tr. 51)', 'Rà quét chuyên sâu các mẫu Trojan.', '(Chương trình phát hiện Trojan)'],
            ['11', 'Quét Virus tổng thể (tr. 51)', 'Rà quét virus và mã độc phổ biến.', '(Phần mềm diệt virus — AV)'],
          ],
        },
        example: {
          title: 'Ví dụ chuỗi rà soát một máy trạm chạy chậm bất thường',
          content:
            'Quản trị viên mở TCPView / netstat phát hiện kết nối ra IP lạ → dùng Process Hacker / SrvMan tìm ra dịch vụ đổi tên gần giống svchost nhưng không chính hãng → kiểm tra Autorun và regshot thấy khóa khởi động bị chèn thêm → đối chiếu mã băm toàn vẹn bằng WinMD5 / Tripwire để khoanh vùng tệp bị sửa đổi.',
        },
        mentalModel: [
          'Nhóm Mạng & Cổng: Cổng mở → netstat, currport, TCPView; Lưu lượng mạng → Capsa NetworkAnalyzer.',
          'Nhóm Thực thi & Bám trụ: Tiến trình → Task Manager, What is running?; Dịch vụ (+ rootkit ẩn) → SrvMan, Process Hacker; Registry → regshot; Khởi động → Autorun, Starter.',
          'Nhóm Hệ thống & Toàn vẹn: Driver → Driverview, Driverscanner; Toàn vẹn file/thư mục → Tripwire, Sigverif, WinMD5.',
        ],
      },
      {
        id: 'b3-s8',
        title: '3.8 Vòng đời ứng phó, xử lý và loại trừ mã độc — 4 Pha',
        slidePages: 'tr. 58–68',
        summary:
          'Xử lý sự cố mã độc tuân theo vòng đời khép kín 4 pha (tr. 58, theo chuẩn NIST SP 800-61 / SP 800-83): Chuẩn bị → Phát hiện & Phân tích → Ngăn chặn, Loại bỏ & Khôi phục → Hoạt động sau sự cố (phản hồi ngược lại Pha 1).',
        blocks: [
          {
            title: 'Pha 1 — Chuẩn bị (trước khi sự cố xảy ra)',
            badge: 'tr. 59–60',
            items: [
              { text: 'Xây dựng chính sách và thủ tục xử lý sự cố mã độc cụ thể, xác định rõ vai trò và trách nhiệm của từng cá nhân/tập thể.' },
              { text: 'Thường xuyên tổ chức đào tạo, thực hành và duy trì kỹ năng xử lý mã độc (hiểu phương pháp lây nhiễm & công cụ phát hiện).' },
              { text: 'Chỉ định trước nhóm điều phối và lập cơ chế truyền thông giữa 4 bên: đội xử lý sự cố — cán bộ kỹ thuật — quản lý — người dùng.' },
              { tone: 'amber', label: 'Điểm liên lạc xác minh cảnh báo', text: 'Thiết lập một điểm liên lạc chính thức để trả lời câu hỏi về tính hợp pháp của các cảnh báo mã độc.' },
              { text: 'Chuẩn bị sẵn các công cụ phần cứng và phần mềm cần thiết để hỗ trợ xử lý sự cố.' },
            ],
          },
          {
            title: 'Pha 2 — Phát hiện & Phân tích',
            badge: 'tr. 61–63',
            items: [
              {
                tone: 'rose',
                label: '9 nhóm dấu hiệu bất thường trên slide (tr. 61–62)',
                text: '(1) Web server bị đánh sập; (2) truy cập Internet chậm, cạn kiệt tài nguyên, đọc đĩa/khởi động chậm; (3) AV báo host nhiễm sâu; (4) tên tệp có ký tự khác thường; (5) nhật ký host ghi thay đổi cấu hình kiểm tra; (6) mở trình duyệt Web làm máy tự khởi động lại; (7) lượng lớn email bị trả về có nội dung đáng ngờ; (8) AV và tường lửa cá nhân bị vô hiệu hóa trên host; (9) lưu lượng mạng lệch bất thường.',
              },
              {
                tone: 'sky',
                label: 'Giám sát tiền thân & Tương quan 3 nguồn (tr. 63)',
                text: 'Liên tục giám sát công cụ cảnh báo (AV, IPS) để bắt tiền thân sự cố, đồng thời tương quan dữ liệu giữa 3 nguồn chính: báo cáo người dùng, báo cáo nhân viên IT, và công cụ bảo mật (AV, IDS).',
              },
            ],
          },
          {
            title: 'Pha 3 — Ngăn chặn, Loại bỏ & Khôi phục',
            badge: 'tr. 64–67',
            items: [
              {
                tone: 'amber',
                label: '3A. Ngăn chặn (Containment — tr. 64–65)',
                text: '2 mục tiêu cốt lõi: ngăn sự lây lan & ngăn thiệt hại thêm. Thực hiện qua 4 biện pháp: (1) người dùng tham gia (hướng dẫn nhận biết máy nhiễm); (2) công cụ tự động (AV, lọc email, IPS — phải chuẩn bị công cụ khác nếu sự cố lớn chưa có bản cập nhật AV); (3) vô hiệu hóa dịch vụ bị mã độc lợi dụng (lưu ý phải hiểu rõ hậu quả của việc tắt dịch vụ); (4) vô hiệu hóa kết nối mạng.',
              },
              {
                tone: 'rose',
                label: '3B. Loại bỏ (Eradication — tr. 66)',
                text: 'Xóa sạch mã độc khỏi hệ thống đã nhiễm (có thể kéo dài hàng tuần): kết hợp nhiều biện pháp đồng thời, chuẩn bị cấu hình lại hệ thống (cài lại HĐH, ứng dụng) và khôi phục dữ liệu từ nguồn lưu trữ sạch.',
              },
              {
                tone: 'emerald',
                label: '3C. Khôi phục (Recovery — tr. 67)',
                text: '2 khía cạnh song song: (1) khôi phục chức năng và dữ liệu (luôn xét trước kịch bản xấu nhất); (2) xác định thời điểm dỡ bỏ các biện pháp ngăn chặn tạm thời (mở lại dịch vụ, kết nối đã tạm đình chỉ sau khi đã sạch).',
              },
            ],
          },
          {
            title: 'Pha 4 — Hoạt động sau sự cố (phản hồi ngược về Pha 1)',
            badge: 'tr. 68',
            items: [
              { text: 'Nắm được bài học kinh nghiệm sau quá trình xử lý sự cố mã độc.' },
              { text: 'Thay đổi chính sách bảo mật và thay đổi cấu hình phần mềm.' },
              { text: 'Cải tiến trong việc phát hiện phần mềm độc hại và triển khai phần mềm phòng chống.' },
            ],
          },
        ],
        diagrams: [
          {
            id: 'b3-incident-lifecycle',
            caption: 'Hình 3.5: Vòng đời ứng phó sự cố phần mềm mã độc 4 pha khép kín (tr. 58–68)',
          },
        ],
        table: {
          headers: ['Pha ứng phó (tr. 58–68)', 'Mục tiêu trọng tâm', 'Hành động cốt lõi cần nhớ'],
          rows: [
            ['1. Chuẩn bị (tr. 59–60)', 'Sẵn sàng năng lực trước khi sự cố xảy ra.', 'Chính sách/vai trò rõ ràng, đào tạo định kỳ, nhóm điều phối & cơ chế truyền thông, điểm liên lạc xác minh tính hợp pháp của cảnh báo, công cụ sẵn sàng.'],
            ['2. Phát hiện & Phân tích (tr. 61–63)', 'Nhận biết sớm & xác nhận chính xác sự cố.', 'Bắt 9 dấu hiệu bất thường và tương quan 3 nguồn (người dùng, nhân viên IT, AV/IDS).'],
            ['3A. Ngăn chặn (Containment, tr. 64–65)', 'Ngăn lây lan & ngăn thiệt hại thêm.', 'Người dùng tham gia, công cụ tự động, vô hiệu hóa dịch vụ (hiểu hậu quả), vô hiệu hóa kết nối mạng.'],
            ['3B. Loại bỏ (Eradication, tr. 66)', 'Xóa sạch mã độc khỏi hệ thống nhiễm.', 'Kết hợp nhiều biện pháp đồng thời (có thể hàng tuần); cài lại HĐH/ứng dụng & khôi phục từ nguồn sạch.'],
            ['3C. Khôi phục (Recovery, tr. 67)', 'Đưa hệ thống trở lại vận hành an toàn.', 'Khôi phục chức năng/dữ liệu (xét kịch bản xấu nhất) & xác định khi nào gỡ biện pháp ngăn chặn tạm thời.'],
            ['4. Hoạt động sau sự cố (tr. 68)', 'Củng cố phòng thủ (vòng lặp về Pha 1).', 'Rút bài học, đổi chính sách bảo mật, đổi cấu hình phần mềm, cải tiến phát hiện & triển khai phòng chống.'],
          ],
        },
        example: {
          title: 'Ví dụ xử lý sự cố Ransomware qua SMB xuyên suốt 4 pha',
          content:
            'Pha 1: Có sẵn kịch bản & nhóm điều phối. Pha 2: Tổng hợp báo cáo người dùng và cảnh báo IPS thấy lưu lượng SMB tăng vọt, tường lửa cá nhân bị tắt. Pha 3: Ngắt mạng phân đoạn nhiễm & tạm khóa SMB (Ngăn chặn) → quét đa công cụ và cài lại HĐH máy nhiễm (Loại bỏ) → khôi phục từ backup ngoại tuyến & mở lại dịch vụ sau khi vá (Khôi phục). Pha 4: Họp rút kinh nghiệm, bổ sung quy định sao lưu và vá tự động.',
        },
        mentalModel: [
          'Làm TRƯỚC sự cố (chính sách, đào tạo, điểm liên lạc xác minh cảnh báo) → Pha 1: Chuẩn bị.',
          'Thấy triệu chứng & tương quan 3 nguồn (User, IT, AV/IDS) → Pha 2: Phát hiện & Phân tích.',
          'Cô lập để KHÔNG LAN THÊM (tắt dịch vụ/kết nối) → Ngăn chặn; xóa sạch/cài lại HĐH → Loại bỏ; đưa hoạt động lại & GỠ BIỆN PHÁP CHẶN TẠM → Khôi phục.',
          'Rút bài học, đổi chính sách/cấu hình sau khi xong → Pha 4: Hoạt động sau sự cố (khép vòng về Pha 1).',
        ],
      },
    ],
    examTraps: [
      {
        trap: 'Cho rằng Trojan có thể tự nhân bản và tự lây sang máy khác',
        howToThink: 'Sai — Trojan thuộc nhóm cần vật chủ và KHÔNG tự sao; nó chỉ có thể mang/tải Virus hoặc Worm vào hệ thống.',
        slidePage: 'tr. 10, 13',
      },
      {
        trap: 'Loại nhầm Zombie khi hỏi theo sơ đồ cây phân loại mã độc tr. 10',
        howToThink: 'Theo sơ đồ cây tr. 10 (Stallings), nhóm vừa Độc lập vừa Tự sao gồm CẢ Worm và Zombie. Riêng khi hỏi cơ chế tạo Botnet tr. 28 thì bot được cài bởi payload Virus/Worm.',
        slidePage: 'tr. 10, 28',
      },
      {
        trap: 'Đánh đồng Logic Bomb thuần túy với virus hẹn ngày (Chernobyl, Michelangelo)',
        howToThink: 'Chernobyl (24/04), Michelangelo (06/03), Friday, Valentine là VIRUS khai thác kỹ thuật bom hẹn giờ (có tự sao); Logic Bomb thuần túy không tự sao.',
        slidePage: 'tr. 12',
      },
      {
        trap: 'Cho rằng file dữ liệu không nhiễm virus và Email virus chỉ chạy khi mở file đính kèm',
        howToThink: 'Macro/Data virus bám chính vào .doc, .xls, .ppt, .pdf. Email virus (như Melissa) có thể kích hoạt ngay cả khi chỉ XEM thư nếu trình đọc thư bật script.',
        slidePage: 'tr. 21–22',
      },
      {
        trap: 'Nhầm kích thước boot record hoặc định nghĩa Multi-partite virus',
        howToThink: 'Boot record = 512 byte tại side 0, track 0, sector 0 (đĩa cứng có 1 MBR + các partition boot record). Multi-partite = Virus ký sinh + Boot virus.',
        slidePage: 'tr. 20',
      },
      {
        trap: 'Quên lưu ý của slide tr. 23 về diệt Worm hoặc nhầm 2 loại Worm với virus',
        howToThink: 'Worm không cần file chủ và chỉ chia 2 loại: Network service worm & Mass Mailing worm. Slide tr. 23 ghi "không thể dùng phần mềm quét virus diệt worm" (thực tế AV/EDR hiện đại hỗ trợ được nhưng vẫn cần vá lỗi & FW/IPS).',
        slidePage: 'tr. 23',
      },
      {
        trap: 'Đoán nhầm mã độc chạy ở tầng quản trị máy ảo (hypervisor) là Trojan hay Virus đa hình',
        howToThink: 'Cài như công cụ quản trị máy ảo rồi nạp HĐH nạn nhân vào trong khiến AV không thấy chính là đặc trưng kinh điển của Rootkit.',
        slidePage: 'tr. 24',
      },
      {
        trap: 'Tin rằng mọi Ransomware đều mã hóa file và trả tiền chuộc sẽ mở lại được dữ liệu',
        howToThink: 'Sai cả hai vế: có ransomware chỉ hù dọa giả để lừa tiền; có trường hợp trả tiền vẫn không gỡ được hạn chế, và đôi khi có thể khắc phục không cần trả tiền.',
        slidePage: 'tr. 26',
      },
      {
        trap: 'Lẫn lộn vai trò Bot – Zombie – Botnet và lý do Spam từ botnet khó chặn',
        howToThink: 'Bot = chương trình; Zombie = máy nạn nhân; Botnet = tập hợp hàng trăm nghìn zombie. Spam từ botnet khó chặn vì có hàng nghìn người gửi/IP khác nhau.',
        slidePage: 'tr. 28–31',
      },
      {
        trap: 'Chọn nhầm giữa hai câu "phương pháp phổ biến nhất" ở tr. 40 và tr. 42',
        howToThink: 'Loại bỏ lỗi phần mềm/HĐH (điểm yếu) phổ biến nhất = Quản lý bản vá (tr. 40). Loại bỏ nguy cơ từ mã độc phổ biến nhất = Phần mềm diệt virus (tr. 42).',
        slidePage: 'tr. 40, 42',
      },
      {
        trap: 'Nhầm vị trí Router/FW/IPS hoặc ghép sai bộ công cụ rà soát hệ thống nhiễm mã độc',
        howToThink: 'Router đứng trước FW; IPS bảo vệ cả DNS & chặn đe dọa chưa biết. Ghép đúng: regshot (Registry) • Tripwire/Sigverif/WinMD5 (toàn vẹn file) • Autorun/Starter (khởi động) • SrvMan/Process Hacker (service) • netstat/currport/TCPView (cổng mở).',
        slidePage: 'tr. 44–46, 52–57',
      },
      {
        trap: 'Nhầm ranh giới Ngăn chặn / Loại bỏ / Khôi phục hoặc tưởng xử lý xong sự cố là kết thúc',
        howToThink: 'Tắt dịch vụ/ngắt mạng = Ngăn chặn; cài lại HĐH xóa mã độc = Loại bỏ; gỡ biện pháp chặn tạm = Khôi phục. Sau đó bắt buộc có Pha 4 (Hoạt động sau sự cố) vòng về Pha 1.',
        slidePage: 'tr. 58, 64–68',
      },
    ],
  },
  {
    id: 'slide-4',
    order: 4,
    shortTitle: 'Bài 3',
    title: 'Social Engineering (Kỹ nghệ xã hội)',
    pdfFile: 'bai_3._social_engineering.pdf',
    pageCount: 74,
    status: 'ready',
    topology: 'threats',
    summary:
      'Bản chất & tâm lý con người, tiến trình 3 pha/4 bước, 3 kênh tiếp cận & mục tiêu, kỹ thuật Human-based (mạo danh, Tailgating vs Piggybacking, Reverse SE) & Computer-based/SMS, mối đe dọa nội bộ (60% sau tường lửa, ma trận tr. 38), mạo danh mạng xã hội & Identity Theft (case Steven Charles), đối phó 3 tầng (2FA VPN/Modem Pool, Netcraft, PhishTank) và thử nghiệm xâm nhập SE.',
    sections: [
      {
        id: 'b4-s1',
        title: '4.1 Bản chất, lỗ hổng con người & Vì sao Social Engineering hiệu quả',
        slidePages: 'tr. 4–9',
        summary:
          'Social Engineering (Kỹ nghệ xã hội) là nghệ thuật thuyết phục mọi người tiết lộ thông tin bí mật — dựa trên những điều mà nạn nhân không biết rõ tầm quan trọng và bất cẩn trong việc bảo vệ. Trong khi phần mềm có bản vá (patch) và mạng có tường lửa, SE đánh thẳng vào mắt xích không thể vá bằng mã lệnh: tâm lý con người.',
        blocks: [
          {
            title: 'Bản chất & 3 nhóm đích nhắm cốt lõi',
            badge: 'tr. 4–5',
            items: [
              {
                tone: 'amber',
                label: 'Châm ngôn mở đầu (tr. 4)',
                text: '"Không có bất kỳ bản vá lỗi nào đối với một con người ngu ngốc" — con người luôn là mắt xích không thể vá bằng bản cập nhật phần mềm hay thiết bị phần cứng.',
              },
              {
                tone: 'sky',
                label: '3 nhóm đích nhắm cốt lõi (tr. 5)',
                text: 'Kẻ tấn công nhắm vào thông tin bí mật (confidential information), chi tiết việc ủy quyền (authorization details) và chi tiết truy cập (access details — mật khẩu, thẻ ra vào, tài khoản đăng nhập).',
              },
            ],
          },
          {
            title: 'Lỗ hổng con người & Điểm yếu quản trị doanh nghiệp',
            badge: 'tr. 6–8',
            items: [
              {
                tone: 'amber',
                label: '5 hành vi / cơ chế tâm lý dễ bị khai thác (tr. 6)',
                text: 'Sự tin tưởng là nền tảng cơ bản nhất, cộng thêm sự thiếu hiểu biết của nhân viên về SE và hậu quả của nó. Từ nền tảng đó, kẻ tấn công tung 3 đòn tâm lý: đe dọa tổn thất nghiêm trọng nếu không tuân thủ (fear/intimidation), hấp dẫn bằng lời hứa hẹn lợi ích (greed/enticement), hoặc nhờ trợ giúp đánh vào cảm giác nghĩa vụ/thiện chí (helpfulness/obligation).',
              },
              {
                tone: 'rose',
                label: '4 yếu tố khiến doanh nghiệp dễ thành mục tiêu (tr. 7)',
                text: 'Thiếu đào tạo an ninh cho nhân viên; thiếu chính sách an ninh rõ ràng; thông tin nội bộ quá dễ truy cập; và cơ cấu có nhiều đơn vị tổ chức phân tán (khiến nhân viên không biết hết mặt đồng nghiệp, khó xác minh người mạo danh từ chi nhánh hoặc bộ phận khác).',
              },
              {
                tone: 'sky',
                label: '4 lý do khiến SE đặc biệt hiệu quả (tr. 8)',
                text: 'Không có phần mềm hay phần cứng nào một mình chống được SE; hệ thống bảo mật mạnh đến đâu cũng bị xuyên thủng tại mắt xích yếu nhất là con người; SE rất khó phát hiện vì núp bóng giao tiếp đời thường hợp lệ; và không có một phương pháp đơn lẻ nào đảm bảo an ninh tuyệt đối trước SE.',
              },
            ],
          },
          {
            title: '6 dấu hiệu nhận biết sớm một cuộc tấn công SE',
            badge: 'tr. 9',
            ordered: true,
            items: [
              {
                label: 'Không cung cấp số gọi lại',
                text: 'Né tránh việc nạn nhân xác minh ngược qua tổng đài hoặc danh bạ nội bộ chính thức.',
              },
              {
                label: 'Yêu cầu phi chính thức',
                text: 'Bỏ qua quy trình phê duyệt chuẩn, nhờ xử lý nhanh ngoài luồng qua điện thoại hoặc nhắn tin.',
              },
              {
                label: 'Viện dẫn thẩm quyền và đe dọa',
                text: 'Dùng danh nghĩa cấp trên hoặc đe dọa hậu quả nghiêm trọng nếu không cung cấp thông tin.',
              },
              {
                label: 'Thường gắn với tình huống khẩn cấp',
                text: 'Tạo áp lực thời gian để nạn nhân không kịp suy xét hay kiểm chứng.',
              },
              {
                label: 'Bất ngờ khen tặng hoặc ca ngợi',
                text: 'Đánh vào cái tôi nhằm hạ thấp mức độ cảnh giác của nạn nhân.',
              },
              {
                label: 'Tỏ ra khó chịu khi bị đặt câu hỏi',
                text: 'Gắt gỏng nhằm cắt ngang nỗ lực kiểm chứng danh tính từ phía nạn nhân.',
              },
            ],
          },
        ],
        twoLayerNotes: [
          {
            title: 'Câu dịch gãy "liên kết yếu nhất" (tr. 8)',
            slideSays:
              '"Chính sách bảo mật mạnh cũng sẽ là liên kết yếu nhất và con người là yếu tố nhạy cảm nhất."',
            standardTruth:
              'Đây là lỗi dịch gãy từ nguyên tắc kinh điển "A security policy is only as strong as its weakest link, and humans are the weakest/most susceptible link" — nghĩa đúng là chính sách bảo mật chỉ mạnh ngang bằng với mắt xích yếu nhất của nó, và con người chính là mắt xích yếu nhất / dễ bị tác động nhất.',
          },
        ],
        example: {
          title: 'Ví dụ tình huống thực tế — Cuộc gọi lúc 17h15 chiều thứ Sáu tới bộ phận kế toán',
          content:
            'Một người gọi xưng là trợ lý Giám đốc chi nhánh phía Nam (lợi dụng cơ cấu nhiều đơn vị tổ chức), mở lời khen nhân viên làm việc nhanh nhẹn, chuyên nghiệp (khen tặng), báo sếp đang họp ký gấp hợp đồng cần xác nhận thông tin tài khoản nội bộ trong 5 phút kẻo công ty mất khách (khẩn cấp + đe dọa), nhưng khi kế toán xin số máy bàn nội bộ để gọi lại xác minh thì gắt gỏng nói sếp đang bận không tiện nghe máy (khó chịu khi bị hỏi + không cung cấp số gọi lại).',
        },
        mentalModel: [
          'Bước 1 — Chốt đích nhắm: Không có phần mềm/tường lửa nào chặn triệt để được SE vì nó đi xuyên qua yếu tố con người hợp pháp.',
          'Bước 2 — Phân biệt 3 nhóm ở tr. 6, tr. 7 và tr. 9: tr. 6 = tâm lý cá nhân (tin tưởng, thiếu hiểu biết, đe dọa, hứa hẹn, nghĩa vụ); tr. 7 = lỗ hổng quản trị doanh nghiệp (thiếu đào tạo/chính sách, dễ truy cập, nhiều đơn vị tổ chức); tr. 9 = 6 dấu hiệu hành vi bất thường của kẻ đang liên hệ.',
        ],
      },
      {
        id: 'b4-s2',
        title: '4.2 Tiến trình tấn công & Hậu quả lên tổ chức',
        slidePages: 'tr. 10–11',
        summary:
          'Một cuộc tấn công Social Engineering bài bản không phải lừa đảo ngẫu hứng mà diễn ra theo 3 pha lớn (Nghiên cứu → Phát triển → Khai thác), cụ thể hóa thành 4 bước liên hoàn và có thể giáng 6 hậu quả lên tổ chức quanh tâm điểm mất sự riêng tư.',
        diagrams: [
          {
            id: 'b4-se-lifecycle',
            caption: 'Hình 4.1: Tiến trình 3 pha/4 bước tấn công Social Engineering và 6 hậu quả lên tổ chức (tr. 10–11)',
          },
        ],
        blocks: [
          {
            title: '3 pha lớn & 4 bước tấn công liên hoàn',
            badge: 'tr. 10',
            table: {
              headers: ['Pha lớn', 'Bước cụ thể', 'Mục tiêu & Hành động cốt lõi (tr. 10)', 'Ví dụ minh họa'],
              rows: [
                ['Nghiên cứu', '1. Nghiên cứu công ty mục tiêu', 'Thu thập dữ liệu nền qua Dumpster diving (bới rác), website công ty, danh sách nhân sự, lịch trình làm việc...', 'Đọc cơ cấu lãnh đạo trên website, nhặt lịch trực và hóa đơn nhà cung cấp bị vứt không hủy.'],
                ['Nghiên cứu / Chuẩn bị', '2. Lựa chọn nạn nhân', 'Khoanh vùng những cá nhân dễ thao túng nhất, đặc biệt là nhân viên bất mãn / không hài lòng với chính sách công ty.', 'Phát hiện một nhân viên IT vừa bị cắt thưởng, thường than phiền trên diễn đàn hoặc mạng xã hội.'],
                ['Phát triển', '3. Phát triển mối quan hệ', 'Chủ động tiếp cận, tạo thiện cảm và xây dựng lòng tin với nhân viên đã chọn.', 'Giả làm người cùng ngành đồng cảm, trò chuyện và mời cà phê nhiều ngày để trở nên quen thuộc.'],
                ['Khai thác', '4. Khai thác mối quan hệ', 'Lợi dụng lòng tin để rút thông tin tài khoản nhạy cảm, thông tin tài chính và kiến trúc công nghệ hiện tại.', 'Nhờ nạn nhân gửi cấu hình mạng hoặc kể tên phần mềm diệt virus, cổng VPN công ty đang dùng.'],
              ],
            },
          },
          {
            title: '6 hậu quả lên tổ chức khi tấn công thành công',
            badge: 'tr. 11',
            items: [
              {
                tone: 'rose',
                label: 'Tâm điểm',
                text: 'Mất sự riêng tư (Loss of privacy) — dẫn tới rò rỉ dữ liệu khách hàng, nhân viên và bí mật doanh nghiệp.',
              },
              {
                label: '5 hậu quả bao quanh',
                text: 'Mất mát về kinh tế; tổn hại uy tín (goodwill); các vụ kiện và thủ tục pháp lý; tạm thời hoặc vĩnh viễn đóng cửa doanh nghiệp; và nguy cơ bị lợi dụng cho mục đích phá hoại/khủng bố.',
              },
            ],
          },
        ],
        twoLayerNotes: [
          {
            title: 'Cụm từ "Chính sách khủng bố" (tr. 11)',
            slideSays:
              'Một trong 6 ô lục giác mô tả hậu quả lên tổ chức ghi là "chính sách khủng bố".',
            standardTruth:
              'Bản gốc giáo trình CEH ghi "Terrorism" — tức nguy cơ dữ liệu hoặc quyền truy cập bị kẻ xấu lợi dụng cho hành vi khủng bố / phá hoại an ninh (đặc biệt với hạ tầng trọng yếu). Đi thi theo slide nhớ đúng nhãn nhưng về bản chất phải hiểu là nguy cơ bị lợi dụng để phá hoại/khủng bố.',
          },
        ],
        mentalModel: [
          'Nhớ đúng thứ tự 4 bước: Phải Nghiên cứu công ty mục tiêu TRƯỚC mới khoanh vùng được nhân viên bất mãn để Lựa chọn nạn nhân, rồi mới Phát triển mối quan hệ → Khai thác mối quan hệ.',
          'Tâm điểm 6 hậu quả (tr. 11): Mất sự riêng tư (Loss of privacy).',
        ],
      },
      {
        id: 'b4-s3',
        title: '4.3 Ba kênh tiếp cận & Các nhóm mục tiêu phổ biến',
        slidePages: 'tr. 12–15',
        summary:
          'Để thu thập thông tin trong thực tế, kẻ tấn công triển khai qua 3 kênh Online, Telephone và Personal Approaches; thường mượn tên nội bộ để tạo lòng tin chéo và nhắm vào 5 nhóm mục tiêu trọng yếu cùng nhân viên văn phòng nói chung.',
        blocks: [
          {
            title: '3 kênh tiếp cận thu thập thông tin',
            badge: 'tr. 12',
            table: {
              headers: ['Kênh tiếp cận (tr. 12)', 'Cơ chế thực hiện', 'Ví dụ minh họa'],
              rows: [
                ['Online (Trực tuyến)', 'Tận dụng Internet từ nguồn ẩn danh để tiếp cận nhân viên và thuyết phục cung cấp thông tin thông qua vỏ bọc người dùng đáng tin cậy.', 'Gửi email/tin nhắn nội bộ giả danh đồng nghiệp nhờ gửi bảng danh bạ hoặc đường dẫn đăng nhập.'],
                ['Telephone (Điện thoại)', 'Giả mạo người dùng hợp pháp (có quyền truy cập hệ thống điện thoại hoặc truy cập máy tính từ xa) để yêu cầu cấp lại thông tin/mật khẩu.', 'Gọi tới bộ phận IT Help Desk giả làm nhân viên đi công tác quên mật khẩu VPN.'],
                ['Personal Approaches (Tiếp cận trực tiếp)', 'Tiếp cận mặt đối mặt với đối tượng mục tiêu và trực tiếp đặt câu hỏi khai thác thông tin.', 'Bắt chuyện với lễ tân tại sảnh hoặc đồng nghiệp tại căn-tin để dò tên quản lý, quy trình ra vào.'],
              ],
            },
            twoLayerNotes: [
              {
                title: 'Tiêu đề "Tấn công bằng các câu lênh Injection" (tr. 12)',
                slideSays:
                  'Trang tr. 12 đặt tiêu đề là "Tấn công bằng các câu lênh Injection", nhưng toàn bộ nội dung bên dưới lại mô tả 3 kênh Online, Telephone, Personal Approaches.',
                standardTruth:
                  'Đây là lỗi đánh máy / ghép nhầm tiêu đề của người biên soạn slide (bản gốc CEH là Information Gathering / How Social Engineers Approach Targets). Nội dung này thuộc Social Engineering thuần túy, hoàn toàn KHÔNG liên quan tới SQL Injection hay Command Injection.',
              },
            ],
          },
          {
            title: '5 nhóm mục tiêu phổ biến & 4 dữ liệu văn phòng bị nhắm tới',
            badge: 'tr. 14–15',
            ordered: true,
            items: [
              {
                label: 'Nhân viên tiếp tân và nhân viên hỗ trợ (Receptionists & Help Desk)',
                text: 'Nghề nghiệp đòi hỏi thái độ niềm nở, luôn sẵn lòng giúp đỡ nên rất dễ bị khai thác thiện chí.',
              },
              {
                label: 'Giám đốc hỗ trợ kỹ thuật & Người quản trị hệ thống',
                text: 'Technical Support Executives & System Administrators nắm quyền hạn cao, cấu trúc mạng và mật khẩu quản trị — chỉ cần lừa được 1 người là mở toang toàn hệ thống.',
              },
              {
                label: 'Người bán hàng của tổ chức mục tiêu (Vendors)',
                text: 'Đối tác bên ngoài nhưng nắm thông tin về quy trình, thiết bị hoặc có thẻ ra vào công ty.',
              },
              {
                label: 'User và Client (Người dùng và Khách hàng)',
                text: 'Số lượng đông đảo, trình độ nhận thức bảo mật không đồng đều.',
              },
              {
                label: 'Nhân viên văn phòng nói chung (tr. 15)',
                text: 'Dù doanh nghiệp trang bị tường lửa, IDS và diệt virus tối tân nhất, kẻ tấn công chỉ cần đóng giả nhân viên hợp pháp để moi trực tiếp 4 loại dữ liệu nhạy cảm: chính sách bảo mật, tài liệu nhạy cảm, cấu trúc mạng văn phòng và mật khẩu.',
              },
            ],
            twoLayerNotes: [
              {
                title: 'Cụm từ "Người bán hàng của tổ chức mục tiêu" (tr. 14)',
                slideSays: '"Người bán hàng của tổ chức mục tiêu."',
                standardTruth:
                  'Dịch sát nghĩa từ "Vendors of the target organization" — trong bối cảnh ATTT đây là nhà cung cấp / đối tác cung ứng dịch vụ, thiết bị (đơn vị bảo trì máy chủ, điều hòa, phần mềm, chuyển phát...) cho tổ chức mục tiêu, không chỉ là nhân viên bán lẻ (salesperson).',
              },
            ],
          },
        ],
        example: {
          title: 'Chiến thuật mượn tên nội bộ để tạo lòng tin chéo — Rebecca & Jessica (tr. 13)',
          content:
            'Kẻ tấn công tìm hiểu trước thông tin về Rebecca (làm tại ngân hàng), sau đó tiếp cận một mục tiêu dễ khai thác hơn là Jessica (nhân viên tiếp tân) và hỏi thăm kiểu xác nhận: "Có phải trong công ty cô có chị Rebecca không?". Chỉ một cái tên thật đủ khiến đối phương lầm tưởng người hỏi là người quen nội bộ và dễ dàng tiết lộ thêm thông tin.',
        },
        mentalModel: [
          'Bẫy tiêu đề tr. 12: Cứ thấy bộ 3 Online / Telephone / Personal Approaches → đây là kênh tiếp cận Social Engineering, không phải SQL/Command Injection.',
          'Đừng chỉ nghĩ SysAdmin là mục tiêu: Tiếp tân & Help Desk lại là mục tiêu hàng đầu vì tính chất công việc luôn niềm nở, sẵn sàng giúp đỡ (như tình huống Rebecca & Jessica).',
        ],
      },
      {
        id: 'b4-s4',
        title: '4.4 Kỹ thuật Social Engineering dựa trên con người (Human-based)',
        slidePages: 'tr. 17–28',
        summary:
          'Slide chia toàn bộ kỹ thuật SE thành 2 nhánh lớn (tr. 17): Human-based (trực tiếp qua tương tác con người: sự tin tưởng, sự sợ hãi và lòng muốn giúp đỡ) và Computer-based (thực hiện với sự trợ giúp của máy tính, phần mềm và mạng). Trong nhánh Human-based nổi bật nhất là 5 vỏ bọc mạo danh và 7 kỹ thuật thu thập thụ động, xâm nhập vật lý & Reverse SE.',
        diagrams: [
          {
            id: 'b4-se-techniques',
            caption: 'Hình 4.2: Cây phân loại hai nhánh kỹ thuật Social Engineering: Human-based và Computer-based (tr. 17–34)',
          },
        ],
        blocks: [
          {
            title: 'Nhóm 1 — Mạo danh vai trò (Impersonation) & Quy luật 3 đòn tâm lý',
            badge: 'tr. 18–22, 25',
            intro:
              'Dù thay đổi vỏ bọc nào, kẻ tấn công đều đánh vào 1 trong 3 đòn tâm lý cốt lõi: lòng thương cảm (sợ mất dự án, sợ bị đuổi việc), nỗi sợ quyền lực / kiểm tra bất ngờ (VIP, kiểm soát viên, Giám đốc tài chính), hoặc vỏ bọc chuyên môn (chủ đích dùng thuật ngữ kỹ thuật như HVAC để tạo uy tín giả).',
            items: [
              {
                label: 'Giả làm người dùng đầu cuối hợp pháp (tr. 18–19)',
                text: 'Gọi điện cho bàn trợ giúp (Help Desk) kêu quên mật khẩu ("Đây là Hùng từ bộ phận X, tôi quên password..."), thêm áp lực cảm xúc như sợ mất dự án quảng cáo lớn và sợ bị sếp đuổi việc (tr. 19) khiến nhân viên động lòng reset mật khẩu và vô tình mở cửa vào mạng nội bộ.',
              },
              {
                label: 'Giả làm người dùng quan trọng / VIP (tr. 18)',
                text: 'Đóng vai thư ký giám đốc kinh doanh hoặc khách hàng VIP đang chạy dự án cấp bách bị mất mật khẩu, tận dụng tâm lý ngại làm phật ý lãnh đạo để ép xử lý vượt quy trình.',
              },
              {
                label: 'Giả làm nhân viên hỗ trợ kỹ thuật (tr. 18)',
                text: 'Chủ động gọi điện báo tối qua hệ thống bị sập và yêu cầu người dùng đọc ID cùng Password để kiểm tra xem dữ liệu có bị mất hay khôi phục dữ liệu không.',
              },
              {
                tone: 'sky',
                label: 'Giả mạo cơ quan/đơn vị hỗ trợ & đối tác — 3 kịch bản mẫu (tr. 20–22)',
                text: '(1) Giả kiểm soát viên tiến hành kiểm tra bất ngờ kế hoạch khắc phục thảm họa, ép bộ phận nạn nhân trả lời cách khôi phục website trong 10 phút (tr. 20); (2) Giả đại diện bán hàng văn phòng New York dẫn đoàn khách hàng tiềm năng tới tham quan nhằm dò hỏi biện pháp an ninh sau tin đồn website bị xâm nhập (tr. 21); (3) Giả kỹ thuật viên Aircon báo phòng máy tính quá nóng nên cần kiểm tra hệ thống HVAC (Heating, Ventilation, and Air Conditioning — sưởi, thông gió, điều hòa) để lẻn vào phòng máy chủ (tr. 22).',
              },
              {
                label: 'Mạo danh bên ủy quyền thứ ba (tr. 25)',
                text: 'Viện dẫn tên một lãnh đạo cấp cao ("Mr. George, Giám đốc tài chính, đã yêu cầu tôi lấy bản báo cáo tài chính") để ép nhân viên giao tài liệu mà không qua xác minh.',
              },
            ],
          },
          {
            title: 'Nhóm 2 — 7 kỹ thuật thu thập thụ động, xâm nhập vật lý & Reverse SE',
            badge: 'tr. 23–26',
            table: {
              headers: ['Kỹ thuật', 'Cơ chế cốt lõi (theo Slide)', 'Ví dụ minh họa'],
              rows: [
                ['Eavesdropping (tr. 23)', 'Nghe lén hoặc đọc trộm trái phép hội thoại, tin nhắn dưới mọi hình thức (âm thanh, video, văn bản) qua đường dây điện thoại, email, tin nhắn tức thời.', 'Đứng sát bàn nghe nhân viên trao đổi thông tin mật qua điện thoại, hoặc chặn đọc tin nhắn tức thời.'],
                ['Shoulder Surfing (tr. 23)', 'Nhìn trộm qua vai hoặc quan sát từ xa bằng ống nhòm để lấy mật khẩu, số CMND, số tài khoản...', 'Đứng phía sau quan sát nạn nhân gõ mật khẩu tại quán cà phê hoặc bàn làm việc.'],
                ['Dumpster Diving (tr. 24)', '"Tìm kiếm kho báu của người khác trong thùng rác" — lục thùng rác, hộp thư, thùng giấy máy in, mảnh ghi chú để gom hóa đơn điện thoại, thông tin liên lạc, hoạt động và tài chính.', 'Nhặt bảng in danh sách máy chủ hỏng hoặc hóa đơn giao dịch bị vứt nguyên vẹn chưa qua máy hủy giấy.'],
                ['In Person (tr. 25)', 'Trực tiếp xuất hiện và khảo sát tại công ty để thu thập thông tin về công nghệ hiện tại và thông tin liên lạc.', 'Đóng vai khách đến liên hệ công tác để quan sát thiết bị mạng, nhãn máy in và bảng danh bạ treo hành lang.'],
                ['Tailgating (tr. 25)', 'Kẻ giả mạo bám theo người có thẩm quyền (slide mô tả kèm đeo thẻ ID giả) để lọt qua cánh cửa kiểm soát an ninh vào khu vực bảo vệ chặt chẽ.', 'Đi sát sau lưng nhân viên vừa quẹt thẻ từ và lách vào trước khi cửa kịp đóng khóa.'],
                ['Piggybacking (tr. 26)', 'Người có thẩm quyền chủ động cho phép người không có thẩm quyền đi vào bằng cách giữ cửa mở sau khi bị thuyết phục ("Tôi quên thẻ ID ở nhà. Vui lòng hãy giúp tôi").', 'Ôm thùng tài liệu vờ bận tay, nhờ nhân viên quẹt thẻ và giữ cửa thang máy/phòng máy giúp.'],
                ['Reverse SE (tr. 26)', 'Đảo ngược thế chủ động: đóng giả người ở vị trí quyền lực/chuyên gia kỹ thuật qua 3 bước: phá hoại (sabotage) → tiếp thị (advertising) → hỗ trợ công nghệ (assisting), khiến chính nhân viên tự tìm đến và giao thông tin.', 'Lén làm gián đoạn mạng nội bộ, rồi để lại số hotline hỗ trợ kỹ thuật để nhân viên tự gọi cầu cứu và đọc mật khẩu.'],
              ],
            },
            twoLayerNotes: [
              {
                title: 'Phân biệt Tailgating (tr. 25) vs Piggybacking (tr. 26)',
                slideSays:
                  'Tailgating mô tả người giả mạo đeo thẻ ID giả đi qua cửa an ninh cùng/như người có thẩm quyền; Piggybacking mô tả người có thẩm quyền chủ động giữ cửa mở cho người nói "quên thẻ ID ở nhà".',
                standardTruth:
                  'Theo chuẩn CEH/quốc tế, ranh giới phân biệt cốt lõi là sự đồng thuận (consent): Tailgating là bám đuôi lẻn vào mà người có thẩm quyền không biết / không đồng ý; còn Piggybacking là người có thẩm quyền biết rõ và chủ động giúp/giữ cửa do bị thuyết phục.',
              },
              {
                title: 'Vị trí của Eavesdropping (tr. 23)',
                slideSays:
                  'Xếp Eavesdropping trong nhánh Human-based nhưng ghi mở rộng "cũng sử dụng với đường dây điện thoại, email, tin nhắn tức thời".',
                standardTruth:
                  'Khi thi theo slide vẫn xếp Eavesdropping vào nhóm Human-based, nhưng cần hiểu nó là thu thập thụ động (không cần giao tiếp thuyết phục nạn nhân) và khi áp dụng lên email/đường truyền thì đã giao thoa sang kỹ thuật chặn bắt mạng (Sniffing / Wiretapping).',
              },
            ],
          },
          {
            title: '3 bộ phim kinh điển minh họa tâm lý thao túng SE',
            badge: 'tr. 27–28',
            items: [
              {
                text: 'The Italian Job, Catch Me If You Can, và Matchstick Men (2003 — Nicolas Cage đóng vai kẻ lừa đảo tại Los Angeles chuyên bán xổ số và máy lọc nước giá cắt cổ, thu về hơn 1 triệu USD mà khách hàng không hề nghi ngờ).',
              },
            ],
          },
        ],
        mentalModel: [
          'Phân nhánh tổng quan (tr. 17): Tương tác thuyết phục trực tiếp giữa người với người (gọi điện, nói chuyện, nhìn vai, bới rác, qua cửa) = Human-based; dùng công cụ phần mềm/mạng/email/pop-up/SMS = Computer-based.',
          'Phân biệt Tailgating vs Piggybacking bằng 1 câu hỏi: Người có thẩm quyền có biết và chủ động giữ cửa giúp không? Không = Tailgating; Có = Piggybacking.',
          'Nhận diện Reverse SE: Không phải nạn nhân lừa ngược hacker — mà kẻ tấn công tạo sự cố trước (phá hoại → tiếp thị → hỗ trợ) để nạn nhân tự tìm đến nộp thông tin.',
        ],
      },
      {
        id: 'b4-s5',
        title: '4.5 Kỹ thuật Social Engineering dựa trên máy tính & Di động (Computer-based)',
        slidePages: 'tr. 29–34',
        summary:
          'Nhánh Computer-based khai thác email, cửa sổ bật lên (pop-up), trò chuyện trực tuyến và tin nhắn di động để dụ dỗ nạn nhân cung cấp tài khoản hoặc tự tải mã độc trên quy mô rộng.',
        blocks: [
          {
            title: '8 kỹ thuật Computer-based & Di động',
            badge: 'tr. 29–34',
            table: {
              headers: ['Kỹ thuật', 'Cơ chế thực hiện', 'Mục tiêu / Ví dụ minh họa'],
              rows: [
                ['Pop-up Windows (tr. 29–30)', 'Cửa sổ tự bật lên khi lướt web yêu cầu đăng nhập/đăng ký, hoặc giả trúng thưởng / cảnh báo virus giả (Scareware) khi bấm liên kết.', 'Pop-up "1 Millionth visitor" hoặc "Internet Antivirus Pro Warning" chuyển hướng sang web giả hoặc dụ tải Keylogger, Trojan, Spyware.'],
                ['Hoax Letters (tr. 29)', 'Email cảnh báo giả về virus, Trojan, sâu máy tính có thể làm hại máy người dùng.', 'Gây hoang mang để nạn nhân tự xóa tệp hệ thống quan trọng hoặc phát tán tin giả.'],
                ['Chain Letters (tr. 29)', 'Thư dây chuyền hứa tặng quà miễn phí (tiền, phần mềm) kèm điều kiện người nhận phải chuyển tiếp cho nhiều người khác.', 'Thu thập danh sách địa chỉ email thật và gây nghẽn băng thông/hộp thư.'],
                ['Instant Chat Messenger (tr. 29)', 'Chủ động trò chuyện trực tuyến với mục tiêu đã lựa chọn sẵn.', 'Khai thác dần thông tin cá nhân như họ tên, ngày sinh... qua hội thoại thân mật.'],
                ['Spam Email (tr. 29)', 'Email rác không mong muốn, không liên quan được gửi hàng loạt.', 'Thu thập thông tin tài chính, số an sinh xã hội và thông tin mạng.'],
                ['Phishing (tr. 31–32)', 'Email giả mạo hợp pháp tự nhận từ ngân hàng/tổ chức uy tín kèm link hoặc pop-up dẫn sang trang web giả giống hệt trang thật.', 'Giả mạo Citibank, MasterCard, HSBC, NatWest, Barclays yêu cầu "re-validate account" để cướp tài khoản và số thẻ.'],
                ['Tấn công qua SMS / Smishing (tr. 33)', 'Gửi SMS khẩn cấp giả danh bộ phận bảo mật ngân hàng để lừa nạn nhân tự gọi vào số tổng đài ghi âm giả (Smishing kết hợp Vishing).', 'Tình huống chị Sang nhận SMS giả ngân hàng ACB yêu cầu gọi gấp rồi đọc số thẻ tín dụng/debit cho hệ thống ghi âm giả.'],
                ['Fake SMS Spying Tool (tr. 34)', 'Gửi email spam (Baiting) dụ người dùng tò mò tải ứng dụng hứa hẹn đọc trộm SMS của người khác để cài mã độc Trojan.', 'Gói tải về chứa các tệp thực thi độc hại xen kẽ như SMS.exe, freetraial.exe, smstrrap.exe.'],
              ],
            },
          },
          {
            title: 'Làm rõ: Tách biệt 2 kịch bản SMS (tr. 33 vs tr. 34)',
            badge: 'tr. 33–34',
            items: [
              {
                tone: 'sky',
                label: 'SMS giả ngân hàng ACB (tr. 33) — Smishing kết hợp Vishing',
                text: 'Không cài mã độc mà gửi SMS báo khẩn cấp để lừa nạn nhân tự gọi vào số điện thoại ghi âm giả và đọc trực tiếp số thẻ tín dụng/debit.',
              },
              {
                tone: 'amber',
                label: 'Fake SMS Spying Tool (tr. 34) — Email spam / Baiting cài Trojan',
                text: 'Ảnh chụp màn hình trên slide ghi rõ "Screenshot of a spammed email" — đánh vào tính tò mò muốn đọc trộm SMS người khác để dụ tải và chạy các tệp thực thi độc hại (SMS.exe, freetraial.exe, smstrrap.exe).',
              },
            ],
            twoLayerNotes: [
              {
                title: 'Lỗi chính tả "Face SMS Spying Tool" (tr. 34)',
                slideSays: 'Tiêu đề ghi "Face SMS Spying Tool", các tệp thực thi ghi SMS.exe, freetraial.exe, smstrrap.exe.',
                standardTruth:
                  'Đây là lỗi gõ chữ của "Fake SMS Spying Tool" (công cụ gián điệp SMS giả mạo) — đánh vào sự tò mò để lừa tải Trojan qua email spam.',
              },
            ],
          },
        ],
        mentalModel: [
          'Phân biệt nhanh 4 bẫy email/web: Cảnh báo virus giả = Hoax • Hứa quà ép chuyển tiếp = Chain Letters • Cửa sổ bật lên/Scareware = Pop-up • Email ngân hàng dẫn tới web nhái = Phishing.',
          'Phân biệt 2 bẫy SMS: Dụ gọi điện đọc số thẻ (ACB) = Smishing + Vishing; Dụ tải tool xem trộm SMS = Trojan qua Email spam.',
        ],
      },
      {
        id: 'b4-s6',
        title: '4.6 Mối đe dọa nội bộ (Insider Threat) & Ma trận xâm nhập – phòng chống',
        slidePages: 'tr. 35–38',
        summary:
          'Slide nhấn mạnh thống kê then chốt: 60% các cuộc tấn công xảy ra phía sau tường lửa; tấn công từ bên trong dễ khởi động, dễ thành công và rất khó phòng chống — cần kết hợp đồng bộ 6 lớp phòng thủ và nắm rõ ma trận 8 cặp chiến thuật – phòng chống theo từng khu vực rủi ro.',
        diagrams: [
          {
            id: 'b4-insider-defense',
            caption: 'Hình 4.3: Hai động cơ mối đe dọa nội bộ (60% sau tường lửa, Steganography) và 6 lớp ngăn chặn (tr. 35–37)',
          },
        ],
        blocks: [
          {
            title: '2 động cơ chính của tấn công nội bộ (60% phía sau tường lửa)',
            badge: 'tr. 35–36',
            items: [
              {
                tone: 'rose',
                label: '1. Gián điệp (Spying)',
                text: 'Đối thủ cạnh tranh muốn đánh cắp bí mật kinh doanh hoặc phá hoại doanh nghiệp chỉ cần cài người vượt qua vòng phỏng vấn để trở thành nhân sự hợp pháp ngay trong lòng tổ chức.',
              },
              {
                tone: 'rose',
                label: '2. Trả thù (Revenge) / Nhân viên bất mãn',
                text: 'Thường khởi nguồn từ cá nhân sống nội tâm, khó đối phó căng thẳng hay xung đột và thất vọng với công việc. Họ có thể tuồn bí mật công ty và sở hữu trí tuệ ra ngoài cho đối thủ — sơ đồ tr. 36 minh họa gửi dữ liệu qua kỹ thuật giấu tin Steganography để qua mặt bộ lọc.',
              },
            ],
          },
          {
            title: '6 lớp ngăn chặn mối đe dọa nội bộ',
            badge: 'tr. 37',
            intro: 'Kết luận cốt lõi: Không có một giải pháp đơn lẻ nào ngăn chặn triệt để được mối đe dọa từ bên trong.',
            items: [
              {
                tone: 'emerald',
                text: 'Tách biệt và luân phiên nhiệm vụ (Separation & Rotation of Duties) • Tối thiểu đặc quyền (Least Privilege) • Kiểm soát truy cập (Access Control) • Ghi nhật ký và kiểm toán (Logging & Auditing) • Pháp lý và chính sách (Legal, Policies) • Lưu trữ dữ liệu quan trọng.',
              },
            ],
            twoLayerNotes: [
              {
                title: 'Lỗi dịch "Đăng nhập và kiểm toán" (tr. 37)',
                slideSays: 'Một trong 6 biện pháp chống mối đe dọa nội bộ ghi là "Đăng nhập và kiểm toán".',
                standardTruth:
                  'Lỗi dịch máy từ "Logging and Auditing" — trong ATTT, Logging là Ghi nhật ký hệ thống (lưu vết hành vi người dùng để truy xuất/điều tra khi có sự cố), hoàn toàn KHÔNG phải hành động "đăng nhập" (Login).',
              },
            ],
          },
          {
            title: 'Ma trận 8 cặp chiến thuật xâm nhập & chiến lược phòng chống theo khu vực',
            badge: 'tr. 38',
            table: {
              headers: ['Lĩnh vực rủi ro', 'Chiến thuật của kẻ tấn công (tr. 38)', 'Chiến lược phòng chống tương ứng (tr. 38)'],
              rows: [
                ['Điện thoại (bàn trợ giúp)', 'Mạo danh hoặc thuyết phục', 'Đào tạo nhân viên bàn trợ giúp không tiết lộ mật khẩu cũng như các thông tin khác qua điện thoại.'],
                ['Lối ra vào', 'Truy cập vật lý trái phép (slide ghi: "Không được phép truy cập vật lý")', 'Quản lý thẻ an ninh chặt chẽ, đào tạo nhân viên và nhân viên an ninh.'],
                ['Văn phòng', 'Shoulder surfing', 'Không gõ mật khẩu khi có người đứng gần (nếu buộc phải gõ thì thao tác thật nhanh).'],
                ['Điện thoại (bàn trợ giúp)', 'Mạo danh các cuộc gọi trợ giúp', 'Gán một mã PIN xác thực cho mỗi nhân viên mà bàn hỗ trợ phục vụ.'],
                ['Văn phòng', 'Lang thang qua các phòng tìm phòng đang mở', 'Hộ tống tất cả các khách ra vào công ty.'],
                ['Mail room (Phòng thư tín)', 'Chèn các bản ghi nhớ giả mạo', 'Khóa và theo dõi chặt Mail Room.'],
                ['Phòng máy / Phòng điện thoại riêng', 'Truy cập trái phép, tháo dỡ thiết bị hoặc gắn thiết bị phân tích giao thức / nghe lén để lấy dữ liệu mật', 'Luôn khóa phòng server, phòng điện thoại riêng và cập nhật kiểm kê thiết bị.'],
                ['Điện thoại và hệ thống PBX', 'Ăn cắp số điện thoại để truy cập', 'Kiểm soát cuộc gọi quốc tế/đường dài, truy vết cuộc gọi và từ chối chuyển tiếp cuộc gọi.'],
              ],
            },
            twoLayerNotes: [
              {
                title: 'Làm rõ 3 lỗi dịch dễ hiểu ngược trong Bảng tr. 38',
                slideSays:
                  '"Gán một mã PIN cho mỗi nhân viên bàn hỗ trợ giúp đỡ" • "Không được phép truy cập vật lý" • "đính kèm một số giao thức".',
                standardTruth:
                  '(1) Nguyên gốc CEH: "Assign a PIN to each employee that the help desk supports" — cấp mã PIN xác thực cho từng nhân viên/người dùng mà bàn hỗ trợ phục vụ để xác minh khi gọi xin reset mật khẩu, KHÔNG phải cấp PIN cho riêng người trực tổng đài. (2) "Unauthorized physical access" = Truy cập vật lý trái phép. (3) "attach a protocol analyzer" = gắn thiết bị phân tích giao thức / nghe lén mạng trong phòng máy chủ.',
              },
            ],
          },
        ],
        mentalModel: [
          'Nhớ con số vàng tr. 35: 60% các cuộc tấn công xảy ra phía sau tường lửa; nhân viên bất mãn có thể dùng Steganography giấu dữ liệu tuồn ra ngoài.',
          'Tra nhanh bảng tr. 38: Mạo danh gọi Help Desk → mã PIN cho từng nhân viên được hỗ trợ; Lang thang phòng mở → hộ tống tất cả khách; Chèn ghi nhớ giả → khóa & theo dõi Mail Room; PBX → kiểm soát gọi quốc tế/đường dài & từ chối chuyển tiếp.',
        ],
      },
      {
        id: 'b4-s7',
        title: '4.7 Mạo danh trên Mạng xã hội & Ăn cắp danh tính (Identity Theft)',
        slidePages: 'tr. 39–57',
        summary:
          'Mạng xã hội là kho dữ liệu mở làm lộ thông tin cá nhân và phát tán sâu Koobface; ăn cắp danh tính (75% nhắm vào thẻ tín dụng) có thể lợi dụng hóa đơn phụ để hợp thức hóa bằng lái xe thật qua 3 bước như case study Steven Charles.',
        diagrams: [
          {
            id: 'b4-identity-theft',
            caption: 'Hình 4.4: Quy trình 3 bước ăn cắp danh tính Steven Charles và 5 con số thống kê (tr. 49–56)',
          },
        ],
        blocks: [
          {
            title: 'Mạo danh trên 5 nền tảng mạng xã hội & Rủi ro kép cho doanh nghiệp',
            badge: 'tr. 39–46',
            items: [
              {
                label: '5 nền tảng minh họa (tr. 41–45)',
                text: 'LinkedIn (hồ sơ nghề nghiệp chi tiết của Chris Stone: vị trí hiện tại, quá khứ công tác, học vấn, đồng nghiệp đề xuất); Facebook (lập nhóm giả "nhân viên của công ty", kết bạn moi ngày sinh, trường lớp, quê quán, vợ/chồng để xâm nhập tòa nhà); Twitter (lộ SĐT qua "Let others find me by my phone number"), Orkut và MySpace (email, ngày sinh, tình trạng hôn nhân, nơi ở).',
              },
              {
                tone: 'rose',
                label: '2 rủi ro kép với doanh nghiệp (tr. 46)',
                text: 'Nhân viên dễ tin thông điệp từ tài khoản giống đồng nghiệp nên vô tình lộ thông tin mật (mã nguồn phần mềm, lịch trình, quy trình); đồng thời mạng xã hội phát tán mã độc tốc độ cao (slide nêu đích danh sâu Koobface) hoặc cài cửa hậu mở đường vào mạng nội bộ.',
              },
            ],
          },
          {
            title: 'Ăn cắp danh tính (Identity Theft), 5 số liệu thống kê & Case study Steven Charles',
            badge: 'tr. 47–57',
            intro:
              'Xảy ra khi kẻ gian đánh cắp tên và thông tin nhận dạng cá nhân (như số an sinh xã hội SSN, bằng lái xe...) để sử dụng cho mục đích gian lận (tr. 50). Theo thống kê spendonlife.com (tr. 49): 11.1 triệu người trưởng thành là nạn nhân; $54 tỷ tổng thiệt hại gian lận; 75% nhắm vào tài khoản thẻ tín dụng; chỉ 13% nạn nhân tự biết mình bị mất; và 4.8% tỷ lệ nạn nhân bị lừa đảo Identity.',
            table: {
              title: 'Quy trình 3 bước ăn cắp danh tính — Case study Steven Charles (San Diego CA 92130, tr. 51–56)',
              headers: ['Bước', 'Hành động của kẻ tấn công', 'Kết quả đạt được'],
              rows: [
                ['Bước 1 — Thu thập bằng chứng phụ (tr. 52)', 'Lấy hóa đơn điện thoại, điện, nước của Steven qua Dumpster Diving, trộm thư tín giấy (Stolen Mail), hoặc trộm tại chỗ.', 'Có tên đầy đủ, địa chỉ gốc và hóa đơn tiện ích mang tên Steven làm bằng chứng phụ.'],
                ['Bước 2 — Hợp thức hóa giấy tờ (tr. 53–54)', 'Đến Sở giao thông (DMV) báo mất bằng lái, chìa hóa đơn trộm được làm bằng chứng, khai vừa chuyển địa chỉ mới, điền 2 mẫu đơn (cấp lại + đổi địa chỉ) và chụp ảnh mặt mình.', 'Được cấp bằng lái xe THẬT mang tên Steven Charles + địa chỉ mới + ảnh gương mặt kẻ tấn công.'],
                ['Bước 3 — Khai thác tài chính (tr. 55–56)', 'Tới ngân hàng nơi Steven đã có TK, báo "không nhớ số tài khoản" nhờ tìm theo tên và địa chỉ, xuất trình bằng lái mới (khớp ảnh mặt mình) để mở thẻ tín dụng mới.', 'Mua sắm hàng ngàn USD, vay mua xe, xin hộ chiếu mới, mở TK ngân hàng... Steven thật nhận sao kê nợ thẻ $40,000.'],
              ],
            },
            twoLayerNotes: [
              {
                title: 'Lỗi chính tả "Sotolen Email" (tr. 52)',
                slideSays: '"sử dụng Dumpster Diving, Sotolen Email, hoặc ăn chộm tại chỗ."',
                standardTruth:
                  'Lỗi chính tả của "Stolen Mail" — trộm thư tín giấy từ hộp thư vật lý chứa hóa đơn điện, nước, điện thoại (không chỉ là email điện tử).',
              },
            ],
          },
        ],
        mentalModel: [
          'Điểm mấu chốt case Steven Charles: Kẻ gian KHÔNG tự làm giả bằng lái bằng Photoshop — mà dùng hóa đơn trộm được để Sở giao thông cấp bằng lái THẬT gắn ảnh mình.',
          'Nhớ sâu mạng xã hội trên tr. 46: Koobface. Nhớ nhóm nạn nhân lớn nhất của Identity Theft (tr. 49): Thẻ tín dụng (75%).',
        ],
      },
      {
        id: 'b4-s8',
        title: '4.8 Hệ thống biện pháp đối phó Social Engineering & Ăn cắp danh tính',
        slidePages: 'tr. 58–66',
        summary:
          'Vì con người là mắt xích không thể vá bằng phần mềm, tổ chức phải phối hợp đồng bộ 3 tầng phòng thủ: Chính sách & Đào tạo, 4 trụ cột quản trị + 3 lớp kỹ thuật (2FA cho VPN/Modem Pool, AV/Anti-Phishing nhiều lớp, Change Management văn bản hóa), và nhận diện Email Phishing (Netcraft, PhishTank) cùng 9 nguyên tắc chống Identity Theft.',
        diagrams: [
          {
            id: 'b4-se-countermeasures',
            caption: 'Hình 4.5: Kiến trúc phòng thủ 3 tầng chống Social Engineering, Phishing và Identity Theft (tr. 59–66)',
          },
        ],
        blocks: [
          {
            title: 'Kiến trúc phòng thủ 3 tầng cho tổ chức',
            badge: 'tr. 59–62',
            table: {
              headers: ['Tầng đối phó', 'Biện pháp cụ thể theo Slide (tr. 59–62)', 'Mục đích chính'],
              rows: [
                ['Chính sách & Đào tạo (tr. 59–60)', 'Xây dựng chính sách bảo mật rõ ràng (phân quyền, xác minh danh tính trước khi cung cấp thông tin, tiêu hủy tài liệu); đào tạo nhận thức SE định kỳ; thiết lập nguyên tắc hoạt động bảo vệ thông tin nhạy cảm & ủy quyền tài nguyên.', 'Giúp nhân viên nhận diện kịch bản mạo danh, hiểu đúng quy trình xác minh và không xử lý ngoài luồng.'],
                ['4 trụ cột quản trị vận hành (tr. 61)', '(1) Phân loại thông tin 4 mức: tối mật, độc quyền, sử dụng nội bộ, sử dụng công cộng; (2) Đặc quyền truy cập đúng thẩm quyền; (3) Kiểm tra lý lịch nhân viên & xử lý đình chỉ đúng đắn (thu hồi quyền khi thôi việc vì dễ bị mua chuộc); (4) Ứng phó sự cố thích hợp*.', 'Ngăn người không đủ thẩm quyền tiếp cận tài liệu mật và bịt nhanh lỗ hổng nhân sự nghỉ việc/bị kỷ luật.'],
                ['3 lớp kỹ thuật & Quản lý thay đổi (tr. 62)', '(1) Xác thực hai thành phần (2FA) thay mật khẩu tĩnh cho dịch vụ nguy cơ cao như VPN và Modem Pool; (2) Anti-Virus / Anti-Phishing nhiều lớp tại cả người dùng đầu cuối (endpoint) và Mail Gateway; (3) Quản lý thay đổi có văn bản hóa (Change Management), bảo mật hơn tự phát (ad-hoc).', 'Kể cả khi mật khẩu tĩnh bị lừa mất vẫn chưa vào được VPN; lọc email độc hại trước khi tới hộp thư nhân viên.'],
              ],
            },
            twoLayerNotes: [
              {
                title: 'Lỗi dịch "tần xuất phản hồi thích hợp" (tr. 61)',
                slideSays: 'Ô thứ tư trong 4 trụ cột quản trị ghi là "tần xuất phản hồi thích hợp".',
                standardTruth:
                  'Dịch nhầm chữ Incident trong "Proper Incident Response" — bản chất là Ứng phó sự cố thích hợp (có quy trình phản ứng kịp thời khi phát hiện nỗ lực SE), không phải "tần suất".',
              },
              {
                title: 'Lỗi dịch "Thay đổi công tác quản lý" (tr. 62)',
                slideSays: '"Thay đổi công tác quản lý: việc thay đổi quy trình quản lý tài liệu sẽ bảo mật hơn quá trình ad-hoc."',
                standardTruth:
                  'Nguyên gốc CEH: "Change Management: A documented change management process is more secure than an ad-hoc process" — nghĩa là quy trình quản lý thay đổi được văn bản hóa bảo mật hơn xử lý tùy tiện/tự phát (ad-hoc).',
              },
            ],
          },
          {
            title: 'Giải đáp làm rõ: 2FA, vì sao VPN & Modem Pool nguy cơ cao và tại sao lộ mật khẩu vẫn an toàn hơn?',
            badge: 'tr. 62 • Làm rõ',
            items: [
              {
                tone: 'sky',
                label: '1. Mật khẩu tĩnh (1 yếu tố) vs Xác thực hai thành phần (2FA)',
                text: 'Mật khẩu tĩnh chỉ là 1 yếu tố (thứ bạn biết — chuỗi cố định, ai biết là đăng nhập được). 2FA bắt buộc kết hợp 2 yếu tố thuộc 2 nhóm khác nhau trong 3 nhóm chuẩn: Thứ bạn biết (mật khẩu, mã PIN) • Thứ bạn có (điện thoại nhận OTP đổi mỗi 30 giây, thẻ thông minh, hard token / USB bảo mật) • Thứ thuộc về bạn (vân tay, khuôn mặt).',
              },
              {
                tone: 'rose',
                label: '2. Vì sao VPN và Modem Pool là dịch vụ mạng nguy cơ cao?',
                text: 'VPN (Virtual Private Network) là "cổng đường hầm" từ Internet đi thẳng vào mạng nội bộ doanh nghiệp (máy chủ, CSDL) — vào được VPN coi như ngồi sẵn trong văn phòng. Modem Pool (cụm modem quay số) là công nghệ truy cập từ xa thời trước (trong giáo trình CEH gốc), đặt dãy modem nối đường dây điện thoại để quay số dial-up vào thẳng mạng nội bộ, thậm chí đi vòng qua tường lửa Internet. Cả hai đều là cửa ngõ truy cập trực tiếp vào lõi mạng từ xa.',
              },
              {
                tone: 'emerald',
                label: '3. Tại sao lộ mật khẩu tĩnh vẫn chưa vào được VPN?',
                text: 'Trong SE (gọi giả Help Desk, Shoulder Surfing, Phishing), thứ dễ mất nhất là mật khẩu tĩnh. Khi bật 2FA, cổng VPN chặn ngay ở lớp khóa thứ hai và đòi mã OTP 6 số ngẫu nhiên (chỉ sống 30–60 giây trên điện thoại/token trong tay nhân viên). Vì kẻ xấu không sở hữu thiết bị vật lý đó, mật khẩu tĩnh một mình trở nên vô dụng và phiên đăng nhập bị từ chối.',
              },
              {
                tone: 'amber',
                label: '4. Mở rộng thực tế — 2FA không bất bại 100%',
                text: '2FA chặn cực tốt kịch bản lộ mật khẩu tĩnh, nhưng vẫn có thể bị vượt qua nếu kẻ xấu lừa theo thời gian thực (gọi điện/tạo web Phishing dụ đọc luôn mã OTP ngay lúc đó, hoặc gửi dồn dập thông báo xác nhận MFA Fatigue để bấm nhầm "Đồng ý"). Do đó bắt buộc kết hợp đào tạo nhận thức + 2FA + phòng thủ nhiều lớp.',
              },
            ],
            example: {
              title: 'Đối chiếu nhanh 2 kịch bản khi nhân viên bị lừa mất mật khẩu lúc sáng',
              content: [
                'Chỉ dùng mật khẩu tĩnh: Tối về nhà kẻ xấu tự gõ mật khẩu vào cổng VPN → đăng nhập thẳng vào mạng công ty.',
                'Đã bật 2FA (Mật khẩu + OTP/Token): Kẻ xấu gõ đúng mật khẩu → cổng VPN chặn ở lớp khóa thứ 2 đòi mã OTP 6 số trên điện thoại nhân viên → không có thiết bị → bị từ chối.',
              ],
            },
          },
          {
            title: '5 dấu hiệu phát hiện Email Phishing & 2 công cụ chống lừa đảo',
            badge: 'tr. 63–65',
            items: [
              {
                label: '5 dấu hiệu nhận diện Email giả mạo (tr. 63)',
                text: '(1) Chứa liên kết dẫn tới trang web giả đòi nhập thông tin cá nhân (mẹo hover link trong ảnh: hiển thị www.hsbc.com/user/verification.aspx nhưng URL đích thật là địa chỉ IP lạ 108.214.65.147); (2) Giả danh ngân hàng, tổ chức tài chính, công ty hoặc MXH; (3) Giả người quen trong danh bạ email; (4) Yêu cầu gọi một số điện thoại để đọc số tài khoản, số điện thoại, mật khẩu; (5) Sao chép nguyên logo và nội dung từ web hợp pháp.',
              },
              {
                tone: 'sky',
                label: 'Netcraft (netcraft.com, tr. 64) & PhishTank (phishtank.com, tr. 65)',
                text: 'Netcraft là thanh công cụ trình duyệt đánh giá mức độ rủi ro, tuổi đời và máy chủ lưu trữ trang web đang mở. PhishTank là cơ sở dữ liệu cộng đồng cho phép gửi (Submit) link nghi ngờ, xác minh chéo (Verify), tra cứu "Is it a phish?" và tích hợp API miễn phí.',
              },
            ],
          },
          {
            title: '9 biện pháp cá nhân đối phó đánh cắp Identity',
            badge: 'tr. 66',
            ordered: true,
            items: [
              { text: 'Bảo quản hoặc xé nhỏ mọi tài liệu chứa thông tin cá nhân.' },
              { text: 'Giữ hòm thư an toàn, lấy và dọn thư nhanh chóng.' },
              { text: 'Bảo đảm tên không nằm trong danh sách của người tiếp thị.' },
              { text: 'Luôn nghi ngờ và xác minh lại mọi yêu cầu cung cấp dữ liệu cá nhân.' },
              { text: 'Kiểm tra các bản sao kê thẻ tín dụng thường xuyên.' },
              { text: 'Không bao giờ để thẻ tín dụng ngoài tầm nhìn của bạn.' },
              { text: 'Bảo vệ thông tin cá nhân khi được công bố công khai.' },
              { text: 'Không bao giờ đưa bất cứ thông tin cá nhân nào qua điện thoại.' },
              { text: 'Không hiển thị số tài khoản hoặc thông tin liên lạc trừ khi bắt buộc.' },
            ],
          },
        ],
        mentalModel: [
          'Nhớ cặp số: 4 mức phân loại thông tin (tối mật, độc quyền, nội bộ, công cộng) • 2 dịch vụ ưu tiên 2FA (VPN & Modem Pool) • 2 điểm đặt AV/Anti-Phishing (Endpoint & Mail Gateway).',
          'Phân biệt công cụ: Netcraft = thanh công cụ trình duyệt đánh giá web; PhishTank = CSDL cộng đồng gửi & xác minh link Phishing.',
        ],
      },
      {
        id: 'b4-s9',
        title: '4.9 Thử nghiệm xâm nhập Social Engineering (Penetration Testing)',
        slidePages: 'tr. 67–74',
        summary:
          'Thử nghiệm xâm nhập SE đánh giá sức mạnh yếu tố con người trong chuỗi bảo mật và nâng cao nhận thức nhân viên — bắt buộc mở đầu bằng sự ủy quyền quản lý rõ ràng và triển khai qua 3 mũi Email (ReadNotify), Điện thoại (7 kịch bản) và Trực tiếp In-Person (5 kịch bản).',
        diagrams: [
          {
            id: 'b4-se-pentest',
            caption: 'Hình 4.6: Lưu đồ chuẩn bị, 3 mũi kiểm thử và báo cáo tổng hợp thử nghiệm xâm nhập SE (tr. 68–72)',
          },
        ],
        blocks: [
          {
            title: 'Mục tiêu, ràng buộc pháp lý & 4 kỹ năng Pen Tester',
            badge: 'tr. 68',
            items: [
              {
                label: 'Mục tiêu & ràng buộc đạo đức – pháp lý',
                text: 'Thử nghiệm sức mạnh yếu tố con người và nâng cao nhận thức bảo mật. Vì đụng chạm trực tiếp đến pháp lý, quyền riêng tư và có thể gây tình huống lúng túng cho doanh nghiệp, Pen Tester phải hết sức cẩn trọng và chuyên nghiệp.',
              },
              {
                tone: 'sky',
                label: '4 kỹ năng bắt buộc của Pen Tester',
                text: 'Kỹ năng làm việc tốt giữa các cá nhân • Kỹ năng giao tiếp tốt • Trò chuyện và thân thiện một cách tự nhiên • Sáng tạo.',
              },
            ],
          },
          {
            title: 'Quy trình chuẩn bị bắt buộc & 3 phương thức thực thi',
            badge: 'tr. 69–72',
            intro:
              'Chuỗi chuẩn bị bắt buộc (tr. 69): Có được sự ủy quyền quản lý rõ ràng → Xác định phạm vi thử nghiệm (phòng ban, nhân viên, mức xâm nhập vật lý) → Nhận danh sách email/liên lạc định trước → Nếu chưa đủ/chưa hợp lệ thì bổ sung bằng Dumpster diving, đoán email, USENET, công cụ tìm kiếm, Email Extractor và Footprinting → Tạo kịch bản với bối cảnh cụ thể.',
            table: {
              headers: ['Kênh thử nghiệm', 'Kịch bản triển khai theo Slide', 'Công cụ / Ghi nhận kết quả'],
              rows: [
                ['Sử dụng Email (tr. 70)', '(1) Giả quản trị mạng/HTKT hoặc bộ phận khác viện lý do khẩn cấp xin mật khẩu; (2) Gửi tệp đính kèm độc hại giả lập và theo dõi ai mở tệp; (3) Gửi email lừa đảo giả ngân hàng (phải có sự cho phép).', 'ReadNotify theo dõi phản ứng mở email/tệp đính kèm; lập tài liệu ghi nhận thông tin trích xuất gắn với từng nạn nhân.'],
                ['Sử dụng Điện thoại (tr. 71)', '7 kịch bản: giả đồng nghiệp → giả người dùng quan trọng (VIP) → giả nhân viên HTKT → viện dẫn lãnh đạo → hứa phần thưởng đổi thông tin cá nhân → đe dọa vô hiệu hóa tài khoản → áp dụng Reverse Social Engineering.', 'Đánh giá mức độ tuân thủ quy trình xác minh danh tính qua điện thoại của nhân viên và Help Desk.'],
                ['Trực tiếp / In-Person (tr. 72)', '5 kịch bản: kết bạn tại quán ăn tự phục vụ (cafeteria) để moi tin → giả kiểm toán viên bên ngoài vào trụ sở → giả nhân viên kỹ thuật → vượt cổng sau bằng thẻ ID giả hoặc Piggyback → nghe trộm (Eavesdropping) và Shoulder Surfing.', 'Tổng hợp mọi bằng chứng tìm thấy thành một báo cáo hoàn chỉnh; luôn kiểm tra tính hợp pháp từng bước.'],
              ],
            },
            twoLayerNotes: [
              {
                title: 'Lỗi dịch "Tất cả các tài liệu được phục hồi thông tin" (tr. 70)',
                slideSays:
                  'Nhánh YES trên tr. 70 ghi "Tất cả các tài liệu được phục hồi thông tin và tương ứng với từng nạn nhân".',
                standardTruth:
                  'Lỗi dịch máy động từ "Document" trong "Document all extracted info and corresponding targets" — nghĩa đúng là ghi chép / lập tài liệu báo cáo toàn bộ thông tin trích xuất được gắn với từng nạn nhân để tổ chức khắc phục và đào tạo lại.',
              },
            ],
          },
        ],
        mentalModel: [
          'Điều kiện tiên quyết số 1 của PenTest SE: Có ủy quyền quản lý rõ ràng & xác định phạm vi TRƯỚC mọi thao tác thu thập hay gửi email giả lập.',
          'Phân biệt cặp công cụ: Email Extractor = thu thập địa chỉ email ở bước chuẩn bị (tr. 69); ReadNotify = theo dõi mục tiêu có mở email/tệp đính kèm không (tr. 70).',
        ],
      },
    ],
    examTraps: [
      {
        trap: 'Tin rằng tường lửa, IDS và antivirus tối tân sẽ chặn triệt để Social Engineering',
        howToThink: 'Không có phần mềm hay phần cứng nào một mình chống được SE vì nó đi xuyên qua mắt xích con người hợp pháp.',
        slidePage: 'tr. 8, 15',
      },
      {
        trap: 'Nhầm "nhiều đơn vị tổ chức" là lợi thế phòng thủ hoặc đảo ngược thứ tự 4 bước tấn công',
        howToThink: 'Càng nhiều đơn vị càng DỄ bị SE (khó biết mặt nhau, khó xác minh). Thứ tự đúng: Nghiên cứu công ty → Lựa chọn nạn nhân (bất mãn) → Phát triển quan hệ → Khai thác quan hệ.',
        slidePage: 'tr. 7, 10',
      },
      {
        trap: 'Bị tiêu đề "Tấn công bằng các câu lênh Injection" ở tr. 12 đánh lừa thành SQL Injection',
        howToThink: 'Nội dung tr. 12 mô tả 3 kênh Online, Telephone, Personal Approaches — hoàn toàn thuộc Social Engineering, chỉ là lỗi ghép nhầm tiêu đề slide.',
        slidePage: 'tr. 12',
      },
      {
        trap: 'Đánh tráo Tailgating và Piggybacking trong xâm nhập vật lý',
        howToThink: 'Hỏi 1 câu: người có thẩm quyền có biết & chủ động giữ cửa giúp không? Không = Tailgating (bám đuôi, slide kèm thẻ giả); Có = Piggybacking ("quên thẻ ID ở nhà").',
        slidePage: 'tr. 25–26',
      },
      {
        trap: 'Hiểu nhầm Reverse Social Engineering là nhân viên lừa ngược lại hacker',
        howToThink: 'Kẻ tấn công vẫn là bên gài bẫy theo 3 bước: phá hoại → tiếp thị → hỗ trợ kỹ thuật, để chính nạn nhân tự tìm đến giao thông tin.',
        slidePage: 'tr. 26',
      },
      {
        trap: 'Nhầm lẫn Hoax Letters với Chain Letters và gộp chung 2 kịch bản SMS (tr. 33 vs tr. 34)',
        howToThink: 'Hoax = cảnh báo virus giả; Chain = quà tặng miễn phí ép chuyển tiếp. SMS tr. 33 (ACB) = Smishing + Vishing đọc số thẻ; tr. 34 (Fake SMS Spying Tool) = Email spam dụ tải Trojan.',
        slidePage: 'tr. 29, 33–34',
      },
      {
        trap: 'Quên con số 60% phía sau tường lửa và kỹ thuật Steganography trong Insider Threat',
        howToThink: 'Slide nhấn mạnh 60% cuộc tấn công xảy ra phía sau tường lửa; nhân viên bất mãn (Revenge) có thể tuồn bí mật cho đối thủ bằng Steganography.',
        slidePage: 'tr. 35–36',
      },
      {
        trap: 'Dính lỗi dịch "Đăng nhập và kiểm toán" (tr. 37) và hiểu ngược "mã PIN" (tr. 38)',
        howToThink: '"Đăng nhập" dịch sai từ Logging → đúng là Ghi nhật ký & Kiểm toán. "Mã PIN" ở tr. 38 cấp cho mỗi nhân viên mà Help Desk phục vụ (không phải chỉ người trực tổng đài).',
        slidePage: 'tr. 37–38',
      },
      {
        trap: 'Nhầm cách có bằng lái trong case Steven Charles và lỗi dịch "Sotolen Email"',
        howToThink: 'Kẻ gian KHÔNG in giả bằng lái bằng Photoshop — dùng hóa đơn trộm qua Dumpster Diving / Stolen Mail (slide gõ "Sotolen Email") ra DMV cấp bằng thật mang ảnh mình.',
        slidePage: 'tr. 52–56',
      },
      {
        trap: 'Dính lỗi dịch "tần xuất phản hồi thích hợp" và chọn nhầm quy trình ad-hoc bảo mật hơn',
        howToThink: '"Tần xuất phản hồi" là lỗi dịch của Proper Incident Response (Ứng phó sự cố thích hợp). Change Management CÓ văn bản hóa bảo mật hơn quy trình tự phát (ad-hoc).',
        slidePage: 'tr. 61–62',
      },
      {
        trap: 'Quên 2 dịch vụ mạng nguy cơ cao ưu tiên 2FA và 4 mức phân loại thông tin',
        howToThink: '2 dịch vụ 2FA = VPN & Modem Pool; AV/Anti-Phishing đặt ở Endpoint & Mail Gateway; 4 mức phân loại = tối mật, độc quyền, sử dụng nội bộ, sử dụng công cộng.',
        slidePage: 'tr. 61–62',
      },
      {
        trap: 'Nhầm vai trò Email Extractor, ReadNotify, Netcraft, PhishTank hoặc quên điều kiện ủy quyền PenTest',
        howToThink: 'Ủy quyền quản lý là bước số 1 bắt buộc. Email Extractor = thu thập email (tr. 69); ReadNotify = theo dõi mở mail/file (tr. 70); Netcraft = thanh công cụ trình duyệt; PhishTank = CSDL cộng đồng chống Phishing.',
        slidePage: 'tr. 64–65, 69–70',
      },
    ],
  },
  {
    id: 'slide-5',
    order: 5,
    shortTitle: 'Chương 3+',
    title: 'Mạng máy tính & Bảo mật mạng',
    pdfFile: 'chuong_3_-_extra_-_mmt_bao_mat_mang.pdf',
    pageCount: 74,
    status: 'ready',
    topology: 'threats',
    summary:
      '4 thuộc tính bảo mật mạng & mô hình Alice–Bob–Trudy, nguyên lý mã hóa đối xứng (DES/AES) & khóa công cộng, chuỗi tiến hóa giao thức chứng thực ap1.0 → ap5.0 & MITM, chữ ký số & hàm băm (MD5/SHA-1), trung gian tin cậy KDC & CA, tường lửa & IDS/IPS, cùng bảo mật thực tế trên 4 lớp mạng (PGP, SSL/TLS, IPsec AH/ESP, IEEE 802.11 WEP/802.11i/EAP).',
    sections: [
      {
        id: 'b5-s1',
        title: '5.1 Bảo mật mạng, 4 thuộc tính cốt lõi & Mô hình Alice–Bob–Trudy',
        slidePages: 'tr. 1–7',
        summary:
          'Trong môi trường mạng công cộng, hai thực thể hợp pháp muốn trao đổi dữ liệu qua kênh truyền mà kẻ xâm nhập có toàn quyền đứng giữa can thiệp. Theo định nghĩa của ITU (tr. 3), bảo mật mạng không chỉ là thiết bị hay phần mềm mà là tập hợp tổng thể các công cụ, chính sách, khái niệm bảo mật, hướng dẫn, phương pháp quản lý rủi ro, phản ứng, đào tạo, diễn tập, thiết bị và công nghệ có thể được dùng để bảo vệ hệ thống mạng và tài sản.',
        blocks: [
          {
            title: '4 thuộc tính cốt lõi để truyền thông an toàn',
            badge: 'tr. 4',
            ordered: true,
            items: [
              {
                label: 'Sự bảo mật (Confidentiality)',
                text: 'Chỉ người gửi và người nhận mới hiểu được nội dung thông điệp nhờ cơ chế mã hóa ở đầu gửi và giải mã ở đầu nhận.',
              },
              {
                label: 'Chứng thực (Authentication)',
                text: 'Người gửi và người nhận phải xác định, nhận ra đúng danh tính của nhau trước khi tin tưởng trao đổi.',
              },
              {
                label: 'Sự toàn vẹn thông điệp (Message Integrity)',
                text: 'Bảo đảm thông điệp không bị thay đổi (trên đường truyền hoặc sau khi nhận) mà không bị phát hiện.',
              },
              {
                label: 'Truy cập & tính sẵn sàng (Access & Availability)',
                text: 'Các dịch vụ phải luôn sẵn sàng và có thể truy cập được đối với người dùng hợp pháp.',
              },
            ],
          },
          {
            title: 'Mô hình kinh điển Alice – Bob – Trudy & lưu ý thuật ngữ dịch',
            badge: 'tr. 5–7',
            items: [
              {
                tone: 'sky',
                label: 'Alice & Bob trong thực tế (tr. 5–6)',
                text: 'Là hai bên hợp pháp — có thể là trình duyệt Web/server cho giao dịch điện tử, client/server ngân hàng trực tuyến, các DNS server, hoặc các router trao đổi thông tin cập nhật bảng định tuyến.',
              },
              {
                tone: 'rose',
                label: 'Trudy — Kẻ xâm nhập (tr. 5)',
                text: 'Đứng trên kênh dữ liệu và điều khiển, có thể ngăn chặn, xóa hoặc thêm thông điệp. (Lưu ý: slide tr. 5 gõ nhầm chính tả là "Bod" và "Trulie").',
              },
              {
                tone: 'amber',
                label: 'Thuật ngữ dịch & Thụ động vs Chủ động (tr. 7)',
                text: 'Cụm "kích hoạt chèn các thông điệp" là bản dịch sát chữ từ "actively insert messages" (tấn công chủ động), và "cướp" là Connection/Session Hijacking. Chỉ Nghe lén là tấn công thụ động, còn 4 hành vi sau đều là tấn công chủ động.',
              },
            ],
          },
        ],
        twoLayerNotes: [
          {
            title: '4 thuộc tính bảo mật mạng vs Bộ ba CIA ở Bài 1 (tr. 4)',
            slideSays:
              'Liệt kê 4 thuộc tính ngang hàng là Sự bảo mật, Chứng thực, Sự toàn vẹn thông điệp, Truy cập & tính sẵn sàng (chưa đưa Không thể chối bỏ vào đây mà để sang phần Chữ ký số).',
            standardTruth:
              'Trong bảo mật mạng, Chứng thực được nhấn mạnh ngang hàng bộ ba CIA kinh điển vì hai bên giao tiếp qua mạng không nhìn thấy nhau; nếu xác thực sai danh tính đầu dây bên kia thì mã hóa vẫn có thể gửi nhầm bí mật cho kẻ tấn công.',
          },
        ],
        diagrams: [
          {
            id: 'b5-network-security-model',
            caption: 'Hình 5.1: Mô hình Alice – Bob – Trudy, 4 thuộc tính cốt lõi & 5 hành vi tấn công (tr. 4–7)',
          },
        ],
        table: {
          headers: ['Hành vi kẻ xấu (tr. 7)', 'Bản chất tác động trên mạng', 'Thuộc tính bị đe dọa', 'Ví dụ thực tế'],
          rows: [
            ['Nghe lén (Eavesdropping)', 'Ngăn chặn, đọc thụ động các gói tin đi qua đường truyền', 'Sự bảo mật (Confidentiality)', 'Kẻ xấu bắt gói tin Wi-Fi công cộng đọc mật khẩu HTTP không mã hóa'],
            ['Chèn thông điệp ("kích hoạt chèn")', 'Chủ động chèn, sửa hoặc xóa thông điệp ngay trong kết nối đang mở', 'Toàn vẹn (Integrity)', 'Chèn lệnh chuyển tiền hoặc sửa số tài khoản nhận ngay trên luồng dữ liệu'],
            ['Giả danh (Impersonation)', 'Giả mạo địa chỉ IP nguồn hoặc bất kỳ trường nào trong gói tin', 'Chứng thực (Authentication)', 'Gửi gói tin mang IP nguồn của quản trị viên để vượt qua bộ lọc đơn giản'],
            ['Cướp phiên ("cướp" / Hijacking)', 'Chiếm quyền và tiếp tục kết nối hiện hành nhưng thay người gửi/nhận bằng chính mình', 'Chứng thực & Toàn vẹn', 'Đợi nạn nhân đăng nhập xong rồi đánh cắp phiên TCP/cookie để thao tác tiếp'],
            ['Từ chối dịch vụ (DoS)', 'Làm quá tải khiến dịch vụ hiện tại bị chiếm dụng, người dùng hợp pháp không dùng được', 'Sẵn sàng (Availability)', 'Bơm hàng loạt yêu cầu ảo làm nghẽn băng thông/CPU máy chủ web'],
          ],
        },
        mentalModel: [
          'Bước 1 — Phân biệt thụ động hay chủ động: Chỉ đọc trộm không làm đổi luồng tin = Nghe lén (thụ động, đánh vào Sự bảo mật).',
          'Bước 2 — Nếu chủ động can thiệp: Giả IP/trường = Giả danh; chèn/sửa nội dung = Chèn thông điệp; chiếm phiên đang mở = Cướp phiên; làm nghẽn dịch vụ = DoS.',
        ],
      },
      {
        id: 'b5-s2',
        title: '5.2 Nguyên lý Mã hóa: Khóa đối xứng & Khóa công cộng',
        slidePages: 'tr. 8–15',
        summary:
          'Để bảo vệ tính bí mật trước kẻ nghe lén, người gửi biến đổi văn bản gốc (m) thành văn bản đã mã hóa nhờ giải thuật mã hóa và khóa K_A, còn người nhận dùng giải thuật giải mã cùng khóa K_B để khôi phục m (tr. 9). Tùy quan hệ giữa khóa mã hóa và khóa giải mã, mật mã chia thành 2 nhánh lớn.',
        blocks: [
          {
            title: '1. Mã hóa khóa đối xứng (Symmetric Key Cryptography)',
            badge: 'tr. 10–13',
            items: [
              {
                tone: 'sky',
                label: 'Cơ chế chung',
                text: 'Alice và Bob cùng chia sẻ và giữ bí mật chung một khóa K_A-B, thỏa mãn m = K_A-B(K_A-B(m)).',
              },
              {
                label: 'Mật mã thay thế ký tự đơn (tr. 10)',
                text: 'Thay từng chữ cái bằng một chữ cái khác theo bảng quy ước. Ví dụ dịch vòng A→X, B→Y, C→Z, D→A... biến "bob. i love you. alice" thành "yly. f ilsb vlr ...".',
              },
              {
                tone: 'amber',
                label: 'Nhược điểm lớn nhất',
                text: 'Bài toán phân phối khóa: làm sao Alice và Bob (đặc biệt khi chưa từng gặp nhau ngoài đời) thỏa thuận được khóa bí mật chung K_A-B qua mạng không an toàn?',
              },
            ],
          },
          {
            title: '2. Mã hóa khóa công cộng (Public Key Cryptography)',
            badge: 'tr. 14–15',
            intro:
              'Giải quyết triệt để nút thắt phân phối khóa bằng cách tách thành 1 cặp khóa không đối xứng cho mỗi thực thể (không cần chia sẻ khóa bí mật trước):',
            items: [
              {
                tone: 'emerald',
                label: 'Khóa công cộng K_B+',
                text: 'Công bố rộng rãi cho mọi người đều biết, dùng để mã hóa thông điệp gửi tới Bob.',
              },
              {
                tone: 'sky',
                label: 'Khóa riêng K_B-',
                text: 'Chỉ duy nhất Bob nắm giữ bí mật, dùng để giải mã theo công thức m = K_B-(K_B+(m)).',
              },
            ],
          },
        ],
        twoLayerNotes: [
          {
            title: 'Bẻ khóa mật mã thay thế ký tự đơn (tr. 10)',
            slideSays:
              'Đặt câu hỏi mở: "Bẻ khóa kiểu mã hóa đơn giản này dễ không? brute force (khó như thế nào?) / khác?"',
            standardTruth:
              'Riêng mật mã dịch vòng (Caesar) chỉ có 25 khóa nên vét cạn tức thì. Còn mật mã thay thế ký tự đơn tổng quát (hoán vị bất kỳ 26 chữ cái) có không gian khóa tới 26! ≈ 4×10²⁶ (không thể brute force nổi), nhưng vẫn bị bẻ dễ dàng bằng phân tích tần suất ký tự (frequency analysis) dựa trên tần suất chữ cái và từ ngắn trong ngôn ngữ tự nhiên.',
          },
          {
            title: 'Lịch sử & kỹ thuật DES / 3-DES / CBC (tr. 12)',
            slideSays:
              'Ghi chuẩn DES là [NIST 1993] và liệt kê 2 cách làm DES bảo mật hơn là 3-DES và cơ chế liên kết khối mã.',
            standardTruth:
              'DES ban đầu ban hành năm 1977 (FIPS 46), còn 1993 là lần tái xác nhận FIPS 46-2. Chế độ liên kết khối mã (CBC) chống lộ mẫu lặp lại khi hai khối bản rõ giống nhau (nhược điểm của ECB) chứ không làm tăng độ dài khóa 56-bit; hiện nay 3-DES đã ngừng khuyến nghị để chuyển hẳn sang AES. Khi thi bám slide vẫn nhớ đúng mốc NIST 1993, 56-bit/64-bit và AES 11/2001.',
          },
        ],
        diagrams: [
          {
            id: 'b5-sym-vs-asym',
            caption: 'Hình 5.2: Đối chiếu hai đường ống mã hóa khóa đối xứng (K_A-B) và khóa công cộng (K_B+ / K_B-) (tr. 11–15)',
          },
        ],
        tables: [
          {
            title: 'So sánh chuẩn mã hóa khối đối xứng DES vs AES (tr. 12–13)',
            headers: ['Tiêu chí', 'DES (Data Encryption Standard)', 'AES (Advanced Encryption Standard)'],
            rows: [
              ['Cơ quan & mốc chuẩn (slide)', 'Chuẩn Hoa Kỳ — NIST 1993', 'Chuẩn NIST mới — tháng 11/2001 (thay thế DES)'],
              ['Kích thước khối dữ liệu vào', '64-bit', '128-bit'],
              ['Độ dài khóa đối xứng', '56-bit', '128, 192 hoặc 256-bit'],
              ['Độ an toàn trước Brute Force', 'Khóa 56-bit quá ngắn (ví dụ: bẻ trong 1 giây); chưa có backdoor', 'Không gian khóa cực lớn (cùng máy giải DES 1 giây tốn 149 tỷ tỷ năm)'],
              ['Cách gia cố (với DES)', '3-DES (3 khóa tuần tự) & liên kết khối mã (CBC)', 'An toàn mặc định ngay ở chuẩn gốc nhờ khối và khóa lớn'],
            ],
          },
          {
            title: 'So sánh Mã hóa khóa đối xứng vs Khóa công cộng (tr. 9, 11, 14–15)',
            headers: ['Đặc điểm so sánh', 'Mã hóa khóa đối xứng', 'Mã hóa khóa công cộng (bất đối xứng)'],
            rows: [
              ['Số khóa sử dụng giữa 2 bên', '1 khóa bí mật dùng chung (K_A-B)', '1 cặp khóa riêng biệt của người nhận (K_B+ công khai, K_B- giữ kín)'],
              ['Yêu cầu gặp/chia sẻ bí mật trước', 'Có — bắt buộc hai bên phải biết chung K_A-B từ trước', 'Không — người gửi và người nhận không cần chia sẻ khóa bí mật trước'],
              ['Cơ chế bảo mật thông điệp m gửi Bob', 'Alice mã hóa bằng K_A-B, Bob giải mã bằng chính K_A-B', 'Alice mã hóa bằng K_B+ (công khai), chỉ Bob giải mã được bằng K_B- (riêng)'],
            ],
          },
        ],
        example: {
          title: 'Ví dụ thực tế — Lần đầu truy cập trang thương mại điện tử',
          content:
            'Khi bạn lần đầu truy cập một trang thương mại điện tử, trình duyệt và máy chủ chưa từng chia sẻ mật khẩu chung nào trước đó. Thay vì gửi thẳng khóa AES dạng rõ qua mạng (sẽ bị Trudy nghe lén), trình duyệt dùng khóa công cộng của máy chủ để bọc kín khóa phiên AES rồi gửi đi — chỉ máy chủ có khóa riêng tương ứng mới mở ra được (cơ chế nền tảng cho SSL/TLS và PGP).',
        },
        mentalModel: [
          'Nhớ cặp số DES vs AES: DES = khối 64-bit, khóa 56-bit (NIST 1993); AES = khối 128-bit, khóa 128/192/256-bit (NIST 11/2001).',
          'Giữ bí mật bằng khóa công cộng: Muốn gửi m bí mật cho Bob thì luôn khóa bằng K_B+ (công cộng của người nhận); chỉ Bob có K_B- mới mở được.',
        ],
      },
      {
        id: 'b5-s3',
        title: '5.3 Chuỗi tiến hóa Giao thức Chứng thực (ap1.0 → ap5.0) & Lỗ hổng MITM',
        slidePages: 'tr. 16–28',
        summary:
          'Bối cảnh & Động cơ xuyên suốt: Alice là chủ tài khoản đang ngồi ở quán cà phê, muốn kết nối qua Internet tới máy chủ ngân hàng (Bob) để đăng nhập tài khoản, thực hiện lệnh chuyển tiền và nhận dữ liệu tài chính mật m (sao kê mật / mã phê duyệt hợp đồng). Hai bên không nhìn thấy mặt nhau, còn Trudy rình sẵn trên Wi-Fi công cộng nhằm mạo danh Alice rút/chuyển tiền hoặc ngồi giữa đọc trộm m. Do đó trước khi mở tài khoản, Bob bắt buộc phải xác minh: "Người đang gõ cửa này có thực sự là Alice đang trực tuyến ngay lúc này không?"',
        blocks: [
          {
            title: 'Quy ước đọc nhanh ký hiệu khóa bằng ngôn ngữ tự nhiên',
            items: [
              {
                tone: 'sky',
                label: 'Chữ viết ở dưới (chủ sở hữu khóa)',
                text: 'A là của Alice, B là của Bob, T là của Trudy, còn A-B là khóa bí mật dùng chung giữa Alice và Bob.',
              },
              {
                tone: 'sky',
                label: 'Dấu ở trên (tính chất khóa)',
                text: 'Dấu (+) là khóa công cộng — công khai cho cả thế giới biết, đóng vai trò ổ khóa công khai hoặc "máy soi" kiểm tra con dấu. Dấu (-) là khóa riêng — chỉ chủ nhân giữ kín, đóng vai trò chìa mở két riêng hoặc con dấu cá nhân độc quyền.',
              },
              {
                label: 'Cách đọc 5 biểu thức chính sang tiếng Việt',
                text: 'Nhìn công thức là hiểu ngay ý nghĩa hành động:',
                subItems: [
                  'K_A-B(R): Lấy số ngẫu nhiên R khóa lại bằng khóa bí mật dùng chung giữa Alice và Bob.',
                  'K_A-(R): Alice lấy con dấu cá nhân độc quyền (khóa riêng K_A-) đóng lên tờ giấy ghi số R.',
                  'K_A+(K_A-(R)) = R: Bob đưa gói đã đóng dấu qua "máy soi" là khóa công cộng K_A+; nếu mở ra trả về đúng y hệt số R ban đầu thì chắc chắn người tạo gói kia đang giữ khóa riêng K_A-.',
                  'K_T+(m) và m = K_T-(K_T+(m)): Bob tưởng nhầm K_T+ là khóa Alice nên khóa tin m; Trudy dùng khóa riêng K_T- mở ra đọc trọn m.',
                  'K_A+(m) và m = K_A-(K_A+(m)): Trudy lấy khóa công cộng thật của Alice khóa lại m gửi tiếp; Alice dùng khóa riêng K_A- mở đọc bình thường.',
                ],
              },
            ],
          },
          {
            title: 'Giải đáp trọng tâm: Bước chào hỏi, "Sổ đối chiếu" của Bob & Câu đố ngẫu nhiên R',
            items: [
              {
                tone: 'sky',
                label: '1. Vai trò của bước chào hỏi ("Tôi là Alice" ở Lượt 1)',
                text: 'Chính là bước khai báo danh tính bắt buộc — tương đương nhập username = alice trên màn hình đăng nhập thực tế — để ngân hàng Bob biết phải lật đúng hồ sơ nào trong cơ sở dữ liệu ra đối chiếu.',
              },
              {
                tone: 'amber',
                label: '2. "Sổ đối chiếu" của Bob thay đổi ra sao từ ap1.0 → ap5.0?',
                text: 'Mỗi phiên bản nâng cấp loại thông tin Bob phải lưu sẵn trước cuộc gọi:',
                subItems: [
                  'ap1.0: Chưa có sổ đối chiếu nào.',
                  'ap2.0: Sổ danh bạ Alice ↔ IP 10.0.1.5.',
                  'ap3.0 / ap3.1: CSDL lưu (Alice, mật khẩu) dạng rõ hoặc đã mã hóa.',
                  'ap4.0: Sổ lưu khóa bí mật chung Alice ↔ K_A-B (thỏa thuận trước khi mở tài khoản).',
                  'ap5.0: Bỏ sổ lưu khóa trước để hai bên chưa từng gặp nhau vẫn giao dịch được — và chính việc không có sẵn khóa của Alice trong sổ là nguyên nhân trực tiếp buộc Bob phải hỏi xin K_A+ trên mạng ở Lượt 4–5, mở ra kẽ hở MITM.',
                ],
              },
              {
                tone: 'emerald',
                label: '3. R là gì, tại sao cần R và tại sao Bob biết trước R đúng hay sai?',
                text: 'Ví dụ đời thực (cuộc gọi chống băng ghi âm): Bạn nhận cuộc gọi từ người tự xưng là Alice nhưng nghi đó là băng ghi âm giọng nói phát lại. Bạn tự nghĩ ra một con số bất kỳ viết lên giấy nháp của mình là 49271, rồi hỏi đầu dây bên kia: "Nếu đúng là mày đang ngồi nghe máy lúc này, đọc lại cho tao số 49271 đi!". Bạn hiển nhiên biết đáp án đúng phải là 49271 vì chính bạn vừa tự sinh ra nó và đang giữ trên giấy nháp / trong bộ nhớ của mình. Chốt bản chất: R không phải bí mật; R là "câu đố tức thời" (challenge) dùng 1 lần để chống băng ghi âm phát lại và chứng minh đối tác đang trực tuyến ngay lúc này — cái bí mật thật sự nằm ở chiếc khóa dùng để mã hóa (K_A-B) hoặc đóng dấu (K_A-) lên R.',
              },
            ],
          },
          {
            title: '1. ap1.0 — Chỉ chào hỏi tự xưng danh',
            badge: 'tr. 17–18',
            items: [
              {
                tone: 'sky',
                label: 'Có sẵn trước cuộc gọi',
                text: 'Ngân hàng Bob không có sổ đối chiếu hay thông tin xác minh nào.',
              },
              {
                label: 'Diễn biến tuần tự',
                text: 'Chỉ gồm 1 lời tự khai báo:',
                subItems: [
                  'Alice → Bob (Chào hỏi khai báo): Vì Bob chưa biết ai đang gõ cửa, Alice gửi "Tôi là Alice" để xin mở tài khoản.',
                  'Bob xử lý: Nhận dòng chữ nhưng chẳng có gì kiểm chứng nên tin luôn và mở tài khoản cho giao dịch.',
                ],
              },
              {
                tone: 'rose',
                label: 'Trudy chen vào',
                text: 'Muốn rút trộm tiền, Trudy chỉ cần tự gửi tới ngân hàng Bob đúng câu "Tôi là Alice". Qua mạng Bob không thấy mặt ai nên nhận nhầm Trudy là Alice và mở luôn tài khoản.',
              },
              {
                tone: 'amber',
                label: 'Nút thắt để nâng cấp',
                text: 'Không thể mở tài khoản chỉ vì lời tự xưng suông — Bob cần đối chiếu thêm một dấu hiệu định danh đã lưu sẵn.',
              },
            ],
          },
          {
            title: '2. ap2.0 — Chào hỏi kèm kiểm tra địa chỉ IP nguồn',
            badge: 'tr. 19–20',
            items: [
              {
                tone: 'sky',
                label: 'Có sẵn trước cuộc gọi',
                text: 'Trước đó Alice đã khai báo máy tính cá nhân với ngân hàng, nên Bob lưu sẵn trong sổ danh bạ: Alice ↔ IP 10.0.1.5.',
              },
              {
                label: 'Diễn biến tuần tự',
                text: 'Lời chào đi kèm thông tin đầu gói tin:',
                subItems: [
                  'Alice → Bob: Gửi yêu cầu mở phiên bằng gói tin [IP nguồn: 10.0.1.5 | "Tôi là Alice"].',
                  'Bob đối chiếu: Nhờ lời chào "Tôi là Alice", Bob mở sổ danh bạ tìm mục Alice, so IP đã lưu với IP nguồn trên gói tin. Thấy khớp 10.0.1.5 nên mở tài khoản.',
                ],
              },
              {
                tone: 'rose',
                label: 'Trudy chen vào (IP Spoofing)',
                text: 'Địa chỉ IP nguồn giống địa chỉ người gửi viết ngoài phong bì thư — ai cũng tự điền bừa được. Trudy tạo gói tin giả điền IP nguồn 10.0.1.5 kèm "Tôi là Alice" gửi Bob; tra sổ vẫn khớp nên Bob lại mở cửa cho Trudy rút tiền.',
              },
              {
                tone: 'amber',
                label: 'Nút thắt để nâng cấp',
                text: 'Địa chỉ IP dễ bị làm giả — ngân hàng cần một bí mật riêng mà Trudy không biết.',
              },
            ],
          },
          {
            title: '3. ap3.0 — Chào hỏi kèm mật khẩu bí mật dạng rõ',
            badge: 'tr. 21–22',
            items: [
              {
                tone: 'sky',
                label: 'Có sẵn trước cuộc gọi',
                text: 'Lúc mở tài khoản trước đó, Alice và Bob đã thống nhất mật khẩu bí mật; Bob lưu sẵn cặp (Alice, mật khẩu của Alice) trong CSDL.',
              },
              {
                label: 'Diễn biến tuần tự',
                text: 'Tương đương nhập username và password:',
                subItems: [
                  'Alice → Bob: Gửi [IP Alice | "Tôi là Alice" | mật khẩu dạng rõ].',
                  'Bob → Alice: Nhờ lời chào, Bob tra đúng hồ sơ Alice trong CSDL, thấy khớp mật khẩu nên trả lời "OK" mở phiên giao dịch.',
                ],
              },
              {
                tone: 'rose',
                label: 'Trudy chen vào (Replay Attack)',
                text: 'Trong lần Alice đăng nhập ở quán cà phê, Trudy nghe lén trên Wi-Fi nên vừa đọc trọn mật khẩu dạng rõ, vừa sao chép nguyên gói đăng nhập đó. Hôm sau khi Alice không trực tuyến, Trudy giả IP Alice phát lại đúng gói cũ tới Bob (slide dịch "tấn công ngược lại"). Bob tra sổ vẫn đúng mật khẩu nên trả "OK" cho Trudy vào rút tiền.',
              },
              {
                tone: 'amber',
                label: 'Nút thắt để nâng cấp',
                text: 'Truyền mật khẩu dạng rõ khiến Trudy nghe lén biết hết — phải mã hóa mật khẩu trước khi gửi.',
              },
            ],
          },
          {
            title: '4. ap3.1 — Chào hỏi kèm mật khẩu đã mã hóa',
            badge: 'tr. 23–24',
            items: [
              {
                tone: 'sky',
                label: 'Có sẵn trước cuộc gọi',
                text: 'Giống ap3.0, ngân hàng Bob đã lưu sẵn hồ sơ của Alice để kiểm tra chuỗi mật khẩu đã mã hóa.',
              },
              {
                label: 'Diễn biến tuần tự',
                text: 'Mật khẩu được mã hóa trước khi truyền:',
                subItems: [
                  'Alice → Bob: Gửi [IP Alice | "Tôi là Alice" | mật khẩu đã mã hóa].',
                  'Bob → Alice: Tra hồ sơ Alice, thấy chuỗi mã hóa khớp hoàn toàn nên trả lời "OK".',
                ],
              },
              {
                tone: 'rose',
                label: 'Trudy chen vào (Vẫn là Replay Attack)',
                text: 'Dù Trudy KHÔNG giải mã được mật khẩu gốc bên trong, Trudy phát hiện chuỗi mã hóa này cố định, lần nào Alice đăng nhập cũng y hệt nhau. Trudy thu âm nguyên gói rồi tối hôm sau phát lại đúng bản sao đó; Bob không phân biệt được Alice thật hay băng ghi âm cũ, vẫn mở "OK" cho Trudy chiếm tài khoản!',
              },
              {
                tone: 'amber',
                label: 'Nút thắt để nâng cấp',
                text: 'Mọi câu trả lời tĩnh (dù đã mã hóa) đều chết trước phát lại. Muốn chắc chắn đầu bên kia là Alice đang ngồi giao dịch ngay lúc này, Bob phải chủ động ra một câu đố mới tinh dùng riêng cho từng phiên.',
              },
            ],
          },
          {
            title: '5. ap4.0 — Bob ra câu đố ngẫu nhiên dùng 1 lần (R) + Khóa bí mật chung K_A-B',
            badge: 'tr. 25',
            items: [
              {
                tone: 'sky',
                label: 'Có sẵn trước cuộc gọi',
                text: 'Lúc ra quầy mở tài khoản, Alice và Bob đã thiết lập khóa đối xứng bí mật chung K_A-B; Bob lưu sẵn trong sổ: Alice ↔ K_A-B.',
              },
              {
                label: 'Diễn biến tuần tự 4 bước',
                text: 'Tại sao Bob biết trước đáp án R để kiểm tra đúng/sai? Vì chính Bob tự sinh ra R!',
                subItems: [
                  'Lượt 1 (Alice → Bob — Chào hỏi): Alice gửi "Tôi là Alice" xin vào tài khoản. Bob thấy khóa chung K_A-B nhưng chưa mở cửa ngay vì cần kiểm tra người này có cầm K_A-B không và có đang trực tuyến ngay lúc này không.',
                  'Lượt 2 (Bob → Alice — Bob tự sinh câu đố R): Chính Bob tự sinh số ngẫu nhiên dùng đúng 1 lần R (nonce, vd 49271), lưu tạm 49271 vào bộ nhớ của mình (nên hiển nhiên biết đáp án đúng là 49271) rồi gửi thẳng 49271 dạng rõ sang Alice. Số R không cần bí mật — chỉ ép phản hồi mới tinh cho phiên hôm nay.',
                  'Lượt 3 (Alice → Bob — Giải đề bằng khóa chung): Alice lấy K_A-B khóa số 49271 thành gói K_A-B(R) rồi gửi trả Bob.',
                  'Bước 4 (Bob đối chiếu): Bob lấy K_A-B giải mã ngược lại (hoặc tự mã hóa lại 49271 đang lưu trong bộ nhớ). Thấy khớp đúng con số 49271 mình vừa nghĩ ra → chắc chắn là Alice đang "sống" trực tuyến và mở tài khoản.',
                ],
              },
              {
                tone: 'emerald',
                label: 'Trudy chen vào được không?',
                text: 'Không! Dù nghe lén thấy trọn R = 49271 và K_A-B(49271), hôm sau Trudy gõ cửa thì Bob tự sinh số mới (vd 88103). Bản ghi âm cũ vô dụng, còn tự mã hóa 88103 thì Trudy không có K_A-B → chống được hoàn toàn phát lại.',
              },
              {
                tone: 'amber',
                label: 'Nút thắt để nâng cấp',
                text: 'Rất chắc chắn nhưng bất tiện lớn trên Internet: bắt buộc hai bên phải gặp trước để chia sẻ và lưu sẵn K_A-B. Hai người lạ lần đầu giao dịch không thể có sẵn K_A-B trong sổ.',
              },
            ],
          },
          {
            title: '6A. ap5.0 — Luồng chuẩn dùng Nonce R + Khóa công cộng (chưa có Trudy)',
            badge: 'tr. 26',
            items: [
              {
                tone: 'sky',
                label: 'Có sẵn trước cuộc gọi',
                text: 'Bob KHÔNG còn lưu sẵn bất kỳ khóa nào của Alice trong sổ nữa (để hai người lạ vẫn giao dịch được). Alice tự sở hữu cặp khóa ăn khớp: khóa riêng K_A- (giữ kín) và khóa công cộng K_A+ (công khai).',
              },
              {
                label: 'Diễn biến tuần tự 6 bước',
                text: 'Chính vì không có sổ lưu sẵn khóa Alice nên ở Lượt 4 Bob buộc phải hỏi xin:',
                subItems: [
                  'Lượt 1 (Alice → Bob): Gửi "Tôi là Alice" để yêu cầu nhận sao kê/dữ liệu tài chính mật m.',
                  'Lượt 2 (Bob → Alice): Tự sinh số ngẫu nhiên dùng 1 lần R (vd 49271), lưu tạm vào bộ nhớ rồi gửi ra thử thách Alice.',
                  'Lượt 3 (Alice → Bob): Đóng con dấu cá nhân độc quyền K_A- lên số R, gửi về gói K_A-(R).',
                  'Lượt 4 (Bob → Alice): Vì trong sổ không có khóa Alice nên Bob chưa có "máy soi" để mở kiểm tra → hỏi "Gửi cho tôi khóa công cộng của bạn".',
                  'Lượt 5 (Alice → Bob): Gửi K_A+ cho Bob.',
                  'Bước 6 (Bob đối chiếu): Tính K_A+(K_A-(R)) = R xem có bung ra đúng 49271 đang nhớ không. Khớp → tin là Alice thật và dùng K_A+ mã hóa gửi dữ liệu mật m.',
                ],
              },
            ],
          },
          {
            title: '6B. ap5.0 — Trudy chen giữa: Tấn công Kẻ tấn công ẩn / Man-in-the-Middle',
            badge: 'tr. 27–28',
            items: [
              {
                tone: 'amber',
                label: 'Chỗ chết nằm đúng ở Lượt 4–5',
                text: 'Phép kiểm tra K+(K-(R)) = R chỉ chứng minh "khóa công cộng này đi cặp với khóa riêng vừa đóng dấu R", chứ KHÔNG hề chứng minh chủ nhân cặp khóa đó tên là Alice!',
              },
              {
                tone: 'rose',
                label: 'Diễn biến 4 chặng khi Trudy đóng 2 vai song song',
                text: 'Với động cơ đọc trộm dữ liệu tài chính mật m mà không để hai bên báo khóa tài khoản:',
                subItems: [
                  'Chặn lời chào mở đầu: Alice gửi "Tôi là Alice" tới ngân hàng Bob → Trudy chặn đứng lại, rồi tự chuyển câu "Tôi là Alice" tới Bob.',
                  'Nhánh Trudy lừa ngân hàng Bob (giả làm Alice): Chặn số R của Bob, tự rút khóa riêng K_T- đóng dấu thành K_T-(R) gửi trả; khi Bob hỏi khóa công cộng, Trudy gửi luôn K_T+. Bob kiểm tra K_T+(K_T-(R)) = R khớp nên tin sái cổ K_T+ là khóa của Alice.',
                  'Nhánh Trudy lừa Alice (giả làm ngân hàng Bob): Song song quay sang Alice gửi thử thách R, nhận K_A-(R), hỏi khóa công cộng và thu được khóa thật K_A+ của Alice. Alice cũng yên tâm tưởng đã xác thực xong với ngân hàng.',
                  'Ngồi giữa đọc sạch m mà cả hai không hay biết: Bob gửi K_T+(m) → Trudy dùng khóa riêng K_T- mở đọc trọn m = K_T-(K_T+(m)), rồi dùng K_A+ thật của Alice khóa lại K_A+(m) chuyển tiếp cho Alice. Alice mở bằng K_A- bình thường nên không hề biết có kẻ thứ ba ở giữa!',
                ],
              },
              {
                tone: 'emerald',
                label: 'Chốt ý dẫn sang Mục 5.5 (CA)',
                text: 'Không thể tự hỏi xin khóa công cộng trực tiếp từ người lạ qua đường truyền nữa — phải có bên thứ ba tin cậy (CA) ký công chứng xác nhận khóa K_A+ thuộc về đúng Alice.',
              },
            ],
          },
        ],
        diagrams: [
          {
            id: 'b5-auth-evolution-mitm',
            caption: 'Hình 5.3: Sơ đồ tương tác ap1.0 → ap5.0 — nhấn từng ô để xem luồng giao tiếp & tấn công MITM (tr. 17–28)',
          },
        ],
        table: {
          headers: ['Phiên bản', 'Chuẩn bị sẵn phía Bob', 'Cơ chế xác thực', 'Lỗ hổng chí mạng', 'Bài học thiết kế'],
          rows: [
            ['ap1.0 (tr. 17–18)', 'Không có', 'Alice tự gửi "Tôi là Alice"', 'Tự xưng danh dễ dàng', 'Lời khai danh tính không có giá trị chứng thực'],
            ['ap2.0 (tr. 19–20)', 'Sổ danh bạ IP', 'Gửi tên kèm địa chỉ IP nguồn', 'IP Spoofing (giả mạo IP nguồn)', 'Header IP có thể bị làm giả tùy ý'],
            ['ap3.0 (tr. 21–22)', 'CSDL (tên, mật khẩu)', 'Gửi tên kèm mật khẩu dạng rõ', 'Lộ mật khẩu & Replay Attack', 'Mật khẩu rõ vừa bị đọc vừa bị phát lại'],
            ['ap3.1 (tr. 23–24)', 'CSDL (tên, MK mã hóa)', 'Gửi tên kèm mật khẩu đã mã hóa', 'Vẫn bị Replay Attack', 'Mã hóa chuỗi tĩnh vẫn bị sao chép phát lại'],
            ['ap4.0 (tr. 25)', 'Khóa chung K_A-B', 'Bob sinh nonce R; Alice trả K_A-B(R)', 'Bất tiện vì phải chia sẻ trước K_A-B', 'Nonce R chống phát lại & chứng minh đối tác đang "sống"'],
            ['ap5.0 (tr. 26–28)', 'Không lưu khóa trước', 'Nonce R + cặp khóa công cộng: K_A-(R) và K_A+', 'MITM (đánh tráo K_A+ thành K_T+)', 'Cần bên thứ ba tin cậy (CA) chứng nhận chủ sở hữu khóa'],
          ],
        },
        example: {
          title: 'Gợi ý sử dụng sơ đồ tương tác ngay phía trên',
          content:
            'Bấm trực tiếp vào từng ô ap1.0, ap2.0, ap3.0, ap3.1, ap4.0 và ap5.0 (kèm 2 nút chuyển "Luồng chuẩn" / "Bị MITM") ở Hình 5.3 để đối chiếu trực quan từng mũi tên gói tin giữa Alice, Trudy và ngân hàng Bob.',
        },
        mentalModel: [
          'ap1.0 gãy vì tự xưng suông → ap2.0 gãy vì IP Spoofing → ap3.0 & ap3.1 đều gãy vì Replay Attack.',
          'ap4.0 thêm nonce R (do Bob tự sinh lưu bộ nhớ) chống được Replay nhưng vướng chia sẻ trước khóa đối xứng K_A-B.',
          'ap5.0 bỏ khóa chung dùng cặp khóa công cộng nhưng gãy vì MITM đánh tráo khóa — dẫn trực tiếp tới giải pháp CA ở mục 5.5.',
        ],
      },
      {
        id: 'b5-s4',
        title: '5.4 Sự toàn vẹn thông điệp: Chữ ký số & Hàm băm mật mã',
        slidePages: 'tr. 29–36',
        summary:
          'Bối cảnh: Bob muốn gửi cho Alice một đơn đặt hàng hoặc giấy nhận nợ điện tử m (vd "Tôi đồng ý chuyển trả Alice 100.99 USD"). Alice cần kiểm chứng cùng lúc 3 điều: đúng Bob ký, nội dung m không bị Trudy lén sửa số tiền trên đường truyền (toàn vẹn), và không thể bác bỏ (Non-repudiation — sau này Bob không thể chối chưa từng ký giấy nợ đó).',
        blocks: [
          {
            title: '1. Chữ ký số đơn giản',
            badge: 'tr. 30–32',
            items: [
              {
                label: 'Bản chất',
                text: 'Đóng vai trò tương tự chữ ký tay: có thể kiểm tra nhưng không thể làm giả.',
              },
              {
                label: 'Cách ký & kiểm chứng',
                text: 'Bob dùng khóa riêng bí mật K_B- (như con dấu cá nhân độc quyền) tạo thông điệp đã ký K_B-(m). Alice dùng khóa công cộng K_B+ (máy soi con dấu của Bob) mở ra kiểm tra K_B+(K_B-(m)) = m — nếu bung ra trùng khít từng ký tự với m thì chắc chắn chỉ Bob (chứ không ai khác, kể cả Alice) có thể tạo chữ ký này.',
              },
              {
                tone: 'emerald',
                label: 'Không thể bác bỏ (Non-repudiation)',
                text: 'Alice giữ cặp (m, K_B-(m)) làm bằng chứng chứng minh trước bên thứ ba (tòa án/ngân hàng) rằng Bob đã ký m chứ không phải m\'.',
              },
            ],
          },
          {
            title: '2. Nút thắt hiệu năng & 3 đặc tính hàm băm mật mã H(m)',
            badge: 'tr. 33–34',
            intro:
              'Mã hóa khóa công cộng trực tiếp lên cả tài liệu dài m tốn chi phí tính toán quá đắt và chậm. Giải pháp là đưa m qua hàm băm H để tạo "dấu tay" số hóa kích thước cố định gọi là message digest (slide dịch "phân loại thông điệp"):',
            ordered: true,
            items: [
              { label: 'Nhiều – một', text: 'Nhiều thông điệp bất kỳ đều ánh xạ về tập giá trị băm hữu hạn.' },
              { label: 'Kích thước cố định', text: 'Dù m dài 1 dòng hay 1 GB, đầu ra H(m) luôn có độ dài cố định.' },
              { label: 'Một chiều (khó đảo ngược)', text: 'Cho trước giá trị băm x, về mặt tính toán không thể tìm ngược lại thông điệp m sao cho H(m) = x.' },
            ],
          },
          {
            title: '3. Quy trình Chữ ký số thực tế kết hợp Hàm băm',
            badge: 'tr. 35',
            items: [
              {
                tone: 'sky',
                label: 'Phía gửi (Bob)',
                text: 'Chỉ ký lên dấu tay ngắn H(m) cho nhanh và rẻ:',
                subItems: [
                  'Đưa thông điệp lớn m qua hàm băm H để lấy dấu tay ngắn H(m).',
                  'Dùng khóa riêng K_B- ký lên H(m) tạo chữ ký số K_B-(H(m)).',
                  'Gửi đi 2 phần: thông điệp gốc m (dạng rõ nếu không cần bí mật) + chữ ký số K_B-(H(m)).',
                ],
              },
              {
                tone: 'emerald',
                label: 'Phía nhận (Alice — kiểm tra song song 2 nhánh)',
                text: 'Đối chiếu 2 giá trị băm xem có bằng nhau không:',
                subItems: [
                  'Nhánh 1 (tự băm lại văn bản nhận): Đưa m nhận được qua hàm băm H để tính H(m) thực tế.',
                  'Nhánh 2 (mở chữ ký lấy dấu tay gốc): Dùng khóa công cộng K_B+ mở chữ ký K_B-(H(m)) thu lại H(m) do Bob đã ký.',
                  'So sánh: Bằng nhau ⇒ bảo đảm đồng thời toàn vẹn, chứng thực người gửi và không thể bác bỏ.',
                ],
              },
            ],
          },
        ],
        twoLayerNotes: [
          {
            title: 'An toàn của MD5 / SHA-1 & thuật ngữ "phân loại thông điệp" (tr. 33–36)',
            slideSays:
              'Gọi message digest là "phân loại thông điệp"; mô tả MD5 (RFC 1321, 128-bit, 4 bước) "sử dụng rất phổ biến" và SHA-1 (FIPS PUB 180-1, 160-bit) "cũng được dùng".',
            standardTruth:
              'Hiện nay cả MD5 lẫn SHA-1 đều đã bị chứng minh tồn tại tấn công đụng độ (collision) và đã bị loại khỏi tiêu chuẩn bảo mật hiện đại (thay bằng SHA-256 / SHA-3). Đi thi bám slide vẫn nhớ đúng MD5 = 128-bit (RFC 1321) và SHA-1 = 160-bit (FIPS PUB 180-1).',
          },
        ],
        diagrams: [
          {
            id: 'b5-digital-signature-hash',
            caption: 'Hình 5.4: Quy trình ký số trên giá trị băm H(m) & ví dụ đụng độ Checksum 16-bit (tr. 33–36)',
          },
        ],
        tables: [
          {
            title: 'Vì sao Internet Checksum 16-bit KHÔNG làm hàm băm mật mã được? (tr. 34)',
            headers: ['Thông điệp giấy nợ (ASCII)', 'Mã ASCII hex theo cột', 'Tổng Checksum 16-bit'],
            rows: [
              ['IOU1 / 00.9 / 9BOB ("Tôi nợ Bob 100.99")', '49 4F 55 31 / 30 30 2E 39 / 39 42 4F 42', 'B2 C1 D2 AC'],
              ['IOU9 / 00.1 / 9BOB ("Tôi nợ Bob 900.19")', '49 4F 55 39 / 30 30 2E 31 / 39 42 4F 42', 'B2 C1 D2 AC (y hệt!)'],
            ],
          },
          {
            title: 'So sánh 2 giải thuật hàm băm nêu trong slide (tr. 36)',
            headers: ['Giải thuật', 'Chuẩn / Tham chiếu (tr. 36)', 'Độ dài dấu tay (message digest)', 'Ghi chú trong slide'],
            rows: [
              ['MD5', 'RFC 1321', '128-bit', 'Tiến trình 4 bước; rất phổ biến, khó tạo m khớp chuỗi 128-bit bất kỳ'],
              ['SHA-1', 'NIST, FIPS PUB 180-1', '160-bit', 'Dài hơn MD5, cũng được dùng rộng rãi trong thực tế'],
            ],
          },
        ],
        example: {
          title: 'Giải thích nhanh ví dụ giấy nợ bị tráo trên Checksum 16-bit',
          content:
            'Dù Internet Checksum có độ dài cố định 16-bit và nhiều–một, Trudy chỉ cần tráo chữ số "1" (hex 31) và "9" (hex 39) cùng nằm ở cột cuối của hai dòng trên → tổng checksum theo cột vẫn giữ nguyên B2 C1 D2 AC dù số tiền nợ tăng vọt gấp 9 lần từ 100.99 lên 900.19!',
        },
        mentalModel: [
          'Mã hóa bí mật gửi Bob → khóa bằng K_B+ (người nhận). Ký số do Bob tạo → ký bằng K_B- (người gửi), kiểm tra bằng K_B+.',
          'Chữ ký số thực tế chỉ ký lên H(m) chứ không ký lên cả m dài — nhưng vẫn phải gửi kèm m vì H(m) một chiều không giải ngược được.',
          'Nhớ số bit: Internet Checksum = 16-bit • MD5 = 128-bit (RFC 1321) • SHA-1 = 160-bit (FIPS PUB 180-1).',
        ],
      },
      {
        id: 'b5-s5',
        title: '5.5 Trung gian được tin cậy: KDC & CA / Chứng chỉ số',
        slidePages: 'tr. 37–42',
        summary:
          'Để tháo gỡ hai nút thắt để lại từ mục 5.3 — ap4.0 vướng bài toán làm sao hai thực thể lạ chia sẻ khóa đối xứng chung K_A,B lần đầu, còn ap5.0 sụp đổ trước MITM vì không biết khóa công cộng lấy trên mạng đúng của Bob hay Trudy — bảo mật mạng sử dụng hai bên trung gian được tin cậy là KDC và CA.',
        blocks: [
          {
            title: '1. Trung tâm phân phối khóa KDC (Key Distribution Center)',
            badge: 'tr. 38–39',
            items: [
              {
                tone: 'sky',
                label: 'Vì sao gặp riêng KDC thay vì gặp trực tiếp từng cặp?',
                text: 'Nếu mạng công ty có 1.000 nhân viên, gặp trực tiếp từng đôi sẽ đòi hỏi giữ tới 1000×999/2 ≈ 500.000 khóa bí mật (mỗi khi tuyển thêm 1 người mới phải gặp lại cả 1.000 người cũ). Với KDC (thực tế như Kerberos / Active Directory), mỗi người chỉ đăng ký duy nhất 1 khóa với KDC (Alice giữ K_A-KDC, Bob giữ K_B-KDC) → toàn công ty chỉ cần đúng 1.000 khóa!',
              },
              {
                label: 'Sơ đồ trái tr. 39 (phổ biến nhất — kiểu Kerberos)',
                text: 'Giải thích vì sao cần Lượt 3 Alice chuyển hộ phong bì cho Bob:',
                subItems: [
                  'Lượt 1 (Alice → KDC): Alice gửi yêu cầu "(A, B)" xin khóa phiên để nói chuyện mật với Bob.',
                  'Lượt 2 (KDC → Alice): KDC tự sinh khóa phiên chung K_A,B, đóng thành 2 phong bì niêm phong riêng và CHỈ gửi trả cho một mình Alice (lúc này Bob hoàn toàn chưa có K_A,B!): gói K_A-KDC(K_A,B) chỉ Alice mở được; gói K_B-KDC(K_A,B) khóa bằng chìa riêng của Bob nên Alice không mở nổi, chỉ cầm như "tấm vé niêm phong" chuyển hộ.',
                  'Lượt 3 (Alice → Bob): Alice tự mở phong bì của mình lấy K_A,B, rồi chuyển tiếp [A, K_B-KDC(K_A,B)] sang cho Bob. Bob dùng chìa riêng K_B-KDC mở "tấm vé" ra để lấy đúng khóa phiên K_A,B.',
                  'Sau Lượt 3: Khi cả hai đều đã cầm K_A,B trong tay, lúc này hai bên mới dùng K_A,B(m) để mã hóa tin nhắn trao đổi trực tiếp. (Cách này vừa giảm tải cho KDC không phải tự kết nối tới Bob, vừa tránh trường hợp gói tin từ KDC đến Bob trước khi Alice kịp kết nối khiến Bob bị bất ngờ không hiểu khóa ở đâu ra — giao luôn "tấm vé niêm phong" cho Alice cầm để khi nào Alice thực sự gõ cửa Bob mới chìa vé ra).',
                ],
              },
              {
                tone: 'emerald',
                label: 'Sơ đồ phải tr. 39 (biến thể gửi thẳng)',
                text: 'KDC tự gửi thẳng phong bì K_A-KDC(K_A,B) cho Alice và phong bì K_B-KDC(K_A,B) cho Bob — khi đó không cần bước Alice chuyển hộ ở Lượt 3 nữa.',
              },
            ],
          },
          {
            title: '2. Tổ chức cấp chứng chỉ CA & Chứng chỉ số',
            badge: 'tr. 40–42',
            items: [
              {
                tone: 'sky',
                label: 'Nguồn gốc cặp khóa (K_B+, K_B-) — ai tạo ra?',
                text: 'KHÔNG phải nhà mạng (ISP) và cũng KHÔNG phải CA tạo giúp! Chính Bob (chủ sở hữu) tự tạo cặp khóa ngay trên máy tính/máy chủ của Bob (vd bằng OpenSSL). Bob giữ chặt khóa riêng K_B- tuyệt đối không gửi cho ai (kể cả CA hay nhà mạng — vì nếu nhà mạng hay CA tạo giúp rồi gửi cho Bob thì chính họ cũng biết mất khóa riêng K_B-, hết bí mật!), và chỉ đem khóa công cộng K_B+ (giống tự chụp ảnh thẻ chân dung) kèm bằng chứng nhận dạng đến CA (DigiCert, Let\'s Encrypt, VNPT-CA) xin cấp chứng chỉ số. Còn nhà mạng (ISP như Viettel, VNPT, FPT) chỉ làm nhiệm vụ kéo dây/truyền gói tin Internet, hoàn toàn không tham gia tạo hay cấp cặp khóa này.',
              },
              {
                label: 'Giai đoạn 1 — Đăng ký & cấp chứng chỉ (tr. 40)',
                text: 'Sau khi xác minh danh tính Bob, CA dùng khóa riêng K_CA- ký số đóng dấu gắn chặt danh tính Bob với K_B+ tạo thành Chứng chỉ số ("Đây chắc chắn là khóa công cộng của Bob").',
              },
              {
                tone: 'emerald',
                label: 'Giai đoạn 2 — Kiểm chứng chặn đứng MITM (tr. 41)',
                text: 'Khi Alice nhận chứng chỉ của Bob (từ Bob hoặc nơi khác), Alice dùng khóa công cộng K_CA+ (đã tin cậy sẵn trong trình duyệt/OS) mở chữ ký trên chứng chỉ để trích ra K_B+ thật. Trudy không có K_CA- nên không thể làm giả chứng chỉ cho khóa K_T+.',
              },
              {
                label: '5 thành phần nằm trong mỗi chứng chỉ số (tr. 42)',
                text: 'Cấu trúc bắt buộc của chứng chỉ:',
                subItems: [
                  'Số thứ tự (duy nhất — Serial Number).',
                  'Thông tin về người sở hữu chứng chỉ, bao gồm giải thuật và chính giá trị khóa (slide ghi chú "không hiển thị ra" — hiểu là trường kỹ thuật nhúng trong cấu trúc chứng chỉ).',
                  'Thông tin về người phát hành chứng chỉ (CA).',
                  'Ngày kiểm tra tính hợp lệ (thời hạn hiệu lực).',
                  'Chữ ký số bởi người phát hành chứng chỉ (CA ký bằng K_CA-).',
                ],
              },
            ],
          },
        ],
        diagrams: [
          {
            id: 'b5-kdc-vs-ca',
            caption: 'Hình 5.5: So sánh cơ chế KDC (cấp khóa phiên đối xứng) và CA (chứng thực khóa công cộng) (tr. 38–42)',
          },
        ],
        table: {
          headers: ['Tiêu chí', 'KDC (Key Distribution Center, tr. 38–39)', 'CA (Certification Authority, tr. 38, 40–42)'],
          rows: [
            ['Áp dụng cho nhánh mật mã', 'Khóa đối xứng (nâng cấp từ bài toán ap4.0)', 'Khóa công cộng (bịt lỗ hổng MITM của ap5.0)'],
            ['Vấn đề cần giải quyết', 'Làm sao 2 thực thể lạ cùng thiết lập 1 khóa bí mật chung K_A,B qua mạng?', 'Làm sao biết khóa công cộng lấy từ web/email/đĩa đúng của Bob chứ không phải của Trudy?'],
            ['Quan hệ tin cậy gốc', 'Mỗi người dùng đăng ký riêng 1 khóa đối xứng với KDC (K_A-KDC, K_B-KDC)', 'Mọi người tin sẵn khóa công cộng K_CA+ (tích hợp trong trình duyệt/OS)'],
            ['Sản phẩm cấp ra', 'Khóa phiên đối xứng tạm thời K_A,B (đóng gói riêng cho từng bên)', 'Chứng chỉ số (Certificate) gắn danh tính thực thể E với K_E+ (ký bằng K_CA-)'],
          ],
        },
        example: {
          title: 'Ví dụ thực tế — Ổ khóa HTTPS trên trình duyệt ngân hàng',
          content:
            'Khi bạn mở trang https:// ngân hàng, trình duyệt đã cài sẵn khóa công cộng K_CA+ của các CA uy tín thế giới (DigiCert, GlobalSign, Let\'s Encrypt...). Ngay khi nhận chứng chỉ từ máy chủ ngân hàng, trình duyệt kiểm tra chữ ký CA, hạn sử dụng và tên miền — khớp hết thì mới hiển thị biểu tượng an toàn.',
        },
        mentalModel: [
          'Thấy cấp khóa phiên đối xứng K_A,B và 2 phong bì niêm phong → KDC (giải bài toán N khóa thay vì N(N-1)/2).',
          'Thấy chứng chỉ số gắn danh tính với K_B+ để chặn MITM → CA (chủ thể tự tạo cặp khóa, CA chỉ ký xác nhận bằng K_CA-).',
        ],
      },
      {
        id: 'b5-s6',
        title: '5.6 Tường lửa (Firewall): Lọc gói tin, App Gateway, Kiểm soát & Điểm yếu',
        slidePages: 'tr. 43–51',
        summary:
          'Tường lửa (Firewall) là lớp cổng an ninh vòng ngoài cô lập mạng nội bộ của tổ chức với Internet công cộng, cho phép một số gói tin truyền qua và ngăn chặn các gói khác (tr. 44). Triển khai thực tế (tr. 45) thường dựng tường lửa 2 lớp bảo vệ vùng trung gian DMZ: Internet → Router → Hardware Firewall → [DMZ: Web / FTP / DNS Server] → ISA Firewall → [Mạng nội bộ: DC/GC, Exchange Front-end/Back-end & Máy trạm].',
        blocks: [
          {
            title: '3 lý do cốt lõi phải dùng Firewall',
            badge: 'tr. 46',
            ordered: true,
            items: [
              { label: 'Ngăn chặn tấn công DoS', text: 'Ví dụ SYN flooding — kẻ tấn công thiết lập nhiều kết nối TCP "ảo", không còn tài nguyên cho kết nối "thật".' },
              { label: 'Ngăn sửa đổi / truy cập trái phép dữ liệu nội bộ', text: 'Ví dụ kẻ tấn công thay thế trang chủ của cơ quan (slide nêu trang chủ CIA) bằng trang khác.' },
              { label: 'Chỉ cho phép truy cập hợp pháp', text: 'Chỉ chấp nhận kết nối từ tập hợp host/user được chứng thực vào bên trong mạng.' },
            ],
          },
          {
            title: 'Phân tích 2 ví dụ lọc gói tin (Packet Filtering)',
            badge: 'tr. 47–48',
            items: [
              { label: 'Ví dụ 1 (UDP & Telnet)', text: 'Chặn datagram đến/đi có trường IP protocol = 17 (UDP) và port nguồn hoặc đích = 23 (Telnet) nhằm chặn mọi dòng UDP và kết nối Telnet.' },
              { label: 'Ví dụ 2 (Chặn TCP ACK = 0)', text: 'Trong bắt tay 3 bước TCP, gói mở đầu kết nối mới (SYN) luôn có SYN = 1, ACK = 0; còn gói phản hồi SYN-ACK và gói dữ liệu sau đó đều có ACK = 1. Chặn ACK = 0 chiều đi vào ngăn bên ngoài chủ động mở kết nối vào trong nhưng máy bên trong vẫn kết nối ra ngoài bình thường.' },
            ],
          },
          {
            title: 'Cơ chế 3 bước của Application Gateway (ví dụ Telnet)',
            badge: 'tr. 49',
            ordered: true,
            items: [
              { text: 'Yêu cầu tất cả user nội bộ muốn Telnet đều phải đi qua gateway (không được nối thẳng ra Internet).' },
              { text: 'Với user đã được cấp phép, gateway thiết lập phiên Telnet thứ hai tới host đích và tiếp vận dữ liệu giữa 2 kết nối.' },
              { text: 'Router lọc chặn tất cả các kết nối Telnet không xuất phát từ gateway (tránh user đi đường vòng).' },
            ],
          },
          {
            title: '4 kỹ thuật kiểm soát truy cập & 4 điểm yếu của Firewall',
            badge: 'tr. 50–51',
            items: [
              {
                tone: 'sky',
                label: '4 kỹ thuật kiểm soát truy cập (tr. 50)',
                text: 'Phân quyền lưu lượng qua biên mạng:',
                subItems: [
                  'Kiểm soát dịch vụ: Đóng/mở cổng dịch vụ (vd mở web HTTP 80, HTTPS 443, đóng cổng còn lại).',
                  'Kiểm soát hướng: Phân biệt luồng nội bộ đi ra (outgoing) và ngoài đi vào (incoming).',
                  'Kiểm soát người dùng: Quy định user nào có quyền truy cập và user nào không.',
                  'Kiểm soát hành vi: Lọc thư rác, hạn chế truy cập tới một bộ phận thông tin trên máy chủ.',
                ],
              },
              {
                tone: 'rose',
                label: '4 điểm yếu (giới hạn) của Firewall (tr. 51)',
                text: 'Tường lửa không phải "viên đạn bạc":',
                subItems: [
                  'Không chống được tấn công không đi qua tường lửa (Social Engineering, xâm nhập trực tiếp mạng nội bộ).',
                  'Không chống được tấn công hướng dữ liệu hoặc khai thác lỗ hổng bảo mật phần mềm.',
                  'Không chống được hiểm họa từ bên trong (người dùng trong mạng nội bộ).',
                  'Không ngăn được việc vận chuyển chương trình/file bị nhiễm virus hoặc mã độc (thường ở dạng nén hoặc mã hóa).',
                ],
              },
            ],
          },
        ],
        twoLayerNotes: [
          {
            title: 'Logic "VÀ" vs "HOẶC" ở Ví dụ 1 lọc gói tin (tr. 48)',
            slideSays: 'Viết: "chặn các datagram đến và đi với trường giao thức IP = 17 và port nguồn hoặc đích = 23".',
            standardTruth: 'Về mặt logic bộ lọc, đây phải là 2 luật riêng (điều kiện HOẶC): chặn mọi gói UDP (protocol = 17) HOẶC chặn mọi gói port = 23 — vì Telnet chạy trên TCP (protocol = 6), không chạy trên UDP.',
          },
          {
            title: 'Chiều áp dụng luật TCP ACK = 0 ở Ví dụ 2 (tr. 48)',
            slideSays: 'Viết gọn: "chặn các đoạn Block TCP với ACK=0".',
            standardTruth: 'Phải áp dụng theo chiều đi vào (incoming) mới đúng kết quả "ngăn bên ngoài mở kết nối vào trong nhưng vẫn cho bên trong kết nối ra ngoài".',
          },
        ],
        diagrams: [
          {
            id: 'b5-firewall-types-dmz',
            caption: 'Hình 5.6: Kiến trúc tường lửa 2 lớp vùng DMZ (tr. 45) & đối chiếu 2 kiểu Firewall (tr. 47–49)',
          },
        ],
        table: {
          headers: ['Tiêu chí', 'Lọc gói tin (Packet Filtering, tr. 47–48)', 'Tường lửa mức ứng dụng (App Gateway, tr. 49)'],
          rows: [
            ['Vị trí & bản chất', 'Router firewall lọc từng gói tin một độc lập (chuyển tiếp hoặc bỏ)', 'Máy chủ trung gian (proxy/gateway) đứng chặn giữa luồng kết nối'],
            ['Tầng dữ liệu kiểm tra', 'Chỉ soi trường header: IP nguồn/đích, port TCP/UDP, kiểu ICMP, các bit TCP SYN & ACK', 'Soi cả dữ liệu bên trong tầng ứng dụng lẫn các trường IP/TCP/UDP'],
            ['Ví dụ minh họa', 'Chặn UDP/Telnet hoặc chặn gói TCP ACK = 0 chiều vào', 'Chỉ cho phép một số user nội bộ được chọn Telnet ra ngoài'],
          ],
        },
        mentalModel: [
          'Nhớ TCP 3-way handshake: Gói mở đầu SYN có ACK = 0; gói phản hồi SYN-ACK có ACK = 1. Chặn ACK = 0 chiều vào = cấm ngoài mở vào, vẫn cho trong mở ra.',
          'Gặp câu hỏi "Firewall có chặn được Social Engineering / nhân viên nội bộ / file mã độc nén hoặc mã hóa / lỗ hổng phần mềm không?" → Luôn chọn KHÔNG.',
        ],
      },
      {
        id: 'b5-s7',
        title: '5.7 Hệ thống Phát hiện & Ngăn chặn xâm nhập (IDS / IPS)',
        slidePages: 'tr. 52–54',
        summary:
          'Vì tường lửa chỉ lọc lưu lượng theo chính sách cổng/IP/ứng dụng ở biên và có 4 giới hạn lớn, mạng cần thêm lớp giám sát chiều sâu gồm IDS (phát hiện, cảnh báo thụ động) và IPS (chủ động ngăn chặn ngay khi phát hiện) (tr. 52).',
        blocks: [
          {
            title: 'Khái niệm & 4 nhiệm vụ cốt lõi của IDS / IPS',
            badge: 'tr. 52–53',
            items: [
              { tone: 'sky', label: 'IDS (Intrusion Detection System)', text: 'Hệ thống phát hiện tấn công, xâm nhập.' },
              { tone: 'emerald', label: 'IPS (Intrusion Prevention System)', text: 'Hệ thống ngăn chặn tấn công, xâm nhập.' },
              {
                label: '4 nhiệm vụ cốt lõi (tr. 53)',
                text: 'Chuỗi phản ứng giám sát – ghi nhận – ngăn chặn – cảnh báo:',
                subItems: [
                  'Giám sát lưu lượng mạng hoặc các hành vi trên hệ thống để nhận dạng dấu hiệu tấn công, xâm nhập.',
                  'Ghi logs các hành vi phát hiện được cho phân tích bổ sung sau này.',
                  'Ngăn chặn hoặc dừng các hành vi tấn công, xâm nhập (trọng tâm của IPS).',
                  'Gửi thông báo cho người quản trị về các hành vi đã phát hiện.',
                ],
              },
            ],
          },
        ],
        diagrams: [
          {
            id: 'b5-ids-ips-taxonomy',
            caption: 'Hình 5.7: 4 nhiệm vụ cốt lõi & 2 trục phân loại độc lập của IDS/IPS (tr. 52–54)',
          },
        ],
        tables: [
          {
            title: 'Trục 1 — Phân loại theo nguồn dữ liệu (tr. 54)',
            headers: ['Loại', 'Phạm vi giám sát', 'Ví dụ ứng dụng'],
            rows: [
              ['NIDS (Network-based IDS)', 'Giám sát lưu lượng đi qua đường mạng', 'Bắt gói tin trên switch/cổng biên phát hiện quét cổng, DDoS, payload tấn công'],
              ['HIDS (Host-based IDS)', 'Giám sát hành vi, file log, tệp hệ thống trên từng host/máy chủ', 'Phát hiện kẻ nội bộ leo thang đặc quyền hoặc sửa đổi file cấu hình'],
            ],
          },
          {
            title: 'Trục 2 — Phân loại theo phương pháp phân tích (tr. 54)',
            headers: ['Loại', 'Cơ chế nhận diện', 'Điểm mạnh / Hạn chế thực tế'],
            rows: [
              ['Dựa trên chữ ký / lạm dụng (Signature-based / Misuse)', 'So khớp lưu lượng/hành vi với CSDL mẫu tấn công đã biết', 'Chính xác cao với tấn công cũ đã có mẫu; khó phát hiện tấn công mới (zero-day)'],
              ['Dựa trên bất thường (Anomaly detection)', 'So sánh với ngưỡng hành vi bình thường (baseline)', 'Có khả năng phát hiện tấn công mới chưa biết; dễ sinh cảnh báo giả (false positive)'],
            ],
          },
        ],
        mentalModel: [
          'Firewall lọc theo chính sách cổng/IP/ứng dụng ở biên; IDS/IPS giám sát dấu hiệu xâm nhập sâu (cả mạng NIDS lẫn host HIDS), ghi log, cảnh báo và chặn (IPS).',
          'Đừng gộp 4 loại vào cùng 1 tiêu chí: NIDS/HIDS xét theo NGUỒN DỮ LIỆU; Signature/Anomaly xét theo PHƯƠNG PHÁP PHÂN TÍCH.',
        ],
      },
      {
        id: 'b5-s8',
        title: '5.8 Bảo mật Lớp Ứng dụng (E-mail / PGP) & Lớp Vận chuyển (SSL / TLS)',
        slidePages: 'tr. 55–62',
        summary:
          'Phần cuối của chương ghép toàn bộ các nguyên lý mã hóa, hàm băm, chữ ký số và CA để triển khai bảo mật thực tế trên 4 lớp mạng (tr. 55). Tại lớp Ứng dụng và Vận chuyển là Bảo mật E-mail / PGP và SSL / TLS.',
        blocks: [
          {
            title: '1. Bảo mật E-mail — 3 kịch bản tăng tiến & Chuẩn PGP',
            badge: 'tr. 56–60',
            items: [
              {
                label: 'Kịch bản A — Chỉ cần Bí mật (tr. 56–57, mật mã lai)',
                text: 'Vì mã hóa khóa công cộng trực tiếp lên email dài rất chậm:',
                subItems: [
                  'Alice sinh ngẫu nhiên khóa đối xứng tạm K_S, mã hóa nhanh nội dung thành K_S(m).',
                  'Alice bọc kín K_S bằng khóa công cộng K_B+ thành K_B+(K_S) rồi gửi cả hai cho Bob.',
                  'Bob dùng khóa riêng K_B- mở lấy K_S, sau đó dùng K_S giải mã K_S(m) để đọc nguyên vẹn email m.',
                ],
              },
              {
                label: 'Kịch bản B — Chỉ Toàn vẹn & Chứng thực người gửi (tr. 58)',
                text: 'Không sợ bị đọc nội dung, chỉ sợ mạo danh hoặc sửa chữ:',
                subItems: [
                  'Alice băm m ra H(m), ký bằng khóa riêng K_A- tạo chữ ký K_A-(H(m)), gửi cả bản rõ m lẫn chữ ký.',
                  'Bob tự băm m nhận được và dùng khóa công cộng K_A+ mở chữ ký rồi so sánh (compare).',
                ],
              },
              {
                tone: 'emerald',
                label: 'Kịch bản C — Đủ Bí mật + Toàn vẹn + Chứng thực (tr. 59)',
                text: 'Điểm rất hay ra thi — Alice dùng ĐÚNG 3 KHÓA (K_A-, K_S, K_B+):',
                subItems: [
                  'Ký số H(m) bằng khóa riêng của Alice (K_A-) tạo chữ ký K_A-(H(m)).',
                  'Gộp bản gốc m và chữ ký, mã hóa trọn bằng khóa đối xứng mới sinh K_S thành K_S(m, K_A-(H(m))).',
                  'Bọc kín K_S bằng khóa công cộng của Bob (K_B+) thành K_B+(K_S). Bob giải mã ngược lại bằng K_B- → K_S → K_A+.',
                ],
              },
              {
                tone: 'sky',
                label: 'Chuẩn thực tế PGP — Pretty Good Privacy (tr. 60)',
                text: 'Do Phil Zimmerman phát minh (chuẩn quốc tế: Phil Zimmermann), là lược đồ mã hóa email Internet chuẩn trên thực tế. Kết hợp khóa đối xứng, khóa công cộng, hàm băm (vd mẫu Hash: SHA1, Version: PGP 5.0) và chữ ký số để hỗ trợ toàn vẹn (slide ghi "đồng nhất"), chứng thực người gửi và bí mật.',
              },
            ],
          },
          {
            title: '2. SSL / TLS — Bảo mật Lớp Vận chuyển trên TCP',
            badge: 'tr. 61–62',
            intro:
              'Bảo vệ bất kỳ ứng dụng nào dựa trên nền TCP — gồm cả trình duyệt Web thương mại điện tử lẫn ứng dụng không phải Web như IMAP. 3 dịch vụ: chứng thực server (bắt buộc), mã hóa dữ liệu TCP socket, và chứng thực client (tùy chọn bằng chứng chỉ client).',
            ordered: true,
            items: [
              { label: 'Chứng thực server qua CA (tr. 61)', text: 'Trình duyệt vốn chứa khóa công cộng K_CA+ của các CA tin cậy, yêu cầu chứng chỉ từ server rồi trích ra khóa công cộng thật K_server+.' },
              { label: 'Thỏa thuận khóa phiên đối xứng (tr. 62)', text: 'Trình duyệt tự sinh khóa phiên đối xứng, mã hóa bằng K_server+ gửi lên; server dùng khóa riêng K_server- giải mã lấy lại đúng khóa phiên.' },
              { label: 'Mã hóa phiên làm việc', text: 'Toàn bộ dữ liệu client hoặc server đẩy vào TCP socket đều được mã hóa bằng khóa phiên đối xứng chung.' },
            ],
          },
        ],
        twoLayerNotes: [
          {
            title: 'SSL vs TLS hiện đại (tr. 62)',
            slideSays: 'Trình bày SSL là cơ sở của chuẩn IETF Transport Layer Security (TLS) với cách gửi khóa phiên mã hóa trực tiếp bằng khóa công cộng server.',
            standardTruth: 'Hiện nay các bản SSL (1.0/2.0/3.0) đã bị khai tử vì lỗi bảo mật; thực tế triển khai TLS 1.2/1.3 (riêng TLS 1.3 bỏ gửi khóa phiên RSA trực tiếp, chuyển sang ECDHE để đạt Forward Secrecy). Khi thi bám slide nhớ đúng SSL chạy trên TCP, dùng được cho IMAP, và chứng thực client là tùy chọn.',
          },
        ],
        diagrams: [
          {
            id: 'b5-pgp-ssl-flow',
            caption: 'Hình 5.8: Cơ chế 3 khóa trong E-mail/PGP & 3 bước bắt tay SSL/TLS trên TCP (tr. 56–62)',
          },
        ],
        tables: [
          {
            title: 'Tổng quan triển khai bảo mật trên 4 lớp mạng (tr. 55–73)',
            headers: ['Lớp mạng', 'Giao thức / Giải pháp', 'Mục tiêu chính'],
            rows: [
              ['Ứng dụng (Application)', 'Bảo mật E-mail / PGP (tr. 56–60)', 'Bí mật, toàn vẹn, chứng thực người gửi cho thư điện tử'],
              ['Vận chuyển (Transport)', 'SSL / TLS (tr. 61–62)', 'Bảo mật kết nối dựa trên TCP (Web HTTPS, IMAP...)'],
              ['Mạng (Network)', 'IPsec: AH & ESP (tr. 63–65)', 'Bảo vệ gói tin IP (tự động phủ TCP, UDP, ICMP, SNMP)'],
              ['Liên kết (Link — Wi-Fi)', 'IEEE 802.11: WEP → 802.11i & EAP (tr. 66–73)', 'Mã hóa & chứng thực chặng sóng Wi-Fi giữa thiết bị và AP'],
            ],
          },
          {
            title: 'So sánh 3 kịch bản bảo mật E-mail (tr. 56–59)',
            headers: ['Mục tiêu E-mail', 'Số & tên khóa Alice sử dụng', 'Gói dữ liệu gửi cho Bob'],
            rows: [
              ['Chỉ cần Bí mật', '2 khóa: K_S và K_B+', 'K_S(m) và K_B+(K_S)'],
              ['Chỉ Toàn vẹn & Chứng thực', '1 khóa: K_A-', 'Bản rõ m và chữ ký K_A-(H(m))'],
              ['Đủ Bí mật + Toàn vẹn + Chứng thực', '3 khóa: K_A-, K_S, K_B+', 'K_S(m + K_A-(H(m))) và K_B+(K_S)'],
            ],
          },
        ],
        mentalModel: [
          'Nhớ 3 khóa của Alice ở kịch bản email toàn diện: K_A- (ký), K_S (mã hóa thông điệp + chữ ký), K_B+ (bọc khóa K_S) — tuyệt đối không dùng K_B- hay K_A+.',
          'SSL chạy trên TCP (không phải UDP), dùng được cho cả IMAP (không chỉ Web), và chứng thực client là TÙY CHỌN.',
        ],
      },
      {
        id: 'b5-s9',
        title: '5.9 Bảo mật Lớp Mạng: IPsec (SA, AH & ESP)',
        slidePages: 'tr. 63–65',
        summary:
          'Thay vì cấu hình bảo mật riêng cho từng ứng dụng (email dùng PGP, web dùng SSL...), IPsec đặt bảo mật thẳng xuống lớp Mạng (IP datagram) (tr. 63): host gửi mã hóa/chứng thực toàn bộ phần tải bên trong gói IP, tự động che chở cho TCP, UDP, ICMP và SNMP, đồng thời cho phép host đích chứng thực đúng địa chỉ IP nguồn.',
        blocks: [
          {
            title: 'Liên kết bảo mật SA (Security Association)',
            badge: 'tr. 63',
            items: [
              {
                tone: 'sky',
                label: 'Tính đơn hướng',
                text: 'Hai đầu nguồn–đích bắt tay tạo kênh logic lớp mạng gọi là SA. Mỗi SA chỉ đi theo 1 CHIỀU duy nhất (muốn bảo mật 2 chiều đi và về phải dựng 2 SA ngược nhau).',
              },
              {
                label: '3 thông số định danh duy nhất một SA (theo slide)',
                text: 'Bộ ba nhận diện kênh SA:',
                subItems: [
                  'Giao thức bảo mật (AH hoặc ESP).',
                  'Địa chỉ IP nguồn (xem thêm Lưu ý 2 tầng bên dưới về RFC 4301).',
                  'ID của kết nối 32-bit (thực tế gọi là SPI — Security Parameters Index).',
                ],
              },
            ],
          },
          {
            title: 'Cấu trúc chi tiết AH (Protocol = 51) & ESP (Protocol = 50)',
            badge: 'tr. 64–65',
            items: [
              {
                tone: 'amber',
                label: 'Giao thức AH — Authentication Header (Protocol = 51)',
                text: 'AH header chèn giữa IP header và dữ liệu (TCP/UDP/ICMP); router trung gian vẫn xử lý bình thường. Chứa 3 phần: nhận dạng kết nối, dữ liệu chứng thực (ký trên IP datagram gốc), và trường header kế tiếp (xác định kiểu dữ liệu). Không mã hóa bí mật.',
              },
              {
                tone: 'emerald',
                label: 'Giao thức ESP — Encapsulation Security Payload (Protocol = 50)',
                text: 'Cấu trúc [IP header | ESP header | TCP/UDP segment | ESP trailer | ESP authent.]. Trường header kế tiếp nằm trong ESP trailer. Phạm vi mã hóa gồm TCP/UDP segment + ESP trailer; phạm vi chứng thực gồm ESP header + TCP/UDP segment + ESP trailer.',
              },
            ],
          },
        ],
        twoLayerNotes: [
          {
            title: 'Định danh SA dùng IP nguồn hay IP đích (tr. 63)',
            slideSays: 'Liệt kê 3 thông số là: giao thức AH/ESP, địa chỉ IP nguồn, ID kết nối 32-bit.',
            standardTruth: 'Theo chuẩn quốc tế RFC 4301, bộ ba định danh SA ở đầu nhận là (SPI 32-bit, địa chỉ IP ĐÍCH, giao thức bảo mật AH/ESP). Đi thi bám slide vẫn chú ý nhãn "địa chỉ IP nguồn".',
          },
          {
            title: 'Lỗi dịch "không tin cậy" ở giao thức AH (tr. 64)',
            slideSays: 'Ghi: "hỗ trợ chứng thực nguồn, toàn vẹn dữ liệu, không tin cậy".',
            standardTruth: 'Lỗi dịch nhầm từ tiếng Anh "no confidentiality" → nghĩa đúng là KHÔNG có tính bí mật (không mã hóa dữ liệu), chứ không phải "không đáng tin cậy" — AH vẫn đảm bảo toàn vẹn và chứng thực nguồn rất chặt chẽ.',
          },
        ],
        diagrams: [
          {
            id: 'b5-ipsec-ah-esp',
            caption: 'Hình 5.9: Cấu trúc gói tin AH (Protocol = 51) & ESP (Protocol = 50) với phạm vi bảo vệ (tr. 63–65)',
          },
        ],
        table: {
          headers: ['Tiêu chí', 'AH (Authentication Header, tr. 64)', 'ESP (Encapsulation Security Payload, tr. 65)'],
          rows: [
            ['Số hiệu giao thức (Protocol)', '51', '50'],
            ['Chứng thực nguồn / host', 'Có', 'Có'],
            ['Toàn vẹn dữ liệu', 'Có', 'Có'],
            ['Tính bí mật (Mã hóa dữ liệu)', 'Không', 'Có'],
            ['Cấu trúc gói tin', '[IP header | AH header | Dữ liệu (TCP/UDP/ICMP)]', '[IP header | ESP header | TCP/UDP segment | ESP trailer | ESP authent.]'],
            ['Phạm vi mã hóa', 'Không mã hóa', 'TCP/UDP segment + ESP trailer (next header nằm trong trailer)'],
            ['Phạm vi chứng thực', 'Dựa trên IP datagram gốc (lưu trong AH header)', 'ESP header + TCP/UDP segment + ESP trailer (đặt ở ESP authent.)'],
          ],
        },
        mentalModel: [
          'Nhớ cặp số: AH = 51 (chỉ chứng thực + toàn vẹn, KHÔNG mã hóa); ESP = 50 (đủ cả mã hóa + chứng thực + toàn vẹn).',
          'Trong ESP: ESP header có được CHỨNG THỰC nhưng KHÔNG được MÃ HÓA; trường ESP authent. nằm ngoài cả hai vùng tự bao trùm.',
        ],
      },
      {
        id: 'b5-s10',
        title: '5.10 Bảo mật Lớp Liên kết không dây (IEEE 802.11): WEP → 802.11i & EAP',
        slidePages: 'tr. 66–73',
        summary:
          'Khảo sát trong slide nêu 85% mạng Wi-Fi sử dụng mà không có mã hóa hay chứng thực, cực kỳ dễ bị phát hiện, nghe lén và tấn công qua sóng vô tuyến (tr. 66). Nỗ lực bảo mật đầu tiên là WEP (Wired Equivalent Privacy) nhưng bộc lộ thiếu sót nghiêm trọng và đã bị thay thế bằng chuẩn IEEE 802.11i.',
        blocks: [
          {
            title: '1. WEP — Chứng thực (ap4.0) & Cơ chế mã hóa từng frame',
            badge: 'tr. 67–69',
            items: [
              {
                label: 'Chứng thực kiểu ap4.0 (tr. 67)',
                text: 'AP gửi thử thách 128-bit → host mã hóa bằng khóa đối xứng chia sẻ → AP giải mã xác thực. Nhược điểm lớn: không có cơ chế phân phối khóa, chỉ cần biết khóa chia sẻ là qua mặt được.',
              },
              {
                tone: 'sky',
                label: 'Tại sao WEP phải đẻ ra thêm IV 24-bit?',
                text: 'Bối cảnh quán cà phê: Laptop của Alice kết nối cục phát Wi-Fi quán cà phê (AP) bằng mật khẩu đối xứng cố định K_S (40-bit), còn Trudy ngồi bàn bên cạnh bắt toàn bộ sóng Wi-Fi. Nếu gói nào cũng chỉ dùng K_S (40-bit) để sinh cùng 1 dãy số trộn thì rất dễ đoán. Do đó với mỗi frame, máy gắn thêm "hạt giống" IV dài 24-bit ghép thành khóa 64-bit (40 + 24 = 64) đưa vào bộ sinh chuỗi khóa k_1^IV, k_2^IV, ... rồi trộn phép XOR từng byte dữ liệu + 4 byte mã CRC.',
              },
              {
                tone: 'amber',
                label: 'Tại sao bắt buộc gửi IV dạng rõ (không mã hóa)?',
                text: 'Nếu giấu mất IV thì cục Wi-Fi (AP) bên nhận không biết Alice vừa chọn hạt giống nào để sinh đúng dòng khóa đó mà giải mã ngược lại! Khung truyền luôn có dạng [802.11 header | IV rõ | Dữ liệu + CRC đã mã hóa].',
              },
              {
                label: '3 công thức tự đảo ngược của phép XOR',
                text: '2 bit giống nhau ra 0, khác nhau ra 1 — cứ biết 2 trong 3 số là tính ra ngay số thứ 3:',
                subItems: [
                  'Mã hóa (Alice): c_i = d_i ⊕ k_i^IV (bản mã = bản rõ XOR khóa).',
                  'Giải mã (AP): d_i = c_i ⊕ k_i^IV (bản rõ = bản mã XOR khóa).',
                  'Lộ khóa (Trudy): k_i^IV = c_i ⊕ d_i (khóa = bản mã XOR bản rõ).',
                ],
              },
            ],
          },
          {
            title: '2. WEP — 3 mắt xích khiến Trudy bẻ khóa mà không cần biết K_S',
            badge: 'tr. 70',
            ordered: true,
            items: [
              {
                tone: 'rose',
                label: '1. IV chỉ 24-bit nên chắc chắn phải dùng lại',
                text: '24-bit chỉ tạo ~16,7 triệu giá trị; truyền nhiều nghìn gói/giây sẽ nhanh chóng cạn kho và lặp lại IV cũ (vd IV = 777). Vì K_S không đổi, trùng IV sẽ phun ra y hệt dãy khóa cũ!',
              },
              {
                tone: 'rose',
                label: '2. IV ghi rõ ngoài vỏ nên nhìn thấy ngay lúc trùng',
                text: 'Trudy ngồi bắt sóng chỉ việc ghi sổ theo dõi khi nào thấy hai gói tin mang cùng một giá trị IV.',
              },
              {
                tone: 'rose',
                label: '3. Biết 1 bản rõ mẫu là moi được dòng khóa cho gói sau',
                text: 'Chỉ cần biết trước 1 đoạn d_i (phần header cố định của gói tin mạng ARP/IP hoặc Trudy tự gửi 1 email/gói tin mồi biết trước nội dung vào máy Alice để máy Alice phát qua sóng Wi-Fi) và bắt bản mã c_i → tính ngay k_i^IV = c_i ⊕ d_i rồi giải mã sạch mọi frame bí mật tiếp theo lặp đúng IV đó!',
              },
            ],
          },
          {
            title: '3. IEEE 802.11i — 4 giai đoạn (MK → PMK → TK) & Giao thức EAP',
            badge: 'tr. 71–73',
            items: [
              {
                tone: 'emerald',
                label: '4 giai đoạn hoạt động của 802.11i (tr. 72)',
                text: 'Tách riêng Authentication Server (AS) khỏi Access Point (AP):',
                subItems: [
                  'Discovery: Thiết bị đầu cuối STA (client station) và AP khám phá khả năng bảo mật hai bên hỗ trợ.',
                  'Tạo MK: STA và máy chủ chứng thực AS chứng thực lẫn nhau, cùng tạo Master Key (MK); lúc này AP chỉ làm trung chuyển ("pass through").',
                  'Suy ra PMK: Cả STA và AS cùng suy ra Pairwise Master Key (PMK); sau đó AS gửi PMK xuống cho AP.',
                  'Suy ra TK: STA và AP dùng chung PMK để suy ra Temporal Key (TK) dùng mã hóa và bảo vệ toàn vẹn thông điệp thực tế trên sóng Wi-Fi.',
                ],
              },
              {
                tone: 'sky',
                label: 'EAP (Extensible Authentication Protocol — tr. 73)',
                text: 'Được gửi qua 2 chặng riêng biệt:',
                subItems: [
                  'Chặng 1 (Mobile / STA ↔ AP): Dùng EAP over LAN (EAPoL) chạy trên nền không dây IEEE 802.11.',
                  'Chặng 2 (AP ↔ Authentication Server AS): Dùng RADIUS chạy trên UDP/IP qua mạng có dây (không phải TCP).',
                ],
              },
            ],
          },
        ],
        diagrams: [
          {
            id: 'b5-wifi-wep-80211i',
            caption: 'Hình 5.10: Lỗ hổng lặp IV/XOR của WEP, 4 giai đoạn 802.11i & 2 chặng EAP (tr. 68–73)',
          },
        ],
        table: {
          headers: ['Tiêu chí', 'WEP (tr. 67–70)', 'IEEE 802.11i (tr. 71–73)'],
          rows: [
            ['Chất lượng mã hóa', 'Khóa cố định 40-bit + IV 24-bit = 64-bit (XOR dòng khóa, dễ lặp IV)', 'Nhiều dạng mã hóa mạnh và chắc chắn hơn'],
            ['Phân phối khóa', 'Không có', 'Hỗ trợ phân phối khóa động (MK → PMK → TK)'],
            ['Kiến trúc chứng thực', 'Chứng thực trực tiếp trên AP (kiểu ap4.0, chỉ cần biết khóa chung)', 'Tách riêng Authentication Server (AS) khỏi AP (dùng EAP)'],
          ],
        },
        example: {
          title: 'Ví dụ XOR 4-bit minh họa cách Trudy bẻ khóa WEP mà không cần biết K_S',
          content: [
            'Gói 1: Alice muốn gửi dữ liệu gốc d = 1010, máy chọn IV = 777; bộ sinh khóa từ (K_S + IV=777) phun ra dòng khóa k = 1100. Alice tính c = 1010 ⊕ 1100 = 0110 rồi phát sóng [Header 802.11 | IV = 777 (rõ) | c = 0110].',
            'Lộ dòng khóa: Giả sử Trudy biết trước d = 1010 (phần header cố định của gói tin mạng ARP/IP hoặc Trudy tự gửi 1 email/gói tin mồi biết trước nội dung vào máy Alice để máy Alice phát qua sóng Wi-Fi) và nghe được c = 0110. Trudy áp công thức đảo ngược: k = c ⊕ d = 0110 ⊕ 1010 = 1100 — nắm trọn dòng khóa của IV = 777 mà không cần dò mật khẩu 40-bit K_S!',
            'Gói 2 (tin nhắn bí mật): Vô tình dùng lại IV = 777 và phát ra c_mới = 0011. Trudy thấy trùng IV = 777 liền lấy đúng dòng khóa k = 1100 XOR vào: 0011 ⊕ 1100 = 1111 → đọc sạch nội dung bí mật của Alice!',
          ],
        },
        mentalModel: [
          'Độ dài WEP: K_S = 40-bit + IV = 24-bit (gửi DẠNG RÕ) → 64-bit.',
          'Thứ tự khóa 802.11i: MK (STA ↔ AS) → PMK (AS chuyển AP) → TK (STA ↔ AP mã hóa thực tế).',
          '2 chặng EAP: STA ↔ AP = EAPoL / 802.11 • AP ↔ AS = RADIUS / UDP/IP (không phải TCP).',
        ],
      },
    ],
    examTraps: [
      {
        trap: 'Tưởng ap3.1 đã mã hóa mật khẩu là chống được tấn công phát lại (Replay Attack)',
        howToThink: 'Trudy không cần giải mã mật khẩu — chỉ cần ghi nhớ và phát lại nguyên vẹn chuỗi mã hóa cố định đó vẫn đăng nhập được.',
        slidePage: 'tr. 23–24',
      },
      {
        trap: 'Đánh đồng vai trò số ngẫu nhiên R (nonce) với CA và tưởng ap5.0 chống được MITM',
        howToThink: 'Nonce R chỉ chứng minh đối tác đang "sống" và chống Replay Attack; muốn chống MITM đánh tráo khóa công cộng bắt buộc phải có CA.',
        slidePage: 'tr. 25–28',
      },
      {
        trap: 'Nhầm kích thước khối và độ dài khóa giữa DES và AES',
        howToThink: 'DES: khối 64-bit, khóa 56-bit (NIST 1993). AES: khối cố định 128-bit, khóa 128/192/256-bit (NIST 11/2001).',
        slidePage: 'tr. 12–13',
      },
      {
        trap: 'Đảo ngược cặp khóa của Alice/Bob khi mã hóa bí mật vs ký số / ap5.0',
        howToThink: 'Gửi mật cho Bob = K_B+ (công cộng người nhận); ký số hoặc chứng thực bởi Alice = K_A- (riêng người gửi).',
        slidePage: 'tr. 15, 26, 31',
      },
      {
        trap: 'Dính thuật ngữ dịch lệch: "tấn công ngược lại", "kẻ tấn công ẩn", "phân loại thông điệp", "không tin cậy"',
        howToThink: '"Tấn công ngược lại" = Replay; "kẻ tấn công ẩn" = MITM; "phân loại thông điệp" = message digest (băm); AH "không tin cậy" = no confidentiality (không mã hóa).',
        slidePage: 'tr. 22, 27, 33, 64',
      },
      {
        trap: 'Nghĩ Internet Checksum 16-bit dùng được làm hàm băm mật mã',
        howToThink: 'Dù cố định 16-bit và nhiều–một, rất dễ tạo 2 thông điệp khác trùng mã (IOU100.99BOB vs IOU900.19BOB cùng B2 C1 D2 AC).',
        slidePage: 'tr. 34',
      },
      {
        trap: 'Nhầm độ dài MD5 và SHA-1 hoặc nghĩ chữ ký số thay thế luôn việc gửi bản rõ m',
        howToThink: 'MD5 = 128-bit (RFC 1321); SHA-1 = 160-bit (FIPS PUB 180-1). Vì H(m) một chiều không giải ngược được, Bob vẫn phải gửi kèm m.',
        slidePage: 'tr. 35–36',
      },
      {
        trap: 'Tưởng CA hoặc nhà mạng tạo giúp cặp khóa và tưởng Bob ký tên lên chứng chỉ số của mình',
        howToThink: 'Bob tự tạo (K_B+, K_B-), giữ chặt K_B- tại máy mình; chữ ký trên chứng chỉ là của CA ký bằng K_CA-.',
        slidePage: 'tr. 40–42',
      },
      {
        trap: 'Tin Firewall chặn được Social Engineering, mối đe dọa nội bộ, lỗ hổng phần mềm hoặc mã độc nén/mã hóa',
        howToThink: 'Cả 4 trường hợp này đều nằm trong 4 điểm yếu kinh điển mà Firewall KHÔNG tự chống được.',
        slidePage: 'tr. 51',
      },
      {
        trap: 'Hiểu ngược quy tắc lọc gói TCP ACK = 0 và ghép AND giữa IP = 17 với port = 23',
        howToThink: 'ACK = 0 là gói SYN mở kết nối mới (chặn chiều vào = cấm ngoài vào, vẫn cho trong ra). UDP (17) và Telnet port 23 (TCP 6) phải chặn bằng điều kiện HOẶC.',
        slidePage: 'tr. 48',
      },
      {
        trap: 'Gộp 4 khái niệm NIDS, HIDS, Signature, Anomaly thành cùng 1 tiêu chí phân loại',
        howToThink: 'NIDS/HIDS phân theo nguồn dữ liệu; Signature/Anomaly phân theo phương pháp phân tích dữ liệu.',
        slidePage: 'tr. 54',
      },
      {
        trap: 'Chọn sai 3 khóa trong email bảo mật toàn diện hoặc tưởng SSL chỉ chạy cho Web / bắt buộc chứng thực client',
        howToThink: '3 khóa Alice dùng = K_A-, K_S, K_B+. SSL chạy trên TCP cho cả ứng dụng không phải Web (IMAP); chứng thực client là tùy chọn.',
        slidePage: 'tr. 59–62',
      },
      {
        trap: 'Nhầm số hiệu AH (51) vs ESP (50), phạm vi mã hóa ESP và chiều của SA trong IPsec',
        howToThink: 'AH = 51 (không mã hóa); ESP = 50 (ESP header chỉ chứng thực, không mã hóa; mã hóa gồm TCP/UDP + ESP trailer). SA chỉ 1 chiều duy nhất.',
        slidePage: 'tr. 63–65',
      },
      {
        trap: 'Nghĩ IV 24-bit trong WEP được mã hóa kín hoặc đảo ngược EAPoL với RADIUS/UDP',
        howToThink: 'IV 24-bit gửi dạng rõ nên dễ thấy lúc lặp để XOR lộ dòng khóa. EAP: STA↔AP = EAPoL/802.11; AP↔AS = RADIUS/UDP-IP. Khóa 802.11i: MK → PMK → TK.',
        slidePage: 'tr. 68–73',
      },
    ],
  },
  {
    id: 'slide-6',
    order: 6,
    shortTitle: 'Bài 4',
    title: 'Các hệ mật mã',
    pdfFile: 'bai_4_cac_he_mat_ma.pdf',
    pageCount: 122,
    status: 'ready',
    topology: 'cryptography',
    summary:
      'Tổng quan ATTT & bộ 5 hệ mật mã (P, C, K, E, D), các hệ mã hóa cổ điển (Shift, Substitution, Affine, Vigenère, Hill), mã dòng XOR / One-Time Pad / nguyên lý Shannon và chuẩn mã dữ liệu DES cùng Triple-DES.',
    sections: [
      {
        id: 'b6-s1',
        title: '6.1 Hệ thống, mối đe dọa, mục tiêu ATTT & chiến lược bảo vệ',
        slidePages: 'tr. 4–18',
        summary:
          'Trong bối cảnh Internet mở rộng khả năng truy cập, thông tin trở thành tài sản cốt lõi của tổ chức; mọi tổn hại lên thông tin không chỉ ảnh hưởng một cá nhân hay ứng dụng mà kéo theo hệ lụy cho toàn tổ chức (tr. 4). Hệ thống gồm tập hợp máy tính, phần cứng, phần mềm và dữ liệu tích lũy theo thời gian với 6 nhóm tài sản cần bảo vệ (tr. 5).',
        blocks: [
          {
            title: '1. Tài sản, Đối tượng, Hình thức đe dọa & Biện pháp ngăn chặn',
            badge: 'tr. 5–9',
            items: [
              {
                tone: 'sky',
                label: '6 nhóm tài sản hệ thống (tr. 5)',
                text: 'Phần cứng, phần mềm, dữ liệu, truyền thông giữa các máy tính, môi trường làm việc và con người.',
              },
              {
                tone: 'rose',
                label: '3 nhóm đối tượng đe dọa (tr. 7)',
                text: 'Người bên trong có quyền hợp pháp (insider), kẻ tấn công bên ngoài qua kết nối mạng (hacker/cracker) và phần mềm độc hại chạy trên hệ thống như spyware, adware.',
              },
              {
                tone: 'amber',
                label: '3 hình thức đe dọa chủ yếu (tr. 6)',
                text: 'Tác động trực tiếp lên phần cứng, phần mềm và luồng tin:',
                subItems: [
                  'Phá hoại: làm hỏng thiết bị phần cứng hoặc phần mềm.',
                  'Sửa đổi: thay đổi trái phép tài sản như mật khẩu, phân quyền khiến hệ thống sai lệch chức năng.',
                  'Can thiệp: truy cập trái phép hoặc ngăn chặn, sửa đổi luồng truyền thông.',
                ],
              },
              {
                tone: 'emerald',
                label: '3 hướng điều khiển ngăn chặn (tr. 9)',
                text: 'Kết hợp điều khiển qua phần mềm (cơ chế bảo mật HĐH, thuật toán mật mã), qua phần cứng (cứng hóa thuật toán mật mã thành thiết bị chuyên dụng) và qua chính sách của tổ chức.',
              },
            ],
            twoLayerNotes: [
              {
                title: 'Phân loại đe dọa (tr. 6 & hình khối 3D tr. 8)',
                slideSays:
                  'Ở tr. 6, "Can thiệp" gộp cả hành vi truy cập trái phép lẫn ngăn chặn, sửa đổi đường truyền. Sang tr. 8, slide đặt thêm hình khối 3D gồm 3 mức (người sử dụng, kiểm soát, quản lý) × 3 lớp (hạ tầng, dịch vụ, ứng dụng) đối ứng 8 chiều bảo mật chống 5 nguy cơ (Phá hủy, Sửa đổi, Cắt bỏ, Bóc/tiết lộ, Gián đoạn).',
                standardTruth:
                  'Hình tr. 8 thực chất là kiến trúc bảo mật ITU-T X.805, còn 3 nhóm ở tr. 6 là cách gom rút gọn của 4 dạng đe dọa cổ điển (Interruption, Interception, Modification, Fabrication). Đi thi nhớ 3 tên Phá hoại – Sửa đổi – Can thiệp khi hỏi theo tr. 6, và hiểu rõ nghe lén (vi phạm bí mật) khác sửa đổi (vi phạm toàn vẹn).',
              },
            ],
          },
          {
            title: '2. Mục tiêu của ATTT: Tam giác CIA & 2 thuộc tính bổ sung',
            badge: 'tr. 10–12',
            items: [
              { label: 'Tính bí mật (Confidentiality)', text: 'Thông tin không bị truy cập bất hợp pháp (dùng thuật ngữ privacy khi bảo vệ thông tin cá nhân).' },
              { label: 'Tính toàn vẹn (Integrity)', text: 'Thông tin không bị sửa đổi bất hợp pháp.' },
              { label: 'Tính sẵn dùng (Availability)', text: 'Tài sản luôn sẵn sàng cho người có thẩm quyền sử dụng.' },
              {
                tone: 'sky',
                label: '2 thuộc tính bổ sung (tr. 12)',
                text: 'Tính xác thực (Authentication) và Tính không thể chối bỏ (Non-repudation — người gửi hay nhận không thể chối bỏ trách nhiệm sau khi giao dịch).',
              },
            ],
            twoLayerNotes: [
              {
                title: 'Định nghĩa Tính xác thực — Authentication (tr. 12)',
                slideSays:
                  '"Tính xác thực (Authentication): Đảm bảo rằng dữ liệu nhận được chắc chắn là dữ liệu gốc ban đầu."',
                standardTruth:
                  'Xác thực cốt lõi là chứng minh danh tính chủ thể hoặc nguồn gốc hợp pháp ("đúng người gửi/đúng tài khoản"), còn đảm bảo nội dung không bị chỉnh sửa so với bản gốc thuộc về Tính toàn vẹn (Integrity). Chữ ký số và MAC thường bảo đảm đồng thời cả hai nên slide diễn đạt gộp.',
              },
            ],
          },
          {
            title: '3. 6 chiến lược an toàn & 6 mức bảo vệ trên mạng',
            badge: 'tr. 13–17',
            tables: [
              {
                title: '6 chiến lược an toàn hệ thống (tr. 13–14)',
                headers: ['Chiến lược (theo slide)', 'Bản chất & Cách áp dụng', 'Ghi chú thuật ngữ / Điểm dễ nhầm'],
                rows: [
                  ['Giới hạn quyền hạn tối thiểu (slide ghi: Last Privilege)', 'Mỗi đối tượng chỉ được cấp đúng quyền cần thiết trên tài nguyên, không cấp thừa.', 'Tên chuẩn là Least Privilege (Last Privilege là lỗi chính tả trên slide).'],
                  ['Bảo vệ theo chiều sâu (Defence In Depth)', 'Không đặt cược vào một cơ chế duy nhất dù rất mạnh; dựng nhiều lớp bảo vệ tương hỗ lẫn nhau.', 'Nếu lớp ngoài bị xuyên thủng, lớp trong vẫn chặn hoặc làm chậm kẻ tấn công.'],
                  ['Nút thắt (Choke Point)', 'Tạo một "cửa khẩu" hẹp duy nhất ép toàn bộ lưu lượng đi qua để dễ giám sát và lọc.', 'Ví dụ đặt tường lửa biên hoặc proxy tại cổng ra vào duy nhất của mạng nội bộ.'],
                  ['Điểm nối yếu nhất (Weakest Link)', 'Độ vững của hệ thống bị quyết định bởi khâu yếu nhất, không phải khâu mạnh nhất.', 'Slide gõ "chắc tại mắt duy nhất"; chuẩn là chỉ chắc bằng mắt xích yếu nhất (vd mật khẩu yếu).'],
                  ['Tính toàn cục', 'An toàn phải bao quát đồng bộ toàn hệ thống, không chỉ bảo vệ rời rạc từng cụm cục bộ.', 'Một nhánh mạng cục bộ lỏng lẻo sẽ kéo sụp an toàn chung của cả hệ thống.'],
                  ['Tính đa dạng bảo vệ', 'Dùng các biện pháp/công nghệ khác nhau cho các hệ thống khác nhau để tránh lỗi dây chuyền.', 'Nếu dùng đồng nhất một phần mềm, vượt được 1 máy sẽ đánh sập hàng loạt.'],
                ],
              },
              {
                title: '6 mức bảo vệ trên mạng (tr. 15–17)',
                headers: ['Mức bảo vệ', 'Vai trò & Phạm vi kiểm soát'],
                rows: [
                  ['Quyền truy nhập', 'Lớp bảo vệ TRONG CÙNG, kiểm soát chi tiết tài nguyên mạng và quyền thao tác trên tài nguyên đó (đọc/ghi/xóa).'],
                  ['Đăng ký tên / mật khẩu', 'Kiểm soát truy nhập ở MỨC HỆ THỐNG (xác minh người dùng trước khi vào hệ thống, khác mức thông tin chi tiết).'],
                  ['Mã hóa dữ liệu', 'Biến đổi dữ liệu sang dạng không đọc được trên đường truyền/lưu trữ và giải mã ngược tại nơi nhận.'],
                  ['Bảo vệ vật lý', 'Ngăn chặn tiếp cận trái phép trực tiếp vào máy chủ, dây cáp, phòng máy.'],
                  ['Tường lửa (Firewall)', 'Chặn thâm nhập trái phép và lọc bỏ gói tin không mong muốn để bảo vệ một máy hoặc cả mạng nội bộ (intranet).'],
                  ['Quản trị mạng', 'Vận hành khoa học: duy trì hoạt động giờ làm việc, hệ thống dự phòng, sao lưu (backup) định kỳ, bảo dưỡng định kỳ, phân quyền và tổ chức nhóm làm việc.'],
                ],
              },
            ],
            example: {
              title: 'Ví dụ tình huống — Ngân hàng kết hợp chiến lược & mức bảo vệ',
              content:
                'Ngân hàng đặt duy nhất một cụm cổng ra vào có tường lửa lọc lưu lượng (Choke Point), yêu cầu nhân viên đăng nhập bằng tài khoản phân quyền vừa đủ công việc (Least Privilege), mã hóa dữ liệu truyền đi đồng thời khóa chặt phòng máy chủ (Defense in Depth + nhiều mức bảo vệ). Nếu vẫn để nhân viên dùng chung mật khẩu 123456 thì mật khẩu đó chính là Weakest Link làm sụp đổ cả hệ thống.',
            },
          },
        ],
        mentalModel: [
          'Tách rõ 2 nhóm: 6 chiến lược = nguyên lý tư duy thiết kế; 6 mức bảo vệ mạng = công cụ/lớp triển khai cụ thể.',
          'Lớp bảo vệ trong cùng trên mạng = Quyền truy nhập (mức tài nguyên/thông tin); Đăng ký tên/mật khẩu = mức hệ thống.',
        ],
      },
      {
        id: 'b6-s2',
        title: '6.2 Mật mã học & Mô hình toán học Hệ mật mã (P, C, K, E, D)',
        slidePages: 'tr. 18–27',
        summary:
          'Hai phương pháp bảo mật cốt lõi trên slide (tr. 18) là viết mật mã (giữ bí mật truyền thông) và xác thực quyền. Mật mã học chia thành Lập mã (Cryptography: mã hóa/giải mã, tạo hệ mật, hàm băm, chữ ký số, quản lý khóa) và Phá mã (Cryptanalysis: thám mã, giả mạo chữ ký, tấn công hàm băm/giao thức) (tr. 19).',
        blocks: [
          {
            title: '1. Hai phương thức cơ bản & 3 vai trò của hệ mật mã',
            badge: 'tr. 22–23',
            items: [
              { label: 'Thay thế (Substitution)', text: 'Đổi từng ký tự hoặc nhóm ký tự bản rõ sang ký hiệu khác theo quy tắc và khóa.' },
              { label: 'Hoán vị (Transposition / Permutation)', text: 'Giữ nguyên tập ký tự nhưng sắp xếp lại vị trí của chúng.' },
              {
                tone: 'sky',
                label: '3 vai trò hệ mật mã (tr. 23)',
                text: 'Che giấu nội dung bản rõ (Plaintext), tạo yếu tố xác thực thông tin (Authenticity), và tổ chức sơ đồ chữ ký điện tử chống giả mạo.',
              },
            ],
          },
          {
            title: '2. Quy ước ký hiệu bộ 5 (P, C, K, E, D) — chữ IN HOA vs chữ thường',
            badge: 'tr. 24–27',
            intro:
              'Để đọc các phần sau nhẹ đầu, bạn chỉ cần nắm 1 quy tắc viết hoa – viết thường và 3 ký hiệu toán học hay gặp:',
            items: [
              {
                tone: 'sky',
                label: 'Chữ IN HOA (P, C, K, E, D)',
                text: 'Là cả cái "tập hợp / chiếc túi" chứa toàn bộ các khả năng có thể có.',
              },
              {
                tone: 'emerald',
                label: 'Chữ thường (x, y, k, e_k, d_k)',
                text: 'Là 1 thứ cụ thể bạn bốc ra từ cái túi đó để dùng ngay lúc này.',
              },
              {
                label: '3 ký hiệu toán học hay gặp',
                text: 'Dùng xuyên suốt cả bài:',
                subItems: [
                  '∈ đọc là "thuộc / lấy từ" (ví dụ x ∈ P: lấy 1 bản rõ x nằm trong túi P).',
                  '→ đọc là "biến thành" (ví dụ e_k : P → C: hàm e_k lấy đầu vào từ túi P rồi biến thành đầu ra trong túi C).',
                  '∀ đọc là "với mọi".',
                ],
              },
              {
                label: 'Nghĩa của "khóa độc lập với bản rõ"',
                text: 'Đơn giản là dù bạn nhắn chữ A, B hay Z thì chìa khóa k = 3 vẫn đứng riêng, không phụ thuộc nội dung bạn gõ.',
              },
            ],
            table: {
              title: 'Dịch nghĩa bộ 5 (P, C, K, E, D) qua ví dụ Mã Caesar (k = 3)',
              headers: ['Ký hiệu', 'Tên gọi', 'Nghĩa dễ hiểu', 'Ví dụ cụ thể (Mã Caesar)'],
              rows: [
                ['P và x', 'Không gian bản rõ (Plaintext)', 'P là túi chứa mọi nội dung gốc hợp lệ; x là 1 chữ/tin cụ thể sắp gửi.', 'P = {A, B, ..., Z}. Bạn chọn gửi x = A.'],
                ['C và y', 'Không gian bản mã (Ciphertext)', 'C là túi chứa mọi kết quả sau mã hóa; y là 1 kết quả cụ thể thu được.', 'C = {A, B, ..., Z}. Sau mã hóa ra y = D.'],
                ['K và k', 'Không gian khóa (Key)', 'K là túi chứa mọi chìa khóa có thể chọn; k là 1 khóa cụ thể hai bên thống nhất.', 'K = {0, 1, ..., 25}. Hai bên chọn k = 3.'],
                ['E và e_k', 'Tập quy tắc mã hóa (Encrypt)', 'E là cả bộ công thức; cắm khóa k vào được 1 hàm mã hóa cụ thể e_k.', 'Với k = 3, e_3 là "dịch tiến 3 chữ": e_3(A) = D.'],
                ['D và d_k', 'Tập quy tắc giải mã (Decrypt)', 'D là cả bộ công thức giải mã; cắm khóa k vào được hàm giải mã cụ thể d_k.', 'Với k = 3, d_3 là "dịch lùi 3 chữ": d_3(D) = A.'],
              ],
            },
          },
          {
            title: '3. Cách đọc công thức d_k(e_k(x)) = x  ∀x ∈ P (từ trong ngoặc ra ngoài)',
            badge: 'tr. 26',
            ordered: true,
            items: [
              {
                label: 'Bên trong e_k(x)',
                text: 'Lấy bản rõ x đem đi mã hóa bằng khóa k → ra bản mã y (ví dụ Caesar k = 3: e_3(A) = D).',
              },
              {
                label: 'Bên ngoài d_k(...)',
                text: 'Lấy chính bản mã đó đem đi giải mã bằng khóa k (d_3(D) = A).',
              },
              {
                tone: 'emerald',
                label: 'Kết quả = x với ∀x ∈ P',
                text: 'Bắt buộc trả về đúng nguyên vẹn bản rõ x ban đầu, đúng cho mọi chữ x trong túi P (gộp thành 1 dòng: d_3(e_3(A)) = A).',
              },
            ],
          },
          {
            title: '4. Ánh xạ ngược & Đơn ánh (xem phản ví dụ hỏng để hiểu ngay)',
            badge: 'tr. 26',
            items: [
              {
                label: 'Ánh xạ ngược (d_k ngược của e_k)',
                text: 'Hai phép làm "chiều đi" và "chiều về" khử nhau hoàn toàn — giống như cộng 3 rồi trừ 3, hoặc khóa cửa rồi mở khóa về đúng trạng thái cũ.',
              },
              {
                tone: 'amber',
                label: 'Đơn ánh (không được "đụng hàng" đầu ra)',
                text: 'Xem ví dụ hỏng để thấy vì sao bắt buộc phải có tính chất này:',
                subItems: [
                  'Thử tưởng tượng một quy tắc mã hóa bị lỗi: biến chữ A → X, đồng thời cũng biến chữ B → X.',
                  'Khi người nhận nhận được chữ X, họ bó tay không biết ban đầu bạn viết A hay B — lúc đó không thể có hàm giải mã d_k nào khôi phục chính xác được nữa.',
                  'Vì vậy, với cùng một khóa k, mỗi bản rõ khác nhau bắt buộc phải cho ra một bản mã khác nhau (đơn ánh; nếu túi P và túi C có kích thước bằng nhau thì trở thành tương ứng 1–1 trọn vẹn, gọi là song ánh).',
                ],
              },
            ],
            twoLayerNotes: [
              {
                title: 'Kích thước bản mã (tr. 24)',
                slideSays: 'Thường xét phương pháp mã hóa không làm thay đổi kích thước bản rõ (bản rõ và bản mã có cùng độ dài).',
                standardTruth:
                  'Điều này đúng với mã cổ điển và mã dòng cơ bản; tuy nhiên ở hệ mật hiện đại, bản mã thường dài hơn bản rõ vì thêm đệm (padding để tròn khối), vector khởi tạo (IV/Nonce) hoặc thẻ xác thực (MAC/Tag).',
              },
            ],
          },
        ],
        diagrams: [
          {
            id: 'b6-cryptosystem-model',
            caption: 'Hình 6.1: Mô hình truyền tin mật mã bộ 5 (P, C, K, E, D) và Nguyên lý Kerckhoffs (tr. 26–27, 40–41)',
          },
        ],
        mentalModel: [
          'Chữ IN HOA = cả tập hợp (túi); chữ thường = 1 phần tử cụ thể lấy ra dùng.',
          'Đọc công thức d_k(e_k(x)) = x từ trong ra ngoài: mã hóa rồi giải mã lại phải trả đúng bản gốc x.',
          'e_k bắt buộc đơn ánh (không được 2 bản rõ khác nhau cùng mã ra 1 bản mã).',
        ],
      },
      {
        id: 'b6-s3',
        title: '6.3 Phân loại phương pháp mật mã & Cơ chế xác thực quyền',
        slidePages: 'tr. 28–37',
        summary:
          'Slide chia hệ mật theo cấu trúc khóa thành 2 nhóm (đối xứng và bất đối xứng, tr. 28) và mở rộng sang 3 phương pháp chính gồm mã hóa đối xứng, mã hóa bất đối xứng và hàm băm một chiều, cùng ứng dụng tạo chữ ký số và danh sách các cơ chế xác thực quyền (tr. 29–37).',
        blocks: [
          {
            title: '1. So sánh 3 phương pháp mật mã cốt lõi',
            badge: 'tr. 28–34',
            table: {
              title: 'So sánh 3 phương pháp mật mã cốt lõi (tr. 28–35)',
              headers: ['Tiêu chí', 'Mã hóa đối xứng (Khóa bí mật)', 'Mã hóa bất đối xứng (Khóa công khai)', 'Hàm băm một chiều (Hash Function)'],
              rows: [
                ['Cơ chế khóa', 'Dùng cùng 1 khóa K cho cả mã hóa và giải mã; khóa giữ bí mật tuyệt đối.', 'Dùng 1 cặp Public Key & Private Key không suy ngược được từ nhau.', 'Không dùng khóa; biến m độ dài bất kỳ thành chuỗi băm h = H(m) cố định.'],
                ['Khả năng giải ngược', 'Giải mã về bản rõ bằng đúng khóa bí mật K.', 'Giải mã được bằng khóa còn lại trong cùng cặp khóa.', 'Một chiều — không thể tính ngược lại m từ h.'],
                ['Ví dụ (trên slide)', 'DES, Triple DES/DESX/GDES/RDES (168b), RC2/RC4/RC5 (tới 2048b), IDEA (128b, nền PGP), AES.', 'RSA (Rivest–Shamir–Adleman, 1978), Diffie-Hellman (xem lưu ý 2 tầng).', 'MD5, SHA (tr. 34–35).'],
                ['Vai trò thực tế', 'Bảo mật dữ liệu khối lượng lớn nhờ tốc độ nhanh.', 'Trao đổi khóa, mã hóa gói tin nhỏ, tạo chữ ký số.', 'Kiểm tra toàn vẹn dữ liệu, tạo giá trị đại diện (digest) cho chữ ký số.'],
              ],
            },
            twoLayerNotes: [
              {
                title: 'Hàm băm không phải "mã hóa" (tr. 29, 34)',
                slideSays: 'Liệt kê hàm băm trong "3 phương pháp chính cho việc mã hóa và giải mã".',
                standardTruth:
                  'Hàm băm không có khóa và không giải mã ngược được (tr. 34 cũng nêu rõ tính một chiều). Nó thuộc nhóm nguyên thủy mật mã phục vụ kiểm tra toàn vẹn, không phải thuật toán mã hóa dữ liệu.',
              },
              {
                title: 'Diffie-Hellman không trực tiếp mã hóa dữ liệu (tr. 28)',
                slideSays: 'Xếp Diffie-Hellman (ghi nhầm "Diffle-Hellman") cùng RSA là "thuật toán mã hóa công khai".',
                standardTruth:
                  'Diffie-Hellman là giao thức trao đổi khóa công khai (tạo khóa phiên đối xứng chung qua kênh mở), không trực tiếp mã hóa bản tin như RSA.',
              },
              {
                title: 'Khóa Private thuộc về ai? (tr. 28 vs tr. 33)',
                slideSays: 'tr. 28 ghi Public mã hóa, Private giải mã; nhưng tr. 33 lại viết "Khóa private chỉ được biết đến bởi người gửi" và "Khóa public dùng bởi nhóm người đáng tin cậy".',
                standardTruth:
                  'Khi mã hóa bảo mật: mã bằng Public Key người NHẬN, giải bằng Private Key người NHẬN. Khi ký số (tr. 35): ký bằng Private Key người GỬI, kiểm bằng Public Key người GỬI. Khóa công khai được công bố rộng rãi cho mọi người.',
              },
            ],
          },
          {
            title: '2. Quy trình tạo Chữ ký số',
            badge: 'tr. 35',
            ordered: true,
            items: [
              { text: 'Thông điệp gốc đi qua hàm băm (SHA, MD5) để rút gọn thành giá trị đại diện kích thước nhỏ (slide dịch nhầm là "thông báo sau khi luật hóa" — gốc là message digest).' },
              { text: 'Dùng Private Key của người ký mã hóa bất đối xứng (như RSA) lên giá trị băm đó để tạo chữ ký số.' },
              { text: 'Gắn kèm chữ ký vào văn bản gốc tạo thành tài liệu đã ký (Signed Document).' },
            ],
            twoLayerNotes: [
              {
                title: 'Thông số khóa 3DES & kích thước chữ ký (tr. 31, 35, 121)',
                slideSays: 'tr. 31 ghi Triple DES dùng khóa 168 bit; tr. 35 ghi "(Typically 128 bits)" cạnh Signed Document.',
                standardTruth:
                  '168 bit ứng với bản 3 khóa (3×56, an toàn thực tế ~112 bit do meet-in-the-middle), trong khi tr. 121 mô tả bản 2 khóa 56 bit (112 bit). Còn 128 bits là độ dài mã băm MD5, không phải độ dài chữ ký RSA (vd 1024–2048 bit).',
              },
            ],
          },
          {
            title: '3. Các cơ chế xác thực quyền phổ biến',
            badge: 'tr. 36–37',
            items: [
              {
                tone: 'sky',
                label: 'Cơ bản & Hệ thống',
                text: 'Password; Kerberos (mã hóa & xác thực trong Active Directory của Windows); SRP (Secure Remote Password — xác thực truy cập từ xa); Hardware Token; SSL/TLS Certificate Based Client Authentication (VPN, Web).',
              },
              {
                tone: 'emerald',
                label: 'Chuẩn chứng thư & Chữ ký khóa công khai',
                text: 'X.509 Public Key, PGP Public Key, SPKI Public Key, XKMS Public Key và XML Digital Signature.',
              },
            ],
          },
        ],
        diagrams: [
          {
            id: 'b6-crypto-primitives',
            caption: 'Hình 6.2: So sánh 3 phương pháp mật mã cốt lõi và luồng tạo chữ ký số (tr. 28–35)',
          },
        ],
        mentalModel: [
          'Không giải ngược + độ dài cố định → Hàm băm (MD5, SHA).',
          'Giải ngược bằng 1 khóa chung → Đối xứng (DES, 3DES, AES, RC4, IDEA).',
          'Giải ngược bằng cặp khóa khác nhau → Bất đối xứng (RSA); nhớ tách chiều Bảo mật (khóa người nhận) vs Ký số (khóa người gửi).',
        ],
      },
      {
        id: 'b6-s4',
        title: '6.4 Tiêu chuẩn đánh giá, Nguyên lý Kerckhoffs & Các kiểu tấn công',
        slidePages: 'tr. 38–43',
        summary:
          'Hệ mật mã được đánh giá qua 3 tiêu chí (Độ an toàn, Tốc độ, Phân phối khóa) và đặt trên triết lý nền tảng là Nguyên lý Kerckhoffs: công khai thuật toán, chỉ giữ bí mật khóa. Dựa vào thông tin kẻ nghe trộm Eve nắm được, slide phân 3 kiểu tấn công thám mã tăng dần lợi thế (tr. 42) và nêu 5 ứng dụng phổ biến (tr. 43).',
        blocks: [
          {
            title: '1. Ba tiêu chuẩn đánh giá hệ mật mã',
            badge: 'tr. 38–39',
            ordered: true,
            items: [
              {
                tone: 'emerald',
                label: 'Độ an toàn (tiêu chí đầu tiên)',
                text: 'Chỉ dựa trên sự bí mật của khóa trong khi thuật toán công khai; bản mã C không có đặc điểm gây nghi ngờ. Hệ mật tạm thời an toàn khi chi phí phá > giá trị thông tin, thời gian phá quá lâu, hoặc lượng dữ liệu cần thu thập để phá quá lớn.',
              },
              { label: 'Tốc độ mã hóa và giải mã', text: 'Xử lý càng nhanh càng tốt để đáp ứng truyền thông thực tế.' },
              { label: 'Phân phối khóa', text: 'Phân phối khóa bí mật (đối xứng) tốn chi phí cao hơn so với hệ mật khóa công khai.' },
            ],
          },
          {
            title: '2. Nguyên lý Kerckhoffs & 5 ứng dụng phổ biến',
            badge: 'tr. 40–41, 43',
            items: [
              {
                tone: 'amber',
                label: 'Nguyên lý Kerckhoffs (1835–1903)',
                text: 'Toàn bộ cơ chế mã hóa và giải mã — trừ khóa — đều được coi là công khai, kẻ địch biết rõ. Độ an toàn chỉ dựa vào tính bí mật của khóa.',
              },
              {
                tone: 'sky',
                label: '5 ứng dụng phổ biến (tr. 43)',
                text: 'Bảo mật thư điện tử (Securing Email), hệ thống xác thực (Authentication System), thương mại điện tử an toàn (Secure E-commerce), mạng riêng ảo (VPN) và mã hóa mạng không dây (Wireless Encryption).',
              },
            ],
            twoLayerNotes: [
              {
                title: 'Tên và diễn đạt "luật Kirchoff" (tr. 41)',
                slideSays:
                  'Ghi "luật Kirchoff (1835–1903)" và nêu ý nghĩa: "sự an toàn của các hệ mã mật không phải dựa vào sự phức tạp của thuật toán mã hóa sử dụng".',
                standardTruth:
                  'Tác giả đúng là nhà mật mã học Auguste Kerckhoffs (1835–1903) — không phải Kirchhoff trong định luật mạch điện. Ý nghĩa cốt lõi là không dựa vào việc giấu bí mật thuật toán (security through obscurity), mà dựa hoàn toàn vào bí mật của khóa.',
              },
            ],
          },
          {
            title: '3. So sánh 3 kiểu tấn công thám mã theo quyền hạn của Eve',
            badge: 'tr. 42',
            table: {
              title: 'So sánh 3 kiểu tấn công thám mã trên slide (tr. 42) + mở rộng CCA',
              headers: ['Kiểu tấn công', 'Kẻ tấn công Eve (E) biết / làm được gì?', 'Ví dụ tình huống thực tế', 'Mức độ nguy hiểm / Khó phá'],
              rows: [
                ['Ciphertext-only (COA — Chỉ biết bản mã)', 'Chỉ chặn thu được các bản mã Y trên kênh truyền.', 'Bắt gói tin đã mã hóa trên Wi-Fi mà không biết nội dung gốc.', 'Ít thông tin nhất → khó phá nhất cho kẻ địch.'],
                ['Known-plaintext (KPA — Biết bản rõ)', 'Biết trước một số cặp (X, Y) tương ứng.', 'Biết các file mã hóa luôn mở đầu bằng tiêu đề cố định như PDF-1.7 hoặc From:.', 'Lợi thế trung bình; dùng cặp (X, Y) để dò khóa K.'],
                ['Chosen-plaintext (CPA — Chọn bản rõ)', 'Tự soạn bản rõ X bất kỳ và thu bản mã Y tương ứng.', 'Gửi email chứa chuỗi tự chọn qua cổng mã hóa tự động rồi bắt bản mã đầu ra.', 'Chủ động và nguy hiểm nhất trong 3 kiểu trên slide.'],
              ],
            },
          },
        ],
        mentalModel: [
          'Chỉ có Y → COA (khó phá nhất). Có sẵn vài cặp (X, Y) → KPA. Tự chọn được X để lấy Y → CPA (chủ động nhất).',
          'Mở rộng chuẩn mật mã học: còn mức thứ 4 mạnh hơn là Chosen-ciphertext attack (CCA — tự chọn Y để nhận X).',
        ],
      },
      {
        id: 'b6-s5',
        title: '6.5 Số học Modulo, gcd & Số nghịch đảo',
        slidePages: 'tr. 45–50, 71–72',
        summary:
          'Các hệ mật mã không dùng số thực vô hạn mà "cuộn tròn" mọi phép tính vào tập hữu hạn Z_N = {0, 1, ..., N-1} gọi là số học modulo — giống mặt đồng hồ 12 giờ (14 giờ quay vòng về 2 giờ). Trên vành Z_N, 0 là phần tử trung hòa phép cộng và 1 là phần tử đơn vị phép nhân (tr. 48–49).',
        blocks: [
          {
            title: '1. Phép modulo & cách xử lý số âm',
            badge: 'tr. 45–47',
            items: [
              { label: 'Tính chất', text: 'Giữ nguyên tính giao hoán, kết hợp, phân phối và cho phép lấy mod ngay ở từng bước trung gian để số không phình to.' },
              { label: 'Xử lý số âm (tr. 46)', text: 'Cộng thêm bội của N cho đến khi kết quả dương: -42 mod 9 → -42 ≡ -6 ≡ -6 + 9 = 3 (mod 9).' },
            ],
            twoLayerNotes: [
              {
                title: 'Cách diễn đạt phần dư (tr. 45)',
                slideSays: '"Nếu a và b dương và a nhỏ hơn n, chúng ta có thể gọi a là phần dư của b khi chia cho n."',
                standardTruth:
                  'Hai chữ a và b bị ghi hơi ngược so với cách viết a ≡ b (mod n). Hiểu chuẩn: khi 0 ≤ b < n thì b mới là phần dư (thặng dư) của a khi chia cho n (vd 42 ≡ 6 mod 9 thì 6 là phần dư).',
              },
            ],
          },
          {
            title: '2. Hiểu nhanh gcd, Số nghịch đảo & Euclide mở rộng',
            badge: 'tr. 50, 71–72',
            items: [
              {
                tone: 'sky',
                label: 'gcd là gì?',
                text: 'Greatest Common Divisor = Ước số chung lớn nhất (ƯCLN) của hai số (tr. 50):',
                subItems: [
                  'Ví dụ: gcd(6, 9) = 3 (cả 6 và 9 đều chia hết cho 3).',
                  'Ví dụ: gcd(5, 26) = 1 (không cùng chia hết cho số nào ngoài 1 → gọi là nguyên tố cùng nhau).',
                ],
              },
              {
                tone: 'rose',
                label: 'Tại sao mật mã bắt buộc gcd(a, 26) = 1?',
                text: 'Thử phản ví dụ khi gcd khác 1 (chọn a = 2, có chung ước 2 với 26) với công thức y = 2x mod 26:',
                subItems: [
                  'Chữ A (vị trí 0) → 2×0 mod 26 = 0 (chữ A).',
                  'Chữ N (vị trí 13) → 2×13 mod 26 = 26 mod 26 = 0 (cũng chữ A!).',
                  'Hai chữ khác nhau bị đụng hàng thành một nên người nhận thấy chữ A sẽ bó tay không giải ngược được.',
                ],
              },
              {
                tone: 'emerald',
                label: 'Số nghịch đảo a⁻¹ & Thuật toán Euclide mở rộng',
                text: 'Trên mặt đồng hồ không có phép chia phân số; muốn gỡ phép nhân a phải nhân với số nghịch đảo a⁻¹ sao cho (a × a⁻¹) mod N = 1 (tr. 50):',
                subItems: [
                  'Điều kiện sống còn: chỉ tồn tại nghịch đảo duy nhất khi gcd(a, N) = 1.',
                  'Ví dụ trên Z_26: số nghịch đảo của 5 là 21 vì 5 × 21 = 105 = 4×26 + 1 (dư đúng 1).',
                  'Thuật toán Euclide mở rộng (tr. 71–72): vừa kiểm tra gcd(a, N) = 1, vừa tính nhanh ra số nghịch đảo a⁻¹ khi N lớn.',
                ],
              },
            ],
            example: {
              title: 'Ví dụ thực tế trên "mặt đồng hồ 26 chữ" Z_26',
              content:
                'Bảng chữ cái A=0..Z=25 chính là Z_26. Nếu mã hóa bằng cách nhân vị trí chữ với 5, máy giải mã dùng Euclide mở rộng tìm ra số nghịch đảo của 5 trên Z_26 là 21 (vì 5 × 21 = 105 = 4×26 + 1, dư đúng 1) để nhân quay ngược về chữ gốc.',
            },
          },
        ],
        mentalModel: [
          'Gặp số âm trong mod N → cộng thêm N cho đến khi nằm trong {0..N-1} (vd -42 mod 9 = 3).',
          'Muốn có nghịch đảo nhân trên Z_N → bắt buộc kiểm tra gcd(a, N) = 1.',
        ],
      },
      {
        id: 'b6-s6',
        title: '6.6 Nhóm mã thay thế đơn bảng: Shift (Caesar), Substitution & Affine',
        slidePages: 'tr. 51–70',
        summary:
          'Cả 3 hệ mã đều đổi cố định mỗi chữ bản rõ sang đúng một chữ bản mã xuyên suốt văn bản, và lồng vào nhau theo quan hệ bao hàm Shift ⊂ Affine ⊂ Substitution (tr. 64).',
        blocks: [
          {
            title: '1. Mã dịch vòng — Shift Cipher (k = 3 là Caesar)',
            badge: 'tr. 51–55',
            items: [
              { label: 'Đặc trưng', text: 'Xoay đều toàn bộ bảng chữ cái tiến k vị trí (giải mã lùi k vị trí). Không gian khóa chỉ 26 (Z_26) nên vét cạn trung bình 13 lần thử là phá được.' },
              { label: 'Ví dụ thực tế (tr. 55)', text: 'Với k = 17, mệnh lệnh ATTACK xoay tiến 17 nấc thành RKKRTB (lưu ý tr. 54–55 gõ nhầm d_k(x) thay vì d_k(y) và gọi nhầm ATTACK là "bản mã").' },
            ],
          },
          {
            title: '2. Mã thay thế tổng quát — Substitution Cipher',
            badge: 'tr. 56–63',
            items: [
              {
                label: 'Khác Shift ở đâu & vì sao vét cạn bất khả thi?',
                text: 'Cơ chế tự lập bảng quy đổi riêng không theo quy luật cộng đều:',
                subItems: [
                  'Mã Shift phải đẩy cả bảng đều nhau (đẩy A → D thì B buộc phải → E, C → F...) nên chỉ có 26 cách.',
                  'Substitution cho phép bạn tự tráo lộn xộn bảng chữ cái thành bảng riêng (tr. 61), ví dụ: E → Q, T → M, H → Z, A → K...',
                  'Vì 26 chữ có thể xếp tráo theo 26! = 26 × 25 × ... × 1 ≈ 4 × 10²⁶ cách, máy tính thử mò từng bảng (vét cạn) chạy hàng tỷ năm cũng không xong (tr. 58, 62).',
                ],
              },
              {
                tone: 'rose',
                label: 'Vì sao 26! khóa vẫn gãy nhanh trước phân tích tần suất?',
                text: 'Xuyên suốt cả bức thư, 1 chữ gốc luôn đổi thành đúng 1 chữ mã cố định:',
                subItems: [
                  'Trong tiếng Anh, chữ E xuất hiện nhiều nhất và cụm 3 chữ THE lặp lại dày đặc (tr. 59–63).',
                  'Khi mã hóa đoạn văn dài bằng bảng trên, chữ Q sẽ xuất hiện dày đặc nhất bản mã và cụm MZQ cứ lặp đi lặp lại khắp nơi.',
                  'Kẻ thám mã chẳng cần thử 26! khóa — chỉ cần đếm số lần xuất hiện là đoán ngay Q = E, MZQ = THE, rồi lần lượt đoán ra cả bức thư như giải trò chơi ô chữ (giống mật thư trong Hình nhân nhảy múa của Sherlock Holmes).',
                ],
              },
            ],
            twoLayerNotes: [
              {
                title: 'Thứ tự tần suất ký tự đơn tiếng Anh (tr. 63)',
                slideSays: 'Ký tự đơn E > T > R > N > I > O > A > S (2 ký tự: TH > HE > IN > ER > RE > ON > AN > EN; 3 ký tự: THE > AND > TIO > ATI > FOR > THA > TER > RES).',
                standardTruth: 'Thống kê tiếng Anh chuẩn phổ biến (ETAOIN SHRDLU) là E > T > A > O > I > N > S > H > R. Điểm cốt lõi chung là E và T luôn đứng đầu bảng.',
              },
            ],
          },
          {
            title: '3. Mã tuyến tính — Affine Cipher',
            badge: 'tr. 64–70',
            items: [
              { label: 'Đặc trưng', text: 'Dùng cặp khóa (a, b): vừa nhân a vừa dịch b theo (ax + b) mod 26 (khi a = 1 quay về Shift). Bắt buộc gcd(a, 26) = 1 để e_k là song ánh. Trên Z_26 có đúng φ(26) = 12 số a hợp lệ nên không gian khóa là 26 × 12 = 312 — vẫn nhỏ và dễ bị phân tích tần suất.' },
              { label: 'Ví dụ hoạt động (tr. 68)', text: 'Chọn (a = 5, b = 3): chữ N (13) → (5×13 + 3) mod 26 = 16 = Q. Đầu nhận dùng nghịch đảo của 5 là 21 tính ngược 21 × (16 − 3) mod 26 = 13 → ra lại N.' },
            ],
          },
        ],
        mentalModel: [
          'Nhớ quan hệ bao hàm: Shift (26 khóa, a=1) ⊂ Affine (312 khóa, gcd(a,26)=1) ⊂ Substitution (26! khóa).',
          'Không gian khóa 26! chỉ chống được vét cạn — không chống được phân tích tần suất.',
        ],
      },
      {
        id: 'b6-s7',
        title: '6.7 Mã đa bảng Vigenère & Mã khối tuyến tính Hill',
        slidePages: 'tr. 73–81',
        summary:
          'Để phá vỡ thế "1 chữ gốc luôn đổi thành 1 chữ mã cố định" khiến nhóm đơn bảng sụp đổ, Vigenère dùng từ khóa lặp theo chu kỳ m, còn Hill gom khối m chữ rồi trộn bằng ma trận khóa m×m khả nghịch.',
        blocks: [
          {
            title: '1. Mã đa bảng Vigenère',
            badge: 'tr. 73–75',
            items: [
              { label: 'Đặc trưng', text: 'Blaise de Vigenère (thế kỷ 16): dùng từ khóa dài m chữ lặp theo chu kỳ (chạy luân phiên m mã Shift), không gian khóa |K| = nᵐ (vd m = 5 → 26⁵ ≈ 1,1×10⁷). Trong ví dụ HELLO + KEY bên dưới, 2 chữ L giống hệt nhau nhưng chữ đầu thành J, chữ sau thành V → đếm tần suất trên cả chuỗi mã RIJVS bị nhiễu hoàn toàn.' },
              {
                tone: 'amber',
                label: 'Tại sao "lộ độ dài m sẽ quy về m bài toán Shift"?',
                text: 'Nếu kẻ tấn công đoán ra từ khóa dài m = 3 (như KEY, cứ cách 3 chữ lại dùng chung một chữ khóa), họ chỉ việc nhặt tách bức thư mã thành 3 nhóm riêng:',
                subItems: [
                  'Nhóm 1 (chữ ở vị trí 1, 4, 7, 10...): tất cả đều bị dịch đúng +10 (chữ K) → hệt như 1 bài toán Shift Cipher đơn lẻ.',
                  'Nhóm 2 (chữ ở vị trí 2, 5, 8, 11...): tất cả đều bị dịch +4 (chữ E) → bài toán Shift thứ 2.',
                  'Nhóm 3 (chữ ở vị trí 3, 6, 9, 12...): tất cả đều bị dịch +24 (chữ Y) → bài toán Shift thứ 3.',
                  'Mỗi nhóm chỉ có đúng 26 kiểu dịch nên phá từng nhóm là lộ ngay 3 chữ khóa K, E, Y!',
                ],
              },
            ],
            table: {
              title: 'Ví dụ ngắn Vigenère: HELLO + từ khóa KEY (m = 3)',
              headers: ['Vị trí', '1', '2', '3', '4', '5'],
              rows: [
                ['Bản rõ', 'H (7)', 'E (4)', 'L (11)', 'L (11)', 'O (14)'],
                ['Từ khóa KEY lặp', 'K (+10)', 'E (+4)', 'Y (+24)', 'K (+10)', 'E (+4)'],
                ['Cộng mod 26 → Bản mã', '17 = R', '8 = I', '35 mod 26 = 9 = J', '21 = V', '18 = S'],
              ],
            },
            example: {
              title: 'Ví dụ Vigenère trên slide (tr. 75)',
              content: 'Với từ khóa 6 chữ CIPHER (k = 2, 8, 15, 7, 4, 17), bản rõ thiscryptosystemisnotsecure biến thành vpxzgiaxivwoubttmjpwizitwzt — hai chữ s nằm dưới các chữ khóa khác nhau ra chữ mã hoàn toàn khác nhau.',
            },
          },
          {
            title: '2. Mã khối tuyến tính Hill (1929)',
            badge: 'tr. 76–81',
            items: [
              {
                label: 'Hill trộn chữ kiểu gì? (ví dụ HELP → DPLE)',
                text: 'Lester S. Hill (1929) cắt bản rõ thành từng cặp 2 chữ (hoặc khối m chữ) rồi pha trộn qua bảng khóa ma trận vuông K (bắt buộc gcd(det(K), n) = 1). Với K có cột 1 là (3, 2) và cột 2 là (3, 5):',
                subItems: [
                  'Lấy cặp HE (H = 7, E = 4) → chữ mã thứ nhất theo cột 1: (7 × 3 + 4 × 2) = 29, trừ 26 còn 3 → D.',
                  'Chữ mã thứ hai theo cột 2: (7 × 3 + 4 × 5) = 41, trừ 26 còn 15 → P ⇒ HE → DP (tương tự LP → LE, ra bản mã DPLE).',
                  'Nếu đổi nhẹ HE thành HF (chỉ đổi 1 chữ E → F), cả 2 chữ mã đều biến đổi (DP → FU) nên đếm tần suất từng chữ đơn không còn tác dụng.',
                ],
              },
              {
                tone: 'rose',
                label: 'Tại sao "tuyến tính nên dễ bị phá bằng KPA"?',
                text: 'KPA (Known-Plaintext Attack, mục 6.4) là khi kẻ tấn công biết sẵn một vài cặp bản rõ – bản mã (vd biết "HELP" tương ứng "DPLE"):',
                subItems: [
                  '"Tuyến tính" nghĩa là công thức tạo bản mã chỉ dùng phép nhân với hệ số rồi cộng (y hệt hệ phương trình bậc nhất học ở phổ thông).',
                  'Vì khóa 2×2 chỉ có 4 số bí mật (k₁₁, k₁₂, k₂₁, k₂₂), khi biết HE (7, 4) → DP (3, 15) và LP (11, 15) → LE (11, 4), kẻ địch đặt ẩn và giải hệ: 7·k₁₁ + 4·k₂₁ ≡ 3 (mod 26) và 11·k₁₁ + 15·k₂₁ ≡ 11 (mod 26) → ra ngay k₁₁ = 3, k₂₁ = 2 (tương tự tìm ra k₁₂ = 3, k₂₂ = 5).',
                  'Nói gọn: chỉ cần lộ đúng m cặp bản rõ–bản mã độc lập là kẻ địch giải hệ phương trình lấy sạch khóa K, không cần dò mò gì cả!',
                ],
              },
            ],
            twoLayerNotes: [
              {
                title: 'Lỗi in kết quả giải mã Hill (tr. 81)',
                slideSays: 'In kết quả giải mã "DP" là (3, 15) = "HE".',
                standardTruth: '(3, 15) là bản mã "DP", còn phép nhân đúng với K⁻¹ trả về (7, 4) = "HE".',
              },
            ],
          },
        ],
        diagrams: [
          {
            id: 'b6-classical-ciphers-map',
            caption: 'Hình 6.3: Quan hệ bao hàm & tiến hóa 5 hệ mã cổ điển trên Z₂₆ (tr. 51–81)',
          },
        ],
        table: {
          title: 'So sánh nhanh 5 hệ mã cổ điển trên Z_26 (tr. 51–81)',
          headers: ['Hệ mã', 'Đặc trưng hoạt động', 'Điều kiện khóa', 'Không gian khóa |K|', 'Điểm yếu chí mạng'],
          rows: [
            ['Shift (Caesar k=3)', 'Xoay đều cả bảng chữ tiến k bước', 'k ∈ {0..25}', '26', 'Vét cạn cực nhanh (~13 lần thử).'],
            ['Substitution', 'Tráo tự do từng chữ theo bảng hoán vị', 'Hoán vị 26 chữ', '26! ≈ 4×10²⁶', 'Dễ gãy trước phân tích tần suất.'],
            ['Affine', 'Nhân a rồi dịch b trên từng chữ', 'gcd(a, 26) = 1', '26 × 12 = 312', 'Khóa nhỏ + dễ bị phân tích tần suất.'],
            ['Vigenère', 'Dịch vòng luân phiên theo từ khóa dài m', 'Từ khóa dài m', '26ᵐ', 'Lộ độ dài m sẽ quy về m bài toán Shift.'],
            ['Hill', 'Gom khối m chữ, trộn bằng ma trận m×m', 'gcd(det(K), 26) = 1', 'Tập ma trận khả nghịch', 'Tuyến tính nên dễ bị phá bằng KPA.'],
          ],
        },
        mentalModel: [
          'Nhớ điều kiện khả nghịch Hill là gcd(det(K), 26) = 1 (không chỉ det(K) ≠ 0).',
          'Vigenère sợ lộ chu kỳ m; Hill giấu tần suất đơn tốt nhưng sợ KPA vì bản chất tuyến tính.',
        ],
      },
      {
        id: 'b6-s8',
        title: '6.8 Mã dòng, One-Time Pad (OTP), Shannon & 2 mức độ an toàn',
        slidePages: 'tr. 82–93',
        summary:
          'Từ mã khối chuyển sang mã dòng (XOR từng bit như băng chuyền), trạng thái lý tưởng One-Time Pad đạt an toàn không điều kiện, 2 kỹ thuật Confusion/Diffusion của Shannon và phân biệt 2 cấp độ an toàn mật mã học.',
        blocks: [
          {
            title: '1. Mã dòng (Stream Cipher) & Phép XOR',
            badge: 'tr. 82–86',
            items: [
              {
                label: 'Hình dung thực tế: "Băng chuyền" vs "Xe tải chở hàng"',
                text: 'Phân biệt ngay với mã khối:',
                subItems: [
                  'Mã khối (như Hill, DES) giống xe tải chở hàng: phải đợi gom đủ một thùng dữ liệu (vd 64 bit) mới khóa lại gửi đi.',
                  'Mã dòng giống băng chuyền: dữ liệu chảy tới bit nào (0 hay 1), máy mã hóa ngay bit đó tức thì (nên rất hợp cho gọi thoại, livestream, truyền gói Wi-Fi). Từ mật khẩu gốc K, bộ sinh khóa (F) nhả liên tục từng bit khóa (L) chạy song song dữ liệu — mở rộng bộ 5 thành bộ 7 (P, C, K, L, F, E, D).',
                ],
              },
              {
                tone: 'sky',
                label: 'Phép XOR giống hệt công tắc đèn (xem bảng từng cột bit bên dưới)',
                text: '2 bit giống nhau → 0, khác nhau → 1: bấm 1 lần thì đảo (mã hóa), bấm thêm lần nữa với đúng dòng khóa đó sẽ bật về trạng thái cũ (giải mã). Nhìn cột thứ 2 từ trái sang ở bảng chữ \'A\' bên dưới: 0 XOR 1 ra 1; sang bước giải mã lấy 1 XOR lại đúng bit khóa 1 lại ra 0 — nên mã hóa và giải mã chỉ cần đúng 1 mạch XOR duy nhất.',
              },
            ],
            table: {
              title: 'Ví dụ xếp từng cột bit phép XOR: Mã hóa chữ \'A\' (65 = 1000001₂) ↔ \'l\' (1101100₂) (tr. 86)',
              headers: ['Quá trình', 'Bit 1', 'Bit 2', 'Bit 3', 'Bit 4', 'Bit 5', 'Bit 6', 'Bit 7', 'Ký tự'],
              rows: [
                ['Mã hóa — Bản rõ', '1', '0', '0', '0', '0', '0', '1', '\'A\''],
                ['Mã hóa — Dòng khóa', '0', '1', '0', '1', '1', '0', '1', 'zᵢ'],
                ['Mã hóa — Kết quả (XOR)', '1', '1', '0', '1', '1', '0', '0', '\'l\''],
                ['Giải mã — Bản mã', '1', '1', '0', '1', '1', '0', '0', '\'l\''],
                ['Giải mã — Dòng khóa', '0', '1', '0', '1', '1', '0', '1', 'zᵢ'],
                ['Giải mã — Kết quả (XOR)', '1', '0', '0', '0', '0', '0', '1', '\'A\' (đúng gốc!)'],
              ],
            },
          },
          {
            title: '2. One-Time Pad (OTP / Vernam Cipher) & Thực tế thời nay',
            badge: 'tr. 87–89',
            items: [
              {
                tone: 'emerald',
                label: '3 điều kiện vàng để đạt "an toàn không điều kiện"',
                text: 'Là thuật toán duy nhất chứng minh được không thể phá kể cả với năng lực tính toán vô hạn khi đủ 3 điều kiện:',
                subItems: [
                  'Khóa dài đúng bằng văn bản cần mã hóa (|P| = |C| = |K|): ở mã thường, khóa ngắn nên phải lặp lại hoặc giãn ra; ở OTP, văn bản dài 4 chữ (hay 10 GB) thì khóa cũng dài đúng 4 chữ (hay 10 GB) ngẫu nhiên hoàn toàn, mỗi ký tự/bit có 1 khóa riêng. Dấu |...| là kích thước tập hợp (số lượng khóa có thể chọn bằng đúng số lượng bản rõ có thể có). Ví dụ bắt được bản mã 4 chữ XQZM, khi vét cạn mọi khóa sẽ ra cả "LOVE", "HATE", "BANK", "KILL"... mọi từ có nghĩa dài 4 chữ đều hợp lý ngang nhau nên không có manh mối phân biệt tin thật!',
                  'Khóa chỉ dùng đúng 1 lần duy nhất (dùng lại cho 2 bản tin sẽ lộ ngay quan hệ giữa hai bản rõ).',
                  'Khóa là số ngẫu nhiên thực từ thiết bị TRNG (nguồn vật lý như phân rã hạt nhân, bức xạ nền vũ trụ). Nếu thay bằng bộ giả ngẫu nhiên PRNG, mức bảo mật tụt xuống gần bằng không hoặc cùng lắm ngang RC4 (tr. 89).',
                ],
              },
              {
                tone: 'amber',
                label: 'File 10 GB có cần khóa OTP 10 GB không? Sao không ứng dụng rộng rãi?',
                text: 'Đúng chính xác 100%! Phải có khóa ngẫu nhiên thật nặng đúng 10 GB chuyển giao an toàn từ trước rồi dùng xong hủy bỏ ngay. Vì quá bất tiện nên ngay trên tr. 89 slide kết luận "việc sử dụng OTP trong thực tế là không khả thi". Ngày nay OTP gần như chỉ làm chuẩn mực lý thuyết hoặc dùng ở vài kênh tối mật quân sự/ngoại giao đặc biệt (đường dây nóng Moscow – Washington thời Chiến tranh Lạnh, hoặc thử nghiệm kết hợp phân phối khóa lượng tử QKD cho bản tin cực ngắn).',
              },
              {
                tone: 'rose',
                label: 'Tránh nhầm với "mã OTP ngân hàng" dùng hằng ngày!',
                text: 'Hai thứ trùng 3 chữ viết tắt OTP nhưng hoàn toàn khác nhau:',
                subItems: [
                  'OTP trong Bài 4 (One-Time Pad — sổ mã dùng một lần): thuật toán mã hóa dữ liệu bằng khóa ngẫu nhiên dài bằng văn bản.',
                  'OTP ở ngân hàng / SMS / Google Authenticator (One-Time Password — mật khẩu dùng một lần): dãy 6 số tự hết hạn sau 30–60 giây để xác thực đăng nhập (2FA), không dùng để mã hóa file.',
                ],
              },
              {
                tone: 'sky',
                label: 'Vậy thời nay mã hóa file 10 GB thế nào cho hợp lý?',
                text: 'Thực tế chấp nhận hạ một bậc từ an toàn không điều kiện xuống an toàn tính toán (đủ an toàn hàng tỷ năm trước máy tính hiện nay) nhưng đổi lại cực gọn nhẹ:',
                subItems: [
                  'Kế thừa ý tưởng XOR của OTP bằng Mã dòng hiện đại (ChaCha20, AES-CTR/GCM): hai bên chỉ cần chia sẻ 1 khóa siêu nhỏ 128 hoặc 256 bit (vài chục ký tự) kèm số Nonce không lặp lại; bộ thuật toán tự "giãn nở" khóa ngắn đó thành dòng bit giả ngẫu nhiên dài đúng 10 GB rồi XOR với file.',
                  'Mã hóa lai (Hybrid Encryption trong HTTPS, VPN, mã hóa đĩa): dùng mật mã bất đối xứng (RSA / Diffie-Hellman) trao đổi khóa ngắn 128–256 bit qua mạng công cộng, sau đó dùng khóa ngắn chạy AES hoặc ChaCha20 mã hóa trọn 10 GB dữ liệu.',
                ],
              },
            ],
          },
          {
            title: '3. Hai nguyên lý thiết kế của Shannon: Confusion & Diffusion',
            badge: 'tr. 90–92',
            items: [
              {
                tone: 'rose',
                label: 'Confusion (slide dịch: "kỹ thuật lộn xộn") — gắn với Thay thế',
                text: 'Che giấu dấu vết liên hệ giữa bản mã và khóa — giống pha trộn đổi chất để nhìn thành phẩm không đoán được công thức.',
              },
              {
                tone: 'sky',
                label: 'Diffusion (slide dịch: "kỹ thuật rườm rà") — gắn với Hoán vị / đổi chỗ',
                text: 'Lan tỏa sự thay đổi của từng ký tự bản rõ ra khắp bản mã — giống nhỏ 1 giọt mực rồi khuấy đều cả chậu nước: chỉ sửa 1 chữ gốc là hàng loạt vị trí trong bản mã biến đổi theo.',
              },
            ],
            twoLayerNotes: [
              {
                title: 'Confusion ("lộn xộn") & Diffusion ("rườm rà") của Shannon (tr. 90–92)',
                slideSays:
                  'Dịch Confusion là "kỹ thuật lộn xộn" (gõ nhầm "giữa bản rõ và gốc", gắn với thay thế như Caesar) và Diffusion là "kỹ thuật rườm rà" (gắn với hoán vị / đổi chỗ).',
                standardTruth:
                  'Confusion (Xáo trộn) che giấu quan hệ giữa BẢN MÃ và KHÓA (qua thay thế phi tuyến như S-box). Diffusion (Khuếch tán) dàn trải thống kê BẢN RÕ ra khắp bản mã (như nhỏ 1 giọt mực khuấy đều cả chậu nước — qua hoán vị). Đi thi nhớ đúng cặp neo: Confusion = lộn xộn = thay thế; Diffusion = rườm rà = hoán vị.',
              },
            ],
          },
          {
            title: '4. Hình dung 2 tiêu chí: An toàn tính toán vs An toàn không điều kiện',
            badge: 'tr. 93',
            items: [
              {
                tone: 'amber',
                label: 'Két sắt 1 — Độ an toàn tính toán (Computational Security)',
                text: '"Phá được về lý thuyết, nhưng tính quá lâu nên không kịp phá": gom hết siêu máy tính trên Trái Đất thử hàng tỷ năm cũng không dò xong lúc bí mật còn giá trị. Vẫn phụ thuộc sức mạnh máy tính (vd DES 56-bit xưa an toàn, nay bị phá trong chớp mắt).',
              },
              {
                tone: 'emerald',
                label: 'Két sắt 2 — Độ an toàn không điều kiện (Unconditional Security)',
                text: '"Cho năng lực tính toán vô hạn cũng không phá được": bản mã hoàn toàn không chứa thông tin nào để phân biệt đáp án đúng hay sai (như XQZM giải ra cả "LOVE" lẫn "HATE" hợp lệ ngang nhau). Dù thử xong mọi khóa trong 0,0001 giây vẫn không biết tin thật là gì.',
              },
            ],
            table: {
              title: 'So sánh Độ an toàn tính toán vs Độ an toàn không điều kiện (tr. 93)',
              headers: ['Tiêu chí', 'Độ an toàn tính toán (Computational)', 'Độ an toàn không điều kiện (Unconditional)'],
              rows: [
                ['Hình ảnh dễ hiểu', 'Két sắt mật khẩu quá dài: phá được về lý thuyết nhưng thử hàng tỷ năm cũng không kịp trước khi tin hết giá trị.', 'Két sắt không chứa manh mối phân biệt thật/giả: dù thử xong mọi khóa trong 0,0001 giây (vd XQZM ra LOVE lẫn HATE) vẫn không biết tin thật.'],
                ['Phụ thuộc máy tính', 'Có — máy mạnh lên hoặc tìm ra thuật toán phá mới sẽ làm sụp đổ (vd DES 56-bit).', 'Không — an toàn tuyệt đối kể cả với năng lực tính toán vô hạn.'],
                ['Ví dụ thực tế', 'AES, RSA, RC4 (và DES trước đây).', 'Duy nhất One-Time Pad (OTP) khi đủ cả 3 điều kiện vàng.'],
              ],
            },
          },
        ],
        diagrams: [
          {
            id: 'b6-stream-otp-shannon',
            caption: 'Hình 6.4: Luồng XOR của Mã dòng / OTP và 2 nguyên lý Shannon (tr. 82–93)',
          },
        ],
        mentalModel: [
          'Kiểm tra OTP chuẩn qua 3 chốt: dài bằng bản rõ (|K|=|P|)? Chỉ dùng 1 lần? Dùng TRNG (không phải PRNG)?',
          'Đừng nhầm One-Time Pad (mã hóa) với One-Time Password (OTP ngân hàng 2FA).',
          'Confusion = "lộn xộn" = thay thế; Diffusion = "rườm rà" = hoán vị.',
        ],
      },
      {
        id: 'b6-s9',
        title: '6.9 Bối cảnh ra đời, thông số & Kiến trúc Feistel của DES',
        slidePages: 'tr. 95–102, 118',
        summary:
          'Đầu thập niên 1970, các mã cổ điển quá yếu còn OTP không khả thi ngoài đời. Ngày 13/5/1973, NBS Mỹ kêu gọi chuẩn mã quốc gia chạy nhanh trên phần cứng; IBM phát triển từ hệ mã Lucifer và công bố DES (Data Encryption Standard) năm 1975 (tr. 95).',
        blocks: [
          {
            title: '1. Bối cảnh ra đời & Hình dung "chiếc máy DES" từ bên ngoài',
            badge: 'tr. 95–96, 114',
            items: [
              {
                label: 'Vì sao thập niên 1970 phải tạo ra DES?',
                text: 'Các ngân hàng, hãng hàng không và chính phủ Mỹ bắt đầu truyền dữ liệu tài chính qua mạng nhưng gặp thế kẹt: mã cổ điển (Caesar, Vigenère, Hill) bị máy tính bẻ quá nhanh, còn One-Time Pad bất khả thi ngoài đời (file 10 GB cần khóa 10 GB). Ngày 13/5/1973 chính phủ Mỹ kêu gọi chuẩn mã toàn quốc chạy nhanh trên vi mạch phần cứng → IBM phát triển từ Lucifer và công bố DES năm 1975.',
              },
              {
                tone: 'sky',
                label: 'Hình dung chiếc máy trộn đóng gói theo thùng',
                text: 'Cắt dữ liệu thành từng "thùng" 64 bit (8 ký tự), nhả ra thùng bản mã cũng 64 bit. Chìa khóa đút vào dài 64 bit nhưng chỉ dùng 56 bit để mã hóa — 8 bit ở vị trí 8, 16, ..., 64 đóng vai trò "tem kiểm lỗi" (parity, mỗi byte có số lẻ bit 1) phát hiện sai lệch lúc truyền/chép khóa, kiểm xong thì vứt đi.',
              },
            ],
            table: {
              title: 'Bộ thông số cốt lõi của DES (tr. 96, 114)',
              headers: ['Thông số', 'Giá trị cần nhớ', 'Ý nghĩa dễ hiểu'],
              rows: [
                ['Loại thuật toán', 'Mã hóa khối đối xứng', 'Cắt dữ liệu thành từng khối cố định; mã hóa & giải mã chung 1 khóa.'],
                ['Kích thước khối vào / ra', '64 bit', 'Nhận khối 64 bit (8 ký tự), nhả ra bản mã đúng 64 bit.'],
                ['Khóa gốc K', '64 bit (56b thật + 8b lỗi)', '8 bit ở vị trí 8, 16, ..., 64 là bit kiểm tra lẻ (parity) phát hiện lỗi; bỏ đi khi sinh khóa vòng.'],
                ['Số vòng lặp', '16 vòng', 'Trộn lặp lại 16 lượt theo kiến trúc Feistel.'],
                ['Khóa con mỗi vòng Kᵢ', '48 bit', 'Sinh ra K₁..K₁₆ từ 56 bit khóa thực dùng.'],
                ['Môi trường tối ưu', 'Phần cứng', 'Các bảng đảo bit (IP, P, PC-1, PC-2) chạy cực nhanh trên vi mạch.'],
              ],
            },
          },
          {
            title: '2. Ba giai đoạn hoạt động của DES (ý tưởng "Xào 2 nửa bộ bài")',
            badge: 'tr. 97–102, 118',
            ordered: true,
            items: [
              {
                label: 'Bước 1 — Hoán vị khởi tạo IP & Tách đôi L₀ / R₀ (tr. 99–100)',
                text: 'Khối 64 bit bản rõ qua bảng đổi chỗ cố định IP (không khóa, giúp nối dây phần cứng 1970s gọn) rồi cắt đôi thành L₀ (32b trái) và R₀ (32b phải). Cách đọc bảng IP qua ví dụ 4 ghế ngồi:',
                subItems: [
                  'Ban đầu 4 người (bản rõ) ngồi: Ghế 1 = A, Ghế 2 = B, Ghế 3 = C, Ghế 4 = D. Bảng đổi chỗ IP ghi [3, 1, 4, 2].',
                  'Ô đầu ghi số 3 nghĩa là "nhấc người ở ghế 3 (C) đưa lên ngồi ghế 1" của chuỗi kết quả sau IP (thành C, A, D, B).',
                  'Áp vào DES: ô đầu ghi 58 nghĩa là nhấc bit thứ 58 của bản rõ đặt vào vị trí 1 của CHUỖI TRUNG GIAN SAU IP (chưa phải bản mã cuối cùng — còn phải cắt L₀/R₀, chạy 16 vòng trộn rồi qua IP⁻¹ mới ra bản mã!).',
                ],
              },
              {
                tone: 'emerald',
                label: 'Bước 2 — 16 vòng "Xào chéo" Feistel (tr. 97–98, 101, 118)',
                text: 'Lᵢ = Rᵢ₋₁ và Rᵢ = Lᵢ₋₁ ⊕ f(Rᵢ₋₁, Kᵢ). Xem ví dụ thu nhỏ 4-bit (Trái = 1010, Phải = 0110) để hiểu vì sao giải mã không cần làm máy mới:',
                subItems: [
                  'Chiều mã hóa: Trái mới giữ nguyên Phải cũ (0110). Phải mới đưa Phải cũ (0110) + khóa vòng vào "máy xay f" (giả sử ra 1100), rồi lấy Trái cũ XOR 1100 → 1010 ⊕ 1100 = 0110.',
                  'Chiều gỡ ngược (giải mã): muốn tìm lại Trái cũ (1010), ta đã có sẵn Phải cũ (0110, đang nằm ở Trái mới!). Chạy lại 0110 qua đúng máy xay f (lại ra 1100), đem XOR ngược với Phải mới (0110 ⊕ 1100) → bật nguyên vẹn về 1010!',
                  'Ý nghĩa thực tế: dù hàm f phức tạp và không đảo ngược được, khi giải mã kỹ sư KHÔNG phải chế tạo bộ mạch ngược — chỉ cần nạp 16 khóa vòng theo thứ tự ngược từ K₁₆ về K₁ vào đúng y hệt bộ máy mã hóa!',
                ],
              },
              {
                tone: 'amber',
                label: 'Bước 3 — Đổi chỗ cuối R₁₆ L₁₆ & Hoán vị ngược IP⁻¹ (tr. 102)',
                text: 'Hết vòng 16, đổi chỗ nửa Phải lên trước nửa Trái (ghép R₁₆ L₁₆ để khớp đối xứng khi giải mã) rồi qua IP⁻¹ (hủy bước sắp dây IP đầu) xuất ra bản mã 64 bit.',
              },
            ],
            twoLayerNotes: [
              {
                title: 'Chiều đọc bảng IP (tr. 100)',
                slideSays: '"Chuyển bit 1 thành bit 58, bit 2 thành bit 50, bit 3 thành bit 42..."',
                standardTruth:
                  'Thực tế bảng IP nhấc bit ở vị trí 58 của bản rõ đưa lên vị trí 1 của chuỗi trung gian sau IP (bit 1 bị đẩy xuống vị trí 40). IP và IP⁻¹ không dùng khóa nên không làm tăng độ mật.',
              },
            ],
          },
        ],
        diagrams: [
          {
            id: 'b6-des-feistel-overview',
            caption: 'Hình 6.5: Kiến trúc 3 giai đoạn & 16 vòng xào chéo Feistel của DES (tr. 96–102, 118)',
          },
        ],
        mentalModel: [
          'Nhớ bộ số vàng DES: Khối 64b • Khóa 64b (56b thật + 8b parity) • 16 vòng • Khóa vòng 48b.',
          'Giải mã DES = đúng y hệt mạch mã hóa, chỉ đảo thứ tự nạp khóa K₁₆ → K₁ (không đảo ngược hàm f).',
        ],
      },
      {
        id: 'b6-s10',
        title: '6.10 "Máy xay f" (E, 8 hộp S-box, P) & Lịch sinh 16 khóa vòng',
        slidePages: 'tr. 103–117',
        summary:
          'Khác mã Hill tuyến tính dễ bị giải hệ phương trình, hàm f(Rᵢ₋₁, Kᵢ) của DES (32b + 48b → 32b) phối hợp chặt cả thay thế phi tuyến (Confusion) lẫn hoán vị đổi chỗ (Diffusion) qua 4 công đoạn, đi kèm bộ xoay sinh 16 khóa con.',
        blocks: [
          {
            title: '1. Bốn công đoạn trong hàm f(Rᵢ₋₁, Kᵢ)',
            badge: 'tr. 103–113',
            ordered: true,
            items: [
              { label: 'Mở rộng E (32 → 48 bit)', text: 'Nhân đôi 16 bit ở biên để kéo giãn nửa Phải 32b thành 48b vừa khớp khóa Kᵢ, đồng thời giúp 1 bit tác động sang 2 hộp S-box.' },
              { label: 'XOR Kᵢ & chia 8 mẩu 6 bit', text: 'Tính E(Rᵢ₋₁) ⊕ Kᵢ ra 48 bit rồi chặt đều thành 8 mẩu B₁..B₈ (mỗi mẩu 6 bit).' },
              {
                tone: 'rose',
                label: '8 hộp S-box (48 → 32 bit) — Linh hồn của DES',
                text: 'Là bộ phận phi tuyến DUY NHẤT của DES (tạo Confusion, chặn đứng kiểu phá tuyến tính như Hill). Mỗi hộp là bảng 4 hàng (0..3) × 16 cột (0..15) nén 6 bit → 4 bit. Quy tắc tra bảng: 2 bit ngoài cùng (b₁b₆) = số HÀNG; 4 bit kẹp giữa (b₂b₃b₄b₅) = số CỘT.',
              },
              { label: 'Hoán vị P (32 → 32 bit)', text: 'Đảo lộn vị trí 32 bit sau 8 hộp S-box để khuếch tán (Diffusion) sang các hộp khác ở vòng kế tiếp.' },
            ],
            example: {
              title: 'Ví dụ tra bảng S₁ với mẩu 6 bit B₁ = 011000 (tr. 112)',
              content:
                '2 bit ngoài cùng b₁b₆ = 00₂ = Hàng 0; 4 bit kẹp giữa b₂b₃b₄b₅ = 1100₂ = Cột 12. Tra ô (Hàng 0, Cột 12) trong bảng S₁ gặp số 5 → đổi sang 4 bit nhị phân là 0101.',
            },
          },
          {
            title: '2. Bộ xoay sinh 16 khóa vòng (giống ổ khóa vali số)',
            badge: 'tr. 114–118',
            ordered: true,
            items: [
              { text: 'PC-1: nhận khóa gốc K (64 bit), vứt bỏ 8 bit kiểm tra lẻ (vị trí 8, 16, ..., 64), giữ 56 bit thực dùng tách đôi thành C₀ (28b) và D₀ (28b).' },
              { text: 'Dịch vòng trái (LSᵢ) cả hai băng mỗi vòng để tạo tổ hợp bit mới (Cᵢ, Dᵢ).' },
              { text: 'PC-2: rút chọn 48 bit làm khóa vòng Kᵢ. Giải mã dùng ngược K₁₇₋ᵢ (K₁₆ → K₁, tr. 118).' },
            ],
          },
        ],
        diagrams: [
          {
            id: 'b6-des-f-and-keyschedule',
            caption: 'Hình 6.6: Chi tiết 4 bước hàm f (kèm ví dụ S₁) và lịch sinh 16 khóa vòng DES (tr. 103–117)',
          },
        ],
        mentalModel: [
          'Tra S-box nhớ 1 câu: 2 bit ngoài = Hàng (0..3); 4 bit giữa = Cột (0..15).',
          '8 hộp S-box = thành phần phi tuyến duy nhất (Confusion); bảng P = khuếch tán (Diffusion).',
        ],
      },
      {
        id: 'b6-s11',
        title: '6.11 3 đặc điểm nội tại của DES & Bản vá Triple-DES',
        slidePages: 'tr. 119–121',
        summary:
          'Khi kiểm chứng thực tế, DES lộ 3 đặc điểm nội tại (Tính chất bù, 4 khóa yếu, 6 cặp khóa nửa yếu). Sang thập niên 1990, Triple-DES (3DES) ra đời chạy 3 trạm E–D–E trên chip DES sẵn có để tăng độ an toàn mà vẫn tương thích ngược thiết bị cũ.',
        blocks: [
          {
            title: '1. Tính chất bù (Complementation) & 3 cách hacker thực hiện CPA',
            badge: 'tr. 119',
            items: [
              {
                label: 'Phần bù & quy luật lật bit của DES',
                text: 'Phần bù (đảo bit) là đổi sạch 0 → 1 và 1 → 0 (vd 1010 thành 0101). Với DES, nếu khóa K mã hóa P ra C thì khi lật ngược sạch bit cả P lẫn K, máy DES chắc chắn nhả ra đúng bản mã bị lật ngược: E_K(P) = C ⇔ E_K̄(P̄) = C̄.',
              },
              {
                tone: 'rose',
                label: 'Ví dụ thu nhỏ khóa 2 bit (00, 01, 10, 11 — cặp đảo bit: 00↔11, 01↔10)',
                text: 'Cách hacker giảm công sức vét cạn xuống một nửa (bớt 1 bit: 2⁵⁶ → 2⁵⁵):',
                subItems: [
                  'Vì có quyền chọn bản rõ (CPA), hacker lừa hệ thống nạn nhân mã hóa 2 bản tin ngược bit nhau: P₁ = 1010 (thu C₁) và P₂ = 0101 (thu C₂).',
                  'Về nhà, hacker chỉ cần thử khóa 00 trên P₁: nếu khớp C₁ → trúng khóa 00; nếu không khớp, lật ngược kết quả đem so luôn với C₂ — khớp chứng tỏ khóa thật là khóa ngược 11 mà KHÔNG cần chạy thử khóa 11!',
                  'Thay vì chạy đủ 4 khóa, hacker chỉ chạy 2 lần (00 và 01) là quét xong cả 4 khóa.',
                ],
              },
              {
                tone: 'amber',
                label: 'Bằng cách nào hacker thực hiện CPA ngoài đời? (3 cách đời thường)',
                text: 'Xảy ra ở bất kỳ hệ thống nào nhận dữ liệu người ngoài, tự động mã hóa bằng khóa bí mật K rồi lộ bản mã ra (không cần động vào K):',
                subItems: [
                  '1. Gửi 2 email/tin nhắn vào hệ thống chuyển tiếp tự động: cổng công ty nhận email ngoài, mã hóa bằng K rồi chuyển sang chi nhánh khác. Hacker nghe lén đường mạng giữa hai chi nhánh, gửi 2 email chứa P₁ và P̄₁ rồi chặn bắt C₁ và C₂.',
                  '2. Gõ dữ liệu tự chọn vào ô nhập liệu (Web, Cookie, Ghi chú giao dịch): máy chủ lấy nội dung người dùng nhập (tên đăng nhập, ghi chú chuyển khoản, tham số API...), mã hóa bằng K rồi trả ngược về trình duyệt dưới dạng cookie/token hoặc đẩy qua mạng. Hacker tự gửi P₁ và P̄₁ rồi đọc luôn C₁ và C₂.',
                  '3. Cầm thiết bị phần cứng (Thẻ chip, USB Token, Bộ đàm quân sự): khóa K đúc cứng trong chip chống đọc. Nếu nhặt được hoặc mượn tạm vài phút, hacker nạp thẳng P₁ cho chip chạy ra C₁, nạp tiếp P̄₁ ra C₂ — rồi mang về máy tính dò khóa với công sức giảm một nửa.',
                ],
              },
            ],
          },
          {
            title: '2. 4 khóa yếu (Weak Keys) — "Bấm Mã hóa 2 lần lại tự thành Giải mã!"',
            badge: 'tr. 120',
            items: [
              {
                tone: 'amber',
                label: 'Cơ chế & ví dụ "CHUYEN 100TR"',
                text: 'Xem từng bước để hiểu tại sao E_K = D_K:',
                subItems: [
                  'Bình thường: lấy khóa K mã hóa "CHUYEN 100TR" ra chuỗi rối X; nếu lỡ tay bấm Mã hóa lần thứ hai bằng chính K lên X thì phải ra chuỗi rối mới Y.',
                  'Với 4 chìa khóa đặc biệt (vd sau khi bỏ 8 bit kiểm lỗi thì toàn bộ 56 bit đều là 0 hoặc đều là 1): xoay dịch trái bao nhiêu vòng vẫn ra y nguyên ⇒ cả 16 khóa vòng giống hệt nhau (K₁ = K₂ = ... = K₁₆).',
                  'Vì vậy chiều xuôi (K₁ → K₁₆, Mã hóa) trùng hệt chiều ngược (K₁₆ → K₁, Giải mã): bấm Mã hóa lần 2 lên X bằng chính khóa đó lại tự mở ngược về "CHUYEN 100TR"!',
                ],
              },
            ],
          },
          {
            title: '3. 6 cặp khóa nửa yếu (Semi-Weak Keys) — "Khóa A mã hóa, khóa B bấm Mã hóa lại mở ra!"',
            badge: 'tr. 120',
            items: [
              {
                tone: 'amber',
                label: 'Cơ chế & cách xử lý ngoài đời',
                text: 'Khác khóa yếu là đi thành cặp 2 khóa (K₁, K₂):',
                subItems: [
                  'DES có đúng 6 cặp như vậy (= 12 khóa riêng lẻ). 16 khóa vòng sinh ra từ K₁ đảo ngược thứ tự y hệt 16 khóa vòng sinh ra từ K₂ (vòng 1 của K₁ trùng vòng 16 của K₂, vòng 2 trùng vòng 15...).',
                  'Hậu quả: lấy K₁ Mã hóa "CHUYEN 100TR" ra X, sau đó lấy K₂ bấm Mã hóa lên X lại tự động Giải mã trả về "CHUYEN 100TR" (E_K₁ = D_K₂).',
                  'Xử lý thực tế: trên tổng số 2⁵⁶ (hơn 72 triệu tỷ) khóa, chỉ có 4 + 12 = 16 khóa bị hai tật này → phần mềm chỉ cần cho 16 khóa đó vào danh sách đen để né ra khi chọn khóa.',
                ],
              },
            ],
          },
          {
            title: '4. Bản vá Triple-DES — "Vì sao chạy Mã – Giải – Mã chứ không Mã – Mã – Mã?"',
            badge: 'tr. 121',
            items: [
              {
                label: 'Bối cảnh đời thật (thập niên 1990)',
                text: 'Máy tính mạnh lên khiến khóa 56 bit của DES dễ bị vét cạn, nhưng các ngân hàng toàn thế giới đã gắn sẵn chip phần cứng DES trong hàng trăm nghìn cây ATM và máy chủ — đập bỏ thay mới quá tốn kém.',
              },
              {
                tone: 'emerald',
                label: 'Cách hoạt động 3 trạm với 2 khóa K₁, K₂ (ví dụ gửi mã "PIN 8899")',
                text: 'Tận dụng chính chip DES chạy nối tiếp 3 bước:',
                subItems: [
                  'Trạm 1 — Mã hóa bằng K₁: "PIN 8899" biến thành chuỗi rối X₁.',
                  'Trạm 2 — Giải mã bằng K₂: vì K₂ KHÁC K₁ (sai chìa khóa!), việc bấm "Giải mã" không mở được X₁ mà làm dữ liệu rối tung thêm lớp nữa thành X₂.',
                  'Trạm 3 — Mã hóa lần nữa bằng K₁: trộn thêm lượt 3 ra bản mã cuối cùng C. (Đầu nhận đi ngược: Giải K₁ → Mã K₂ → Giải K₁ → ra đúng "PIN 8899".)',
                ],
              },
              {
                tone: 'sky',
                label: 'Lý do bước giữa là "Giải mã" (E–D–E): tương thích ngược máy ATM cũ!',
                text: 'Khi máy chủ mới chạy Triple-DES cần giao tiếp với 1 cây ATM đời cũ chỉ biết 1 khóa DES đơn K, kỹ sư chỉ nhập cùng khóa K vào cả hai ô K₁ = K và K₂ = K:',
                subItems: [
                  'Trạm 1: Mã hóa "PIN 8899" bằng K → ra X₁.',
                  'Trạm 2: Giải mã X₁ bằng đúng K → hủy sạch Trạm 1, quay về đúng "PIN 8899".',
                  'Trạm 3: Mã hóa "PIN 8899" bằng K → xuất ra đúng bản mã DES đơn mà cây ATM cũ hiểu được! (Nếu thiết kế E–E–E thì đặt K₁ = K₂ thành mã 3 lần, không tương thích ngược được.)',
                ],
              },
            ],
            twoLayerNotes: [
              {
                title: 'Số khóa & độ dài khóa Triple-DES (tr. 31 vs tr. 121)',
                slideSays: 'Chương 1 (tr. 31) ghi Triple DES có khóa 168 bit; cuối Chương 3 (tr. 121) mô tả Triple-DES dùng 2 khóa 56 bit (112 bit).',
                standardTruth:
                  'Cả hai đều là biến thể thật của 3DES: 2-key 3DES (K₁, K₂, K₁ → 112 bit) và 3-key 3DES (K₁, K₂, K₃ → 168 bit danh nghĩa, an toàn hiệu dụng ~112 bit do meet-in-the-middle). Hiện nay cả DES và 3DES đều đã nhường chỗ cho AES.',
              },
            ],
          },
        ],
        diagrams: [
          {
            id: 'b6-des-3des-properties',
            caption: 'Hình 6.7: Luồng 3 trạm Triple-DES (E–D–E) & 3 đặc điểm nội tại của DES (tr. 119–121)',
          },
        ],
        table: {
          title: 'Tóm tắt 3 đặc điểm nội tại của DES & Bản vá Triple-DES (tr. 119–121)',
          headers: ['Đặc điểm', 'Bản chất & Công thức', 'Hệ quả thực tế'],
          rows: [
            ['Tính chất bù (tr. 119)', 'E_K(P) = C ⇔ E_K̄(P̄) = C̄', 'Giảm 2 lần công sức vét cạn (giảm 1 bit: 2⁵⁶ → 2⁵⁵) khi có CPA.'],
            ['4 khóa yếu (tr. 120)', 'E_K(E_K(P)) = P  (E_K = D_K)', '16 khóa vòng giống hệt nhau; dễ kiểm tra loại bỏ khi sinh khóa.'],
            ['6 cặp khóa nửa yếu (tr. 120)', 'E_K₁(E_K₂(P)) = P  (E_K₁ = D_K₂)', 'Gồm 12 khóa riêng lẻ; cho cùng 4 khóa yếu vào danh sách đen (16 khóa).'],
            ['Triple-DES / 3DES (tr. 121)', 'Mã(K₁) → Giải(K₂) → Mã(K₁) (E–D–E)', 'Tăng độ mạnh khóa mà vẫn tương thích ngược DES đơn khi K₁ = K₂.'],
          ],
        },
        mentalModel: [
          'Nhớ số lượng: 4 khóa yếu (E_K = D_K) và 6 cặp khóa nửa yếu (12 khóa, E_K₁ = D_K₂).',
          '3DES = E–D–E để tương thích ngược DES đơn khi đặt K₁ = K₂.',
        ],
      },
    ],
    examTraps: [
      {
        trap: 'Đảo vai trò khóa Public/Private giữa mã hóa bảo mật và ký số',
        howToThink: 'tr. 33 ghi "private chỉ biết bởi người gửi" chỉ đúng khi ký số; khi mã hóa bảo mật phải dùng Public Key người nhận để mã và Private Key người nhận để giải.',
        slidePage: 'tr. 28, 33, 35',
      },
      {
        trap: 'Hiểu sai Nguyên lý Kerckhoffs ("luật Kirchoff") là phải giữ bí mật thuật toán',
        howToThink: 'An toàn mật mã hiện đại công khai hoàn toàn thuật toán — chỉ giữ bí mật KHÓA.',
        slidePage: 'tr. 40–41',
      },
      {
        trap: 'Đánh đồng hàm băm (MD5/SHA) là thuật toán mã hóa 2 chiều',
        howToThink: 'Hàm băm không có khóa và là hàm một chiều, không thể giải ngược từ h về m.',
        slidePage: 'tr. 29, 34',
      },
      {
        trap: 'Nhầm lẫn giữa "Quyền truy nhập" và "Đăng ký tên/mật khẩu"',
        howToThink: 'Quyền truy nhập là lớp bảo vệ TRONG CÙNG ở mức tài nguyên/thông tin; Tên/mật khẩu là mức hệ thống.',
        slidePage: 'tr. 15',
      },
      {
        trap: 'Nghĩ tấn công Chỉ biết bản mã (COA) dễ phá nhất',
        howToThink: 'COA cho kẻ địch ít dữ kiện nhất nên khó phá nhất; CPA (chọn bản rõ) chủ động và nguy hiểm nhất trong 3 loại trên slide.',
        slidePage: 'tr. 42',
      },
      {
        trap: 'Quên điều kiện gcd(a, 26) = 1 trong hệ mã Affine',
        howToThink: 'Trên Z_26 chỉ có 12 giá trị a hợp lệ nên không gian khóa Affine là 26 × 12 = 312 (không phải 676 hay 650).',
        slidePage: 'tr. 65–70',
      },
      {
        trap: 'Thấy 26! khóa tưởng mã thay thế đơn bảng Substitution an toàn tuyệt đối',
        howToThink: '26! chỉ chống được vét cạn; vẫn gãy nhanh trước phân tích tần suất ngôn ngữ (E, T, TH, THE).',
        slidePage: 'tr. 58–63',
      },
      {
        trap: 'Quên cộng bù số âm modulo & nhầm điều kiện khả nghịch Hill',
        howToThink: '-42 mod 9 = 3 (không dừng ở -6); Hill bắt buộc gcd(det(K), 26) = 1 (không chỉ det(K) ≠ 0) và rất dễ bị phá bằng KPA do tuyến tính.',
        slidePage: 'tr. 46, 77–80',
      },
      {
        trap: 'Đánh đồng OTP dùng PRNG là an toàn không điều kiện hoặc nhầm với OTP ngân hàng',
        howToThink: 'Thay TRNG bằng PRNG làm OTP rớt xuống gần 0 / ngang RC4; One-Time Pad (mã hóa) khác hẳn One-Time Password (2FA).',
        slidePage: 'tr. 87–89',
      },
      {
        trap: 'Đảo cặp thuật ngữ dịch Shannon ("lộn xộn" vs "rườm rà")',
        howToThink: 'Confusion = "lộn xộn" = thay thế (S-box); Diffusion = "rườm rà" = hoán vị / đổi chỗ (IP, P).',
        slidePage: 'tr. 90–92',
      },
      {
        trap: 'Nhầm độ dài khóa gốc 64 bit của DES với không gian khóa thực dùng 56 bit',
        howToThink: '8 bit ở vị trí 8, 16, ..., 64 là bit kiểm tra lẻ (parity) bị bỏ đi khi sinh khóa vòng ⇒ khóa hiệu dụng = 56 bit (2⁵⁶).',
        slidePage: 'tr. 96, 114',
      },
      {
        trap: 'Lộn hàng và cột khi tra bảng S-box của DES',
        howToThink: 'Với 6 bit b₁b₂b₃b₄b₅b₆: 2 bit ngoài cùng (b₁b₆) = HÀNG (0..3); 4 bit kẹp giữa (b₂b₃b₄b₅) = CỘT (0..15).',
        slidePage: 'tr. 107, 112',
      },
      {
        trap: 'Tưởng giải mã DES cần đảo ngược S-box/hàm f & quên tráo R₁₆L₁₆',
        howToThink: 'Nhờ Feistel + XOR, giải mã chạy y hệt bộ máy mã hóa nhưng nạp khóa ngược K₁₆→K₁; cuối vòng 16 phải đổi chỗ R₁₆L₁₆ trước IP⁻¹.',
        slidePage: 'tr. 102, 118',
      },
      {
        trap: 'Đảo số khóa yếu / nửa yếu & nhầm Triple-DES là E–E–E',
        howToThink: 'DES có 4 khóa yếu (E_K = D_K) và 6 cặp nửa yếu (12 khóa); 3DES chạy E–D–E để tương thích ngược DES đơn khi K₁ = K₂.',
        slidePage: 'tr. 31, 120–121',
      },
    ],
  },
  {
    id: 'slide-7',
    order: 7,
    shortTitle: 'Bài 5',
    title: 'Quản lý, pháp luật và chính sách ATTT',
    pdfFile: 'bai_5_quan_ly_va_chinh_sach.pdf',
    pageCount: 19,
    status: 'ready',
    topology: 'governance',
    summary:
      'Tiến trình quản lý ATTT, 4 phương pháp đánh giá & 9 bước phân tích chi tiết rủi ro, phân loại kiểm soát & 7 bước thực thi, bộ chuẩn ISO/IEC 27000, pháp luật quốc tế–Việt Nam và đạo đức ATTT.',
    sections: [
      {
        id: 'b7-s1',
        title: '7.1. Khái quát về quản lý ATTT & Chu trình liên tục',
        slidePages: 'tr. 1–2 (sl. 4–8)',
        summary:
          'Tài sản ATTT, bản chất tiến trình quản lý rủi ro ở mức chi phí phù hợp, 3 câu hỏi cốt lõi, 3 khâu triển khai và vòng lặp PDCA trong ISO/IEC 27001:2005.',
        blocks: [
          {
            title: '1. Tài sản (Asset) & Bản chất của Quản lý ATTT',
            badge: 'tr. 1 (sl. 4)',
            items: [
              {
                tone: 'sky',
                label: 'Tài sản (Asset) trong ATTT',
                text: 'Không chỉ là dữ liệu mà gồm mọi thông tin, thiết bị hoặc thành phần hỗ trợ hoạt động liên quan đến thông tin:',
                subItems: [
                  'Phần cứng: máy chủ, các thiết bị mạng…',
                  'Phần mềm: hệ điều hành, các phần mềm máy chủ dịch vụ…',
                  'Thông tin: dữ liệu khách hàng, nhà cung cấp, hoạt động kinh doanh…',
                ],
              },
              {
                tone: 'emerald',
                label: 'Quản lý ATTT (Information Security Management)',
                text: 'Là một tiến trình (process) nhằm đảm bảo các tài sản quan trọng của cơ quan, tổ chức, doanh nghiệp được bảo vệ đầy đủ với chi phí phù hợp.',
                subItems: [
                  'Điểm mấu chốt là 2 chữ "tiến trình" (lặp lại liên tục, không làm một lần rồi bỏ) và "chi phí phù hợp" (kéo rủi ro về mức chấp nhận được tương xứng giá trị tài sản, không nhằm triệt tiêu rủi ro về 0 bằng mọi giá).',
                ],
              },
            ],
          },
          {
            title: '2. Ba câu hỏi cốt lõi & Ba khâu triển khai',
            badge: 'tr. 2 (sl. 5)',
            items: [
              {
                tone: 'sky',
                label: '3 câu hỏi phải trả lời được',
                text: 'Mọi hệ thống quản lý ATTT đều xoay quanh:',
                subItems: [
                  '1. Những tài sản nào cần được bảo vệ?',
                  '2. Những đe dọa nào có thể có đối với các tài sản này?',
                  '3. Những biện pháp nào có thể thực hiện để ứng phó với các đe dọa đó?',
                ],
              },
              {
                label: '3 khâu triển khai chính',
                text: 'Quá trình cần thực hiện liên tục theo chu trình do công nghệ và môi trường xuất hiện rủi ro thay đổi nhanh:',
                subItems: [
                  'Xác định rõ mục đích đảm bảo ATTT và hồ sơ tổng hợp về các rủi ro.',
                  'Đánh giá rủi ro đối với từng tài sản ATTT cần bảo vệ.',
                  'Xác định và triển khai các biện pháp quản lý, kỹ thuật kiểm soát để giảm rủi ro về mức chấp nhận được.',
                ],
              },
            ],
          },
          {
            title: '3. Giới thiệu sớm ISO/IEC 27000 & Chu trình PDCA',
            badge: 'tr. 2 (sl. 6–8)',
            intro: 'Slide giới thiệu bộ chuẩn quản lý ATTT ISO/IEC 27000 (gồm các chuẩn con 27000 đến 27006) và chu trình Plan–Do–Check–Act (PDCA) của ISO/IEC 27001:2005:',
            ordered: true,
            items: [
              {
                tone: 'sky',
                label: 'Plan (Lập kế hoạch)',
                text: 'Thiết lập các chính sách, mục đích, tiến trình và thủ tục ATTT; thực hiện đánh giá rủi ro; xây dựng kế hoạch xử lý rủi ro (chọn biện pháp kiểm soát hoặc chấp nhận rủi ro).',
              },
              {
                tone: 'emerald',
                label: 'Do (Thực thi)',
                text: 'Thực thi kế hoạch xử lý rủi ro vào thực tế.',
              },
              {
                tone: 'amber',
                label: 'Check (Kiểm tra)',
                text: 'Giám sát và duy trì (rà soát) hiệu quả của kế hoạch xử lý rủi ro.',
              },
              {
                tone: 'sky',
                label: 'Act (Hành động)',
                text: 'Duy trì và cải thiện quá trình quản lý ATTT, đáp ứng các thay đổi đã được nhận dạng và các sự cố.',
              },
            ],
            example: {
              title: 'Ví dụ thực tế — Chuỗi nhà thuốc lưu hồ sơ đơn thuốc trên đám mây',
              content:
                'Thay vì mua tường lửa doanh nghiệp quá đắt để bảo vệ cả máy in hóa đơn (chi phí bất hợp lý), chuỗi nhà thuốc xác định máy chủ dữ liệu khách hàng là tài sản trọng yếu, đánh giá nguy cơ bị đánh cắp/mã hóa dữ liệu rồi áp dụng phân quyền + sao lưu định kỳ + mã hóa ở mức chi phí phù hợp. Mỗi lần mở chi nhánh hoặc nâng cấp phần mềm bán hàng, vòng PDCA lại quay lại từ bước đánh giá rủi ro.',
            },
          },
        ],
        twoLayerNotes: [
          {
            title: 'Phạm vi Tài sản (tr. 1, sl. 4 vs thực tế)',
            slideSays: 'Slide 4 (tr. 1) liệt kê 3 nhóm ví dụ chính: Phần cứng, Phần mềm, Thông tin.',
            standardTruth:
              'Trong chuẩn ISO/IEC 27005 — và ngay chính Bước 1 của slide 20 (tr. 5) — tài sản cần xem xét còn mở rộng sang con người, giao diện, dịch vụ và sứ mệnh/uy tín tổ chức.',
          },
          {
            title: 'Phiên bản ISO/IEC 27000 & vị trí "Xây dựng kế hoạch xử lý rủi ro" trong PDCA',
            slideSays:
              'Slide gắn chặt ISO/IEC 27001:2005 với chu trình PDCA và liệt kê năm ban hành 2005–2010 (27000:2009, 27001:2005, 27002:2005, 27003:2010, 27004:2009, 27005:2008, 27006:2007). Đồng thời slide 8 (tr. 2) đặt "Xây dựng kế hoạch xử lý rủi ro" vào pha Plan.',
            standardTruth:
              'Phiên bản hiện hành là ISO/IEC 27001:2022 (từ bản 2013 ISO không còn bắt buộc duy nhất mô hình PDCA). Riêng ngay trong nội bộ bài này ở Phần 5.2 (sl. 50–51, tr. 13), tác giả trích sát nguyên văn ISO/IEC 27001:2005 mục 4.2.2a nên lại đặt "Xây dựng kế hoạch xử lý rủi ro" ở đầu pha Do (Plan chỉ chọn phương án xử lý và lập Tuyên bố áp dụng). Khi thi cần đọc rõ ngữ cảnh câu hỏi theo 5.1.1 hay 5.2.',
          },
        ],
        mentalModel: [
          'Quản lý ATTT ≠ loại bỏ rủi ro về 0: mục tiêu là kéo rủi ro về mức chấp nhận được với chi phí phù hợp.',
          'Luôn nhớ 3 câu hỏi gốc: Bảo vệ tài sản gì? → Đối mặt đe dọa nào? → Dùng biện pháp nào?',
          'Chú ý ngữ cảnh câu hỏi PDCA: định nghĩa khái quát (sl. 8) vs nguyên văn ISO 27001:2005 (sl. 50–51).',
        ],
      },
      {
        id: 'b7-s2',
        title: '7.2. Đánh giá rủi ro ATTT & 4 phương pháp tiếp cận',
        slidePages: 'tr. 3–5 (sl. 9–18)',
        summary:
          'Vai trò của đánh giá rủi ro trong quản lý rủi ro và bảng so sánh chi tiết 4 phương pháp: Đường cơ sở, Không chính thức, Phân tích chi tiết và Kết hợp.',
        blocks: [
          {
            title: '1. Vai trò của Đánh giá rủi ro ATTT (Security Risk Assessment)',
            badge: 'tr. 3 (sl. 9)',
            items: [
              {
                tone: 'sky',
                text: 'Là một bộ phận quan trọng nằm bên trong vấn đề quản lý rủi ro (không phải toàn bộ quản lý rủi ro).',
              },
              {
                text: 'Rà soát từng tài sản để nhận dạng rủi ro và đánh giá mức rủi ro, làm căn cứ trả lời 2 việc: (1) xác định mức rủi ro chấp nhận được với từng loại tài sản, và (2) đề xuất biện pháp kiểm soát giữ rủi ro trong ngưỡng đó với chi phí phù hợp.',
              },
            ],
          },
          {
            title: '2. So sánh 4 phương pháp tiếp cận đánh giá rủi ro',
            badge: 'tr. 3–5 (sl. 10–18)',
            table: {
              title: 'Bảng so sánh 4 phương pháp tiếp cận đánh giá rủi ro (tr. 3–5, sl. 10–18)',
              headers: ['Phương pháp', 'Bản chất triển khai', 'Ưu điểm nổi bật', 'Nhược điểm / Rủi ro', 'Quy mô phù hợp'],
              rows: [
                [
                  'Đường cơ sở (Baseline) — sl. 11–12',
                  'Áp ngay bộ kiểm soát cơ bản từ tài liệu chuẩn, quy tắc thực hành, best practices của ngành mà không phân tích sâu rủi ro riêng.',
                  'Không tốn chi phí/tài nguyên cho đánh giá chính thức; 1 bộ biện pháp nhân bản nhanh cho nhiều hệ thống.',
                  'Không xét kỹ đặc thù rủi ro từng nơi; chuẩn chung dễ lệch (quá cao → tốn kém, quá thấp → mất an toàn).',
                  'Nhỏ, nguồn lực hạn chế.',
                ],
                [
                  'Không chính thức (Informal) — sl. 13–14',
                  'Phân tích không chính thức nhờ kinh nghiệm chuyên gia nội bộ hoặc tư vấn ngoài; KHÔNG đánh giá toàn diện mọi tài sản.',
                  'Nhanh, chi phí thấp, không đòi hỏi kỹ năng phân tích rủi ro chuyên sâu; chính xác và sát hệ thống hơn Baseline.',
                  'Không toàn diện nên dễ bỏ sót rủi ro nghiêm trọng; kết quả dễ phụ thuộc quan điểm cá nhân.',
                  'Nhỏ và vừa, nguồn lực tương đối hạn chế.',
                ],
                [
                  'Phân tích chi tiết (Detailed) — sl. 15–16',
                  'Đánh giá toàn diện, chính thức theo nhiều giai đoạn (tài sản → đe dọa & lỗ hổng → xác suất & hậu quả → chọn biện pháp).',
                  'Hiểu sâu từng rủi ro, lý giải thuyết phục chi phí đầu tư kiểm soát; hồ sơ nền tốt nhất khi nâng cấp, sửa đổi hệ thống.',
                  'Tốn nhiều thời gian, nguồn lực, chuyên gia trình độ cao; dễ gây chậm trễ việc triển khai bảo vệ.',
                  'Chính phủ (dịch vụ thiết yếu), tổ chức lớn, hạ tầng truyền thông quốc gia.',
                ],
                [
                  'Kết hợp (Combined) — sl. 17–18',
                  '3 tầng nối tiếp: (1) Baseline cho toàn hệ thống → (2) Informal cho thành phần rủi ro cao/trọng yếu → (3) Detailed toàn hệ thống.',
                  'Sớm tạo lớp bảo vệ hợp lý; dễ được cấp quản lý ủng hộ; giảm chi phí cho đa số tổ chức.',
                  'Nếu đánh giá khái quát ban đầu sai lệch sẽ áp kiểm soát không phù hợp, gây rủi ro trong lúc chờ đánh giá chi tiết.',
                  'Vừa và lớn.',
                ],
              ],
            },
            example: {
              title: 'Ví dụ 4 bối cảnh tương ứng 4 phương pháp',
              content: [
                'Tiệm kế toán 10 nhân viên: áp bộ chuẩn bật tường lửa, cập nhật Windows, cài antivirus (Baseline).',
                'Công ty phần mềm 40 người: nhờ trưởng nhóm kỹ thuật rà nhanh server mã nguồn, bỏ qua máy chấm công (Informal).',
                'Ngân hàng nhà nước / viễn thông quốc gia: chạy quy trình chính thức toàn diện để bảo vệ hạ tầng thanh toán và giải trình ngân sách lớn (Detailed).',
                'Sàn thương mại điện tử cỡ vừa–lớn: phủ cấu hình chuẩn toàn bộ máy chủ → chuyên gia rà gấp cổng thanh toán → phân tích chi tiết toàn hệ thống (Combined).',
              ],
            },
          },
        ],
        diagrams: [
          {
            id: 'b7-risk-approaches',
            caption: 'Hình 7.1: Bậc thang chi phí/quy mô của 3 phương pháp độc lập và luồng 3 tầng của Phương pháp kết hợp (tr. 3–5, sl. 10–18)',
          },
        ],
        twoLayerNotes: [
          {
            title: 'Dịch thuật dễ gây hiểu ngược cụm "đánh giá ở mức cao" (tr. 5, sl. 18)',
            slideSays:
              'Slide 18 ghi nhược điểm của phương pháp kết hợp là "đánh giá ở mức cao trong giai đoạn đầu không chính xác" và ưu điểm là "bắt đầu bằng việc đánh giá rủi ro ở mức cao dễ nhận được sự ủng hộ của cấp quản lý".',
            standardTruth:
              'Cụm "ở mức cao" dịch sát chữ từ tiếng Anh "high-level risk assessment" — mang nghĩa đánh giá ở tầm tổng quan / khái quát (nhanh, chưa đi vào chi tiết), KHÔNG phải "đánh giá chuyên sâu trình độ cao". Hiểu đúng nghĩa tổng quan/khái quát thì logic ở slide 18 hoàn toàn khớp.',
          },
        ],
        mentalModel: [
          'Nhỏ + áp chuẩn chung sẵn có → Đường cơ sở (Baseline).',
          'Nhỏ/vừa + chuyên gia xem nhanh, không toàn diện → Không chính thức (Informal).',
          'Lớn / chính phủ / hạ tầng quốc gia + chính thức, giải trình chi phí → Phân tích chi tiết (Detailed).',
          'Vừa/lớn + làm nhanh 3 tầng nối tiếp → Kết hợp (Combined): Baseline → Informal → Detailed.',
        ],
      },
      {
        id: 'b7-s3',
        title: '7.3. Quy trình 9 bước Phân tích chi tiết rủi ro ATTT',
        slidePages: 'tr. 5–7 (sl. 19–27)',
        summary:
          'Cấu trúc 3 chặng dữ liệu và bảng Đầu vào – Đầu ra của 9 bước phân tích chi tiết rủi ro theo mô hình NIST SP 800-30 (2002).',
        blocks: [
          {
            title: 'Chặng 1 — Thu thập dữ liệu nền tảng (Bước 1 → Bước 4)',
            badge: 'tr. 5–6 (sl. 20–23)',
            ordered: true,
            items: [
              {
                tone: 'sky',
                label: 'Bước 1: Mô tả đặc điểm hệ thống (sl. 20)',
                text: 'Khảo sát phần cứng, phần mềm, giao diện, dữ liệu/thông tin, con người và sứ mệnh để xác định ranh giới & chức năng, tính trọng yếu và tính nhạy cảm.',
              },
              {
                tone: 'sky',
                label: 'Bước 2: Nhận dạng các mối đe dọa (sl. 21)',
                text: 'Tổng hợp từ lịch sử tấn công, dữ liệu tổ chức chuyên ATTT và truyền thông đại chúng để lập báo cáo các mối đe dọa.',
              },
              {
                tone: 'sky',
                label: 'Bước 3: Nhận dạng các lỗ hổng bảo mật (sl. 22)',
                text: 'Đối chiếu báo cáo đánh giá rủi ro đã có, nhận xét kiểm toán, yêu cầu an ninh và kết quả kiểm tra an ninh để lập danh sách lỗ hổng tiềm tàng.',
              },
              {
                tone: 'amber',
                label: 'Bước 4: Phân tích các kiểm soát (sl. 23)',
                text: 'Rà soát các kiểm soát hiện có VÀ các kiểm soát được lập kế hoạch để lập danh sách "lá chắn" hiện tại.',
              },
            ],
          },
          {
            title: 'Chặng 2 — Định lượng & Xác định mức rủi ro (Bước 5 → Bước 7)',
            badge: 'tr. 6–7 (sl. 24–26)',
            items: [
              {
                tone: 'amber',
                label: 'Bước 5: Xác định xác suất rủi ro (sl. 24)',
                text: 'Ghép động cơ & khả năng nguồn đe dọa (B2), bản chất lỗ hổng (B3) và kiểm soát HIỆN CÓ (B4) để đánh giá xác suất rủi ro.',
              },
              {
                tone: 'rose',
                label: 'Bước 6: Phân tích các ảnh hưởng (sl. 25)',
                text: 'Đo thiệt hại khi vi phạm toàn vẹn (I), sẵn dùng (A) và bí mật (C) dựa trên ảnh hưởng sứ mệnh, tầm quan trọng tài sản/dữ liệu và tính nhạy cảm dữ liệu (B1).',
              },
              {
                tone: 'rose',
                label: 'Bước 7: Xác định các rủi ro (sl. 26)',
                text: 'Ghép khả năng bị khai thác (B5), tầm quan trọng ảnh hưởng (B6) và sự phù hợp của kiểm soát hiện có HOẶC theo kế hoạch (B4) để chốt danh sách rủi ro và mức rủi ro liên quan.',
              },
            ],
          },
          {
            title: 'Chặng 3 — Khuyến nghị & Lập hồ sơ (Bước 8 → Bước 9)',
            badge: 'tr. 7 (sl. 27)',
            items: [
              {
                tone: 'emerald',
                label: 'Bước 8: Đề xuất các kiểm soát (sl. 27)',
                text: 'Đề xuất các biện pháp xử lý, kiểm soát rủi ro để đưa rủi ro xuống mức chấp nhận được (Đầu vào bổ sung bên ngoài: Không).',
              },
              {
                tone: 'emerald',
                label: 'Bước 9: Viết tài liệu kết quả phân tích (sl. 27)',
                text: 'Xuất Báo cáo đánh giá rủi ro chính thức phục vụ lãnh đạo ra quyết định (Đầu vào bổ sung bên ngoài: Không).',
              },
            ],
            table: {
              title: 'Bảng Đầu vào – Đầu ra của 9 bước (tr. 5–7, sl. 20–27)',
              headers: ['Bước', 'Tên bước', 'Đầu vào (theo slide)', 'Đầu ra (theo slide)'],
              rows: [
                ['1', 'Mô tả đặc điểm hệ thống', 'Phần cứng, phần mềm, giao diện; Dữ liệu/thông tin; Con người; Sứ mệnh hệ thống', 'Ranh giới & chức năng; Tính trọng yếu; Tính nhạy cảm'],
                ['2', 'Nhận dạng mối đe dọa', 'Lịch sử tấn công; Dữ liệu tổ chức chuyên ATTT; Truyền thông đại chúng', 'Báo cáo các mối đe dọa đối với hệ thống'],
                ['3', 'Nhận dạng lỗ hổng bảo mật', 'Báo cáo ĐGRR đã có; Nhận xét kiểm toán; Yêu cầu an ninh; Kết quả kiểm tra an ninh', 'Danh sách lỗ hổng bảo mật tiềm tàng'],
                ['4', 'Phân tích các kiểm soát', 'Các kiểm soát hiện có; Các kiểm soát được lập kế hoạch', 'Danh sách kiểm soát hiện có và được lập kế hoạch'],
                ['5', 'Xác định xác suất rủi ro', 'Động cơ nguồn đe dọa; Khả năng đe dọa; Bản chất lỗ hổng; Kiểm soát hiện có', 'Đánh giá xác suất rủi ro'],
                ['6', 'Phân tích các ảnh hưởng', 'Ảnh hưởng sứ mệnh; Tầm quan trọng tài sản; Tầm quan trọng dữ liệu; Tính nhạy cảm dữ liệu', 'Đánh giá các ảnh hưởng (vi phạm CIA)'],
                ['7', 'Xác định các rủi ro', 'Khả năng bị khai thác; Tầm quan trọng ảnh hưởng; Sự phù hợp của kiểm soát hiện có/kế hoạch', 'Các rủi ro và các mức rủi ro liên quan'],
                ['8', 'Đề xuất các kiểm soát', 'Không (không cần nguồn ngoài mới)', 'Đề xuất các biện pháp xử lý, kiểm soát rủi ro'],
                ['9', 'Viết tài liệu kết quả phân tích', 'Không (không cần nguồn ngoài mới)', 'Báo cáo đánh giá rủi ro'],
              ],
            },
            example: {
              title: 'Ví dụ 9 bước cho cổng đăng ký học phần đại học',
              content:
                'B1 khoanh vùng web + CSDL điểm (I và A cực trọng yếu) → B2 nhận diện DDoS & SQLi → B3 rà báo cáo pentest cũ thấy lỗi lọc đầu vào → B4 mới có tường lửa cơ bản, chưa có WAF → B5 xác suất Cao → B6 mất toàn vẹn điểm là Nghiêm trọng → B7 chốt rủi ro Cao → B8 đề xuất vá mã + WAF → B9 xuất Báo cáo ĐGRR trình Ban giám hiệu.',
            },
          },
        ],
        diagrams: [
          {
            id: 'b7-9step-risk-analysis',
            caption: 'Hình 7.2: Đường ống dữ liệu 3 chặng của quy trình 9 bước phân tích chi tiết rủi ro (tr. 5–7, sl. 19–27)',
          },
        ],
        twoLayerNotes: [
          {
            title: 'Nguồn chuẩn NIST SP 800-30 & ý nghĩa "Vào: Không" ở Bước 8–9',
            slideSays: 'Slide không nêu tên chuẩn ngay tại 5.1.3 và ghi đúng một chữ "Vào: Không" cho cả Bước 8 lẫn Bước 9 (tr. 7, sl. 27).',
            standardTruth:
              'Đây chính là mô hình NIST SP 800-30 (2002) (bản Rev.1 năm 2012 gộp còn 4 bước lớn: Prepare → Conduct → Communicate → Maintain). Ở bảng gốc, cột Input chỉ liệt kê các nguồn dữ liệu BỔ SUNG từ bên ngoài; B8 và B9 vẫn tiêu thụ trực tiếp kết quả nội tại của B7 (và B1–B8) nhưng không cần nạp thêm nguồn ngoài mới.',
          },
        ],
        mentalModel: [
          'Tính Xác suất (B5) = Đe dọa (B2) + Lỗ hổng (B3) + Kiểm soát HIỆN CÓ (B4).',
          'Tính Ảnh hưởng (B6) = Quay về độ trọng yếu/nhạy cảm tài sản (B1) xét theo CIA.',
          'Chốt Rủi ro (B7) = B5 + B6 + B4 (cả hiện có lẫn kế hoạch).',
          'Đừng lẫn B4 (kiểm kê hiện trạng) với B8 (đề xuất mới — vẫn chưa phải Thực thi).',
        ],
      },
      {
        id: 'b7-s4',
        title: '7.4. Phân loại Kiểm soát ATTT',
        slidePages: 'tr. 8–9 (sl. 29–35)',
        summary:
          'Ba thuật ngữ tương đương (Control / Safeguard / Countermeasure) và cách tách 6 loại kiểm soát theo 2 trục trực giao: bản chất thực thi và chức năng tác động.',
        blocks: [
          {
            title: '1. Ba thuật ngữ tương đương & Khái niệm chung',
            badge: 'tr. 8 (sl. 29)',
            items: [
              {
                tone: 'sky',
                text: 'Ba thuật ngữ Kiểm soát (Control), Đảm bảo an toàn (Safeguard) và Biện pháp đối phó (Countermeasure) có thể dùng tương đương, tráo đổi cho nhau trong quản lý ATTT.',
              },
              {
                text: 'Là phương tiện để quản lý rủi ro (chính sách, thủ tục, hướng dẫn, thực tế vận hành hoặc cấu trúc tổ chức); có thể mang bản chất quản lý hành chính, kỹ thuật hoặc luật pháp.',
              },
            ],
          },
          {
            title: '2. Tách 6 loại kiểm soát theo 2 trục phân loại trực giao',
            badge: 'tr. 8–9 (sl. 30–35)',
            tables: [
              {
                title: 'Bảng A — Phân loại theo bản chất / chủ thể thực thi',
                headers: ['Loại kiểm soát', 'Bản chất & Trọng tâm', 'Chủ thể / Phương tiện chính', 'Ví dụ tiêu biểu'],
                rows: [
                  [
                    'Quản lý (Management) — sl. 31',
                    'Tập trung vào chính sách, lập kế hoạch, hướng dẫn và chuẩn ATTT; định hướng việc lựa chọn kiểm soát vận hành & kỹ thuật.',
                    'Lĩnh vực quản lý (lãnh đạo, phòng ATTT)',
                    'Chính sách mật khẩu, kế hoạch ứng phó sự cố, đánh giá rủi ro định kỳ.',
                  ],
                  [
                    'Vận hành (Operational) — sl. 32',
                    'Thực thi chính xác chính sách/chuẩn, đảm bảo nhất quán vận hành ATTT và khắc phục khiếm khuyết vận hành.',
                    'CHỦ YẾU BỞI CON NGƯỜI (hơn là bởi hệ thống)',
                    'Đào tạo nhận thức, quy trình bàn giao thiết bị, kiểm tra log thủ công, bảo vệ vật lý.',
                  ],
                  [
                    'Kỹ thuật (Technical) — sl. 33',
                    'Dùng biện pháp an ninh bảo vệ thông tin nhạy cảm & chức năng trọng yếu (từ đơn giản đến phức tạp).',
                    'PHẦN CỨNG VÀ PHẦN MỀM trong hệ thống',
                    'Xác thực, trao quyền, kiểm soát truy nhập, mã hóa, tường lửa.',
                  ],
                ],
              },
              {
                title: 'Bảng B — Phân loại theo chức năng / thời điểm tác động',
                headers: ['Loại kiểm soát', 'Vai trò & Cách thức tác động', 'Ví dụ tiêu biểu'],
                rows: [
                  [
                    'Hỗ trợ (Supportive) — sl. 34',
                    'Các kiểm soát chung nằm ở lớp dưới, có quan hệ với và được sử dụng bởi nhiều kiểm soát khác.',
                    'Hạ tầng định danh/xác thực nền, PKI, quản lý khóa, đồng bộ thời gian NTP.',
                  ],
                  [
                    'Ngăn ngừa (Preventive) — sl. 34',
                    'Ngăn chặn vi phạm an ninh xảy ra bằng cách khắc chế nỗ lực vi phạm chính sách hoặc khai thác lỗ hổng.',
                    'Tường lửa chặn gói tin xấu, RBAC, khóa tài khoản sai mật khẩu.',
                  ],
                  [
                    'Phát hiện và phục hồi (Detection & Recovery) — sl. 35',
                    'Gồm 2 nhiệm vụ: (1) cảnh báo vi phạm / nỗ lực vi phạm / khai thác lỗ hổng, và (2) phục hồi tài nguyên tính toán bị ảnh hưởng.',
                    'IDS cảnh báo xâm nhập, rà soát log (phát hiện); sao lưu backup, khôi phục thảm họa (phục hồi).',
                  ],
                ],
              },
            ],
            example: {
              title: 'Ví dụ giao điểm 2 trục thực tế',
              content: [
                'Tường lửa = Kỹ thuật (phần cứng/phần mềm) + Ngăn ngừa (chặn truy cập trái phép trước khi lọt vào).',
                'Kiểm toán viên rà log thủ công hàng tuần = Vận hành (con người làm) + Phát hiện (tìm dấu hiệu vi phạm).',
                'Hạ tầng khóa công khai PKI / định danh nền = Kỹ thuật + Hỗ trợ (nền tảng cho mã hóa, chữ ký số, xác thực).',
              ],
            },
          },
        ],
        diagrams: [
          {
            id: 'b7-control-matrix',
            caption: 'Hình 7.3: Ma trận 2 trục trực giao kết hợp 6 nhóm kiểm soát ATTT kèm ví dụ giao điểm (tr. 8–9, sl. 29–35)',
          },
        ],
        twoLayerNotes: [
          {
            title: 'Liệt kê phẳng trên slide vs 2 trục chuẩn hiện đại (tr. 8–9, sl. 30–35)',
            slideSays:
              'Slide 30 (tr. 8) liệt kê phẳng 6 loại kiểm soát nối tiếp nhau và gộp chung Phát hiện & Phục hồi (Detection and recovery) thành một nhóm duy nhất (theo khung NIST SP 800-30 bản 2002).',
            standardTruth:
              'Thực chất 6 loại này thuộc 2 trục phân loại trực giao — một biện pháp thường mang đồng thời 1 nhãn ở Bảng A và 1 nhãn ở Bảng B. Chuẩn hiện đại (NIST SP 800-53 / CIS) còn tách riêng Detective khỏi Corrective/Recovery và bổ sung Deterrent (răn đe), Compensating (bù đắp).',
          },
        ],
        mentalModel: [
          'Hỏi "ai/cái gì thực thi?" → Chính sách = Quản lý; Con người làm theo thủ tục = Vận hành; HW/SW = Kỹ thuật.',
          'Hỏi "tác động lúc nào?" → Lớp nền dùng chung = Hỗ trợ; Chặn trước = Ngăn ngừa; Cảnh báo & khôi phục = Phát hiện & phục hồi.',
        ],
      },
      {
        id: 'b7-s5',
        title: '7.5. Thực thi quản lý ATTT, Security Plan & Thực thi tiếp tục',
        slidePages: 'tr. 7, 9–11 (sl. 28, 36–44)',
        summary:
          '2 pha của thực thi quản lý ATTT, 7 bước tuần tự (nhấn mạnh CBA đứng trước lựa chọn), 8 mục của Kế hoạch đảm bảo an toàn (NIST 2002) và 4 trụ cột Follow-up.',
        blocks: [
          {
            title: '1. Bức tranh 2 pha & 7 bước thực thi tuần tự',
            badge: 'tr. 7, 9–10 (sl. 28, 36, 39)',
            intro: 'Sau đánh giá rủi ro, Thực thi quản lý ATTT gồm 2 pha: Thực thi (Implementation) và Thực thi tiếp tục (Follow-up). Quá trình thực thi đi qua 7 bước:',
            ordered: true,
            items: [
              { text: 'Sắp xếp các hành động theo trật tự ưu tiên (rủi ro nghiêm trọng nhất trước).' },
              { text: 'Đánh giá các lựa chọn kiểm soát được khuyến nghị (từ báo cáo đánh giá rủi ro).' },
              { tone: 'amber', label: 'Phân tích lợi ích – chi phí (Cost–Benefit Analysis)', text: 'Cân đối giữa chi phí triển khai và thiệt hại giảm được (bắt buộc đứng TRƯỚC bước lựa chọn).' },
              { tone: 'emerald', text: 'Lựa chọn các kiểm soát tối ưu sau khi cân nhắc lợi ích – chi phí.' },
              { text: 'Giao trách nhiệm cho các thành viên tham gia.' },
              { tone: 'sky', text: 'Xây dựng kế hoạch đảm bảo an toàn (Security Plan).' },
              { tone: 'emerald', label: 'Thực thi các kiểm soát đã chọn', text: 'Gắn chặt với 2 tầng đào tạo: nâng cao ý thức ATTT cho nhân viên nói chung và đào tạo chuyên sâu cho nhân viên ATTT (sl. 39).' },
            ],
          },
          {
            title: '2. Kế hoạch đảm bảo an toàn (Security Plan — NIST 2002)',
            badge: 'tr. 10 (sl. 37–38)',
            intro: 'Tài liệu chỉ rõ 3 yếu tố nền tảng (phần việc, tài nguyên, nhân sự chịu trách nhiệm) để cải thiện nhanh các vấn đề từ hồ sơ đánh giá rủi ro. Nên gồm 8 thông tin chi tiết:',
            items: [
              {
                tone: 'sky',
                label: '8 thành phần theo NIST (2002)',
                text: 'Danh mục đầy đủ trong Security Plan:',
                subItems: [
                  '1. Các rủi ro (kết hợp tài sản / mối đe dọa / lỗ hổng).',
                  '2. Các kiểm soát được khuyến nghị (từ đánh giá rủi ro).',
                  '3. Các hành động ưu tiên cho mỗi rủi ro.',
                  '4. Các kiểm soát được chọn (dựa trên phân tích lợi ích – chi phí).',
                  '5. Các tài nguyên cần có cho thực thi các kiểm soát đã chọn.',
                  '6. Nhân sự chịu trách nhiệm.',
                  '7. Ngày bắt đầu và kết thúc việc thực thi.',
                  '8. Các yêu cầu bảo trì và các nhận xét khác.',
                ],
              },
            ],
          },
          {
            title: '3. Bốn trụ cột của Thực thi tiếp tục (Implementation Follow-up)',
            badge: 'tr. 10–11 (sl. 40–44)',
            intro: 'Lặp lại liên tục để đáp ứng thay đổi môi trường CNTT và rủi ro; bất kỳ thay đổi hệ thống nào cũng cần xem xét lại an ninh và hồ sơ rủi ro:',
            table: {
              title: 'Bảng 4 trụ cột Thực thi tiếp tục (tr. 10–11, sl. 40–44)',
              headers: ['Hoạt động', 'Mục tiêu & Nội dung cốt lõi', 'Điểm nhấn hay ra thi'],
              rows: [
                [
                  'Bảo trì các kiểm soát an ninh (sl. 41)',
                  'Xem xét định kỳ; nâng cấp khi có yêu cầu mới; đảm bảo thay đổi hệ thống không tác động tiêu cực tới kiểm soát; rà soát không bỏ sót đe dọa/lỗ hổng mới.',
                  'Kiểm tra định kỳ & cập nhật theo yêu cầu/đe dọa mới.',
                ],
                [
                  'Kiểm tra hợp chuẩn an ninh (sl. 42)',
                  'Kiểm toán việc quản lý ATTT (do nhân sự bên trong hoặc bên ngoài thực hiện) để đảm bảo phù hợp kế hoạch an ninh.',
                  'Checklist 3 điểm: (1) đã tạo chính sách/kế hoạch; (2) đã chọn kiểm soát phù hợp; (3) đã sử dụng & bảo trì phù hợp.',
                ],
                [
                  'Quản lý thay đổi và cấu hình (sl. 43)',
                  'Quản lý thay đổi: xét đề xuất thay đổi trên 3 mặt (vận hành, tính năng, an toàn). Quản lý cấu hình: lưu vết phiên bản phần cứng/phần mềm qua mỗi lần nâng cấp.',
                  'Thông tin quản lý cấu hình dùng để KHÔI PHỤC (rollback) khi thay đổi/nâng cấp thất bại.',
                ],
                [
                  'Xử lý các sự cố (sl. 44)',
                  'Thủ tục phản ứng sự cố an ninh; gắn với đào tạo ý thức cho người dùng chung và đào tạo chuyên sâu cho chuyên viên ATTT.',
                  'Cả Thực thi (sl. 39) lẫn Xử lý sự cố (sl. 44) đều nhấn mạnh 2 tầng đào tạo.',
                ],
              ],
            },
            example: {
              title: 'Ví dụ xuyên suốt — Vá/nâng cấp phần mềm kế toán',
              content:
                'Ưu tiên lỗi lộ mật khẩu → so sánh nâng cấp MFA vs viết mới → CBA thấy nâng cấp rẻ hơn → chốt chọn & giao trưởng nhóm IT → lập Security Plan hạn 15 ngày → cài đặt & tập huấn (Implementation). Sau đó rà định kỳ hàng quý (Bảo trì), thuê kiểm toán (Hợp chuẩn), lưu số phiên bản HĐH/CSDL trước khi vá để quay lui nếu lỗi (Quản lý thay đổi & cấu hình), và sẵn sàng kịch bản khóa phiên khẩn cấp (Xử lý sự cố).',
            },
          },
        ],
        diagrams: [
          {
            id: 'b7-impl-followup',
            caption: 'Hình 7.4: 7 bước Thực thi quản lý ATTT nối tiếp vòng lặp 4 trụ cột Follow-up (tr. 7, 9–11)',
          },
        ],
        twoLayerNotes: [
          {
            title: 'Câu dịch ngược nghĩa ở mục Bảo trì kiểm soát (tr. 11, sl. 41)',
            slideSays: 'Gạch đầu dòng cuối của sl. 41 ghi: "Các mối đe dọa mới hoặc các lỗ hổng đã không trở thành được biết đến."',
            standardTruth:
              'Đây là câu dịch sát chữ từ nguyên bản tiếng Anh trong NIST SP 800-30 (2002): "new threats or vulnerabilities have not become known" — ý chuẩn là xác minh rằng chưa phát sinh/công bố mối đe dọa hay lỗ hổng mới nào làm suy yếu các kiểm soát hiện có.',
          },
        ],
        mentalModel: [
          'Nhớ chốt thứ tự: Phân tích lợi ích – chi phí (Bước 3) luôn đứng TRƯỚC Lựa chọn kiểm soát (Bước 4).',
          'Trước khi sửa: xét duyệt vận hành/tính năng/an toàn (Quản lý thay đổi). Trong/sau khi sửa: lưu phiên bản để rollback (Quản lý cấu hình).',
        ],
      },
      {
        id: 'b7-s6',
        title: '7.6. Bộ chuẩn quản lý ATTT ISO/IEC 27000',
        slidePages: 'tr. 12–14 (sl. 45–55)',
        summary:
          'Nguồn gốc BS 7799 → ISO 17799 → 27002/27001, so sánh 27001 vs 27002, chi tiết 4 pha PDCA trong ISO/IEC 27001:2005 và toàn bộ các chuẩn con 27000–27015.',
        blocks: [
          {
            title: '1. Nguồn gốc & So sánh ISO/IEC 27001 vs ISO/IEC 27002',
            badge: 'tr. 12 (sl. 46–48)',
            intro: 'Nhánh BS 7799:1 → ISO/IEC 17799 (2000) → 17799:2005 → đổi tên năm 2007 thành ISO/IEC 27002; còn nhánh BS 7799:2 → ISO/IEC 27001:2005.',
            table: {
              title: 'Bảng so sánh ISO/IEC 27001 vs ISO/IEC 27002',
              headers: ['Tiêu chí', 'ISO/IEC 27001 (2005) — sl. 48', 'ISO/IEC 27002 — sl. 46–47'],
              rows: [
                ['Nguồn gốc', 'Từ BS 7799:2.', 'Từ BS 7799:1 → ISO/IEC 17799 (2000/2005), đổi tên 2007.'],
                ['Bản chất vai trò', 'Đặc tả yêu cầu để cài đặt Hệ thống quản lý ATTT (ISMS) và thực thi 27002 theo PDCA.', 'Quy phạm thực hành (Code of Practice), cung cấp 127 điều khuyến nghị nền tảng.'],
                ['Phạm vi chỉ dẫn', 'Chỉ tập trung vào những việc PHẢI làm (What), KHÔNG chỉ cách thức thực hiện (How).', 'Đề ra khuyến nghị / thực tế quản lý rộng để tổ chức tự xây chuẩn riêng.'],
                ['Chứng nhận ISMS', 'Là chuẩn dùng để cấp chứng nhận ISMS.', 'Không dùng độc lập để chứng nhận (tài liệu hướng dẫn/tham khảo).'],
              ],
            },
          },
          {
            title: '2. Chi tiết chu trình PDCA trong ISO/IEC 27001:2005',
            badge: 'tr. 13–14 (sl. 49–53)',
            table: {
              title: 'Chi tiết công việc 4 pha PDCA (ISO/IEC 27001:2005 — sl. 50–53)',
              headers: ['Pha', 'Các công việc cụ thể theo slide', 'Điểm neo dễ ra thi'],
              rows: [
                [
                  '1. Plan (sl. 50)',
                  'Đề ra phạm vi ISMS; chính sách ISMS; hướng tiếp cận ĐGRR; nhận dạng & đánh giá rủi ro; nhận dạng & đánh giá lựa chọn xử lý rủi ro; lựa chọn mục tiêu & biện pháp kiểm soát; chuẩn bị tuyên bố/báo cáo áp dụng.',
                  'Kết thúc pha Plan bằng Tuyên bố/báo cáo áp dụng (SoA); chưa thực thi.',
                ],
                [
                  '2. Do (sl. 51)',
                  'Xây dựng kế hoạch xử lý rủi ro; thực thi kế hoạch xử lý rủi ro; thực thi kiểm soát; đào tạo chuyên môn & giáo dục ý thức; quản lý hoạt động & tài nguyên; thực thi thủ tục phát hiện và phản ứng sự cố.',
                  'Cả lập KH xử lý rủi ro lẫn phát hiện & phản ứng sự cố đều nằm ở Do.',
                ],
                [
                  '3. Check (sl. 52)',
                  'Thủ tục giám sát; đánh giá thường xuyên hiệu quả ISMS; kiểm toán (audits) nội bộ ISMS; đánh giá thường xuyên ISMS bởi bộ phận quản lý; ghi lại hành động & sự kiện ảnh hưởng ISMS.',
                  'Giám sát, kiểm toán nội bộ, rà soát lãnh đạo & ghi nhật ký sự kiện.',
                ],
                [
                  '4. Act (sl. 53)',
                  'Thực hiện cải tiến đã nhận dạng; hành động sửa chữa và ngăn chặn; áp dụng bài học kinh nghiệm; thảo luận kết quả với bên quan tâm; đảm bảo cải tiến đạt mục tiêu.',
                  'Cải tiến liên tục, hành động khắc phục–phòng ngừa & truyền đạt kết quả.',
                ],
              ],
            },
          },
          {
            title: '3. Danh sách đầy đủ các chuẩn con họ ISO/IEC 27000',
            badge: 'tr. 2, 14 (sl. 6, 54–55)',
            table: {
              title: 'Các chuẩn con đã ban hành & dự kiến (bảng sl. 54–55 đối chiếu sl. 6)',
              headers: ['Chuẩn con', 'Bảng sl. 54–55', 'Năm ở sl. 6', 'Vai trò / Nội dung cốt lõi'],
              rows: [
                ['27000', '2009', '2009', 'Khái quát và định nghĩa thuật ngữ cho toàn họ chuẩn.'],
                ['27001', '2005', '2005', 'Đặc tả yêu cầu ISMS (từ BS 7799:2).'],
                ['27002', '2007', '2005', 'Quy phạm thực hành quản lý ATTT (từ ISO/IEC 17799 / BS 7799:1).'],
                ['27003', 'Planned (2010)', '2010', 'Hướng dẫn thực thi ISMS.'],
                ['27004', '2009', '2009', 'Đo kiểm và chỉ số ATTT (Measurements and Metrics).'],
                ['27005', '2008', '2008', 'Quản lý rủi ro ISMS — hỗ trợ 27001, KHÔNG khuyến nghị 1 phương pháp rủi ro cụ thể.'],
                ['27006', '2007', '2007', 'Yêu cầu cho các tổ chức kiểm toán và chứng nhận ISMS.'],
                ['27007', 'Planned', '—', 'Hướng dẫn kiểm toán hệ thống quản lý ISMS.'],
                ['27008', 'Planned', '—', 'Hướng dẫn kiểm toán các kiểm soát an ninh.'],
                ['27013', 'Planned', '—', 'Tích hợp triển khai ISO/IEC 20000-1 (ITSM) và ISO/IEC 27001.'],
                ['27014', 'Planned', '—', 'Khung quản trị ATTT (Governance Framework).'],
                ['27015', 'Planned', '—', 'Hướng dẫn quản lý ATTT cho ngành tài chính và bảo hiểm.'],
              ],
            },
          },
          {
            title: '4. Sự khác biệt & Cách phân biệt các chuẩn ISO/IEC 27000',
            badge: 'Tổng hợp phân biệt',
            intro: 'Để không học vẹt rời rạc từng mã số, xếp cả họ ISO/IEC 27000 vào 4 nhóm vai trò rõ rệt:',
            items: [
              {
                tone: 'emerald',
                label: 'Nhóm Khung gốc & Chứng nhận (ngôn ngữ bắt buộc "shall" / What)',
                text: 'Chuẩn nền tảng và chứng nhận:',
                subItems: [
                  '27000: Từ điển & bản đồ tổng quan cho toàn họ chuẩn — KHÔNG dùng để chứng nhận.',
                  '27001: Xương sống yêu cầu ISMS (điều khoản bắt buộc "shall") — chuẩn duy nhất trong lõi 27000–27015 dùng để cấp chứng nhận ISMS.',
                ],
              },
              {
                tone: 'sky',
                label: 'Nhóm Hướng dẫn triển khai & Vận hành (khuyến nghị "should" / How — không tự chứng nhận)',
                text: 'Hỗ trợ cụ thể hóa ISO/IEC 27001:',
                subItems: [
                  '27002: Cẩm nang giải thích chi tiết từng biện pháp kiểm soát (127 điều cũ; 93 biện pháp bản 2022).',
                  '27003: Sổ tay triển khai dự án để xây dựng và vận hành cả hệ thống ISMS.',
                  '27004: Khung đo lường, giám sát và chỉ số hiệu quả ISMS.',
                  '27005: Phương pháp luận quản lý rủi ro ISMS (hỗ trợ 27001, không ép 1 phương pháp duy nhất).',
                ],
              },
              {
                tone: 'amber',
                label: 'Nhóm Kiểm toán & Cấp chứng chỉ',
                text: 'Tách bạch rõ đối tượng được điều chỉnh:',
                subItems: [
                  '27006: Quy định bắt buộc dành cho tổ chức kiểm toán & cấp chứng nhận (luật chơi cho trọng tài).',
                  '27007: Hướng dẫn kiểm toán hệ thống quản lý ISMS (chính sách, quy trình, lãnh đạo).',
                  '27008: Hướng dẫn kiểm toán / đánh giá kỹ thuật các kiểm soát an ninh (cấu hình, mã nguồn, mạng…).',
                ],
              },
              {
                tone: 'rose',
                label: 'Nhóm Tích hợp, Quản trị & Mở rộng chuyên ngành',
                text: 'Gắn kết đa lĩnh vực:',
                subItems: [
                  '27013: Tích hợp triển khai đồng thời ISO/IEC 20000-1 (ITSM) và ISO/IEC 27001.',
                  '27014: Khung quản trị ATTT cấp lãnh đạo / HĐQT (Governance) — định hướng chiến lược, khác vận hành ISMS hằng ngày.',
                  '27015: Hướng dẫn ngành tài chính & bảo hiểm (có trên slide; thực tế đã bị rút bỏ).',
                  'Mở rộng hiện đại ngoài slide: 27017 (điện toán đám mây), 27018 (PII trên đám mây công cộng), 27701 (PIMS — quyền riêng tư, chứng nhận mở rộng gắn 27001/27002).',
                ],
              },
            ],
            table: {
              title: 'Bảng so sánh trực diện 5 cặp chuẩn dễ nhầm nhất',
              headers: ['Cặp / Nhóm chuẩn', 'Điểm khác biệt cốt lõi', 'Chứng nhận được không?'],
              rows: [
                ['27001 vs 27002', '27001 đặt yêu cầu bắt buộc (What / shall) cho cả ISMS; 27002 là cẩm nang hướng dẫn (How / should) cho từng kiểm soát.', '27001: Có • 27002: Không'],
                ['27002 vs 27003', '27002 đi sâu từng kiểm soát cụ thể (mật khẩu, tường lửa…); 27003 hướng dẫn lộ trình dự án dựng cả ISMS (phạm vi, chính sách, PDCA).', 'Cả hai: Không'],
                ['27006 vs 27007 vs 27008', '27006 = đơn vị cấp chứng chỉ; 27007 = kiểm toán hệ thống quản lý; 27008 = đánh giá kỹ thuật từng kiểm soát.', 'Không cấp cho DN (27006 dành cho tổ chức CN)'],
                ['27001 vs 27014', '27001 = Quản lý (Management) xây & vận hành ISMS; 27014 = Quản trị (Governance) cho HĐQT/lãnh đạo định hướng & giám sát.', '27001: Có • 27014: Không'],
                ['27001 vs 27701 (mở rộng)', '27001 bảo vệ an toàn thông tin chung (CIA); 27701 mở rộng lớp bảo vệ dữ liệu cá nhân / quyền riêng tư (PIMS).', 'Cả hai: Có (27701 mở rộng)'],
              ],
            },
            example: {
              title: 'Ví dụ ẩn dụ — "Xây một tòa nhà ISMS"',
              content:
                '27000 là cuốn từ điển thuật ngữ xây dựng • 27001 là tiêu chuẩn bắt buộc để được nghiệm thu cấp giấy phép • 27003 là sổ tay quản lý tiến độ dự án dựng cả tòa nhà • 27002 là catalogue chọn từng loại khóa cửa, camera, cửa chống cháy • 27005 là phương pháp khảo sát nguy cơ cháy nổ/đột nhập • 27004 là bộ đồng hồ đo hiệu quả an ninh • 27006 là luật dành cho cơ quan cấp phép • 27007 là hướng dẫn thanh tra hồ sơ quản lý • 27008 là hướng dẫn kỹ sư kiểm tra thử từng ổ khóa, từng cánh cửa.',
            },
          },
        ],
        diagrams: [
          {
            id: 'b7-iso27000-pdca',
            caption: 'Hình 7.5: Phả hệ bộ chuẩn ISO/IEC 27000 và vòng lặp PDCA trong ISO/IEC 27001:2005 (tr. 12–14)',
          },
        ],
        twoLayerNotes: [
          {
            title: 'Nhan đề tiếng Anh ở slide 46 & Lệch năm nội bộ (sl. 6 vs sl. 54–55)',
            slideSays:
              'Slide 46 gọi cả họ ISO 27000 là "Code of Practice for Information Security Management"; sl. 6 ghi 27002:2005 & 27003:2010, còn bảng sl. 54–55 ghi 27002 năm 2007 và 27003 đang Planned (Expected 2010).',
            standardTruth:
              '"Code of Practice..." thực chất là nhan đề của riêng ISO/IEC 17799 / 27002 (còn họ 27000 là ISMS family of standards). Năm 2007 là năm 17799:2005 được đổi số hiệu thành 27002; slide bài giảng soạn từ tài liệu giai đoạn 2009–2010.',
          },
          {
            title: 'Lệch vị trí KH xử lý rủi ro & Cập nhật bản 2022',
            slideSays:
              'Slide 8 (5.1.1) đặt "Xây dựng kế hoạch xử lý rủi ro" ở Plan, còn slide 51 (5.2, trích nguyên văn ISO 27001:2005) đặt nó (cùng phát hiện & phản ứng sự cố) ở Do. Slide dùng số liệu 127 điều (27002 cũ) và có 27015.',
            standardTruth:
              'Hiện hành là ISO/IEC 27001:2022 & ISO/IEC 27002:2022 (rút gọn còn 93 biện pháp kiểm soát theo 4 nhóm: Tổ chức, Con người, Vật lý, Công nghệ), và chuẩn 27015 đã bị rút bỏ. Khi thi vẫn bám sát số liệu slide.',
          },
        ],
        mentalModel: [
          '27001 = khung yêu cầu ISMS (What / shall, dùng chứng nhận); 27002 = chi tiết từng kiểm soát (How / should).',
          '27002 (từng kiểm soát cụ thể) ≠ 27003 (dự án dựng cả ISMS); 27001 (quản lý vận hành) ≠ 27014 (quản trị HĐQT).',
          '27005 hỗ trợ rủi ro nhưng KHÔNG ép dùng 1 phương pháp duy nhất.',
          'Bộ ba kiểm toán: 27006 = tổ chức chứng nhận; 27007 = hệ thống quản lý; 27008 = kiểm soát an ninh.',
        ],
      },
      {
        id: 'b7-s7',
        title: '7.7. Pháp luật, Đạo đức, Chính sách, Trách nhiệm tổ chức & 4 kiểu luật',
        slidePages: 'tr. 14–16 (sl. 56–62)',
        summary:
          'So sánh Luật – Đạo đức – Chính sách, 5 yêu cầu bắt buộc của chính sách để chặn lời bào chữa "không biết", Trách nhiệm của tổ chức và 4 kiểu luật.',
        blocks: [
          {
            title: '1. Vai trò nhân viên ATTT & Bảng so sánh Luật – Đạo đức – Chính sách',
            badge: 'tr. 15 (sl. 57–58, 60)',
            intro: 'Nhân viên ATTT phải nắm vững pháp luật hiện hành, làm việc trong khuôn khổ luật định và giáo dục ý thức pháp luật/đạo đức cho quản lý lẫn nhân viên để dùng đúng mục đích công nghệ ATTT.',
            table: {
              title: 'Bảng so sánh Luật (Law) – Đạo đức (Ethics) – Chính sách (Policy)',
              headers: ['Tiêu chí', 'Luật (Law) — sl. 58, 60', 'Đạo đức (Ethics) — sl. 58', 'Chính sách (Policy) — sl. 60'],
              rows: [
                ['Bản chất', 'Điều khoản bắt buộc hoặc cấm hành vi cụ thể (thường xây dựng từ đạo đức).', 'Định nghĩa hành vi xã hội chấp nhận được.', '"Luật" nội bộ về hành vi chấp nhận được tại nơi làm việc, kèm chế tài xử phạt.'],
                ['Nguồn gốc / Phạm vi', 'Cấp quốc gia; một số hành vi phi đạo đức được luật hóa toàn cầu (trộm, cướp, bạo hành…).', 'Dựa trên đặc điểm văn hóa ⇒ khác nhau giữa các dân tộc, nhóm người.', 'Riêng từng tổ chức; cần soạn kỹ, đầy đủ, đúng đắn và công bằng.'],
                ['Cơ quan thực thi', 'Cơ quan chính quyền.', 'KHÔNG do cơ quan chính quyền thực thi.', 'Thực thi trong nội bộ tổ chức.'],
                ['Lời bào chữa "không biết"', 'Luật luôn bắt buộc (không chấp nhận bào chữa).', 'Không có chế tài cưỡng chế nhà nước.', 'Thiếu hiểu biết chính sách LÀ một cách bào chữa chấp nhận được.'],
              ],
            },
          },
          {
            title: '2. Năm yêu cầu bắt buộc của Chính sách',
            badge: 'tr. 16 (sl. 61)',
            intro: 'Để nhân viên không thể bào chữa "tôi không biết chính sách", mọi chính sách ATTT phải đáp ứng 5 yêu cầu:',
            ordered: true,
            items: [
              { tone: 'sky', label: 'Phổ biến (Dissemination)', text: 'Có khả năng phổ biến rộng rãi bằng tài liệu giấy hoặc điện tử.' },
              { tone: 'sky', label: 'Xem xét (Review)', text: 'Nhân viên xem, hiểu được — cần cung cấp trên nhiều ngôn ngữ (VD: tiếng Anh và tiếng địa phương).' },
              { tone: 'sky', label: 'Có thể hiểu (Comprehension)', text: 'Rõ ràng, dễ hiểu; tổ chức cần điều tra/khảo sát mức độ nắm bắt chính sách của nhân viên.' },
              { tone: 'amber', label: 'Tuân thủ (Obligation / Compliance)', text: 'Có cơ chế để nhân viên cam kết thực hiện — ký văn bản cam kết hoặc tick vào ô xác nhận.' },
              { tone: 'emerald', label: 'Áp dụng đồng đều, bình đẳng (Uniform enforcement)', text: 'Nhất quán với MỌI nhân viên, không ưu tiên ngoại lệ nào, kể cả người quản lý.' },
            ],
          },
          {
            title: '3. Trách nhiệm của tổ chức (Organizational Liability) & 4 kiểu luật',
            badge: 'tr. 15–16 (sl. 59, 62)',
            items: [
              {
                tone: 'rose',
                label: 'Trách nhiệm của tổ chức (slide gõ Organization Liaibility — sl. 59)',
                text: 'Mở rộng ngoài phạm vi luật hình sự và luật hợp đồng, gồm trách nhiệm hoàn trả và đền bù cho hành vi sai trái. Nếu nhân viên làm việc phi pháp/phi đạo đức gây thiệt hại cho bên khác, công ty/tổ chức vẫn phải chịu trách nhiệm pháp lý và tài chính.',
              },
            ],
            example: {
              title: 'Ví dụ từ slide 59 — Bảo vệ siêu thị',
              content:
                'Nhân viên bảo vệ siêu thị giam giữ hoặc hành hung khách hàng gây thương tích: nhân viên bảo vệ có thể bị bắt tạm giam để điều tra, đồng thời SIÊU THỊ vẫn phải chịu trách nhiệm đền bù cho khách hàng.',
            },
            table: {
              title: 'Bảng 4 kiểu luật (tr. 16, sl. 62)',
              headers: ['Kiểu luật', 'Phạm vi & Đặc điểm cốt lõi (theo slide)'],
              rows: [
                ['Luật dân sự (Civil Law)', 'Điều chỉnh các quan hệ dân sự giữa các tổ chức và cá nhân trong một quốc gia.'],
                ['Luật hình sự (Criminal Law)', 'Điều chỉnh các hành vi gây hại cho xã hội và nhà nước chủ động thực thi.'],
                ['Luật công cộng (Public Law)', 'Quy định cấu trúc đơn vị hành chính (quốc hội, chính phủ…), quan hệ giữa tổ chức và với chính phủ nước khác. VD: Hiến pháp, luật hành chính.'],
                ['Luật riêng (Private Law)', 'Điều chỉnh quan hệ phạm vi hẹp: gia đình, thương mại, lao động, cá nhân với tổ chức.'],
              ],
            },
          },
        ],
        diagrams: [
          {
            id: 'b7-law-policy-ethics',
            caption: 'Hình 7.6: So sánh 3 trụ cột Đạo đức – Chính sách – Pháp luật cùng Trách nhiệm tổ chức và Quy tắc ứng xử (tr. 15–16, 18)',
          },
        ],
        twoLayerNotes: [
          {
            title: 'Giao thoa 4 kiểu luật & lỗi gõ định nghĩa Public Law (tr. 16, sl. 62)',
            slideSays: 'Slide 62 định nghĩa Public Law gồm cả "quan hệ giữa công dân với công dân" và đặt tiêu chí 4 của chính sách là Obligation (sl. 61).',
            standardTruth:
              '4 kiểu luật thực chất đến từ 2 trục có giao thoa (Civil vs Criminal và Public vs Private). Trong luật học chuẩn, Luật công (Public Law) điều chỉnh quan hệ giữa nhà nước/cơ quan công quyền với công dân; quan hệ công dân với công dân thuộc Private/Civil Law. Ở tiêu chí 4 chính sách, giáo trình gốc tiếng Anh hay dùng từ Compliance.',
          },
        ],
        mentalModel: [
          'Ai thực thi? Không do chính quyền → Đạo đức; Nội bộ → Chính sách; Chính quyền → Pháp luật.',
          'Không biết có được bào chữa? Luật = KHÔNG; Chính sách = CÓ (vì thế bắt buộc đủ 5 yêu cầu sl. 61).',
        ],
      },
      {
        id: 'b7-s8',
        title: '7.8. Hệ thống Pháp luật quốc tế (Mỹ, EU/WTO) & Pháp luật Việt Nam',
        slidePages: 'tr. 16–18 (sl. 63–69)',
        summary:
          '5 nhóm luật ATTT của Hoa Kỳ, các hiệp ước quốc tế (CoE Cybercrime, TRIPS, DMCA) và danh mục luật/nghị định/quyết định ATTT của Việt Nam.',
        blocks: [
          {
            title: '1. Năm nhóm Luật ATTT của Hoa Kỳ & Hiệp ước quốc tế',
            badge: 'tr. 16–17 (sl. 63–67)',
            tables: [
              {
                title: 'Bảng 1: 5 nhóm Luật ATTT của Hoa Kỳ (sl. 63–66)',
                headers: ['Nhóm luật', 'Tên đạo luật & Năm', 'Nội dung trọng tâm (mốc nhớ nhanh)'],
                rows: [
                  ['Tội phạm máy tính', 'CFAA (1986)', 'Quy định tội phạm lừa đảo và lạm dụng máy tính.'],
                  ['Tội phạm máy tính', 'Computer Security Act (1987)', 'Đề ra nguyên tắc đảm bảo an toàn cho hệ thống máy tính.'],
                  ['Tội phạm máy tính', 'National Information Infrastructure Protection Act (1996)', 'Sửa đổi CFAA, tăng khung hình phạt một số tội phạm máy tính đến 20 năm tù.'],
                  ['Tội phạm máy tính', 'USA PATRIOT Act (2001) & bản mở rộng', 'Cấp thêm quyền hạn cho cơ quan chính quyền để phòng chống khủng bố hiệu quả hơn.'],
                  ['Quyền riêng tư', 'Federal Privacy Act (1974)', 'Luật Liên bang Mỹ bảo vệ quyền riêng tư người dùng.'],
                  ['Quyền riêng tư', 'ECPA (1986)', 'Bảo vệ quyền riêng tư trong các giao tiếp điện tử.'],
                  ['Quyền riêng tư', 'HIPAA (1996)', 'Bảo vệ dữ liệu y tế người bệnh; vi phạm phạt đến 250.000 USD hoặc 10 năm tù.'],
                  ['Quyền riêng tư', 'Financial Services Modernization Act / GLBA (1999)', 'Điều chỉnh ATTT của ngân hàng, bảo hiểm và các công ty chứng khoán (slide dịch "hãng an ninh").'],
                  ['Xuất khẩu & gián điệp', 'Economic Espionage Act (1996)', 'Phòng chống giao dịch liên quan bí mật kinh tế và công nghệ.'],
                  ['Xuất khẩu & gián điệp', 'Security and Freedom through Encryption Act (1999)', 'Quy định sử dụng mã hóa trong đảm bảo an toàn và tự do thông tin.'],
                  ['Bản quyền', 'U.S. Copyright Law', 'Điều chỉnh xuất bản, quyền tác giả tài liệu, phần mềm, tài liệu số.'],
                  ['Tự do thông tin', 'FOIA (1966)', 'Cá nhân được truy nhập thông tin không gây tổn hại an ninh quốc gia.'],
                ],
              },
              {
                title: 'Bảng 2: Hiệp ước & Luật quốc tế (sl. 67)',
                headers: ['Văn bản / Hiệp ước', 'Cơ quan / Mốc năm', 'Nội dung chính'],
                rows: [
                  ['Council of Europe Convention on Cybercrime', 'Phê chuẩn 2001', 'Hiệp ước quốc tế về chống tội phạm mạng (Hội đồng châu Âu).'],
                  ['TRIPS', 'WTO đàm phán 1986–1994', 'Hiệp ước bảo vệ quyền sở hữu trí tuệ liên quan thương mại.'],
                  ['DMCA (Digital Millennium Copyright Act)', 'Xếp ở mục quốc tế (xem lưu ý 2 tầng)', 'Luật bản quyền số Thiên niên kỷ.'],
                ],
              },
            ],
          },
          {
            title: '2. Hệ thống Pháp luật Việt Nam về ATTT',
            badge: 'tr. 17–18 (sl. 68–69)',
            table: {
              title: 'Bảng 3: Văn bản pháp luật Việt Nam trên slide (sl. 68–69)',
              headers: ['Loại văn bản', 'Số hiệu & Ngày ban hành', 'Nội dung trọng tâm (theo slide)'],
              rows: [
                ['Luật trụ cột', 'Luật ATTT mạng 86/2015/QH13 (19/11/2015)', 'Khung pháp lý về an toàn thông tin mạng (hệ thống thông tin, mật mã dân sự, ứng cứu sự cố…).'],
                ['Luật trụ cột', 'Luật An ninh mạng 24/2018/QH14 (12/06/2018)', 'Khung pháp lý về an ninh mạng (an ninh quốc gia, trật tự xã hội trên không gian mạng).'],
                ['Luật liên quan', 'Luật CNTT 67/2006/QH11 (12/07/2006)', 'Luật Công nghệ thông tin.'],
                ['Nghị định', 'NĐ 90/2008/NĐ-CP & NĐ 77/2012/NĐ-CP', 'Chống thư rác (NĐ 77/2012 sửa đổi, bổ sung NĐ 90/2008).'],
                ['Quyết định', 'QĐ 59/2008/QĐ-BTTTT (31/12/2008)', 'Danh mục tiêu chuẩn bắt buộc về chữ ký số và dịch vụ chứng thực chữ ký số.'],
                ['Quyết định', 'QĐ 63/QĐ-TTg (13/01/2010)', 'Quy hoạch phát triển ATTT số quốc gia đến năm 2020.'],
                ['Chỉ thị', 'Chỉ thị 897/CT-TTg (10/06/2011)', 'Tăng cường triển khai đảm bảo ATTT số.'],
                ['Thông tư', 'TT 23/2011/TT-BTTTT (11/08/2011)', 'Mạng truyền số liệu chuyên dùng của các cơ quan Đảng, Nhà nước.'],
                ['Nghị định', 'NĐ 72/2013/NĐ-CP', 'Quản lý dịch vụ Internet, thông tin trên mạng và chia sẻ trên mạng xã hội.'],
              ],
            },
          },
          {
            title: '3. Cập nhật hệ thống pháp luật ATTT Việt Nam hiện hành (mốc 2025–2026)',
            badge: 'Cập nhật thực tế',
            intro: 'Phục vụ tra cứu thực tiễn hiện hành — khi làm bài thi trắc nghiệm theo giáo trình cũ, vẫn bám đúng số hiệu ở Bảng 3 phía trên.',
            tables: [
              {
                title: 'Bảng 4: Đối chiếu 1–1 Văn bản trên Slide cũ (2006–2018) → Văn bản hiện hành thay thế / hợp nhất',
                headers: ['Văn bản trên slide cũ (2006–2018)', 'Văn bản hiện hành thay thế / hợp nhất', 'Điểm mới cốt lõi'],
                rows: [
                  [
                    'Luật ATTT mạng 86/2015/QH13 & Luật An ninh mạng 24/2018/QH14',
                    'Luật An ninh mạng 116/2025/QH15 (thông qua 10/12/2025, hiệu lực 01/07/2026)',
                    'Kế thừa và hợp nhất hai luật cũ về một đầu mối quản lý nhà nước thống nhất.',
                  ],
                  [
                    'Luật CNTT 67/2006/QH11',
                    'Luật Công nghiệp công nghệ số 71/2025/QH15 (01/01/2026) & Luật Chuyển đổi số 148/2025/QH15 (01/07/2026)',
                    '71/2025 bãi bỏ một phần quy định công nghiệp/dịch vụ CNTT cũ; 148/2025 thay thế toàn bộ Luật CNTT 2006.',
                  ],
                  [
                    'NĐ 90/2008/NĐ-CP & NĐ 77/2012/NĐ-CP (chống thư rác)',
                    'NĐ 91/2020/NĐ-CP (hiệu lực 01/10/2020)',
                    'Chống tin nhắn rác, thư điện tử rác, cuộc gọi rác; bắt buộc tên định danh (Brandname) & đầu số không quảng cáo 5656.',
                  ],
                  [
                    'QĐ 59/2008/QĐ-BTTTT (chữ ký số)',
                    'Luật Giao dịch điện tử 20/2023/QH15 (01/07/2024) & NĐ 23/2025/NĐ-CP (10/04/2025)',
                    'Chuẩn hóa giá trị pháp lý chữ ký điện tử/chữ ký số, chứng thư số (tối đa 03 năm với công cộng) và dịch vụ tin cậy.',
                  ],
                  [
                    'TT 23/2011/TT-BTTTT (Mạng TSLCD)',
                    'QĐ 08/2023/QĐ-TTg (05/04/2023) & TT 19/2023/TT-BTTTT',
                    'Quản lý Mạng truyền số liệu chuyên dùng cơ quan Đảng, Nhà nước từ TW đến cấp xã, gắn bảo đảm ATTT theo cấp độ.',
                  ],
                  [
                    'NĐ 72/2013/NĐ-CP (Internet & MXH)',
                    'NĐ 147/2024/NĐ-CP (hiệu lực 25/12/2024)',
                    'Thay thế NĐ 72/2013 & NĐ 27/2018; xác thực tài khoản MXH bằng SĐT tại VN, quản lý game online & dịch vụ xuyên biên giới.',
                  ],
                ],
              },
              {
                title: 'Bảng 5: Các văn bản trụ cột MỚI bổ sung (không có trên slide cũ)',
                headers: ['Văn bản', 'Mốc hiệu lực', 'Nội dung trọng tâm'],
                rows: [
                  [
                    'Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 (nâng tầm từ NĐ 13/2023/NĐ-CP)',
                    'Thông qua 26/06/2025; hiệu lực 01/01/2026',
                    'Hành lang pháp lý cao nhất về bảo vệ dữ liệu cá nhân (quyền chủ thể dữ liệu, nghĩa vụ bên kiểm soát/xử lý).',
                  ],
                  [
                    'Luật Dữ liệu 60/2024/QH15',
                    'Thông qua 30/11/2024; hiệu lực 01/07/2025',
                    'Đạo luật đầu tiên quy định toàn diện về dữ liệu số, Trung tâm Dữ liệu Quốc gia, quản trị và bảo vệ dữ liệu.',
                  ],
                  [
                    'NĐ 85/2016/NĐ-CP',
                    'Ban hành 01/07/2016',
                    'Bảo đảm an toàn hệ thống thông tin theo 5 cấp độ (bắt buộc với cơ quan nhà nước & hệ thống quan trọng).',
                  ],
                  [
                    'NĐ 53/2022/NĐ-CP',
                    'Hiệu lực 01/10/2022',
                    'Quy định chi tiết Luật An ninh mạng: thẩm định, giám sát, ứng phó sự cố & lưu trữ dữ liệu tại VN với doanh nghiệp xuyên biên giới.',
                  ],
                ],
              },
            ],
          },
          {
            title: '4. Cách phân biệt các điều luật & Mẹo nhớ năm ban hành (Gom cụm trùng năm)',
            badge: 'Mẹo nhớ năm',
            intro: 'Dùng trục năm ban hành để gom các văn bản trùng năm thành chùm — chỉ ghi phụ ngày hiệu lực (HL) cho nhóm VN hiện hành.',
            tables: [
              {
                title: 'Bảng 6: Gom cụm theo năm ban hành (mẹo nhớ 1 lần ăn cả chùm)',
                headers: ['Nhóm', 'Năm ban hành', 'Các văn bản cùng năm', 'Mẹo neo nhanh'],
                rows: [
                  ['Mỹ & QT (Slide)', '1966 • 1974 • 1987', 'FOIA (1966) • Federal Privacy (1974) • Computer Security Act (1987)', '3 mốc lẻ sớm nhất: tự do thông tin → riêng tư liên bang → an toàn máy tính.'],
                  ['Mỹ (Slide)', '1986 (cụm ×2)', 'CFAA (tội phạm máy tính) & ECPA (riêng tư giao tiếp điện tử)', 'Cặp 86 = 1 tội phạm + 1 giao tiếp điện tử.'],
                  ['Mỹ (Slide)', '1996 (cụm ×3)', 'NIIPA (20 năm tù), HIPAA (y tế, 250k USD / 10 năm tù), Economic Espionage Act', 'Bộ ba 96 = 1 phạt nặng máy tính + 1 y tế + 1 gián điệp kinh tế.'],
                  ['Mỹ (Slide)', '1999 (cụm ×2)', 'GLBA (tài chính/NH/BH/CK) & SAFE Act (mã hóa)', 'Cặp 99 = Tiền (GLBA) + Mã hóa (SAFE).'],
                  ['Mỹ & EU (Slide)', '2001 (cụm ×2)', 'USA PATRIOT Act (chống khủng bố) & CoE Cybercrime (châu Âu)', 'Cặp 2001 = hậu 11/9 + Hiệp ước tội phạm mạng châu Âu.'],
                  ['QT (Slide)', '1986–1994', 'TRIPS (WTO — sở hữu trí tuệ thương mại)', 'Giai đoạn đàm phán 8 năm; DMCA slide không gắn năm (thực tế 1998).'],
                  ['VN (Slide)', '2006 • 2010 • 2012 • 2013', 'Luật CNTT 67/2006 • QĐ 63/2010 • NĐ 77/2012 (sửa 90) • NĐ 72/2013', 'CNTT (06) → quy hoạch (10) → vá thư rác (12) → Internet/MXH (13).'],
                  ['VN (Slide)', '2008 (cụm ×2)', 'NĐ 90/2008 (chống thư rác) & QĐ 59/2008 (chữ ký số)', 'Cặp 2008: 90 = Rác, 59 = Chữ ký số.'],
                  ['VN (Slide)', '2011 (cụm ×2)', 'CT 897/2011 (ATTT số) & TT 23/2011 (mạng TSLCD Đảng, NN)', 'Cặp 2011: Chỉ thị 897 + Thông tư 23.'],
                  ['VN (Slide)', '2015 & 2018 (trụ cột)', '86/2015/QH13 (ATTT mạng) & 24/2018/QH14 (An ninh mạng)', '86–2015 trước (kỹ thuật) → 24–2018 sau (ANQG).'],
                  ['VN (Hiện hành)', '2016 • 2020 • 2022', 'NĐ 85/2016 (5 cấp độ) • NĐ 91/2020 (HL 10/2020) • NĐ 53/2022 (HL 10/2022)', '3 nghị định bản lề trước làn sóng luật 2023–2025.'],
                  ['VN (Hiện hành)', '2023 (cụm ×3)', 'Luật GDĐT 20/2023 (HL 07/2024), NĐ 13/2023, QĐ 08 & TT 19/2023', 'Chữ ký số + dữ liệu cá nhân cũ + mạng TSLCD mới.'],
                  ['VN (Hiện hành)', '2024 (cụm ×2)', 'Luật Dữ liệu 60/2024 (HL 07/2025) & NĐ 147/2024 (HL 12/2024)', 'Dữ liệu quốc gia + xác thực MXH bằng SĐT.'],
                  ['VN (Hiện hành)', '2025 (siêu năm ×5)', 'NĐ 23/2025 (HL 04/2025), 71/2025 (HL 01/2026), 91/2025 (HL 01/2026), 116/2025 (HL 07/2026), 148/2025 (HL 07/2026)', 'Hợp nhất 86+24 → 116; nâng NĐ 13 → 91; thay CNTT 2006 → 71+148.'],
                ],
              },
              {
                title: 'Bảng 7: Phân biệt trực diện 6 nhóm điều luật dễ nhầm nhất',
                headers: ['Nhóm dễ nhầm', 'Phân biệt rạch ròi từng văn bản (Từ khóa ăn điểm)'],
                rows: [
                  ['1. Tội phạm máy tính Mỹ', 'CFAA (1986) = gốc tội phạm lạm dụng máy tính • Computer Security Act (1987) = nguyên tắc an toàn • NIIPA (1996) = sửa CFAA, đến 20 năm tù • USA PATRIOT (2001) = chống khủng bố.'],
                  ['2. Quyền riêng tư Mỹ', 'Federal Privacy (1974) = riêng tư liên bang đầu tiên • ECPA (1986) = giao tiếp điện tử • HIPAA (1996) = dữ liệu y tế • GLBA (1999) = ngân hàng, bảo hiểm, chứng khoán.'],
                  ['3. Hai mức phạt cùng năm 1996', 'NIIPA (1996) = 20 năm tù (tội phạm máy tính) ≠ HIPAA (1996) = 250.000 USD hoặc 10 năm tù (dữ liệu y tế).'],
                  ['4. Thông tin / Gián điệp / Mã hóa Mỹ', 'FOIA (1966) = truy nhập thông tin không hại ANQG • Economic Espionage (1996) = bí mật kinh tế & công nghệ • SAFE Act (1999) = quyền dùng mã hóa.'],
                  ['5. Luật trụ cột Việt Nam', 'Đi thi: 86/2015/QH13 = ATTT mạng (kỹ thuật & mật mã) ≠ 24/2018/QH14 = An ninh mạng (ANQG). Thực tế: hợp nhất thành 116/2025/QH15 (HL 01/07/2026).'],
                  ['6. Văn bản dưới luật VN trên slide', 'NĐ 90/2008 & 77/2012 = thư rác (77 sửa 90) • QĐ 59/2008 = chữ ký số • TT 23/2011 = mạng TSLCD Đảng, NN • NĐ 72/2013 = Internet & mạng xã hội.'],
                ],
              },
            ],
            example: {
              title: 'Mẹo đọc nhanh 1 câu để nhớ toàn bộ năm trên slide',
              content: [
                'Mỹ: "86 đôi (CFAA–ECPA) • 96 ba (NIIPA–HIPAA–Espionage) • 99 đôi (GLBA–SAFE) • 01 đôi (PATRIOT–CoE)".',
                'VN trên slide: "06 CNTT → 08 đôi (90 rác, 59 chữ ký số) → 10 QĐ 63 → 11 đôi (897, TT 23) → 12 vá rác (77) → 13 Internet/MXH (72) → 15 ATTT mạng (86) → 18 ANM (24)".',
              ],
            },
          },
        ],
        diagrams: [
          {
            id: 'b7-law-timeline',
            caption: 'Hình 7.7: Dòng thời gian tương tác các đạo luật ATTT (3 tab theo nhóm + nút Ẩn năm để tự nhẩm)',
          },
        ],
        twoLayerNotes: [
          {
            title: 'Lỗi dịch "hãng an ninh" trong GLBA 1999 (tr. 17, sl. 65)',
            slideSays: 'Slide ghi GLBA 1999 điều chỉnh "ngân hàng, bảo hiểm và các hãng an ninh".',
            standardTruth:
              'Nguyên gốc tiếng Anh là "securities firms" — nghĩa là công ty chứng khoán (lĩnh vực tài chính), hoàn toàn không phải hãng bảo vệ hay hãng an ninh mạng.',
          },
          {
            title: 'Vị trí của DMCA trong mục "luật quốc tế" (tr. 17, sl. 67)',
            slideSays: 'Slide xếp DMCA chung vào mục "Các tổ chức luật quốc tế".',
            standardTruth:
              'DMCA (1998) thực chất là đạo luật liên bang của Hoa Kỳ (nội luật hóa hiệp ước bản quyền WIPO), không phải tổ chức hay điều ước quốc tế — dù có sức ảnh hưởng toàn cầu.',
          },
          {
            title: 'Cập nhật pháp luật Việt Nam (mốc 2025–2026) & tách bạch đi thi vs thực tế',
            slideSays: 'Slide giữ danh mục văn bản giai đoạn 2006–2018 (86/2015 thiên về kỹ thuật & mật mã dân sự; 24/2018 thiên về an ninh quốc gia & trật tự xã hội).',
            standardTruth:
              'Đến 2026, khung pháp lý đã được hợp nhất & nâng cấp mạnh với Luật An ninh mạng 116/2025/QH15, Luật BVDLCN 91/2025/QH15 (từ NĐ 13/2023), Luật Dữ liệu 60/2024/QH15, Luật CN công nghệ số 71/2025/QH15, Luật Chuyển đổi số 148/2025/QH15, Luật Giao dịch điện tử 20/2023/QH15 + NĐ 23/2025, cùng NĐ 147/2024, NĐ 91/2020, QĐ 08/2023, NĐ 85/2016 và NĐ 53/2022 (chi tiết tại Bảng 4–5). Khi thi vẫn bám số hiệu trên slide.',
          },
        ],
        mentalModel: [
          'Nhớ mốc phạt Mỹ: NIIPA 1996 = 20 năm tù (tội phạm máy tính); HIPAA 1996 = 250.000 USD / 10 năm tù (y tế).',
          'Gom cụm năm Mỹ: 1986 (CFAA, ECPA) • 1996 (NIIPA, HIPAA, Espionage) • 1999 (GLBA, SAFE) • 2001 (PATRIOT, CoE).',
          'Nhớ cặp luật VN: 86/2015/QH13 = An toàn thông tin mạng; 24/2018/QH14 = An ninh mạng.',
          'Gom cụm năm VN trên slide: 2008 (90 rác, 59 chữ ký số) • 2011 (897, TT 23 mạng TSLCD) • 2012 (77) • 2013 (72 Internet/MXH).',
        ],
      },
      {
        id: 'b7-s9',
        title: '7.9. Vấn đề đạo đức ATTT',
        slidePages: 'tr. 18–19 (sl. 70–73)',
        summary:
          'Tính khuyến nghị của Code of Conduct trong ngành ATTT (ACM/ISSA/VNISA), 10 điều răn đạo đức máy tính, khác biệt văn hóa – bản quyền (~90% tại VN) và 6 hành vi lạm dụng tài nguyên.',
        blocks: [
          {
            title: '1. Quy tắc ứng xử (Code of Conduct) trong ngành ATTT',
            badge: 'tr. 18 (sl. 70)',
            items: [
              {
                tone: 'amber',
                label: 'Khác biệt với luật sư, bác sĩ',
                text: 'Luật sư, bác sĩ có quy tắc ứng xử BẮT BUỘC (vi phạm nghiêm trọng bị cấm hành nghề). Ngược lại, CNTT và ATTT KHÔNG có bộ quy tắc ứng xử bắt buộc.',
              },
              {
                tone: 'sky',
                label: 'Các tổ chức chỉ mang tính khuyến nghị',
                text: 'Không có thẩm quyền cưỡng chế thực hiện:',
                subItems: [
                  'Quốc tế: ACM (Association for Computing Machinery) và ISSA (Information Systems Security Association) hợp tác đề ra quy tắc ứng xử.',
                  'Việt Nam: Hiệp hội ATTT Việt Nam (VNISA) công bố Bộ Quy tắc ứng xử ATTT vào đầu năm 2015.',
                ],
              },
            ],
          },
          {
            title: '2. Bộ Quy tắc ứng xử 10 điểm (Viện Đạo đức Máy tính Mỹ)',
            badge: 'tr. 18 (sl. 71)',
            items: [
              {
                tone: 'rose',
                label: 'Nhóm không gây hại / can thiệp (Điều 1–2)',
                text: 'Nguyên tắc nền tảng tránh tác động xấu trực tiếp:',
                subItems: [
                  '1. Không được sử dụng máy tính để gây hại cho người khác.',
                  '2. Không được can thiệp vào công việc của người khác trên máy tính.',
                ],
              },
              {
                tone: 'amber',
                label: 'Nhóm tôn trọng dữ liệu, bản quyền & tài nguyên (Điều 3–8)',
                text: 'Tránh hành vi trộm cắp, giả mạo và chiếm đoạt:',
                subItems: [
                  '3. Không trộm cắp các files trên máy tính của người khác.',
                  '4. Không được sử dụng máy tính để trộm cắp.',
                  '5. Không được sử dụng máy tính để tạo bằng chứng giả.',
                  '6. Không sao chép hoặc sử dụng phần mềm không có bản quyền.',
                  '7. Không sử dụng các tài nguyên máy tính của người khác khi không được phép hoặc không có bồi thường thỏa đáng.',
                  '8. Không chiếm đoạt tài sản trí tuệ của người khác.',
                ],
              },
              {
                tone: 'emerald',
                label: 'Nhóm trách nhiệm xã hội & tôn trọng con người (Điều 9–10)',
                text: 'Góc nhìn tích cực của người làm nghề:',
                subItems: [
                  '9. Nên suy nghĩ về các hậu quả xã hội của chương trình mình đang xây dựng hoặc hệ thống đang thiết kế.',
                  '10. Nên sử dụng máy tính một cách có trách nhiệm, đảm bảo sự quan tâm và tôn trọng đến đồng bào của mình.',
                ],
              },
            ],
          },
          {
            title: '3. Khác biệt văn hóa, Vi phạm bản quyền & Lạm dụng tài nguyên công ty',
            badge: 'tr. 18–19 (sl. 72–73)',
            items: [
              {
                tone: 'amber',
                label: 'Khác biệt văn hóa & vi phạm bản quyền phần mềm (sl. 72 — slide gõ nhầm mục 8.4)',
                text: 'Tỷ lệ vi phạm thấp ở Mỹ/châu Âu nhưng rất cao ở châu Á/châu Phi (slide nêu Việt Nam khoảng ~90%). Điểm mấu chốt: đa số người dùng CÓ HIỂU BIẾT về bản quyền, nhưng coi là bình thường vì thiếu quy định hoặc chưa xử lý nghiêm.',
              },
              {
                label: '6 hành vi lạm dụng tài nguyên công ty thường gặp (sl. 73)',
                text: 'Phổ biến khi tổ chức chưa có quy định cấm hoặc chưa thực thi chặt/thiếu chế tài:',
                subItems: [
                  '1. In ấn tài liệu riêng.',
                  '2. Sử dụng email cá nhân cho việc riêng (trên thiết bị/giờ làm công ty).',
                  '3. Tải các tài liệu/files không được phép.',
                  '4. Cài đặt và chạy các chương trình/phần mềm không được phép.',
                  '5. Sử dụng máy tính công ty làm việc riêng.',
                  '6. Sử dụng phương tiện làm việc khác (như điện thoại công ty) quá mức vào việc riêng.',
                ],
              },
            ],
            example: {
              title: 'Ví dụ gắn kết cả Chính sách và Đạo đức',
              content:
                'Lập trình viên dùng máy công ty cài phần mềm crack để làm dự án ngoài giờ: vi phạm Điều 6 & 7 của 10 điều răn và hành vi lạm dụng tài nguyên (sl. 73). Tuy nhiên, nếu công ty chưa phổ biến quy định và cho ký cam kết (thiếu 5 yêu cầu sl. 61), nhân viên vẫn có thể viện cớ "không biết chính sách" để bào chữa.',
            },
          },
        ],
        twoLayerNotes: [
          {
            title: 'Số liệu ~90% vi phạm bản quyền tại Việt Nam & số mục sl. 72',
            slideSays: 'Slide 72 in nhầm số mục "8.4" (đúng là 5.4) và nêu tỷ lệ vi phạm bản quyền phần mềm tại Việt Nam khoảng 90%.',
            standardTruth:
              'Đây là số liệu khảo sát giai đoạn cũ khi soạn bài giảng; tỷ lệ thực tế hiện nay đã thay đổi qua các báo cáo BSA mới hơn. Khi đi thi theo giáo trình vẫn nhớ mốc ~90% và nguyên nhân chính (có hiểu biết nhưng thiếu quy định/chế tài nghiêm).',
          },
        ],
        mentalModel: [
          'ACM / ISSA / VNISA (2015) chỉ mang tính KHUYẾN NGHỊ — không thể cấm hành nghề như luật sư/bác sĩ.',
          'Đa số người vi phạm bản quyền KHÔNG phải do không biết, mà do thiếu quy định hoặc không xử lý nghiêm.',
        ],
      },
    ],
    examTraps: [
      {
        trap: 'Đánh đồng Quản lý ATTT với "loại bỏ hoàn toàn rủi ro"',
        howToThink: 'Mục tiêu là giảm rủi ro về mức chấp nhận được với chi phí phù hợp.',
        slidePage: 'tr. 1–2 (sl. 4–5)',
      },
      {
        trap: 'Nhầm quan hệ bao hàm giữa Quản lý rủi ro và Đánh giá rủi ro',
        howToThink: 'Đánh giá rủi ro chỉ là một bộ phận của quản lý rủi ro, không phải toàn bộ.',
        slidePage: 'tr. 3 (sl. 9)',
      },
      {
        trap: 'Trộn thứ tự 3 tầng Phương pháp kết hợp & hiểu sai "đánh giá ở mức cao"',
        howToThink: 'Đúng thứ tự: Baseline (toàn hệ thống) → Informal (trọng yếu) → Detailed (toàn diện). "Mức cao" dịch từ high-level (tổng quan/khái quát).',
        slidePage: 'tr. 5 (sl. 17–18)',
      },
      {
        trap: 'Nhầm đầu vào Bước 4, 5, 7, 8, 9 trong phân tích chi tiết rủi ro',
        howToThink: 'B4 liệt kê KS hiện có & kế hoạch; B5 chỉ xét hiện có; B7 xét cả hai; B8 là đề xuất mới (chưa thực thi); cả B8 và B9 đều ghi Vào: Không (không cần nguồn ngoài mới).',
        slidePage: 'tr. 6–7 (sl. 23–27)',
      },
      {
        trap: 'Coi 6 loại kiểm soát là loại trừ nhau & nhầm Operational do máy chạy',
        howToThink: '6 loại nằm trên 2 trục trực giao (bản chất vs chức năng). Vận hành do con người thực thi; Kỹ thuật do phần cứng/phần mềm.',
        slidePage: 'tr. 8–9 (sl. 30–35)',
      },
      {
        trap: 'Đảo vị trí Phân tích lợi ích – chi phí ra sau bước Lựa chọn kiểm soát',
        howToThink: 'Trong 7 bước thực thi, bước 3 (CBA) bắt buộc đứng TRƯỚC bước 4 (Lựa chọn kiểm soát).',
        slidePage: 'tr. 9 (sl. 36)',
      },
      {
        trap: 'Lẫn Quản lý thay đổi và Quản lý cấu hình',
        howToThink: 'Quản lý thay đổi xét duyệt đề xuất (vận hành, tính năng, an toàn); Quản lý cấu hình lưu vết phiên bản để khôi phục (rollback) khi thất bại.',
        slidePage: 'tr. 11 (sl. 43)',
      },
      {
        trap: 'Nhầm ISO/IEC 27001 hướng dẫn chi tiết cách làm (How)',
        howToThink: '27001 chỉ nói những việc PHẢI làm (What), không chỉ cách thực hiện; 27002 là 127 điều khuyến nghị.',
        slidePage: 'tr. 12 (sl. 47–48)',
      },
      {
        trap: 'Nhầm ISO/IEC 27005 ép dùng 1 phương pháp đánh giá rủi ro duy nhất',
        howToThink: 'Bảng sl. 54 ghi rõ 27005 hỗ trợ 27001 nhưng KHÔNG khuyến nghị một phương pháp rủi ro cụ thể.',
        slidePage: 'tr. 14 (sl. 54)',
      },
      {
        trap: 'Nhầm pha của Xây dựng KH xử lý rủi ro & Xử lý sự cố trong ISO 27001:2005',
        howToThink: 'Theo sl. 51 (tr. 13), cả hai nằm ở pha Do (chú ý ngoại lệ câu chữ ở sl. 8 mục 5.1.1 đặt KHRR ở Plan).',
        slidePage: 'tr. 2, 13 (sl. 8, 51)',
      },
      {
        trap: 'Lẫn bộ ba kiểm toán 27006 – 27007 – 27008',
        howToThink: '27006 = tổ chức kiểm toán/chứng nhận ISMS; 27007 = kiểm toán hệ thống quản lý; 27008 = kiểm toán kiểm soát an ninh.',
        slidePage: 'tr. 14 (sl. 54–55)',
      },
      {
        trap: 'Nghĩ "không biết chính sách" không được bào chữa & quản lý được miễn trừ',
        howToThink: 'Với Chính sách, thiếu hiểu biết là bào chữa chấp nhận được (sl. 60); Uniform enforcement áp dụng đồng đều kể cả người quản lý (sl. 61).',
        slidePage: 'tr. 15–16 (sl. 60–61)',
      },
      {
        trap: 'Nhầm ACM/ISSA/VNISA cấm hành nghề & đảo số hiệu luật VN / mức phạt Mỹ',
        howToThink: 'Hội ATTT chỉ khuyến nghị (sl. 70); 86/2015 = ATTT mạng, 24/2018 = An ninh mạng; HIPAA = 250k USD / 10 năm tù, NIIPA 1996 = 20 năm tù.',
        slidePage: 'tr. 16–18 (sl. 64–65, 68, 70)',
      },
      {
        trap: 'Nghĩ người vi phạm bản quyền phần mềm chủ yếu do "không hiểu biết"',
        howToThink: 'Slide 72 khẳng định đa số người dùng có hiểu biết, nhưng coi là bình thường vì thiếu quy định hoặc không xử lý nghiêm.',
        slidePage: 'tr. 18 (sl. 72)',
      },
    ],
  },
];
