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
          'Tại sao cần thêm Salt ("Muối"): không có Salt thì hai người cùng đặt "123456" sẽ ra 2 chuỗi hash giống hệt nhau (e10adc39...), tra bảng tính sẵn là lộ ngay. Khi hệ thống trộn thêm chuỗi ngẫu nhiên riêng cho mỗi tài khoản (vd: x7#kP và m9@zQ) trước khi băm, hai chuỗi hash lưu trong CSDL sẽ hoàn toàn khác nhau, vô hiệu hóa bảng hash tính sẵn.',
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
          'Giả mạo địa chỉ — IP Spoofing (tr. 37–39): Kẻ xấu ở ngoài Internet có IP thật 192.168.0.25 nhưng sửa trường Source IP trên gói tin thành 100.0.0.80 (một IP nội bộ LAN) rồi gửi tới máy chủ 100.0.0.75; tường lửa nhìn nhầm là lưu lượng nội bộ tin cậy nên cho lọt vào. Cách chặn là cấu hình lọc tại firewall/router biên: bất kỳ gói tin nào đi từ mạng ngoài vào LAN mà có Source IP thuộc dải nội bộ LAN đó thì chắc chắn là giả mạo và phải bị chặn.',
          'Tấn công nghe lén — Sniffing / Eavesdropping (tr. 40–41): Dùng thiết bị phần cứng hoặc phần mềm (Wireshark, Ettercap) lắng nghe trên card mạng, hub, switch, router để bắt gói tin nhạy cảm truyền rõ như tài khoản, mật khẩu, thẻ thanh toán. Ngăn chặn bằng 3 biện pháp: bảo vệ vật lý thiết bị mạng và đường truyền, dùng xác thực người dùng mạnh, và mã hóa thông tin trên đường truyền.',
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
            'Replaying (Phát lại): Kẻ xấu không cần giải mã nội dung mà chỉ chụp nguyên gói tin hợp lệ "Chuyển 5 triệu" bạn vừa gửi rồi phát lại thêm nhiều lần để máy chủ thực thi lặp lại.',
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
            'Social Engineering (hình tr. 45): Trang web hiện banner cảnh báo đỏ "Has your credit card number been STOLEN on the Internet?" giục nhập số thẻ và ngày hết hạn để kiểm tra miễn phí, khiến nạn nhân tự nộp thông tin thẻ.',
            'Phishing: Nhận email báo tài khoản sắp bị khóa, bảo bấm link vietcombank-baomat.org (hoặc đổi .com thành .org) để xác nhận; nhìn thanh địa chỉ vẫn thấy tên miền lạ.',
            'Pharming: Bạn cẩn thận không bấm link email mà tự tay gõ đúng vietcombank.com.vn vào trình duyệt, nhưng DNS trên router/máy bị đầu độc nên tự động trỏ thẳng về IP máy chủ giả mạo.',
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
          'Malware (Malicious software) hay mã độc là phần mềm được thiết kế, lập trình chủ đích nhằm gây hại cho máy tính hoặc làm gián đoạn môi trường hoạt động mạng (tr. 6). Kẻ tấn công dùng các "trợ thủ" như virus, worm, trojan, backdoor theo chuỗi 4 bước: thiết kế mã độc → gửi đến máy đích → mã độc tự đánh cắp dữ liệu gửi về → hacker tấn công sâu hơn vào hệ thống đích (tr. 8). Slide phân loại mã độc theo 2 trục: đặc trưng thi hành (Cần vật chủ / Độc lập) và khả năng tự sao (Tự sao / Không tự sao).',
        bullets: [
          'Xu hướng lịch sử (tr. 7): Các họ mã độc phát triển trong hơn 15 năm trên PC (Worm Morris 1988, Ransomware PC Cyborg 1989, Adware Zango 1992, NTRootkit 1999, Data Stealer ZeuS 2000) đã tái diễn dồn dập trên Android chỉ trong chưa đầy 2 năm (2010–2012).',
          'Lưu ý 2 tầng về "mã độc thực thi tự chủ" (tr. 8): Slide gọi mã độc là "tập mã thực thi tự chủ, không đòi hỏi sự can thiệp của hacker" — hiểu đúng là mã độc tự chạy các lệnh đã lập trình sẵn sau khi xâm nhập; nhưng nhiều loại vẫn cần người dùng bấm mở (Trojan, Email virus) hoặc vẫn duy trì kênh nhận lệnh từ xa (RAT, Botnet).',
          'Lưu ý 2 tầng về nhánh Zombie (tr. 10 vs tr. 28): Sơ đồ cây tr. 10 (theo William Stallings) đặt Virus, Worm và Zombie vào nhóm Tự sao. Về bản chất kỹ thuật, bot thuần túy không tự nhân bản — chính tr. 28 nêu rõ payload của Virus/Worm cài đặt chương trình bot lên máy nạn nhân. Chỉ một số dòng botnet tích hợp sẵn module sâu mạng (vd Mirai) mới tự quét và lây lan.',
        ],
        diagrams: [
          {
            id: 'b3-malware-taxonomy',
            caption: 'Hình 3.1: Hệ thống phân loại mã độc theo đặc trưng thi hành và khả năng tự sao (tr. 9–10)',
          },
        ],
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
        example: {
          title: 'Ví dụ tách bạch "cách đi lây lan" (Worm) và "vai trò chờ lệnh" (Bot / Zombie)',
          content: [
            'Tách đôi vai trò (đúng mô tả tr. 28): Một con Worm hoặc Virus đóng vai trò "xe chở" đi lây lan, mang theo payload là chương trình Bot để thả xuống từng máy — thứ tự sao là Worm/Virus, còn Bot chỉ ngồi chờ lệnh DDoS/Spam.',
            'Gộp 2-trong-1 (lý do sơ đồ tr. 10 đặt Zombie trong nhóm Tự sao): Một số dòng botnet như Mirai tích hợp sẵn module sâu mạng ngay trong chương trình bot để thiết bị vừa chờ lệnh DDoS vừa tự quét và lây sang thiết bị IoT khác.',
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
        bullets: [
          'Trapdoor / Backdoor (tr. 11): "Cửa vào" bí mật trong chương trình giúp bỏ qua thủ tục an ninh/xác thực thông thường. Từng được nhà phát triển dùng phổ biến để kiểm thử/gỡ lỗi rồi vô tình để sót. Rất khó chặn ở tầng HĐH; đòi hỏi phát triển và cập nhật phần mềm tốt.',
          'Logic Bomb (tr. 12): Đoạn mã nhúng trong chương trình hợp lệ, tự kích hoạt khi thỏa điều kiện hẹn trước (ngày tháng, thời gian, sự kiện). Trước khi rút khỏi hệ thống, hacker thường cài lại để xóa dấu vết thâm nhập; kỹ thuật này cũng được virus khai thác như Friday, Chernobyl (24/04), Michelangelo (06/03), Valentine.',
          'Trojan Horse (tr. 13): Bề ngoài hấp dẫn (trò chơi, bản nâng cấp) nhưng chạy ngầm tác vụ bổ sung để truy cập gián tiếp, truyền bá virus/worm, cài backdoor hoặc phá hủy dữ liệu. Gồm 7 loại: truy cập từ xa (RAT), gửi dữ liệu, hủy hoại, proxy, FTP, tắt phần mềm an ninh, DoS — tiêu biểu Zeus, Clampi, Back Orifice, NetBus, QAZ.',
          'Trojan & Cổng (tr. 14–15 — lưu ý 2 tầng): Slide nêu mỗi Trojan dùng cổng Port(s) / trjPort(s) để nhận dạng và liên lạc với hacker (kèm quét cổng 0–65535, vd cổng 80 là HTTP). Bản chất chuẩn: đúng với RAT cổ điển kiểu bind-shell (Back Orifice, NetBus); Trojan hiện đại thường dùng kết nối ngược (reverse connection) qua cổng 80/443 để vượt tường lửa.',
        ],
        table: {
          headers: ['Mã độc', 'Nguồn gốc / Nguyên nhân bị nhiễm', 'Cơ chế & Đặc điểm nhận diện', 'Biện pháp phòng ngừa trọng tâm'],
          rows: [
            ['Trapdoor / Backdoor (tr. 11)', 'Lập trình viên để sót cổng gỡ lỗi hoặc hacker cấy thêm sau khi xâm nhập.', 'Bỏ qua thủ tục xác thực thông thường; rất khó chặn ở tầng HĐH.', 'Quy trình phát triển an toàn (review mã) và cập nhật phần mềm tốt.'],
            ['Logic Bomb (tr. 12)', 'Nội gián/lập trình viên nhúng vào phần mềm hợp lệ hoặc hacker cài trước khi thoát để xóa chứng cứ.', 'Nằm im đợi đúng điều kiện (ngày giờ, sự kiện) mới kích hoạt phá hoại.', 'Kiểm soát mã nguồn, giám sát thay đổi/toàn vẹn hệ thống, gỡ quyền nhân sự nghỉ việc.'],
            ['Trojan Horse (tr. 13–15)', 'Người dùng tự tải & chạy phần mềm ngụy trang (game, crack, nâng cấp giả) từ nguồn không tin cậy.', '7 loại theo chức năng; ví dụ Zeus, Clampi, Back Orifice, NetBus, QAZ; liên lạc qua Port(s)/trjPort(s).', 'Không chạy phần mềm không rõ nguồn gốc; giám sát cổng mở, tiến trình & dịch vụ lạ.'],
          ],
        },
        example: {
          title: 'Ví dụ tình huống thực tế cho từng loại trong nhóm không tự sao',
          content: [
            'Backdoor: Lập trình viên viết sẵn tài khoản debug_admin/123456 trong firmware router để bảo trì nhưng quên gỡ trước khi xuất xưởng; kẻ tấn công dịch ngược firmware và đăng nhập thẳng quyền quản trị.',
            'Logic Bomb: Quản trị viên bất mãn chèn script vào tác vụ sao lưu hằng đêm: nếu mã nhân viên bị xóa khỏi bảng lương quá 7 ngày thì tự xóa sạch CSDL khách hàng.',
            'Trojan Horse: Nhân viên tải "phần mềm tối ưu PC miễn phí"; giao diện dọn rác vẫn chạy nhưng ngầm mở RAT Trojan (kiểu Back Orifice) theo dõi màn hình và đánh cắp thông tin ngân hàng (kiểu Zeus).',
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
          'Virus máy tính là đoạn mã thực thi tự ghép vào chương trình chủ và giành quyền điều khiển khi vật chủ thực thi, trải qua 4 pha: Không hoạt động → Lan truyền → Kích hoạt → Thực thi. Slide gom chung 6 kiểu ở tr. 18 (cùng Multi-partite, Email virus ở tr. 20, 22); về bản chất chúng chia theo 3 góc nhìn độc lập nên một con virus có thể kết hợp nhiều kiểu cùng lúc.',
        diagrams: [
          {
            id: 'b3-virus-lifecycle',
            caption: 'Hình 3.2: Vòng đời 4 pha của Virus (tr. 17) và cơ chế chiếm/trả CPU của Virus ký sinh (tr. 19)',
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
        example: {
          title: 'Ví dụ Email + Macro Virus — Cơ chế của Melissa (tr. 22)',
          content:
            'Nhân viên nhận email tiêu đề "Bảng lương quý 4" trên Microsoft Outlook kèm tệp BangLuong.doc. Khi mở tệp và bật Macro, mã độc tự chạy, đọc sổ địa chỉ Outlook rồi gửi bản sao tệp này tới hàng loạt đồng nghiệp. Nguy hiểm hơn, một số email virus có thể kích hoạt ngay khi xem thư nếu trình đọc thư bật tính năng kịch bản (script).',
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
        bullets: [
          'Worm (tr. 23 — lưu ý 2 tầng): Tự nhân bản & tự lây độc lập không cần file chủ, gồm 2 loại (Network service worm và Mass Mailing worm). Slide ghi chú "không thể dùng các phần mềm quét virus diệt worm" — phản ánh bối cảnh trình quét tĩnh cổ điển; hiện nay AV/EDR hiện đại kết hợp tường lửa/IPS diệt được nhiều loại worm, nhưng vẫn bắt buộc vá lỗ hổng và lọc lưu lượng để cắt lây lan triệt để.',
          'Rootkit (tr. 24): Bộ công cụ (kit) chiếm quyền cao nhất (root) bằng cách sửa kernel/driver, thay thế công cụ hệ thống dùng chung, hoặc cài như công cụ quản trị máy ảo (hypervisor) nạp toàn bộ OS nạn nhân vào trong khiến AV không phát hiện được.',
          'Spyware & Adware (tr. 25 — lưu ý 2 tầng): Spyware lây qua download phần mềm, gây 3 tác hại (rò rỉ thông tin cá nhân, tiêu thụ tài nguyên máy, mất ổn định hệ thống). Slide gọi gọn Adware là "spyware quảng cáo"; chuẩn thực tế phân tách phần mềm quảng cáo hợp pháp (PUP) với Spyware bí mật đánh cắp dữ liệu.',
          'Ransomware (tr. 26–27): Lây tương tự sâu mạng rồi hạn chế truy cập máy/tệp để đòi tiền chuộc (vd CryptoLocker đòi $300 qua Bitcoin/MoneyPak). Slide nhấn mạnh 2 thực tế: có dạng không thực sự khóa truy cập (chỉ hù dọa giả để lừa trả tiền), và trả tiền chuộc vẫn có thể không gỡ bỏ được hạn chế.',
        ],
        table: {
          headers: ['Nhóm mã độc (tr. 23–31)', 'Nguồn gốc / Nguyên nhân bị nhiễm', 'Cơ chế cốt lõi', 'Tác hại / Mục tiêu chính', 'Ví dụ tình huống / Minh họa trên slide'],
          rows: [
            ['Worm (Sâu) (tr. 23)', 'Hệ thống chưa vá lỗ hổng dịch vụ mạng (Network service worm), lạm dụng quyền người dùng, hoặc lan qua email hàng loạt (Mass Mailing worm), chat room, Internet, P2P.', 'Tự nhân bản & tự lây độc lập mà không cần file chủ.', 'Ngốn băng thông, xóa file, mở backdoor, thả keylogger, tạo zombie.', 'Sâu khai thác lỗ hổng dịch vụ mạng tự lây sang cả phòng máy dù không ai mở file đính kèm.'],
            ['Rootkit (tr. 24)', 'Hacker đã chiếm quyền quản trị cài vào để tàng hình bám trụ, hoặc đi kèm trình điều khiển/phần mềm từ nguồn không tin cậy (tr. 55–56).', 'Sửa kernel/driver, thay công cụ hệ thống hoặc chạy ở tầng hypervisor chiếm quyền cao nhất (root).', 'Che giấu mã độc, vô hiệu hóa phát hiện của AV, duy trì điều khiển từ xa lâu dài.', 'Rootkit nạp cả HĐH nạn nhân vào máy ảo nên AV chạy trong HĐH không phát hiện được.'],
            ['Spyware & Adware (tr. 25)', 'Người dùng tải xuống (download) và cài phần mềm miễn phí/không rõ nguồn gốc bị đính kèm ngầm, hoặc truy cập web/quảng cáo không tin cậy.', 'Âm thầm thu thập thông tin cá nhân hoặc nhúng quảng cáo (Adware — "spyware quảng cáo").', 'Rò rỉ thông tin cá nhân, tiêu thụ tài nguyên máy, làm hệ thống mất ổn định.', 'Tải bộ cài phần mềm miễn phí bị cài ngầm thanh công cụ quảng cáo và trình ghi lịch sử duyệt web.'],
            ['Ransomware (tr. 26–27)', 'Lây nhiễm giống sâu mạng (khai thác lỗ hổng mạng chưa vá), mở tệp đính kèm/liên kết email lừa đảo, hoặc tải phần mềm nhiễm mã độc.', 'Khóa quyền truy cập máy/tệp (mã hóa dữ liệu) hoặc hiện thông điệp hù dọa giả để đòi tiền chuộc.', 'Tê liệt quyền truy cập dữ liệu; mất tiền chuộc mà chưa chắc gỡ được hạn chế.', 'CryptoLocker (tr. 27) mã hóa tệp cá nhân, đếm ngược hủy khóa và đòi $300 qua Bitcoin/MoneyPak.'],
            ['Bot / Zombie / Botnet (tr. 28–31)', 'Máy bị nhiễm virus hoặc worm mang theo payload cài chương trình bot, hoặc bị chiếm quyền qua lỗ hổng/mật khẩu yếu.', 'Bot chạy ngầm biến máy thành zombie đợi lệnh điều khiển từ xa; hàng trăm nghìn zombie họp thành botnet.', 'Thực hiện tấn công DDoS (ngập lụt mạng) và gửi Spam từ hàng nghìn nguồn khó chặn.', 'Hàng trăm nghìn PC zombie nhận lệnh đồng loạt đánh sập www.store.com hoặc phát tán thư "Viagra!".'],
          ],
        },
        example: {
          title: 'Ví dụ phân biệt Rootkit tầng kernel & Ransomware tống tiền',
          content: [
            'Rootkit: Sau khi chiếm quyền root máy chủ Linux, hacker cài rootkit sửa hàm đọc tiến trình và kết nối; quản trị viên gõ ps hay netstat không thấy backdoor lẫn cổng lạ dù dữ liệu vẫn đang bị tuồn ra ngoài.',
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
        diagrams: [
          {
            id: 'b3-botnet-attacks',
            caption: 'Hình 3.3: Chuỗi hình thành mạng Botnet và 2 kịch bản tấn công DDoS / Spam (tr. 28–31)',
          },
        ],
        bullets: [
          'Tấn công DDoS (tr. 30): Kẻ tấn công phát lệnh đồng loạt ("Tấn công www.store.com"), hàng trăm nghìn zombie đổ lưu lượng dữ liệu cực lớn làm ngập lụt mạng/máy chủ nạn nhân.',
          'Gửi Spam (tr. 31): Đẩy mẫu thư ("Tiêu đề: Viagra!...") xuống mạng zombie để phát tán. Điểm khiến spam từ botnet rất khó bị chặn là vì xuất phát từ hàng nghìn người gửi / địa chỉ IP khác nhau.',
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
          'Phòng chống mã độc hiệu quả phải kết hợp 4 trụ cột bổ trợ nhau: Chính sách (tr. 34), Nhận thức người dùng kèm khuyến nghị VNCERT (tr. 35–39), Loại bỏ điểm yếu (tr. 40) và Loại bỏ nguy cơ qua 5 lớp kỹ thuật từ biên mạng tới ứng dụng (tr. 41–47).',
        bullets: [
          'Trụ cột 1 — Chính sách (tr. 34): Quét phương tiện truyền tin (USB) trước khi mang vào công ty; lưu và quét file đính kèm email trước khi mở; cập nhật bản vá ứng dụng & HĐH liên tục, kịp thời.',
          'Trụ cột 2 — Nhận thức người dùng & VNCERT (tr. 35–39): Đào tạo định kỳ (không mở email/đuôi thực thi .com, .exe, .pif, .bat, .vbs, không vào web đen). 4 khuyến nghị VNCERT: cảnh giác thư giả mạo (Gmail cá nhân gửi vào @vncert.vn/@mic.gov.vn); tắt Autorun/AutoPlay Windows; cảnh giác lừa đảo Facebook dụ bấm F12 mở Console dán mã (Self-XSS) và app câu view "Top 10 người lén vào tường bạn".',
          'Trụ cột 3 — Loại bỏ điểm yếu (tr. 40): Quản lý bản vá là cách phổ biến nhất để loại bỏ lỗi phần mềm/HĐH; Cấp quyền tối thiểu ngăn mã độc đòi quyền quản trị; bảo vệ khác gồm bỏ dịch vụ thừa, bỏ chia sẻ file, bỏ tài khoản mặc định, bắt buộc xác thực trước khi truy cập.',
        ],
        diagrams: [
          {
            id: 'b3-defense-layers',
            caption: 'Hình 3.4: 4 trụ cột phòng chống mã độc và tuyến 5 lớp kỹ thuật bảo vệ (tr. 33–47)',
          },
        ],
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
        example: {
          title: 'Ví dụ phối hợp 4 trụ cột tại Công ty X',
          content:
            'Quy định quét USB & vá lỗi hằng tuần (Chính sách + Loại bỏ điểm yếu) + tập huấn nhận diện thư giả mạo và tắt AutoPlay (Nhận thức + VNCERT) + tuyến kỹ thuật Router lọc cổng SMB → Firewall chặn IP C2 → IPS chặn lưu lượng worm bất thường → AV + chặn Macro/đính kèm trên Outlook (Loại bỏ nguy cơ).',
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
          'Khi nghi ngờ hệ thống đã bị lọt mã độc (đặc biệt Trojan, Rootkit ẩn mình), cần rà soát theo 11 hạng mục kiểm tra (tr. 50–51). Slide gắn trực tiếp công cụ thực hành cho 8 nhóm rà soát đầu tiên (tr. 52–57) và nêu 3 nhóm quét tổng thể cuối cùng.',
        table: {
          headers: ['STT', 'Hạng mục rà soát (tr. 50–57)', 'Hành vi mã độc cần phát hiện', 'Công cụ đặc trưng trên slide'],
          rows: [
            ['1', 'Cổng mở đáng ngờ (tr. 52)', 'Trojan mở cổng rảnh rỗi duy trì kết nối tới địa chỉ IP lạ.', 'netstat, currport, TCPView'],
            ['2', 'Tiến trình chạy đáng ngờ (tr. 53)', 'Trojan ngụy trang dịch vụ hoặc tiêm mã vào tiến trình khác tạo tiến trình ẩn.', 'Task Manager (slide gõ "Tast manager"), What is running?'],
            ['3', 'Registry đáng ngờ (tr. 54)', 'Trojan chèn lệnh vào khóa tự chạy của Windows khi khởi động.', 'regshot'],
            ['4', 'Trình điều khiển thiết bị — Driver (tr. 55)', 'Trojan cài kèm driver không tin cậy; cần xác minh chính hãng.', 'Driverview, Driverscanner'],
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
            'Quản trị viên mở TCPView / netstat phát hiện kết nối ra IP lạ → dùng Process Hacker / SrvMan tìm ra dịch vụ đổi tên gần giống svchost → kiểm tra Autorun và regshot thấy khóa khởi động bị chèn thêm → đối chiếu mã băm toàn vẹn bằng WinMD5 / Tripwire để khoanh vùng tệp bị sửa đổi.',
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
          'Xử lý sự cố mã độc tuân theo vòng đời khép kín 4 pha (tr. 58): Chuẩn bị → Phát hiện & Phân tích → Ngăn chặn, Loại bỏ & Khôi phục → Hoạt động sau sự cố (phản hồi ngược lại Pha 1). Trong Pha 2 cần tương quan 3 nguồn dữ liệu chính: báo cáo người dùng, báo cáo IT và công cụ bảo mật (AV/IDS/IPS).',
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
            ['2. Phát hiện & Phân tích (tr. 61–63)', 'Nhận biết sớm & xác nhận chính xác sự cố.', 'Bắt 9 dấu hiệu (web sập, máy/đĩa chậm, AV báo sâu, tên file lạ, đổi cấu hình kiểm tra, mở trình duyệt tự reboot, nhiều email trả về, AV/FW cá nhân bị tắt, lưu lượng lệch chuẩn) và tương quan 3 nguồn (người dùng, nhân viên IT, AV/IDS).'],
            ['3A. Ngăn chặn (Containment, tr. 64–65)', 'Ngăn lây lan & ngăn thiệt hại thêm.', '4 biện pháp: người dùng tham gia; công cụ tự động (chuẩn bị công cụ khác nếu chưa có bản cập nhật AV); vô hiệu hóa dịch vụ (phải hiểu hậu quả); vô hiệu hóa kết nối mạng.'],
            ['3B. Loại bỏ (Eradication, tr. 66)', 'Xóa sạch mã độc khỏi hệ thống nhiễm.', 'Kết hợp nhiều biện pháp đồng thời (có thể kéo dài hàng tuần); cấu hình lại HĐH/ứng dụng và khôi phục dữ liệu từ nguồn sạch.'],
            ['3C. Khôi phục (Recovery, tr. 67)', 'Đưa hệ thống trở lại vận hành an toàn.', '2 khía cạnh: khôi phục chức năng/dữ liệu (xét kịch bản xấu nhất) và xác định khi nào dỡ bỏ các biện pháp ngăn chặn tạm thời.'],
            ['4. Hoạt động sau sự cố (tr. 68)', 'Củng cố phòng thủ (vòng lặp về Pha 1).', 'Rút bài học kinh nghiệm, đổi chính sách bảo mật, đổi cấu hình phần mềm, cải tiến phát hiện & triển khai phòng chống.'],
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
          'Social Engineering (SE) là nghệ thuật thuyết phục con người tiết lộ thông tin bí mật, chi tiết ủy quyền và chi tiết truy cập — đánh thẳng vào mắt xích không thể vá bằng phần mềm hay phần cứng.',
        bullets: [
          'Châm ngôn mở đầu (tr. 4): "Không có bất kỳ bản vá lỗi nào đối với một con người ngu ngốc" — con người luôn là mắt xích dễ bị tác động nhất.',
          '5 hành vi/cơ chế tâm lý dễ bị khai thác (tr. 6): Sự tin tưởng (nền tảng cốt lõi) + sự thiếu hiểu biết về SE; từ đó kẻ tấn công tung 3 đòn: đe dọa tổn thất nghiêm trọng, hấp dẫn bằng lời hứa hẹn, hoặc nhờ trợ giúp đánh vào cảm giác nghĩa vụ.',
          '4 yếu tố khiến doanh nghiệp dễ bị tấn công (tr. 7): Thiếu đào tạo an ninh; thiếu chính sách an ninh rõ ràng; thông tin dễ bị truy cập; và cơ cấu có nhiều đơn vị tổ chức phân tán (khó biết mặt hết đồng nghiệp và khó xác minh người gọi từ chi nhánh khác).',
          '4 lý do SE đặc biệt hiệu quả (tr. 8): Không có phần mềm/phần cứng nào một mình chống được SE; hệ thống mạnh đến đâu cũng bị xuyên thủng tại mắt xích yếu nhất là con người; SE rất khó phát hiện vì ẩn dưới giao tiếp đời thường; không có phương pháp đơn lẻ nào đảm bảo an ninh tuyệt đối.',
          'Lưu ý 2 tầng (tr. 8): Slide ghi "Chính sách bảo mật mạnh cũng sẽ là liên kết yếu nhất..." — bản chất chuẩn (gốc CEH) là "chính sách bảo mật chỉ mạnh ngang bằng với mắt xích yếu nhất của nó, và con người là mắt xích yếu nhất/nhạy cảm nhất".',
          '6 dấu hiệu nhận biết sớm (tr. 9): Không cung cấp số gọi lại; yêu cầu phi chính thức; viện dẫn thẩm quyền và đe dọa; gắn với tình huống khẩn cấp; bất ngờ khen tặng/ca ngợi; tỏ ra khó chịu khi bị đặt câu hỏi.',
        ],
        example: {
          title: 'Ví dụ thực tế — Cuộc gọi lúc 17h15 chiều thứ Sáu tới bộ phận kế toán',
          content:
            'Một người gọi xưng trợ lý Giám đốc chi nhánh phía Nam (khai thác cơ cấu nhiều đơn vị tổ chức), khen nhân viên làm việc chuyên nghiệp (khen tặng), báo sếp đang ký gấp hợp đồng cần xác nhận thông tin tài khoản trong 5 phút kẻo mất khách (khẩn cấp + đe dọa), nhưng khi kế toán xin số máy bàn nội bộ để gọi lại xác minh thì gắt gỏng nói sếp đang bận (khó chịu khi bị hỏi + không cho số gọi lại).',
        },
        mentalModel: [
          'Bước 1 — Chốt đích nhắm: Không có phần mềm/tường lửa nào chặn triệt để được SE vì nó đi xuyên qua yếu tố con người hợp pháp.',
          'Bước 2 — Phân biệt 3 nhóm ở tr. 6, tr. 7 và tr. 9: tr. 6 = tâm lý cá nhân (tin tưởng, thiếu hiểu biết, đe dọa, hứa hẹn, nghĩa vụ); tr. 7 = lỗ hổng quản trị doanh nghiệp (thiếu đào tạo/chính sách, dễ truy cập, nhiều đơn vị tổ chức); tr. 9 = 6 dấu hiệu hành vi của kẻ đang liên hệ.',
        ],
      },
      {
        id: 'b4-s2',
        title: '4.2 Tiến trình tấn công & Hậu quả lên tổ chức',
        slidePages: 'tr. 10–11',
        summary:
          'Tấn công SE bài bản diễn ra theo 3 pha lớn (Nghiên cứu → Phát triển → Khai thác) cụ thể hóa thành 4 bước liên hoàn và gây ra 6 hậu quả quanh tâm điểm mất sự riêng tư.',
        diagrams: [
          {
            id: 'b4-se-lifecycle',
            caption: 'Hình 4.1: Tiến trình 3 pha/4 bước tấn công Social Engineering và 6 hậu quả lên tổ chức (tr. 10–11)',
          },
        ],
        bullets: [
          '6 hậu quả lên tổ chức (tr. 11): Xoay quanh tâm điểm mất sự riêng tư (Loss of privacy), gồm mất mát kinh tế, tổn hại uy tín, kiện tụng và thủ tục pháp lý, tạm thời hoặc vĩnh viễn đóng cửa, và nguy cơ bị lợi dụng cho hành vi phá hoại/khủng bố.',
          'Lưu ý 2 tầng (tr. 11): Slide ghi một ô là "chính sách khủng bố" — bản gốc CEH là "Terrorism" (nguy cơ dữ liệu/hạ tầng bị khai thác cho mục đích khủng bố, phá hoại).',
        ],
        table: {
          headers: ['Pha lớn', 'Bước cụ thể', 'Mục tiêu & Hành động cốt lõi (tr. 10)', 'Ví dụ minh họa'],
          rows: [
            ['Nghiên cứu', '1. Nghiên cứu công ty mục tiêu', 'Thu thập dữ liệu nền qua Dumpster diving, website công ty, danh sách nhân sự, lịch trình làm việc...', 'Đọc cơ cấu lãnh đạo trên website, nhặt lịch trực và hóa đơn vứt bỏ chưa hủy.'],
            ['Nghiên cứu / Chuẩn bị', '2. Lựa chọn nạn nhân', 'Xác định cá nhân dễ khai thác nhất, đặc biệt là nhân viên bất mãn/không hài lòng với chính sách công ty.', 'Khoanh vùng nhân viên IT vừa bị cắt thưởng, thường than phiền trên mạng xã hội.'],
            ['Phát triển', '3. Phát triển mối quan hệ', 'Chủ động tiếp cận, tạo thiện cảm và xây dựng lòng tin với nhân viên đã chọn.', 'Giả làm người cùng ngành đồng cảm, trò chuyện và mời cà phê nhiều ngày để thân quen.'],
            ['Khai thác', '4. Khai thác mối quan hệ', 'Lợi dụng lòng tin để thu thập tài khoản nhạy cảm, thông tin tài chính và kiến trúc công nghệ hiện tại.', 'Nhờ nạn nhân gửi cấu hình mạng hoặc tiết lộ phần mềm bảo mật, cổng VPN đang dùng.'],
          ],
        },
        mentalModel: [
          'Nhớ đúng thứ tự 4 bước: Phải Nghiên cứu công ty mục tiêu TRƯỚC mới khoanh vùng được nhân viên bất mãn để Lựa chọn nạn nhân, rồi mới Phát triển quan hệ → Khai thác quan hệ.',
          'Tâm điểm 6 hậu quả (tr. 11): Mất sự riêng tư (Loss of privacy).',
        ],
      },
      {
        id: 'b4-s3',
        title: '4.3 Ba kênh tiếp cận & Các nhóm mục tiêu phổ biến',
        slidePages: 'tr. 12–15',
        summary:
          'Kẻ tấn công tiếp cận mục tiêu qua 3 kênh Online, Telephone và Personal Approaches, thường mượn tên nội bộ để tạo lòng tin chéo và nhắm mạnh vào lễ tân/Help Desk, quản trị viên, nhà cung cấp (Vendors), user/client và nhân viên văn phòng.',
        bullets: [
          'Lưu ý 2 tầng (tr. 12): Slide đặt tiêu đề "Tấn công bằng các câu lênh Injection" nhưng toàn bộ nội dung là 3 kênh Online, Telephone, Personal Approaches — đây là lỗi ghép nhầm tiêu đề, hoàn toàn thuộc Social Engineering và KHÔNG liên quan tới SQL/Command Injection.',
          '5 nhóm mục tiêu chung (tr. 14–15): (1) Nhân viên tiếp tân & hỗ trợ (Help Desk) — nghề đòi hỏi niềm nở, sẵn lòng giúp đỡ; (2) Giám đốc hỗ trợ kỹ thuật & Quản trị hệ thống — nắm quyền cao và cấu trúc mạng; (3) "Người bán hàng của tổ chức mục tiêu" (gốc CEH: Vendors — bản chất là nhà cung cấp/đối tác cung ứng thiết bị, dịch vụ); (4) User và Client; (5) Nhân viên văn phòng nói chung.',
          '4 loại dữ liệu nhạy cảm dễ bị rút từ nhân viên văn phòng (tr. 15): Chính sách bảo mật, tài liệu nhạy cảm, cấu trúc mạng văn phòng và mật khẩu.',
        ],
        table: {
          headers: ['Kênh tiếp cận (tr. 12)', 'Cơ chế thực hiện', 'Ví dụ minh họa'],
          rows: [
            ['Online (Trực tuyến)', 'Tiếp cận nhân viên qua Internet từ nguồn ẩn danh và thuyết phục cung cấp thông tin dưới vỏ bọc người dùng đáng tin cậy.', 'Gửi email/tin nhắn mạo danh đồng nghiệp nhờ gửi danh bạ hoặc đường dẫn nội bộ.'],
            ['Telephone (Điện thoại)', 'Giả mạo người dùng hợp pháp (có quyền truy cập hệ thống điện thoại hoặc từ xa) để yêu cầu cấp thông tin/mật khẩu.', 'Gọi tới IT Help Desk giả làm nhân viên đi công tác cần đặt lại mật khẩu VPN.'],
            ['Personal Approaches (Trực tiếp)', 'Tiếp cận mặt đối mặt với đối tượng mục tiêu và đặt câu hỏi moi thông tin.', 'Bắt chuyện với lễ tân tại sảnh hoặc đồng nghiệp ở căn-tin dò tên quản lý, quy trình ra vào.'],
          ],
        },
        example: {
          title: 'Chiến thuật mượn tên nội bộ — Tình huống Rebecca & Jessica (tr. 13)',
          content:
            'Kẻ tấn công tìm hiểu trước thông tin về Rebecca (nhân viên ngân hàng), sau đó tiếp cận mục tiêu dễ khai thác hơn là Jessica (lễ tân) và hỏi xác nhận: "Có phải trong công ty cô có chị Rebecca không?". Chỉ một cái tên thật đủ khiến đối phương tin rằng kẻ hỏi là người quen nội bộ và tiếp tục tiết lộ thông tin.',
        },
        mentalModel: [
          'Bẫy tiêu đề tr. 12: Cứ thấy bộ 3 Online / Telephone / Personal Approaches → đây là kênh tiếp cận Social Engineering, không phải SQL/Command Injection.',
          'Đừng chỉ nghĩ SysAdmin là mục tiêu: Tiếp tân & Help Desk lại là mục tiêu hàng đầu vì tính chất công việc luôn sẵn lòng giúp đỡ.',
        ],
      },
      {
        id: 'b4-s4',
        title: '4.4 Kỹ thuật Social Engineering dựa trên con người (Human-based)',
        slidePages: 'tr. 17–28',
        summary:
          'Human-based SE khai thác trực tiếp tương tác con người qua sự tin tưởng, sợ hãi và lòng muốn giúp đỡ — nổi bật là 5 vỏ bọc mạo danh (Impersonation) cùng 7 kỹ thuật thu thập thụ động, xâm nhập vật lý và Reverse Social Engineering.',
        diagrams: [
          {
            id: 'b4-se-techniques',
            caption: 'Hình 4.2: Cây phân loại hai nhánh kỹ thuật Social Engineering: Human-based và Computer-based (tr. 17–34)',
          },
        ],
        bullets: [
          'Phân nhánh lớn (tr. 17): Human-based (trực tiếp qua con người: tin tưởng, sợ hãi, giúp đỡ) vs Computer-based (qua máy tính, phần mềm, mạng).',
          'Quy luật tâm lý chung của 5 vỏ bọc mạo danh (tr. 18–22, 25): Luôn đánh vào 1 trong 3 đòn — lòng thương cảm (người dùng đầu cuối sợ mất dự án/bị đuổi việc), nỗi sợ quyền lực hoặc kiểm tra bất ngờ (VIP, kiểm soát viên, bên ủy quyền thứ ba như CFO Mr. George), hoặc vỏ bọc chuyên môn (giả kỹ thuật viên Aircon dùng thuật ngữ HVAC).',
          'Lưu ý 2 tầng — Tailgating vs Piggybacking (tr. 25–26): Ranh giới cốt lõi theo chuẩn quốc tế là sự đồng thuận (consent). Tailgating = bám đuôi lẻn vào mà người có thẩm quyền không biết/không đồng ý (slide kèm chi tiết đeo thẻ ID giả); Piggybacking = người có thẩm quyền biết rõ và chủ động giữ cửa mở giúp sau khi bị thuyết phục ("Tôi quên thẻ ID ở nhà").',
          'Lưu ý 2 tầng — Eavesdropping (tr. 23): Slide xếp vào nhánh Human-based nhưng mở rộng sang đường dây điện thoại, email, tin nhắn tức thời. Đi thi vẫn chọn Human-based theo slide, nhưng về bản chất đây là thu thập thụ động và khi áp dụng lên email/mạng thì giao thoa với Sniffing/Wiretapping.',
          'Phim kinh điển minh họa SE (tr. 27–28): The Italian Job, Catch Me If You Can, và Matchstick Men (2003, Nicolas Cage đóng vai kẻ lừa bán xổ số/máy lọc nước thu hơn 1 triệu USD).',
        ],
        table: {
          headers: ['Kỹ thuật', 'Cơ chế cốt lõi (theo Slide)', 'Ví dụ minh họa'],
          rows: [
            ['Eavesdropping (tr. 23)', 'Nghe lén hoặc đọc trộm trái phép hội thoại, tin nhắn (âm thanh, video, văn bản) qua điện thoại, email, tin nhắn tức thời.', 'Đứng sát bàn nghe nhân viên trao đổi mã hợp đồng qua điện thoại hoặc đọc trộm tin nhắn.'],
            ['Shoulder Surfing (tr. 23)', 'Nhìn trộm qua vai hoặc quan sát từ xa bằng ống nhòm để lấy mật khẩu, số CMND, số tài khoản...', 'Đứng sau lưng quan sát nạn nhân gõ mật khẩu tại quán cà phê hoặc bàn làm việc.'],
            ['Dumpster Diving (tr. 24)', '"Tìm kiếm kho báu của người khác trong thùng rác" — lục thùng rác, hộp thư, thùng giấy máy in, ghi chú gom hóa đơn và thông tin liên lạc/tài chính.', 'Nhặt bảng in danh sách máy chủ hỏng hoặc hóa đơn vứt bỏ chưa qua máy hủy giấy.'],
            ['In Person (tr. 25)', 'Trực tiếp xuất hiện và khảo sát tại công ty để thu thập thông tin công nghệ hiện tại và thông tin liên lạc.', 'Đóng vai khách liên hệ công tác, quan sát thiết bị mạng, nhãn máy in và bảng danh bạ.'],
            ['Tailgating (tr. 25)', 'Kẻ giả mạo bám theo người có thẩm quyền (slide kèm đeo thẻ ID giả) lọt qua cửa kiểm soát vào khu vực an ninh.', 'Đi sát sau lưng nhân viên vừa quẹt thẻ từ và lách vào trước khi cửa kịp khóa.'],
            ['Piggybacking (tr. 26)', 'Người có thẩm quyền chủ động giữ cửa mở cho người không có thẩm quyền sau khi bị thuyết phục ("quên thẻ ID ở nhà").', 'Ôm thùng tài liệu vờ bận tay, nhờ nhân viên quẹt thẻ và giữ cửa thang máy/phòng máy giúp.'],
            ['Reverse SE (tr. 26)', 'Đảo ngược thế chủ động qua 3 bước: phá hoại (sabotage) → tiếp thị (advertising) → hỗ trợ công nghệ (assisting), khiến nhân viên tự tìm đến giao thông tin.', 'Lén làm gián đoạn mạng nội bộ rồi để lại số hotline hỗ trợ kỹ thuật để nhân viên tự gọi cầu cứu.'],
          ],
        },
        example: {
          title: '3 kịch bản mạo danh đối tác/đơn vị hỗ trợ nổi bật (tr. 20–22)',
          content: [
            '1. Kiểm soát viên kiểm tra bất ngờ kế hoạch khắc phục thảm họa, ép bộ phận nạn nhân trả lời trong 10 phút (tr. 20).',
            '2. Đại diện bán hàng văn phòng New York dẫn đoàn khách hàng tham quan để dò hỏi biện pháp an ninh sau tin đồn website bị xâm nhập (tr. 21).',
            '3. Kỹ thuật viên Aircon báo phòng máy tính quá nóng nên cần kiểm tra hệ thống HVAC (Heating, Ventilation, and Air Conditioning — sưởi, thông gió, điều hòa) nhằm lẻn vào phòng máy chủ (tr. 22).',
          ],
        },
        mentalModel: [
          'Phân biệt Tailgating vs Piggybacking bằng 1 câu hỏi: Người có thẩm quyền có biết và chủ động giữ cửa giúp không? Không = Tailgating; Có = Piggybacking.',
          'Nhận diện Reverse SE: Không phải nạn nhân lừa ngược hacker — mà kẻ tấn công tạo sự cố trước → quảng bá → chờ nạn nhân tự tìm đến nộp thông tin.',
        ],
      },
      {
        id: 'b4-s5',
        title: '4.5 Kỹ thuật Social Engineering dựa trên máy tính & Di động (Computer-based)',
        slidePages: 'tr. 29–34',
        summary:
          'Khai thác email, cửa sổ bật lên (pop-up), chat trực tuyến và tin nhắn SMS để dụ dỗ nạn nhân cung cấp tài khoản hoặc tự tải mã độc trên quy mô rộng.',
        bullets: [
          'Tách rõ 2 kịch bản SMS (tr. 33 vs tr. 34): tr. 33 (ngân hàng ACB) là Smishing kết hợp Vishing nhằm lừa nạn nhân tự đọc số thẻ; tr. 34 ("Fake SMS Spying Tool") là Email spam / Baiting dụ người tò mò tải mã độc Trojan.',
          'Lưu ý 2 tầng (tr. 34): Tiêu đề slide gõ nhầm "Face SMS Spying Tool", các tệp thực thi đi kèm gồm SMS.exe, freetraial.exe, smstrrap.exe — bản chất là "Fake SMS Spying Tool" (công cụ gián điệp SMS giả mạo).',
        ],
        table: {
          headers: ['Kỹ thuật', 'Cơ chế thực hiện', 'Mục tiêu / Ví dụ minh họa'],
          rows: [
            ['Pop-up Windows (tr. 29–30)', 'Cửa sổ tự bật khi lướt web đòi đăng nhập/đăng ký, hoặc giả trúng thưởng / cảnh báo virus giả (Scareware).', '"1 Millionth visitor" hoặc "Internet Antivirus Pro Warning" dẫn tới web giả hoặc tải Keylogger, Trojan, Spyware.'],
            ['Hoax Letters (tr. 29)', 'Email cảnh báo giả về virus, Trojan, sâu máy tính có thể gây hại cho hệ thống người dùng.', 'Gây hoang mang để nạn nhân tự xóa tệp hệ thống hoặc phát tán tin giả.'],
            ['Chain Letters (tr. 29)', 'Thư dây chuyền hứa tặng quà miễn phí (tiền, phần mềm) kèm điều kiện chuyển tiếp cho nhiều người khác.', 'Thu thập danh sách địa chỉ email thật và gây nghẽn băng thông/hộp thư.'],
            ['Instant Chat Messenger (tr. 29)', 'Chủ động trò chuyện trực tuyến với mục tiêu đã lựa chọn sẵn.', 'Khai thác dần thông tin cá nhân như họ tên, ngày sinh... qua hội thoại thân mật.'],
            ['Spam Email (tr. 29)', 'Email rác không mong muốn, không liên quan được gửi hàng loạt.', 'Thu thập thông tin tài chính, số an sinh xã hội và thông tin mạng.'],
            ['Phishing (tr. 31–32)', 'Email giả mạo hợp pháp tự nhận từ ngân hàng/tổ chức uy tín kèm link hoặc pop-up chuyển hướng tới trang web giả.', 'Giả mạo Citibank, MasterCard, HSBC, NatWest, Barclays yêu cầu "re-validate account" để cướp tài khoản/thẻ.'],
            ['SMS / Smishing (tr. 33)', 'Gửi SMS khẩn cấp giả danh bộ phận bảo mật ngân hàng để lừa nạn nhân tự gọi vào số ghi âm giả (Smishing + Vishing).', 'Chị Sang nhận SMS giả ngân hàng ACB gọi gấp rồi đọc số thẻ tín dụng/debit cho hệ thống ghi âm giả.'],
            ['Fake SMS Spying Tool (tr. 34)', 'Gửi email spam (Baiting) dụ tải ứng dụng hứa hẹn đọc trộm SMS người khác để cài mã độc Trojan.', 'Tệp tải về chứa mã độc xen kẽ: SMS.exe, freetraial.exe, smstrrap.exe.'],
          ],
        },
        mentalModel: [
          'Phân biệt nhanh 4 bẫy email/web: Cảnh báo virus giả = Hoax • Hứa quà ép chuyển tiếp = Chain Letters • Cửa sổ bật lên/Scareware = Pop-up • Email ngân hàng dẫn tới web nhái = Phishing.',
          'Phân biệt 2 bẫy SMS: Dụ gọi điện đọc số thẻ (ACB) = Smishing/Vishing; Dụ tải tool xem trộm SMS = Trojan qua Email spam.',
        ],
      },
      {
        id: 'b4-s6',
        title: '4.6 Mối đe dọa nội bộ (Insider Threat) & Ma trận xâm nhập – phòng chống',
        slidePages: 'tr. 35–38',
        summary:
          '60% các cuộc tấn công xảy ra phía sau tường lửa; tấn công nội bộ gồm 2 động cơ chính (Spying và Revenge), đối ứng với 6 lớp phòng thủ đồng bộ và bảng 8 cặp chiến thuật – phòng chống theo từng khu vực rủi ro.',
        diagrams: [
          {
            id: 'b4-insider-defense',
            caption: 'Hình 4.3: Hai động cơ mối đe dọa nội bộ (60% sau tường lửa, Steganography) và 6 lớp ngăn chặn (tr. 35–37)',
          },
        ],
        bullets: [
          '2 động cơ tấn công nội bộ (tr. 35–36): (1) Gián điệp (Spying) — đối thủ cài người vượt qua vòng phỏng vấn để thâm nhập hợp pháp; (2) Trả thù (Revenge) / Nhân viên bất mãn — cá nhân sống nội tâm, khó đối phó căng thẳng, tuồn bí mật và sở hữu trí tuệ ra ngoài (minh họa tr. 36 dùng kỹ thuật giấu tin Steganography).',
          '6 biện pháp ngăn chặn (tr. 37): Tách biệt và luân phiên nhiệm vụ; Tối thiểu đặc quyền (Least Privilege); Kiểm soát truy cập; Ghi nhật ký và kiểm toán (Logging & Auditing); Pháp lý và chính sách; Lưu trữ dữ liệu quan trọng. Không có một giải pháp đơn lẻ nào đủ để chặn Insider.',
          'Lưu ý 2 tầng (tr. 37–38): "Đăng nhập và kiểm toán" là lỗi dịch của "Logging and Auditing" (Ghi nhật ký hệ thống, không phải Login); "Gán mã PIN cho mỗi nhân viên bàn hỗ trợ giúp đỡ" (gốc CEH: each employee that the help desk supports) nghĩa là cấp PIN cho từng nhân viên/người dùng mà bàn hỗ trợ phục vụ; "đính kèm một số giao thức" = "attach a protocol analyzer" (gắn thiết bị phân tích giao thức/nghe lén mạng).',
        ],
        table: {
          title: 'Ma trận 8 cặp chiến thuật xâm nhập & chiến lược phòng chống theo khu vực (tr. 38)',
          headers: ['Lĩnh vực rủi ro', 'Chiến thuật kẻ tấn công', 'Chiến lược phòng chống tương ứng'],
          rows: [
            ['Điện thoại (bàn trợ giúp)', 'Mạo danh hoặc thuyết phục', 'Đào tạo nhân viên bàn trợ giúp không tiết lộ mật khẩu và thông tin khác qua điện thoại.'],
            ['Lối ra vào', 'Truy cập vật lý trái phép', 'Quản lý thẻ an ninh chặt chẽ, đào tạo nhân viên và nhân viên an ninh.'],
            ['Văn phòng', 'Shoulder surfing', 'Không gõ mật khẩu khi có người đứng gần (nếu buộc phải gõ thì thao tác thật nhanh).'],
            ['Điện thoại (bàn trợ giúp)', 'Mạo danh các cuộc gọi trợ giúp', 'Gán một mã PIN xác thực cho mỗi nhân viên mà bàn hỗ trợ phục vụ.'],
            ['Văn phòng', 'Lang thang qua các phòng tìm phòng đang mở', 'Hộ tống tất cả các khách ra vào công ty.'],
            ['Mail room (Phòng thư tín)', 'Chèn các bản ghi nhớ giả mạo', 'Khóa và theo dõi chặt Mail Room.'],
            ['Phòng máy / Điện thoại riêng', 'Truy cập, tháo dỡ thiết bị hoặc gắn thiết bị phân tích giao thức / nghe lén', 'Luôn khóa phòng server, phòng điện thoại riêng và cập nhật kiểm kê thiết bị.'],
            ['Điện thoại và hệ thống PBX', 'Ăn cắp số điện thoại để truy cập', 'Kiểm soát cuộc gọi quốc tế/đường dài, truy vết cuộc gọi và từ chối chuyển tiếp cuộc gọi.'],
          ],
        },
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
          'Mạng xã hội làm lộ dữ liệu cá nhân và phát tán sâu Koobface; ăn cắp danh tính (75% nhắm vào thẻ tín dụng) có thể hợp thức hóa bằng lái xe thật qua 3 bước như case study Steven Charles.',
        diagrams: [
          {
            id: 'b4-identity-theft',
            caption: 'Hình 4.4: Quy trình 3 bước ăn cắp danh tính Steven Charles và 5 con số thống kê (tr. 49–56)',
          },
        ],
        bullets: [
          '5 nền tảng mạng xã hội minh họa (tr. 41–45): LinkedIn (hồ sơ nghề nghiệp Chris Stone), Facebook (lập nhóm giả "nhân viên công ty" moi ngày sinh, trường lớp, vợ/chồng để xâm nhập tòa nhà), Twitter (lộ SĐT qua "Let others find me by my phone number"), Orkut và MySpace.',
          'Rủi ro kép với doanh nghiệp (tr. 46): Nhân viên dễ tin tài khoản giống đồng nghiệp nên lộ mã nguồn/lịch trình/quy trình; đồng thời mạng xã hội phát tán mã độc rất nhanh (sâu Koobface) hoặc cài cửa hậu vào mạng nội bộ.',
          'Khái niệm & 5 số liệu Identity Theft (tr. 49–50): Đánh cắp tên và thông tin nhận dạng (SSN, bằng lái xe...) để gian lận. Thống kê spendonlife.com: 11.1 triệu người trưởng thành là nạn nhân; $54 tỷ thiệt hại; 75% nhắm vào thẻ tín dụng; 13% tự biết mình bị mất; 4.8% tỷ lệ nạn nhân bị lừa đảo Identity.',
          'Lưu ý 2 tầng (tr. 52): Slide gõ nhầm "Sotolen Email" — bản chất là "Stolen Mail" (trộm thư tín giấy chứa hóa đơn điện, nước, điện thoại từ hộp thư vật lý).',
        ],
        table: {
          title: 'Quy trình 3 bước ăn cắp danh tính — Case study Steven Charles (San Diego CA 92130, tr. 51–56)',
          headers: ['Bước', 'Hành động của kẻ tấn công', 'Kết quả đạt được'],
          rows: [
            ['Bước 1 — Thu thập bằng chứng phụ (tr. 52)', 'Lấy hóa đơn điện thoại, điện, nước của Steven qua Dumpster Diving, trộm thư tín giấy (Stolen Mail), hoặc trộm tại chỗ.', 'Có tên đầy đủ, địa chỉ gốc và hóa đơn tiện ích mang tên Steven.'],
            ['Bước 2 — Hợp thức hóa giấy tờ (tr. 53–54)', 'Đến Sở giao thông (DMV) báo mất bằng lái, chìa hóa đơn trộm được làm bằng chứng, điền 2 mẫu đơn (cấp lại + đổi địa chỉ) và chụp ảnh mặt mình.', 'Được cấp bằng lái xe THẬT mang tên Steven Charles + địa chỉ mới + ảnh kẻ tấn công.'],
            ['Bước 3 — Khai thác tài chính (tr. 55–56)', 'Tới ngân hàng nơi Steven có TK, nói "không nhớ số tài khoản" nhờ tìm theo tên/địa chỉ, xuất trình bằng lái mới mở thẻ tín dụng mới.', 'Mua sắm, vay mua xe, xin hộ chiếu mới... Steven thật nhận sao kê nợ thẻ $40,000.'],
          ],
        },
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
          'Phối hợp 3 tầng phòng thủ: Chính sách & Đào tạo, 4 trụ cột quản trị + 3 lớp kỹ thuật (2FA cho VPN/Modem Pool, AV/Anti-Phishing nhiều lớp, Change Management văn bản hóa), và nhận diện Email Phishing (Netcraft, PhishTank) cùng 9 nguyên tắc chống Identity Theft.',
        diagrams: [
          {
            id: 'b4-se-countermeasures',
            caption: 'Hình 4.5: Kiến trúc phòng thủ 3 tầng chống Social Engineering, Phishing và Identity Theft (tr. 59–66)',
          },
        ],
        bullets: [
          'Vì sao 2FA bảo vệ VPN và Modem Pool (tr. 62): Cả VPN và Modem Pool đều là cửa ngõ truy cập từ xa trực tiếp vào lõi mạng nội bộ. Mật khẩu tĩnh chỉ là 1 yếu tố (thứ bạn biết) — dễ bị mất qua SE/Phishing. Khi bật 2FA (thêm yếu tố thứ 2: OTP/token vật lý đổi mỗi 30–60 giây), kẻ xấu dù lừa được mật khẩu tĩnh vẫn bị chặn ở lớp khóa thứ hai vì không có thiết bị của nhân viên (chỉ lưu ý đào tạo thêm để không lừa đọc OTP theo thời gian thực).',
          'Lưu ý 2 tầng (tr. 61–62): "Tần xuất phản hồi thích hợp" dịch nhầm chữ Incident trong "Proper Incident Response" (bản chất: Ứng phó sự cố thích hợp). "Thay đổi công tác quản lý" là "Change Management" — quy trình có văn bản hóa bảo mật hơn tự phát (ad-hoc).',
          '5 dấu hiệu phát hiện Email giả mạo (tr. 63): (1) Link dẫn tới web giả đòi nhập thông tin cá nhân (hover qua link www.hsbc.com/... lộ IP lạ 108.214.65.147); (2) Giả danh ngân hàng/tổ chức tài chính/MXH; (3) Giả người quen trong danh bạ; (4) Đòi gọi số điện thoại đọc tài khoản/mật khẩu; (5) Sao chép logo, nội dung từ web hợp pháp.',
          '2 công cụ chống lừa đảo (tr. 64–65): Netcraft (netcraft.com — thanh công cụ trình duyệt đánh giá rủi ro, tuổi đời và nơi lưu trữ website) và PhishTank (phishtank.com — CSDL cộng đồng cho phép Submit, Verify, tra cứu "Is it a phish?" và tích hợp API).',
          '9 biện pháp cá nhân chống Identity Theft (tr. 66): Xé nhỏ tài liệu cá nhân; giữ hòm thư an toàn/dọn nhanh; xóa tên khỏi danh sách tiếp thị; nghi ngờ và xác minh mọi yêu cầu dữ liệu; kiểm tra sao kê thường xuyên; không để thẻ tín dụng ngoài tầm nhìn; bảo vệ dữ liệu khi công bố công khai; không đưa thông tin cá nhân qua điện thoại; không hiển thị số TK/liên lạc trừ khi bắt buộc.',
        ],
        table: {
          headers: ['Tầng đối phó', 'Biện pháp cụ thể theo Slide (tr. 59–62)', 'Mục đích chính'],
          rows: [
            ['Chính sách & Đào tạo (tr. 59–60)', 'Chính sách bảo mật rõ ràng (phân quyền, xác minh, tiêu hủy tài liệu); đào tạo nhận thức SE định kỳ; nguyên tắc hoạt động bảo vệ thông tin & ủy quyền tài nguyên.', 'Nâng cao cảnh giác con người, triệt tiêu thói quen xử lý ngoài luồng.'],
            ['4 trụ cột quản trị (tr. 61)', 'Phân loại thông tin 4 mức (tối mật, độc quyền, sử dụng nội bộ, sử dụng công cộng); đặc quyền truy cập đúng thẩm quyền; kiểm tra lý lịch & xử lý đình chỉ đúng đắn; ứng phó sự cố thích hợp*.', 'Ngăn truy cập vượt quyền và bịt lỗ hổng nhân sự nghỉ việc/bị sa thải.'],
            ['3 lớp kỹ thuật & thay đổi (tr. 62)', 'Xác thực 2FA cho VPN & Modem Pool; phòng thủ AV/Anti-Phishing ở cả Endpoint và Mail Gateway; Change Management có văn bản hóa (> ad-hoc).', 'Giảm thiểu thiệt hại khi lộ mật khẩu tĩnh và lọc bẫy trước khi tới người dùng.'],
          ],
        },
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
          'Đánh giá sức mạnh yếu tố con người và nâng cao nhận thức nhân viên, bắt buộc mở đầu bằng sự ủy quyền quản lý rõ ràng và triển khai qua 3 mũi Email (ReadNotify), Điện thoại (7 kịch bản) và Trực tiếp In-Person (5 kịch bản).',
        diagrams: [
          {
            id: 'b4-se-pentest',
            caption: 'Hình 4.6: Lưu đồ chuẩn bị, 3 mũi kiểm thử và báo cáo tổng hợp thử nghiệm xâm nhập SE (tr. 68–72)',
          },
        ],
        bullets: [
          'Mục tiêu & đạo đức pháp lý (tr. 68): Kiểm tra sức mạnh con người trong chuỗi bảo mật và nâng cao nhận thức; Pen Tester phải cẩn trọng, chuyên nghiệp vì đụng chạm pháp lý và quyền riêng tư.',
          '4 kỹ năng Pen Tester (tr. 68): Làm việc tốt giữa các cá nhân; giao tiếp tốt; trò chuyện thân thiện tự nhiên; và sáng tạo.',
          'Quy trình chuẩn bị bắt buộc (tr. 69): Có ủy quyền quản lý rõ ràng → Xác định phạm vi (phòng ban, nhân viên, mức xâm nhập vật lý) → Nhận danh sách liên lạc định trước → Nếu chưa hợp lệ thì bổ sung bằng Dumpster diving, đoán email, USENET, công cụ tìm kiếm, Email Extractor và Footprinting → Tạo kịch bản cụ thể.',
          'Lưu ý 2 tầng (tr. 70): Nhánh YES ghi "Tất cả các tài liệu được phục hồi thông tin và tương ứng với từng nạn nhân" — lỗi dịch động từ "Document" trong "Document all extracted info and corresponding targets" (bản chất: lập tài liệu ghi nhận toàn bộ thông tin trích xuất gắn với từng nạn nhân).',
        ],
        table: {
          title: '3 phương thức thực thi thử nghiệm xâm nhập Social Engineering (tr. 70–72)',
          headers: ['Kênh thử nghiệm', 'Kịch bản triển khai theo Slide', 'Công cụ / Ghi nhận'],
          rows: [
            ['Sử dụng Email (tr. 70)', '(1) Giả quản trị mạng/HTKT viện lý do khẩn cấp xin mật khẩu; (2) Gửi file đính kèm độc hại giả lập; (3) Gửi email Phishing giả ngân hàng (phải có phép).', 'ReadNotify (theo dõi mở email/tệp); lập tài liệu báo cáo gắn với từng nạn nhân.'],
            ['Sử dụng Điện thoại (tr. 71)', '7 kịch bản: giả đồng nghiệp → giả VIP → giả HTKT → viện dẫn lãnh đạo → hứa phần thưởng → đe dọa khóa TK → Reverse Social Engineering.', 'Đánh giá mức độ tuân thủ quy trình xác minh qua điện thoại của nhân viên & Help Desk.'],
            ['Trực tiếp / In-Person (tr. 72)', '5 kịch bản: kết bạn tại cafeteria → giả kiểm toán viên → giả nhân viên kỹ thuật → thẻ ID giả / Piggyback → Eavesdropping & Shoulder Surfing.', 'Tổng hợp mọi bằng chứng vào 1 báo cáo hoàn chỉnh; luôn kiểm tra tính hợp pháp.'],
          ],
        },
        mentalModel: [
          'Điều kiện tiên quyết số 1 của PenTest SE: Có ủy quyền quản lý rõ ràng & xác định phạm vi TRƯỚC mọi thao tác.',
          'Phân biệt cặp công cụ: Email Extractor = thu thập địa chỉ email ở bước chuẩn bị (tr. 69); ReadNotify = theo dõi mục tiêu có mở email/file đính kèm không (tr. 70).',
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
                  'Sau Lượt 3: Khi cả hai đều đã cầm K_A,B trong tay, lúc này hai bên mới dùng K_A,B(m) để mã hóa tin nhắn trao đổi trực tiếp. (Cách này giảm tải cho KDC không phải tự kết nối tới Bob).',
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
                text: 'KHÔNG phải nhà mạng (ISP) và cũng KHÔNG phải CA tạo giúp! Chính Bob (chủ sở hữu) tự tạo cặp khóa ngay trên máy tính/máy chủ của Bob (vd bằng OpenSSL). Bob giữ chặt khóa riêng K_B- tuyệt đối không gửi cho ai (kể cả CA hay nhà mạng để tránh lộ bí mật), và chỉ đem khóa công cộng K_B+ (giống tự chụp ảnh thẻ chân dung) kèm bằng chứng nhận dạng đến CA (DigiCert, Let\'s Encrypt, VNPT-CA) xin cấp chứng chỉ số.',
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
                text: 'Nếu gói nào cũng chỉ dùng mật khẩu cố định K_S (40-bit) để sinh cùng 1 dãy số trộn thì rất dễ đoán. Do đó với mỗi frame, máy gắn thêm "hạt giống" IV dài 24-bit ghép thành khóa 64-bit (40 + 24 = 64) đưa vào bộ sinh chuỗi khóa k_1^IV, k_2^IV, ... rồi trộn phép XOR từng byte dữ liệu + 4 byte mã CRC.',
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
                text: 'Chỉ cần biết trước 1 đoạn d_i (header quen thuộc của IP/TCP hoặc gói tin mồi) và bắt bản mã c_i → tính ngay k_i^IV = c_i ⊕ d_i rồi giải mã sạch mọi frame bí mật tiếp theo lặp đúng IV đó!',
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
            'Lộ dòng khóa: Giả sử Trudy biết trước d = 1010 (header cố định hoặc gói tin tự gửi để mồi) và nghe được c = 0110. Trudy áp công thức đảo ngược: k = c ⊕ d = 0110 ⊕ 1010 = 1100 — nắm trọn dòng khóa của IV = 777 mà không cần dò mật khẩu 40-bit K_S!',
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
    status: 'locked',
    topology: 'cryptography',
    summary: 'Mật mã cổ điển, đối xứng, bất đối xứng, hàm băm và chữ ký số (chờ cùng ôn và chốt nội dung).',
    sections: [],
    examTraps: [],
  },
  {
    id: 'slide-7',
    order: 7,
    shortTitle: 'Bài 5',
    title: 'Quản lý và chính sách ATTT',
    pdfFile: 'bai_5_quan_ly_va_chinh_sach.pdf',
    status: 'locked',
    topology: 'governance',
    summary: 'Quản trị rủi ro, xây dựng chính sách ATTT và các tiêu chuẩn quản lý (chờ cùng ôn và chốt nội dung).',
    sections: [],
    examTraps: [],
  },
];
