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
    status: 'locked',
    topology: 'threats',
    summary: 'Các kỹ thuật tấn công nhắm vào yếu tố con người, quy trình và biện pháp phòng tránh (chờ cùng ôn và chốt nội dung).',
    sections: [],
    examTraps: [],
  },
  {
    id: 'slide-5',
    order: 5,
    shortTitle: 'Chương 3+',
    title: 'Mạng máy tính & Bảo mật mạng',
    pdfFile: 'chuong_3_-_extra_-_mmt_bao_mat_mang.pdf',
    status: 'locked',
    topology: 'threats',
    summary: 'Kiến thức mạng máy tính bổ trợ và các cơ chế bảo mật mạng chuyên sâu (chờ cùng ôn và chốt nội dung).',
    sections: [],
    examTraps: [],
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
