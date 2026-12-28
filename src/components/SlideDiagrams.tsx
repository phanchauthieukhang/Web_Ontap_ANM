import React from 'react';

interface SlideDiagramProps {
  diagramId: string;
  caption?: string;
}

const ArrowDefs: React.FC<{ prefix: string }> = ({ prefix }) => (
  <defs>
    <marker
      id={`${prefix}-arrow-slate`}
      viewBox="0 0 10 10"
      refX="9"
      refY="5"
      markerWidth="6.5"
      markerHeight="6.5"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" className="text-slate-400 dark:text-slate-400" />
    </marker>
    <marker
      id={`${prefix}-arrow-emerald`}
      viewBox="0 0 10 10"
      refX="9"
      refY="5"
      markerWidth="6.5"
      markerHeight="6.5"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#10b981" />
    </marker>
    <marker
      id={`${prefix}-arrow-sky`}
      viewBox="0 0 10 10"
      refX="9"
      refY="5"
      markerWidth="6.5"
      markerHeight="6.5"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0ea5e9" />
    </marker>
    <marker
      id={`${prefix}-arrow-amber`}
      viewBox="0 0 10 10"
      refX="9"
      refY="5"
      markerWidth="6.5"
      markerHeight="6.5"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#f59e0b" />
    </marker>
    <marker
      id={`${prefix}-arrow-rose`}
      viewBox="0 0 10 10"
      refX="9"
      refY="5"
      markerWidth="6.5"
      markerHeight="6.5"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#f43f5e" />
    </marker>
  </defs>
);

const IsModelDiagram: React.FC = () => (
  <svg viewBox="0 0 820 400" className="w-full h-auto" role="img" aria-label="Mô hình Hệ thống thông tin IS">
    <ArrowDefs prefix="is" />
    {/* Environment outer frame */}
    <rect
      x="16"
      y="14"
      width="788"
      height="372"
      rx="18"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.75"
      strokeDasharray="6 4"
    />
    <text
      x="410"
      y="34"
      textAnchor="middle"
      className="fill-slate-500 dark:fill-slate-400 text-[11px] font-bold tracking-widest"
    >
      ENVIRONMENT (MÔI TRƯỜNG BÊN NGOÀI)
    </text>

    {/* Top environment actors */}
    <rect x="130" y="46" width="160" height="30" rx="15" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.2" />
    <text x="210" y="65" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[11px] font-semibold">
      Suppliers (Nhà cung cấp)
    </text>

    <rect x="530" y="46" width="160" height="30" rx="15" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.2" />
    <text x="610" y="65" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[11px] font-semibold">
      Customers (Khách hàng)
    </text>

    {/* Top double arrows */}
    <line x1="210" y1="78" x2="210" y2="103" stroke="#0ea5e9" strokeWidth="1.8" markerStart="url(#is-arrow-sky)" markerEnd="url(#is-arrow-sky)" />
    <line x1="610" y1="78" x2="610" y2="103" stroke="#0ea5e9" strokeWidth="1.8" markerStart="url(#is-arrow-sky)" markerEnd="url(#is-arrow-sky)" />

    {/* Organization box */}
    <rect
      x="64"
      y="106"
      width="692"
      height="198"
      rx="16"
      className="fill-sky-50/80 stroke-sky-400/70 dark:fill-sky-950/30 dark:stroke-sky-500/50"
      strokeWidth="1.75"
    />
    <text
      x="410"
      y="126"
      textAnchor="middle"
      className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold tracking-widest"
    >
      ORGANIZATION (TỔ CHỨC)
    </text>

    {/* Information System inner box */}
    <rect
      x="104"
      y="136"
      width="612"
      height="152"
      rx="14"
      className="fill-white stroke-emerald-500/70 dark:fill-slate-900 dark:stroke-emerald-500/60"
      strokeWidth="1.75"
    />
    <text
      x="410"
      y="155"
      textAnchor="middle"
      className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-bold tracking-widest"
    >
      INFORMATION SYSTEM (HỆ THỐNG THÔNG TIN)
    </text>

    {/* Input */}
    <rect x="134" y="170" width="130" height="72" rx="12" className="fill-sky-100 stroke-sky-500 dark:fill-sky-900/40 dark:stroke-sky-400" strokeWidth="1.6" />
    <text x="199" y="199" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[13px] font-extrabold">
      INPUT
    </text>
    <text x="199" y="218" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10.5px]">
      Thu thập dữ liệu
    </text>

    {/* Arrow Input -> Processing */}
    <line x1="264" y1="206" x2="310" y2="206" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#is-arrow-emerald)" />

    {/* Processing */}
    <rect x="314" y="164" width="192" height="84" rx="12" className="fill-emerald-100 stroke-emerald-600 dark:fill-emerald-900/40 dark:stroke-emerald-400" strokeWidth="1.6" />
    <text x="410" y="187" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[13px] font-extrabold">
      PROCESSING
    </text>
    <text x="410" y="206" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[11px] font-medium">
      Classify • Arrange • Calculate
    </text>
    <text x="410" y="224" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400/90 text-[10px]">
      (Phân loại • Sắp xếp • Tính toán)
    </text>

    {/* Arrow Processing -> Output */}
    <line x1="506" y1="206" x2="552" y2="206" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#is-arrow-emerald)" />

    {/* Output */}
    <rect x="556" y="170" width="130" height="72" rx="12" className="fill-sky-100 stroke-sky-500 dark:fill-sky-900/40 dark:stroke-sky-400" strokeWidth="1.6" />
    <text x="621" y="199" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[13px] font-extrabold">
      OUTPUT
    </text>
    <text x="621" y="218" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10.5px]">
      Báo cáo, hóa đơn...
    </text>

    {/* Feedback loop */}
    <path
      d="M 621 242 L 621 271 Q 621 277 615 277 L 205 277 Q 199 277 199 271 L 199 246"
      fill="none"
      stroke="#f59e0b"
      strokeWidth="2.2"
      markerEnd="url(#is-arrow-amber)"
    />
    <rect x="295" y="264" width="230" height="22" rx="11" className="fill-amber-100 stroke-amber-400 dark:fill-amber-950 dark:stroke-amber-500/70" strokeWidth="1.2" />
    <text x="410" y="279" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[10.5px] font-bold">
      FEEDBACK (Phản hồi điều chỉnh)
    </text>

    {/* Bottom double arrows */}
    <line x1="190" y1="306" x2="190" y2="332" stroke="#0ea5e9" strokeWidth="1.8" markerStart="url(#is-arrow-sky)" markerEnd="url(#is-arrow-sky)" />
    <line x1="410" y1="306" x2="410" y2="332" stroke="#0ea5e9" strokeWidth="1.8" markerStart="url(#is-arrow-sky)" markerEnd="url(#is-arrow-sky)" />
    <line x1="630" y1="306" x2="630" y2="332" stroke="#0ea5e9" strokeWidth="1.8" markerStart="url(#is-arrow-sky)" markerEnd="url(#is-arrow-sky)" />

    {/* Bottom environment actors */}
    <rect x="92" y="335" width="196" height="34" rx="17" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.2" />
    <text x="190" y="356" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[11px] font-semibold">
      Regulatory Agencies (Cơ quan QLNN)
    </text>

    <rect x="322" y="335" width="176" height="34" rx="17" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.2" />
    <text x="410" y="356" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[11px] font-semibold">
      Stockholders (Cổ đông)
    </text>

    <rect x="542" y="335" width="176" height="34" rx="17" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.2" />
    <text x="630" y="356" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[11px] font-semibold">
      Competitors (Đối thủ)
    </text>
  </svg>
);

const RiskChainDiagram: React.FC = () => (
  <svg viewBox="0 0 820 264" className="w-full h-auto" role="img" aria-label="Chuỗi Weakness, Vulnerability, Threat, Risk">
    <ArrowDefs prefix="rc" />
    {/* Outer Weakness set */}
    <rect
      x="18"
      y="28"
      width="302"
      height="190"
      rx="26"
      className="fill-amber-50/90 stroke-amber-400 dark:fill-amber-950/25 dark:stroke-amber-500/70"
      strokeWidth="2"
      strokeDasharray="6 4"
    />
    <text x="169" y="56" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[13px] font-extrabold">
      1. WEAKNESS (Điểm yếu)
    </text>
    <text x="169" y="75" textAnchor="middle" className="fill-amber-700 dark:fill-amber-400/90 text-[10.5px]">
      Tập lớn: mọi lỗi / khiếm khuyết bên trong hệ thống
    </text>

    {/* Inner Vulnerability subset */}
    <rect
      x="46"
      y="94"
      width="246"
      height="104"
      rx="18"
      className="fill-orange-100 stroke-orange-500 dark:fill-orange-950/50 dark:stroke-orange-400"
      strokeWidth="2"
    />
    <text x="169" y="124" textAnchor="middle" className="fill-orange-900 dark:fill-orange-200 text-[13px] font-extrabold">
      2. VULNERABILITY
    </text>
    <text x="169" y="143" textAnchor="middle" className="fill-orange-800 dark:fill-orange-300 text-[11px] font-semibold">
      (Lỗ hổng — tập con của Weakness)
    </text>
    <text x="169" y="164" textAnchor="middle" className="fill-orange-800 dark:fill-orange-300/90 text-[10.5px]">
      Điểm yếu CHO PHÉP mối đe dọa khai thác
    </text>
    <text x="169" y="182" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-bold">
      ✓ Có thể vá / giảm thiểu được
    </text>

    {/* Plus connector */}
    <circle cx="352" cy="146" r="18" className="fill-slate-200 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-500" strokeWidth="1.5" />
    <text x="352" y="152" textAnchor="middle" className="fill-slate-800 dark:fill-white text-[20px] font-black">
      +
    </text>

    {/* Threat box */}
    <rect
      x="386"
      y="84"
      width="184"
      height="124"
      rx="18"
      className="fill-rose-100 stroke-rose-500 dark:fill-rose-950/45 dark:stroke-rose-400"
      strokeWidth="2"
    />
    <text x="478" y="114" textAnchor="middle" className="fill-rose-900 dark:fill-rose-200 text-[13px] font-extrabold">
      3. THREAT
    </text>
    <text x="478" y="133" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 text-[11px] font-semibold">
      (Mối đe dọa)
    </text>
    <text x="478" y="155" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300/90 text-[10.5px]">
      Hành động / tác nhân gây hại
    </text>
    <text x="478" y="176" textAnchor="middle" className="fill-rose-700 dark:fill-rose-400 text-[10px] font-bold">
      ✗ Không thể triệt tiêu hết
    </text>

    {/* Arrow to Risk */}
    <line x1="572" y1="146" x2="612" y2="146" stroke="#10b981" strokeWidth="2.6" markerEnd="url(#rc-arrow-emerald)" />

    {/* Risk box */}
    <rect
      x="616"
      y="72"
      width="186"
      height="148"
      rx="18"
      className="fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/45 dark:stroke-emerald-400"
      strokeWidth="2.2"
    />
    <text x="709" y="106" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[14px] font-extrabold">
      4. RISK
    </text>
    <text x="709" y="126" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[11px] font-semibold">
      (Nguy cơ / Rủi ro)
    </text>
    <text x="709" y="150" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10.5px]">
      Tiềm năng Threat khai thác
    </text>
    <text x="709" y="166" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10.5px]">
      Vulnerability để gây hại
    </text>
    <rect x="634" y="180" width="150" height="24" rx="12" className="fill-emerald-600/15 dark:fill-emerald-400/15" />
    <text x="709" y="196" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[10px] font-bold">
      Chỉ xảy ra khi có CẢ HAI
    </text>

    {/* Rule caption */}
    <text x="410" y="246" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px] font-semibold">
      Quy tắc vàng (tr. 26): Không thể triệt tiêu hết Threat → giảm Vulnerability để hạ Risk.
    </text>
  </svg>
);

const AvailabilityTimelineDiagram: React.FC = () => (
  <svg viewBox="0 0 820 302" className="w-full h-auto" role="img" aria-label="Timeline chỉ số đo tính sẵn dùng Availability">
    <ArrowDefs prefix="av" />
    {/* Formula pill */}
    <rect x="210" y="12" width="400" height="36" rx="18" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/50 dark:stroke-sky-500/60" strokeWidth="1.5" />
    <text x="410" y="35" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[13px] font-mono font-bold">
      A = Uptime / (Uptime + Downtime)   (0 ≤ A ≤ 1)
    </text>

    {/* Phase labels above timeline */}
    <text x="146" y="79" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[10.5px] font-semibold">
      Hoạt động bình thường
    </text>
    <text x="301" y="79" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[10.5px] font-bold">
      SỰ CỐ 1
    </text>
    <text x="486" y="79" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[10.5px] font-semibold">
      Hoạt động bình thường
    </text>
    <text x="671" y="79" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[10.5px] font-bold">
      SỰ CỐ 2
    </text>

    {/* Main proportional blocks */}
    <rect x="36" y="88" width="220" height="40" rx="6" className="fill-emerald-500/85" />
    <text x="146" y="113" textAnchor="middle" className="fill-slate-950 text-[12px] font-extrabold">
      Uptime 1
    </text>

    <rect x="256" y="88" width="90" height="40" className="fill-rose-500/90" />
    <text x="301" y="113" textAnchor="middle" className="fill-white text-[11px] font-extrabold">
      Down 1
    </text>

    <rect x="346" y="88" width="280" height="40" className="fill-emerald-500/85" />
    <text x="486" y="113" textAnchor="middle" className="fill-slate-950 text-[12px] font-extrabold">
      Uptime 2
    </text>

    <rect x="626" y="88" width="90" height="40" className="fill-rose-500/90" />
    <text x="671" y="113" textAnchor="middle" className="fill-white text-[11px] font-extrabold">
      Down 2
    </text>

    <rect x="716" y="88" width="52" height="40" rx="4" className="fill-emerald-500/45" />

    {/* Time axis arrow */}
    <line x1="28" y1="138" x2="792" y2="138" stroke="#64748b" strokeWidth="1.6" markerEnd="url(#av-arrow-slate)" />
    <text x="802" y="142" className="fill-slate-500 dark:fill-slate-400 text-[11px] font-mono font-bold">
      t
    </text>

    {/* Vertical dashed guides */}
    <line x1="256" y1="128" x2="256" y2="274" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 4" />
    <line x1="346" y1="128" x2="346" y2="180" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 4" />
    <line x1="626" y1="128" x2="626" y2="274" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 4" />

    {/* Row 1: MTTR */}
    <line x1="260" y1="168" x2="342" y2="168" stroke="#f43f5e" strokeWidth="2.4" markerStart="url(#av-arrow-slate)" markerEnd="url(#av-arrow-slate)" />
    <rect x="358" y="155" width="420" height="26" rx="8" className="fill-rose-50 stroke-rose-200 dark:fill-rose-950/35 dark:stroke-rose-800/60" strokeWidth="1" />
    <text x="370" y="172" className="fill-rose-800 dark:fill-rose-300 text-[11px] font-semibold">
      MTTR — TG trung bình THỰC TẾ ngừng để sửa chữa (↓ càng nhỏ càng tốt)
    </text>

    {/* Row 2: RTO */}
    <line x1="256" y1="212" x2="404" y2="212" stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="5 3" markerEnd="url(#av-arrow-amber)" />
    <line x1="404" y1="199" x2="404" y2="225" stroke="#f59e0b" strokeWidth="2.4" />
    <rect x="418" y="199" width="380" height="26" rx="8" className="fill-amber-50 stroke-amber-200 dark:fill-amber-950/35 dark:stroke-amber-800/60" strokeWidth="1" />
    <text x="430" y="216" className="fill-amber-800 dark:fill-amber-300 text-[11px] font-semibold">
      RTO — Ngưỡng mục tiêu tối đa cho phép khôi phục (cam kết)
    </text>

    {/* Row 3: MTBF */}
    <line x1="260" y1="258" x2="622" y2="258" stroke="#0ea5e9" strokeWidth="2.6" markerStart="url(#av-arrow-sky)" markerEnd="url(#av-arrow-sky)" />
    <rect x="296" y="268" width="290" height="24" rx="12" className="fill-sky-50 stroke-sky-300 dark:fill-sky-950/50 dark:stroke-sky-600/70" strokeWidth="1" />
    <text x="441" y="284" textAnchor="middle" className="fill-sky-800 dark:fill-sky-300 text-[11px] font-bold">
      MTBF — TG giữa các sự cố (↑ càng lớn càng tốt)
    </text>
  </svg>
);

const ComponentsPdcaDiagram: React.FC = () => (
  <svg viewBox="0 0 820 340" className="w-full h-auto" role="img" aria-label="4 Thành phần ATTT và Chu trình PDCA của ISMS">
    <ArrowDefs prefix="cp" />
    {/* Left Panel Header */}
    <text x="218" y="24" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-extrabold tracking-wide">
      4 THÀNH PHẦN CỦA ATTT (tr. 33–44)
    </text>

    {/* Root node */}
    <rect x="116" y="38" width="204" height="40" rx="12" className="fill-emerald-600 dark:fill-emerald-500" />
    <text x="218" y="63" textAnchor="middle" className="fill-white dark:fill-slate-950 text-[12.5px] font-extrabold">
      AN TOÀN THÔNG TIN
    </text>

    {/* Branch lines */}
    <path d="M 218 78 L 218 96 L 110 96 L 110 112" fill="none" stroke="#64748b" strokeWidth="1.8" />
    <path d="M 218 78 L 218 96 L 326 96 L 326 112" fill="none" stroke="#64748b" strokeWidth="1.8" />

    {/* Technical group */}
    <rect x="18" y="112" width="184" height="30" rx="8" className="fill-sky-100 stroke-sky-400 dark:fill-sky-950/60 dark:stroke-sky-500/60" strokeWidth="1.4" />
    <text x="110" y="131" textAnchor="middle" className="fill-sky-800 dark:fill-sky-300 text-[11px] font-bold">
      MẢNG KỸ THUẬT
    </text>

    <rect x="18" y="156" width="184" height="72" rx="12" className="fill-white stroke-sky-300 dark:fill-slate-900 dark:stroke-sky-700" strokeWidth="1.4" />
    <text x="110" y="177" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">
      1. Máy tính & Dữ liệu
    </text>
    <text x="110" y="196" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">
      HĐH, App, Access Control,
    </text>
    <text x="110" y="212" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">
      Mã hóa, Anti-malware, Backup
    </text>

    <rect x="18" y="242" width="184" height="72" rx="12" className="fill-white stroke-sky-300 dark:fill-slate-900 dark:stroke-sky-700" strokeWidth="1.4" />
    <text x="110" y="263" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">
      2. An ninh Mạng
    </text>
    <text x="110" y="282" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">
      Firewall, VPN, IDS/IPS,
    </text>
    <text x="110" y="298" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">
      Giám sát & SIEM (tr. 37)
    </text>

    {/* Governance group */}
    <rect x="234" y="112" width="184" height="30" rx="8" className="fill-emerald-100 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-500/60" strokeWidth="1.4" />
    <text x="326" y="131" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[11px] font-bold">
      MẢNG QUẢN TRỊ
    </text>

    <rect x="234" y="156" width="184" height="72" rx="12" className="fill-white stroke-emerald-300 dark:fill-slate-900 dark:stroke-emerald-700" strokeWidth="1.4" />
    <text x="326" y="177" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">
      3. Quản lý ATTT (ISMS)
    </text>
    <text x="326" y="196" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">
      Quản lý rủi ro, Chuẩn ATTT,
    </text>
    <text x="326" y="212" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">
      Đào tạo, Chu trình PDCA
    </text>

    <rect x="234" y="242" width="184" height="72" rx="12" className="fill-white stroke-emerald-300 dark:fill-slate-900 dark:stroke-emerald-700" strokeWidth="1.4" />
    <text x="326" y="263" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">
      4. Chính sách ATTT
    </text>
    <text x="326" y="282" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">
      3 trụ cột: Vật lý – Tổ chức
    </text>
    <text x="326" y="298" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">
      – Logic (VD: Biometric)
    </text>

    {/* Vertical divider */}
    <line x1="436" y1="18" x2="436" y2="322" stroke="#cbd5e1" className="dark:stroke-slate-700" strokeWidth="1.2" strokeDasharray="4 4" />

    {/* Right Panel Header: PDCA */}
    <text x="628" y="24" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-extrabold tracking-wide">
      CHU TRÌNH PDCA CỦA ISMS (tr. 41)
    </text>

    {/* Circular track */}
    <circle cx="628" cy="182" r="96" fill="none" stroke="#94a3b8" strokeOpacity="0.35" strokeWidth="2.5" strokeDasharray="5 4" />

    {/* Clockwise curved arrows around the cycle */}
    <path d="M 604 89 A 96 96 0 0 1 652 89" fill="none" stroke="#0ea5e9" strokeWidth="2.4" markerEnd="url(#cp-arrow-sky)" />
    <path d="M 721 158 A 96 96 0 0 1 721 206" fill="none" stroke="#10b981" strokeWidth="2.4" markerEnd="url(#cp-arrow-emerald)" />
    <path d="M 652 275 A 96 96 0 0 1 604 275" fill="none" stroke="#f59e0b" strokeWidth="2.4" markerEnd="url(#cp-arrow-amber)" />
    <path d="M 535 206 A 96 96 0 0 1 535 158" fill="none" stroke="#a855f7" strokeWidth="2.4" markerEnd="url(#cp-arrow-slate)" />

    {/* Center badge */}
    <circle cx="628" cy="182" r="38" className="fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.5" />
    <text x="628" y="179" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-black">
      ISMS
    </text>
    <text x="628" y="195" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono font-bold">
      PDCA
    </text>

    {/* Top-Left: PLAN */}
    <rect x="462" y="76" width="144" height="66" rx="14" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/70 dark:stroke-sky-400" strokeWidth="1.8" />
    <text x="534" y="99" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[13px] font-extrabold">
      PLAN
    </text>
    <text x="534" y="116" textAnchor="middle" className="fill-sky-800 dark:fill-sky-300 text-[10px] font-semibold">
      Establish ISMS
    </text>
    <text x="534" y="131" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">
      (Thiết lập tài liệu)
    </text>

    {/* Top-Right: DO */}
    <rect x="650" y="76" width="144" height="66" rx="14" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/70 dark:stroke-emerald-400" strokeWidth="1.8" />
    <text x="722" y="99" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[13px] font-extrabold">
      DO
    </text>
    <text x="722" y="116" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[10px] font-semibold">
      Implement & Operate
    </text>
    <text x="722" y="131" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">
      (Triển khai & vận hành)
    </text>

    {/* Bottom-Right: CHECK */}
    <rect x="650" y="222" width="144" height="66" rx="14" className="fill-amber-100 stroke-amber-500 dark:fill-amber-950/70 dark:stroke-amber-400" strokeWidth="1.8" />
    <text x="722" y="245" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[13px] font-extrabold">
      CHECK
    </text>
    <text x="722" y="262" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[10px] font-semibold">
      Monitor & Review
    </text>
    <text x="722" y="277" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">
      (Giám sát & rà soát)
    </text>

    {/* Bottom-Left: ACT */}
    <rect x="462" y="222" width="144" height="66" rx="14" className="fill-purple-100 stroke-purple-500 dark:fill-purple-950/70 dark:stroke-purple-400" strokeWidth="1.8" />
    <text x="534" y="245" textAnchor="middle" className="fill-purple-900 dark:fill-purple-200 text-[13px] font-extrabold">
      ACT
    </text>
    <text x="534" y="262" textAnchor="middle" className="fill-purple-800 dark:fill-purple-300 text-[10px] font-semibold">
      Maintain & Improve
    </text>
    <text x="534" y="277" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">
      (Duy trì & cải tiến)
    </text>

    <text x="628" y="318" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-medium">
      Xoay theo chiều kim đồng hồ: Lập → Thực thi → Kiểm tra → Cải tiến
    </text>
  </svg>
);

const SevenDomainsDiagram: React.FC = () => (
  <svg viewBox="0 0 820 310" className="w-full h-auto" role="img" aria-label="Sơ đồ 7 vùng cơ sở hạ tầng CNTT">
    <ArrowDefs prefix="sd" />
    {/* Track labels */}
    <text x="22" y="28" className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-bold tracking-wider">
      NHÁNH 1 — TRUY CẬP NỘI BỘ VĂN PHÒNG
    </text>
    <text x="22" y="182" className="fill-sky-700 dark:fill-sky-400 text-[11px] font-bold tracking-wider">
      NHÁNH 2 — BIÊN MẠNG, INTERNET & TRUY NHẬP TỪ XA
    </text>

    {/* 1. User */}
    <rect x="20" y="42" width="136" height="80" rx="14" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/40 dark:stroke-emerald-400" strokeWidth="1.7" />
    <text x="88" y="65" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[12px] font-extrabold">
      1. USER
    </text>
    <text x="88" y="84" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">
      Thiếu ý thức, USB,
    </text>
    <text x="88" y="99" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">
      nhân viên bất mãn
    </text>

    <line x1="156" y1="82" x2="188" y2="82" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#sd-arrow-emerald)" />

    {/* 2. Workstation */}
    <rect x="192" y="42" width="144" height="80" rx="14" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/40 dark:stroke-emerald-400" strokeWidth="1.7" />
    <text x="264" y="65" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[12px] font-extrabold">
      2. WORKSTATION
    </text>
    <text x="264" y="84" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">
      HĐH / app máy trạm,
    </text>
    <text x="264" y="99" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">
      virus & mã độc
    </text>

    <line x1="336" y1="82" x2="368" y2="82" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#sd-arrow-emerald)" />

    {/* 3. LAN */}
    <rect x="372" y="42" width="148" height="80" rx="14" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/40 dark:stroke-emerald-400" strokeWidth="1.7" />
    <text x="446" y="65" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[12px] font-extrabold">
      3. LAN
    </text>
    <text x="446" y="84" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">
      WLAN giả mạo,
    </text>
    <text x="446" y="99" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">
      máy chủ nội bộ
    </text>

    {/* LAN -> Systems/Apps direct */}
    <path d="M 520 82 L 580 82 Q 590 82 590 92 L 590 124 Q 590 132 598 132 L 606 132" fill="none" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#sd-arrow-emerald)" />

    {/* Branch from LAN down & left to LAN-to-WAN */}
    <path
      d="M 446 122 L 446 146 Q 446 154 438 154 L 106 154 Q 98 154 98 162 L 98 192"
      fill="none"
      stroke="#0ea5e9"
      strokeWidth="2"
      strokeDasharray="5 4"
      markerEnd="url(#sd-arrow-sky)"
    />

    {/* 4. LAN-to-WAN */}
    <rect x="20" y="196" width="156" height="84" rx="14" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/40 dark:stroke-sky-400" strokeWidth="1.7" />
    <text x="98" y="219" textAnchor="middle" className="fill-sky-800 dark:fill-sky-300 text-[12px] font-extrabold">
      4. LAN-to-WAN
    </text>
    <text x="98" y="238" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">
      Rà quét cổng (port scan),
    </text>
    <text x="98" y="253" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">
      lỗ hổng Router / Firewall
    </text>

    <line x1="176" y1="238" x2="206" y2="238" stroke="#0ea5e9" strokeWidth="2.2" markerEnd="url(#sd-arrow-sky)" />

    {/* 5. WAN */}
    <rect x="210" y="196" width="156" height="84" rx="14" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/40 dark:stroke-sky-400" strokeWidth="1.7" />
    <text x="288" y="219" textAnchor="middle" className="fill-sky-800 dark:fill-sky-300 text-[12px] font-extrabold">
      5. WAN
    </text>
    <text x="288" y="238" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">
      Plaintext, nghe trộm,
    </text>
    <text x="288" y="253" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">
      DoS/DDoS, email mã độc
    </text>

    <line x1="366" y1="238" x2="396" y2="238" stroke="#0ea5e9" strokeWidth="2.2" markerEnd="url(#sd-arrow-sky)" />

    {/* 6. Remote Access */}
    <rect x="400" y="196" width="160" height="84" rx="14" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/40 dark:stroke-sky-400" strokeWidth="1.7" />
    <text x="480" y="219" textAnchor="middle" className="fill-sky-800 dark:fill-sky-300 text-[12px] font-extrabold">
      6. REMOTE ACCESS
    </text>
    <text x="480" y="238" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">
      Brute force user/pass,
    </text>
    <text x="480" y="253" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">
      vi phạm phân loại DL
    </text>

    {/* Remote Access -> Systems/Apps */}
    <path d="M 560 238 L 580 238 Q 590 238 590 228 L 590 198 Q 590 190 598 190 L 606 190" fill="none" stroke="#0ea5e9" strokeWidth="2.2" markerEnd="url(#sd-arrow-sky)" />

    {/* 7. Systems / Applications */}
    <rect x="610" y="96" width="192" height="128" rx="16" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/40 dark:stroke-amber-400" strokeWidth="2" />
    <text x="706" y="124" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[12.5px] font-extrabold">
      7. SYSTEMS / APPS
    </text>
    <text x="706" y="146" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10.5px]">
      Data Center, phòng máy,
    </text>
    <text x="706" y="163" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10.5px]">
      tủ cáp, máy chủ HA,
    </text>
    <text x="706" y="180" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10.5px]">
      môi trường ảo Cloud,
    </text>
    <text x="706" y="197" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10.5px]">
      hỏng / mất dữ liệu
    </text>
  </svg>
);

const SecurityTriangleDiagram: React.FC = () => (
  <svg viewBox="0 0 640 296" className="w-full h-auto max-w-xl mx-auto" role="img" aria-label="Tam giác cân bằng Security, Cost, Usability">
    <ArrowDefs prefix="st" />
    {/* Soft inner triangle */}
    <polygon
      points="320,70 156,232 484,232"
      className="fill-emerald-500/8 stroke-slate-300/40 dark:fill-emerald-400/10"
      strokeWidth="1"
    />

    {/* Double-headed edges trimmed cleanly outside nodes */}
    <line x1="274" y1="106" x2="188" y2="196" stroke="#10b981" strokeWidth="2.4" markerStart="url(#st-arrow-emerald)" markerEnd="url(#st-arrow-emerald)" />
    <line x1="366" y1="106" x2="452" y2="196" stroke="#0ea5e9" strokeWidth="2.4" markerStart="url(#st-arrow-sky)" markerEnd="url(#st-arrow-sky)" />
    <line x1="230" y1="238" x2="410" y2="238" stroke="#f59e0b" strokeWidth="2.4" markerStart="url(#st-arrow-amber)" markerEnd="url(#st-arrow-amber)" />

    {/* Center label */}
    <text x="320" y="176" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-extrabold">
      CÂN BẰNG ĐÁNH ĐỔI
    </text>
    <text x="320" y="194" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">
      Không có an toàn tuyệt đối (100%)
    </text>

    {/* Top Node: Security */}
    <rect x="234" y="28" width="172" height="58" rx="29" className="fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950 dark:stroke-emerald-400" strokeWidth="2" />
    <text x="320" y="54" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[14px] font-black">
      SECURITY
    </text>
    <text x="320" y="72" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-semibold">
      (An toàn)
    </text>

    {/* Bottom-Left Node: Cost */}
    <rect x="52" y="210" width="172" height="58" rx="29" className="fill-amber-100 stroke-amber-500 dark:fill-amber-950 dark:stroke-amber-400" strokeWidth="2" />
    <text x="138" y="236" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[14px] font-black">
      COST
    </text>
    <text x="138" y="254" textAnchor="middle" className="fill-amber-700 dark:fill-amber-400 text-[11px] font-semibold">
      (Chi phí)
    </text>

    {/* Bottom-Right Node: Usability */}
    <rect x="416" y="210" width="172" height="58" rx="29" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950 dark:stroke-sky-400" strokeWidth="2" />
    <text x="502" y="236" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[14px] font-black">
      USABILITY
    </text>
    <text x="502" y="254" textAnchor="middle" className="fill-sky-700 dark:fill-sky-400 text-[11px] font-semibold">
      (Tính hữu dụng)
    </text>
  </svg>
);

const DefenseModelsDiagram: React.FC = () => {
  const layeredRings = [
    { label: 'Physical', r: 108, y: 106, fill: 'rgba(16,185,129,0.22)', stroke: '#10b981' },
    { label: 'Network', r: 86, y: 146, fill: 'rgba(14,165,233,0.24)', stroke: '#0ea5e9' },
    { label: 'Computer', r: 65, y: 186, fill: 'rgba(99,102,241,0.26)', stroke: '#6366f1' },
    { label: 'Application', r: 44, y: 226, fill: 'rgba(245,158,11,0.30)', stroke: '#f59e0b' },
    { label: 'Device (lõi)', r: 23, y: 266, fill: 'rgba(244,63,94,0.45)', stroke: '#f43f5e' },
  ];

  const didLayers = [
    { label: 'Policies, Procedures, Awareness', y: 88, isSquare: true, r: 0, color: '#3b82f6' },
    { label: 'Physical', y: 124, isSquare: false, r: 92, color: '#94a3b8' },
    { label: 'Perimeter', y: 158, isSquare: false, r: 76, color: '#f97316' },
    { label: 'Internal Network', y: 192, isSquare: false, r: 60, color: '#84cc16' },
    { label: 'Host', y: 226, isSquare: false, r: 45, color: '#a855f7' },
    { label: 'Application', y: 260, isSquare: false, r: 31, color: '#06b6d4' },
    { label: 'Data (lõi)', y: 294, isSquare: false, r: 17, color: '#ef4444' },
  ];

  return (
    <svg viewBox="0 0 880 344" className="w-full h-auto" role="img" aria-label="So sánh Layered Security Model 5 lớp và Defense in Depth Layers 7 lớp">
      {/* Left title */}
      <text x="206" y="26" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12.5px] font-extrabold">
        LAYERED SECURITY MODEL — 5 LỚP (tr. 58)
      </text>
      <text x="206" y="44" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">
        Ngoài → Trong: Vật lý đến Thiết bị
      </text>

      {/* Left concentric circles */}
      {layeredRings.map((ring) => (
        <circle
          key={ring.label}
          cx="126"
          cy="192"
          r={ring.r}
          fill={ring.fill}
          stroke={ring.stroke}
          strokeWidth="1.6"
        />
      ))}

      {/* Left callout lines + labels */}
      {layeredRings.map((ring, idx) => {
        const angles = [-52, -26, -2, 26, 68];
        const midR = idx === 4 ? 0 : ring.r - 10;
        const rad = (angles[idx] * Math.PI) / 180;
        const dotX = 126 + midR * Math.cos(rad);
        const dotY = 192 + midR * Math.sin(rad);
        return (
          <g key={`lbl-${ring.label}`}>
            <circle cx={dotX} cy={dotY} r="3" fill={ring.stroke} />
            <polyline
              points={`${dotX},${dotY} 244,${ring.y} 258,${ring.y}`}
              fill="none"
              stroke={ring.stroke}
              strokeWidth="1.35"
              strokeOpacity="0.9"
            />
            <rect
              x="260"
              y={ring.y - 13}
              width="136"
              height="26"
              rx="8"
              className="fill-white/95 dark:fill-slate-900/95"
              stroke={ring.stroke}
              strokeWidth="1.15"
            />
            <text
              x="270"
              y={ring.y + 4}
              className="fill-slate-800 dark:fill-slate-100 text-[11px] font-bold"
            >
              {idx + 1}. {ring.label}
            </text>
          </g>
        );
      })}

      {/* Center Divider */}
      <line x1="418" y1="18" x2="418" y2="328" stroke="#cbd5e1" className="dark:stroke-slate-700" strokeWidth="1.2" strokeDasharray="4 4" />

      {/* Right title */}
      <text x="648" y="26" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12.5px] font-extrabold">
        DEFENSE IN DEPTH LAYERS — 7 LỚP (tr. 59)
      </text>
      <text x="648" y="44" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">
        Ngoài → Trong: Chính sách bao ngoài, Dữ liệu ở lõi
      </text>

      {/* Right outer square: Policies, Procedures, Awareness */}
      <rect
        x="436"
        y="78"
        width="228"
        height="228"
        rx="16"
        fill="rgba(59,130,246,0.18)"
        stroke="#3b82f6"
        strokeWidth="1.8"
      />
      {/* Right concentric circles */}
      {didLayers
        .filter((l) => !l.isSquare)
        .map((layer) => (
          <circle
            key={layer.label}
            cx="550"
            cy="192"
            r={layer.r}
            fill={layer.color}
            fillOpacity="0.28"
            stroke={layer.color}
            strokeWidth="1.5"
          />
        ))}

      {/* Right callout lines + labels */}
      {didLayers.map((layer, idx) => {
        const didAngles = [0, -48, -26, -6, 16, 40, 0];
        const midR = layer.isSquare ? 0 : idx === 6 ? 0 : layer.r - 7;
        const rad = (didAngles[idx] * Math.PI) / 180;
        const dotX = layer.isSquare ? 654 : 550 + midR * Math.cos(rad);
        const dotY = layer.isSquare ? 94 : 192 + midR * Math.sin(rad);
        return (
          <g key={`did-${layer.label}`}>
            <circle cx={dotX} cy={dotY} r="3" fill={layer.color} />
            <polyline
              points={`${dotX},${dotY} 674,${layer.y} 686,${layer.y}`}
              fill="none"
              stroke={layer.color}
              strokeWidth="1.35"
              strokeOpacity="0.9"
            />
            <rect
              x="688"
              y={layer.y - 12}
              width="178"
              height="24"
              rx="7"
              className="fill-white/95 dark:fill-slate-900/95"
              stroke={layer.color}
              strokeWidth="1.15"
            />
            <text
              x="696"
              y={layer.y + 4}
              className="fill-slate-800 dark:fill-slate-100 text-[10px] font-bold"
            >
              {idx + 1}. {layer.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

const DcsScadaDiagram: React.FC = () => (
  <svg viewBox="0 0 840 330" className="w-full h-auto" role="img" aria-label="Kiến trúc Defense in Depth cho hệ thống điều khiển công nghiệp DCS / SCADA">
    <ArrowDefs prefix="dcs" />
    {/* Title */}
    <text x="420" y="24" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12.5px] font-extrabold tracking-wide">
      KIẾN TRÚC PHÒNG VỆ HỆ THỐNG CÔNG NGHIỆP OT — BẢO VỆ LÕI DCS / SCADA (tr. 60)
    </text>
    <text x="420" y="42" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px]">
      Áp dụng triết lý Defense in Depth theo 3 nhóm biện pháp vận hành (ưu tiên Sẵn dùng &amp; An toàn vật lý)
    </text>

    {/* Potential Attack indicator on the left */}
    <rect x="16" y="142" width="104" height="44" rx="10" className="fill-rose-100 stroke-rose-500 dark:fill-rose-950/50 dark:stroke-rose-400" strokeWidth="1.5" />
    <text x="68" y="161" textAnchor="middle" className="fill-rose-800 dark:fill-rose-200 text-[10.5px] font-extrabold">
      Potential
    </text>
    <text x="68" y="176" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[10.5px] font-extrabold">
      Attack
    </text>
    <line x1="120" y1="164" x2="210" y2="164" stroke="#f43f5e" strokeWidth="2.2" strokeDasharray="5 3" markerEnd="url(#dcs-arrow-slate)" />

    {/* Concentric circles (cx=264, cy=164) */}
    <circle cx="264" cy="164" r="102" fill="rgba(14,165,233,0.18)" stroke="#0ea5e9" strokeWidth="1.8" />
    <circle cx="264" cy="164" r="74" fill="rgba(132,204,22,0.22)" stroke="#84cc16" strokeWidth="1.8" />
    <circle cx="264" cy="164" r="46" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" strokeWidth="1.8" />
    <circle cx="264" cy="164" r="24" fill="rgba(245,158,11,0.75)" stroke="#d97706" strokeWidth="1.6" />
    <text x="264" y="161" textAnchor="middle" className="fill-slate-950 text-[8.5px] font-black">
      DCS /
    </text>
    <text x="264" y="172" textAnchor="middle" className="fill-slate-950 text-[8.5px] font-black">
      SCADA
    </text>

    {/* Callout 1: Plant Security (outer ring) */}
    <circle cx="326" cy="94" r="3.5" fill="#0ea5e9" />
    <polyline points="326,94 402,94 422,94" fill="none" stroke="#0ea5e9" strokeWidth="1.6" />
    <rect x="424" y="58" width="396" height="68" rx="14" className="fill-sky-50/95 stroke-sky-400 dark:fill-sky-950/40 dark:stroke-sky-500/70" strokeWidth="1.5" />
    <text x="440" y="79" className="fill-sky-800 dark:fill-sky-300 text-[12px] font-extrabold">
      1. Plant Security (An ninh nhà máy — lớp ngoài)
    </text>
    <text x="440" y="97" className="fill-slate-700 dark:fill-slate-200 text-[10.5px]">
      • Physical Security: kiểm soát truy cập cơ sở, thiết bị vật lý
    </text>
    <text x="440" y="114" className="fill-slate-700 dark:fill-slate-200 text-[10.5px]">
      • Policies &amp; Procedures: quy trình an ninh, hướng dẫn vận hành, BCM &amp; DR
    </text>

    {/* Callout 2: Network Security (middle ring) */}
    <circle cx="324" cy="164" r="3.5" fill="#65a30d" />
    <polyline points="324,164 402,164 422,164" fill="none" stroke="#65a30d" strokeWidth="1.6" />
    <rect x="424" y="136" width="396" height="64" rx="14" className="fill-lime-50/95 stroke-lime-500 dark:fill-lime-950/35 dark:stroke-lime-500/70" strokeWidth="1.5" />
    <text x="440" y="157" className="fill-lime-800 dark:fill-lime-300 text-[12px] font-extrabold">
      2. Network Security (An ninh mạng công nghiệp — lớp giữa)
    </text>
    <text x="440" y="174" className="fill-slate-700 dark:fill-slate-200 text-[10.5px]">
      • Security cells &amp; DMZ: phân vùng mạng để cô lập sự cố
    </text>
    <text x="440" y="190" className="fill-slate-700 dark:fill-slate-200 text-[10.5px]">
      • Firewalls &amp; VPN: điểm truy cập duy nhất cho mỗi ô an ninh
    </text>

    {/* Callout 3: System Integrity (inner ring) */}
    <circle cx="292" cy="192" r="3.5" fill="#d97706" />
    <polyline points="292,192 384,244 422,244" fill="none" stroke="#d97706" strokeWidth="1.6" />
    <rect x="424" y="210" width="396" height="76" rx="14" className="fill-amber-50/95 stroke-amber-500 dark:fill-amber-950/35 dark:stroke-amber-500/70" strokeWidth="1.5" />
    <text x="440" y="231" className="fill-amber-800 dark:fill-amber-300 text-[12px] font-extrabold">
      3. System Integrity (Toàn vẹn hệ thống — sát lõi)
    </text>
    <text x="440" y="248" className="fill-slate-700 dark:fill-slate-200 text-[10.5px]">
      • System Hardening • User Account Management (quyền hạn)
    </text>
    <text x="440" y="264" className="fill-slate-700 dark:fill-slate-200 text-[10.5px]">
      • Patch Management (cập nhật có kiểm soát) • Anti-Virus &amp; Whitelisting
    </text>

    {/* Bottom distinction note */}
    <rect x="52" y="296" width="736" height="24" rx="12" className="fill-slate-100 stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1" />
    <text x="420" y="312" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10.5px] font-semibold">
      Lưu ý hệ quy chiếu: DCS/SCADA là HỆ THỐNG MỤC TIÊU ở lõi (bối cảnh OT/Công nghiệp), KHÔNG phải tên mô hình bảo mật.
    </text>
  </svg>
);

const HackerMatrixDiagram: React.FC = () => (
  <svg viewBox="0 0 840 330" className="w-full h-auto" role="img" aria-label="Ma trận phân loại 3 loại Hacker và 2 hồ sơ tội phạm mạng ngoài trục xâm nhập">
    <ArrowDefs prefix="b2h" />
    <rect x="12" y="10" width="816" height="310" rx="18" className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700" strokeWidth="1.5" />
    <text x="275" y="34" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-extrabold tracking-wide">
      NHÓM CÓ XÂM NHẬP HỆ THỐNG (tr. 18–20)
    </text>
    <text x="684" y="34" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-extrabold tracking-wide">
      KHÔNG DỰA VÀO XÂM NHẬP (tr. 16–17)
    </text>

    {/* Column headers */}
    <text x="234" y="62" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-bold">
      Không định gây hại / &quot;Có ích&quot;
    </text>
    <text x="422" y="62" textAnchor="middle" className="fill-rose-700 dark:fill-rose-400 text-[11px] font-bold">
      Chủ ý gây hại / Phạm tội
    </text>

    {/* Row labels */}
    <text x="84" y="128" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[11px] font-bold">
      Có ủy quyền
    </text>
    <text x="84" y="143" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px]">
      (Làm cho công ty)
    </text>

    <text x="84" y="236" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[11px] font-bold">
      Trái phép
    </text>
    <text x="84" y="251" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px]">
      (Không có hợp đồng)
    </text>

    {/* Top-Left: White Hat */}
    <rect x="148" y="76" width="172" height="104" rx="14" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-400" strokeWidth="1.8" />
    <text x="234" y="103" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[12.5px] font-extrabold">
      Mũ trắng (White Hat)
    </text>
    <text x="234" y="122" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[10px] font-semibold">
      Hồ sơ số 5 • tr. 20
    </text>
    <text x="234" y="142" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10px]">
      Kiểm tra, xác nhận ATTT
    </text>
    <text x="234" y="158" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10px]">
      cho tổ chức / khách hàng
    </text>

    {/* Top-Right: Empty dimmed cell */}
    <rect x="336" y="76" width="172" height="104" rx="14" className="fill-slate-200/60 stroke-slate-300 dark:fill-slate-800/40 dark:stroke-slate-700" strokeWidth="1.2" strokeDasharray="5 4" />
    <text x="422" y="126" textAnchor="middle" className="fill-slate-400 dark:fill-slate-500 text-[18px] font-bold">
      —
    </text>
    <text x="422" y="146" textAnchor="middle" className="fill-slate-500 dark:fill-slate-500 text-[9.5px]">
      (Không thuộc mô hình phân loại)
    </text>

    {/* Bottom-Left: Grey Hat */}
    <rect x="148" y="192" width="172" height="104" rx="14" className="fill-amber-100 stroke-amber-500 dark:fill-amber-950/50 dark:stroke-amber-400" strokeWidth="1.8" />
    <text x="234" y="219" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[12.5px] font-extrabold">
      Mũ xám (Grey Hat)
    </text>
    <text x="234" y="238" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[10px] font-semibold">
      Hồ sơ số 3 • tr. 18
    </text>
    <text x="234" y="258" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10px]">
      Tự ý xâm nhập rồi cảnh báo
    </text>
    <text x="234" y="274" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10px]">
      lỗ hổng • động cơ bốc đồng
    </text>

    {/* Bottom-Right: Black Hat */}
    <rect x="336" y="192" width="172" height="104" rx="14" className="fill-rose-100 stroke-rose-500 dark:fill-rose-950/50 dark:stroke-rose-400" strokeWidth="1.8" />
    <text x="422" y="219" textAnchor="middle" className="fill-rose-900 dark:fill-rose-200 text-[12.5px] font-extrabold">
      Mũ đen / Cracker
    </text>
    <text x="422" y="238" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 text-[10px] font-semibold">
      Hồ sơ số 4 • tr. 19
    </text>
    <text x="422" y="258" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10px]">
      Lợi dụng lỗ hổng gây hại,
    </text>
    <text x="422" y="274" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10px]">
      gắn với cộng đồng tội phạm
    </text>

    {/* Vertical dashed divider */}
    <line x1="534" y1="24" x2="534" y2="300" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="5 4" />

    {/* Profile 1: Internet Scammer */}
    <rect x="556" y="76" width="252" height="98" rx="14" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/40 dark:stroke-sky-500" strokeWidth="1.6" />
    <text x="682" y="102" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[12px] font-extrabold">
      Hồ sơ 1: Internet Scammer
    </text>
    <text x="682" y="120" textAnchor="middle" className="fill-sky-700 dark:fill-sky-400 text-[10px] font-semibold">
      Lừa đảo trên Internet (tr. 16)
    </text>
    <text x="682" y="140" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10px]">
      Gửi email khẩn cầu quyên tiền
    </text>
    <text x="682" y="156" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">
      Không xâm nhập • động cơ kinh tế
    </text>

    {/* Profile 2: Darknet / Slide says Terrorism */}
    <rect x="556" y="190" width="252" height="106" rx="14" className="fill-purple-50 stroke-purple-400 dark:fill-purple-950/40 dark:stroke-purple-400" strokeWidth="1.6" />
    <text x="682" y="216" textAnchor="middle" className="fill-purple-900 dark:fill-purple-200 text-[12px] font-extrabold">
      Hồ sơ 2: Chợ đen hàng cấm (tr. 17)
    </text>
    <text x="682" y="234" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10px]">
      Thuốc phiện, vũ khí, hàng cấm • vì tiền
    </text>
    <rect x="572" y="244" width="220" height="40" rx="8" className="fill-white/85 stroke-purple-300 dark:fill-slate-900/80 dark:stroke-purple-600" strokeWidth="1" />
    <text x="682" y="261" textAnchor="middle" className="fill-purple-800 dark:fill-purple-300 text-[9.5px] font-bold">
      Slide ghi: Khủng bố
    </text>
    <text x="682" y="276" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">
      Chuẩn QT: Tội phạm mạng có tổ chức
    </text>
  </svg>
);

const AttackToolsDiagram: React.FC = () => {
  const rows = [
    {
      y: 64,
      tool: 'Port Scanner (tr. 23–24)',
      sub: 'Nmap, Netcat, Umit, Autoscan, NmapFE',
      target: 'Cổng TCP / UDP đang mở',
      targetSub: 'Dịch vụ đang chạy & lắng nghe',
      color: '#0ea5e9',
      cls: 'fill-sky-50 stroke-sky-400 dark:fill-sky-950/40 dark:stroke-sky-500',
      textCls: 'fill-sky-900 dark:fill-sky-200',
    },
    {
      y: 112,
      tool: 'Vulnerability Scanner (tr. 21–22)',
      sub: 'Nessus, Acunetix, AppScan, Paros*, Havij*',
      target: 'Lỗ hổng hệ thống & Web',
      targetSub: 'Điểm yếu phần mềm / cấu hình',
      color: '#f59e0b',
      cls: 'fill-amber-50 stroke-amber-400 dark:fill-amber-950/40 dark:stroke-amber-500',
      textCls: 'fill-amber-900 dark:fill-amber-200',
    },
    {
      y: 160,
      tool: 'Sniffer (tr. 25)',
      sub: 'Wireshark, Ettercap',
      target: 'Gói tin lưu thông trên mạng',
      targetSub: 'Nghe trộm tài khoản, dữ liệu rõ',
      color: '#f43f5e',
      cls: 'fill-rose-50 stroke-rose-400 dark:fill-rose-950/40 dark:stroke-rose-500',
      textCls: 'fill-rose-900 dark:fill-rose-200',
    },
    {
      y: 208,
      tool: 'Keylogger (tr. 26)',
      sub: 'Phần cứng (vật lý) / Phần mềm',
      target: 'Thao tác gõ phím đầu cuối',
      targetSub: 'Lưu trữ hoặc truyền phím gõ đi',
      color: '#a855f7',
      cls: 'fill-purple-50 stroke-purple-400 dark:fill-purple-950/40 dark:stroke-purple-400',
      textCls: 'fill-purple-900 dark:fill-purple-200',
    },
    {
      y: 256,
      tool: 'Wardialer (tr. 21)',
      sub: 'Phần mềm quay dải số điện thoại',
      target: 'Đường dây modem / dial-up',
      targetSub: 'Dò tìm điểm truy cập từ xa cũ',
      color: '#10b981',
      cls: 'fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/40 dark:stroke-emerald-500',
      textCls: 'fill-emerald-900 dark:fill-emerald-200',
    },
  ];

  return (
    <svg viewBox="0 0 840 310" className="w-full h-auto" role="img" aria-label="Sơ đồ 5 nhóm công cụ tấn công và bề mặt mục tiêu">
      <ArrowDefs prefix="b2t" />
      <text x="420" y="24" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12.5px] font-extrabold tracking-wide">
        5 NHÓM CÔNG CỤ TẤN CÔNG THEO BỀ MẶT MỤC TIÊU (tr. 21–26)
      </text>

      {/* Column subtitles */}
      <text x="342" y="45" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-bold">
        CÔNG CỤ TIÊU BIỂU
      </text>
      <text x="674" y="45" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-bold">
        MỤC TIÊU THU THẬP
      </text>

      {/* Attacker source box */}
      <rect x="20" y="128" width="128" height="72" rx="14" className="fill-slate-800 stroke-slate-600 dark:fill-slate-800 dark:stroke-slate-500" strokeWidth="1.6" />
      <text x="84" y="159" textAnchor="middle" className="fill-white text-[12px] font-extrabold">
        Kẻ tấn công
      </text>
      <text x="84" y="177" textAnchor="middle" className="fill-slate-300 text-[9.5px]">
        (Chọn công cụ theo mục tiêu)
      </text>

      {rows.map((r) => {
        const midY = r.y + 18;
        return (
          <g key={r.tool}>
            <path
              d={`M 148 164 C 176 164 176 ${midY} 198 ${midY}`}
              fill="none"
              stroke={r.color}
              strokeWidth="1.7"
              markerEnd="url(#b2t-arrow-slate)"
            />
            <rect x="202" y={r.y} width="282" height="36" rx="10" className={r.cls} strokeWidth="1.4" />
            <text x="216" y={r.y + 15} className={`${r.textCls} text-[10.5px] font-extrabold`}>
              {r.tool}
            </text>
            <text x="216" y={r.y + 29} className="fill-slate-600 dark:fill-slate-300 text-[9.3px]">
              {r.sub}
            </text>

            <line x1="484" y1={midY} x2="538" y2={midY} stroke={r.color} strokeWidth="1.8" markerEnd="url(#b2t-arrow-slate)" />

            <rect x="542" y={r.y} width="276" height="36" rx="10" className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.3" />
            <text x="556" y={r.y + 15} className="fill-slate-900 dark:fill-white text-[10.5px] font-bold">
              {r.target}
            </text>
            <text x="556" y={r.y + 29} className="fill-slate-500 dark:fill-slate-400 text-[9.3px]">
              {r.targetSub}
            </text>
          </g>
        );
      })}

      <text x="420" y="303" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px] font-medium">
        * Lưu ý thực tế: Paros/WebScarab là Intercepting Proxy; Havij chuyên khai thác SQL Injection (slide tr. 22 gộp chung mục quét web).
      </text>
    </svg>
  );
};

const IpSpoofingDiagram: React.FC = () => (
  <svg viewBox="0 0 840 326" className="w-full h-auto" role="img" aria-label="Cơ chế tấn công giả mạo địa chỉ IP Spoofing và quy tắc chặn Ingress Filter">
    <ArrowDefs prefix="b2s" />
    <text x="420" y="22" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12.5px] font-extrabold tracking-wide">
      GIẢ MẠO ĐỊA CHỈ (IP SPOOFING) &amp; NGUYÊN TẮC LỌC TẠI BIÊN (tr. 38–39)
    </text>

    {/* Top packet modification strip */}
    <rect x="24" y="38" width="792" height="84" rx="14" className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/75 dark:stroke-slate-700" strokeWidth="1.3" />
    <text x="210" y="57" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px] font-bold">
      GÓI TIN GỐC TỪ KẺ TẤN CÔNG
    </text>
    <rect x="52" y="65" width="110" height="40" rx="8" className="fill-white stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.2" />
    <text x="107" y="89" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10px] font-semibold">
      Data: Payload
    </text>
    <rect x="162" y="65" width="128" height="40" rx="8" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.4" />
    <text x="226" y="81" textAnchor="middle" className="fill-sky-800 dark:fill-sky-300 text-[9.5px] font-bold">
      Source IP (thật)
    </text>
    <text x="226" y="96" textAnchor="middle" className="fill-sky-950 dark:fill-sky-100 text-[10.5px] font-mono font-bold">
      192.168.0.25
    </text>
    <rect x="290" y="65" width="112" height="40" rx="8" className="fill-white stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.2" />
    <text x="346" y="81" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px] font-bold">
      Dest IP
    </text>
    <text x="346" y="96" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-mono font-bold">
      100.0.0.75
    </text>

    {/* Arrow modify */}
    <line x1="406" y1="85" x2="452" y2="85" stroke="#f43f5e" strokeWidth="2.2" markerEnd="url(#b2s-arrow-rose)" />
    <text x="429" y="76" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[9px] font-bold">
      Sửa IP
    </text>

    <text x="628" y="57" textAnchor="middle" className="fill-rose-700 dark:fill-rose-400 text-[10px] font-bold">
      GÓI TIN ĐÃ GIẢ MẠO (SPOOFED PACKET)
    </text>
    <rect x="458" y="65" width="106" height="40" rx="8" className="fill-white stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.2" />
    <text x="511" y="89" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10px] font-semibold">
      Data: Payload
    </text>
    <rect x="564" y="65" width="128" height="40" rx="8" className="fill-rose-100 stroke-rose-500 dark:fill-rose-950/60 dark:stroke-rose-400" strokeWidth="1.7" />
    <text x="628" y="81" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 text-[9.5px] font-bold">
      Source IP (giả nội bộ)
    </text>
    <text x="628" y="96" textAnchor="middle" className="fill-rose-950 dark:fill-rose-100 text-[10.5px] font-mono font-bold">
      100.0.0.80
    </text>
    <rect x="692" y="65" width="108" height="40" rx="8" className="fill-white stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.2" />
    <text x="746" y="81" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px] font-bold">
      Dest IP
    </text>
    <text x="746" y="96" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-mono font-bold">
      100.0.0.75
    </text>

    {/* Lane 1: Without filter */}
    <rect x="24" y="138" width="792" height="80" rx="14" className="fill-rose-50/70 stroke-rose-300 dark:fill-rose-950/25 dark:stroke-rose-800/70" strokeWidth="1.3" />
    <text x="42" y="157" className="fill-rose-800 dark:fill-rose-300 text-[10.5px] font-extrabold">
      KHI KHÔNG BẬT LỌC NGUỒN (tr. 38)
    </text>
    <rect x="42" y="166" width="144" height="38" rx="9" className="fill-white stroke-rose-400 dark:fill-slate-900 dark:stroke-rose-500" strokeWidth="1.3" />
    <text x="114" y="189" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10px] font-bold">
      Ngoài Internet (giả .80)
    </text>
    <line x1="186" y1="185" x2="298" y2="185" stroke="#f43f5e" strokeWidth="2.2" markerEnd="url(#b2s-arrow-rose)" />
    <rect x="302" y="164" width="174" height="42" rx="10" className="fill-amber-100 stroke-amber-500 dark:fill-amber-950/50 dark:stroke-amber-400" strokeWidth="1.5" />
    <text x="389" y="182" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[10.5px] font-extrabold">
      Firewall biên
    </text>
    <text x="389" y="197" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[9.5px]">
      Nhầm tưởng là gói nội bộ
    </text>
    <line x1="476" y1="185" x2="588" y2="185" stroke="#f43f5e" strokeWidth="2.2" markerEnd="url(#b2s-arrow-rose)" />
    <rect x="592" y="166" width="204" height="38" rx="9" className="fill-rose-200/80 stroke-rose-500 dark:fill-rose-900/50 dark:stroke-rose-400" strokeWidth="1.5" />
    <text x="694" y="189" textAnchor="middle" className="fill-rose-950 dark:fill-rose-100 text-[10px] font-extrabold">
      Lọt vào máy đích 100.0.0.75
    </text>

    {/* Lane 2: With Ingress Filter */}
    <rect x="24" y="230" width="792" height="82" rx="14" className="fill-emerald-50/70 stroke-emerald-300 dark:fill-emerald-950/25 dark:stroke-emerald-800/70" strokeWidth="1.3" />
    <text x="42" y="249" className="fill-emerald-800 dark:fill-emerald-300 text-[10.5px] font-extrabold">
      KHI BẬT QUY TẮC LỌC TẠI FIREWALL / ROUTER (tr. 39)
    </text>
    <rect x="42" y="259" width="144" height="38" rx="9" className="fill-white stroke-slate-400 dark:fill-slate-900 dark:stroke-slate-600" strokeWidth="1.3" />
    <text x="114" y="282" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10px] font-bold">
      Ngoài Internet (giả .80)
    </text>
    <line x1="186" y1="278" x2="298" y2="278" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#b2s-arrow-emerald)" />
    <rect x="302" y="256" width="246" height="44" rx="10" className="fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/60 dark:stroke-emerald-400" strokeWidth="1.6" />
    <text x="425" y="274" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[10.5px] font-extrabold">
      Kiểm tra Source IP gói đi từ ngoài vào
    </text>
    <text x="425" y="290" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[9.5px]">
      Thuộc dải LAN nội bộ (100.0.0.x) → GIẢ MẠO
    </text>
    <line x1="548" y1="278" x2="588" y2="278" stroke="#f43f5e" strokeWidth="2.2" strokeDasharray="4 3" />
    <rect x="592" y="259" width="204" height="38" rx="9" className="fill-emerald-600 dark:fill-emerald-500" />
    <text x="694" y="282" textAnchor="middle" className="fill-white dark:fill-slate-950 text-[11px] font-extrabold">
      CHẶN (DROP) NGAY TẠI BIÊN
    </text>
  </svg>
);

const PhishingPharmingDiagram: React.FC = () => (
  <svg viewBox="0 0 840 296" className="w-full h-auto" role="img" aria-label="So sánh luồng bẻ lái giữa Phishing và Pharming">
    <ArrowDefs prefix="b2p" />
    <text x="420" y="24" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12.5px] font-extrabold tracking-wide">
      SO SÁNH ĐIỂM BẺ LÁI GIỮA PHISHING VÀ PHARMING (tr. 46)
    </text>

    {/* Top lane: Phishing */}
    <rect x="20" y="42" width="800" height="112" rx="16" className="fill-amber-50/75 stroke-amber-400 dark:fill-amber-950/25 dark:stroke-amber-500/70" strokeWidth="1.5" />
    <text x="40" y="64" className="fill-amber-900 dark:fill-amber-300 text-[11.5px] font-extrabold">
      1. PHISHING — Đánh vào thao tác &amp; tâm lý người dùng
    </text>

    <rect x="40" y="78" width="144" height="58" rx="12" className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-600" strokeWidth="1.4" />
    <text x="112" y="102" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">
      Người dùng
    </text>
    <text x="112" y="120" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px]">
      Nhận email / tin nhắn mồi
    </text>

    <line x1="184" y1="107" x2="236" y2="107" stroke="#f59e0b" strokeWidth="2.2" markerEnd="url(#b2p-arrow-amber)" />
    <text x="210" y="99" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[9px] font-bold">
      Tự bấm
    </text>

    <rect x="240" y="78" width="212" height="58" rx="12" className="fill-amber-100 stroke-amber-500 dark:fill-amber-950/60 dark:stroke-amber-400" strokeWidth="1.6" />
    <text x="346" y="100" textAnchor="middle" className="fill-amber-950 dark:fill-amber-200 text-[11px] font-extrabold">
      Link / tên miền giả mạo
    </text>
    <text x="346" y="118" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[10px] font-mono">
      mybank.org (thay .com)
    </text>

    <line x1="452" y1="107" x2="516" y2="107" stroke="#f43f5e" strokeWidth="2.2" markerEnd="url(#b2p-arrow-rose)" />

    <rect x="520" y="78" width="276" height="58" rx="12" className="fill-rose-100 stroke-rose-500 dark:fill-rose-950/50 dark:stroke-rose-400" strokeWidth="1.6" />
    <text x="658" y="100" textAnchor="middle" className="fill-rose-900 dark:fill-rose-200 text-[11px] font-extrabold">
      Website giả mạo
    </text>
    <text x="658" y="118" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 text-[9.5px]">
      (Giao diện giống thật • đánh cắp tài khoản)
    </text>

    {/* Bottom lane: Pharming */}
    <rect x="20" y="168" width="800" height="112" rx="16" className="fill-rose-50/70 stroke-rose-400 dark:fill-rose-950/25 dark:stroke-rose-500/70" strokeWidth="1.5" />
    <text x="40" y="190" className="fill-rose-900 dark:fill-rose-300 text-[11.5px] font-extrabold">
      2. PHARMING — Đánh vào hạ tầng phân giải tên miền (DNS)
    </text>

    <rect x="40" y="204" width="144" height="58" rx="12" className="fill-white stroke-emerald-500 dark:fill-slate-900 dark:stroke-emerald-400" strokeWidth="1.5" />
    <text x="112" y="226" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">
      Người dùng
    </text>
    <text x="112" y="244" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[9.5px] font-mono font-bold">
      Gõ đúng: mybank.com
    </text>

    <line x1="184" y1="233" x2="236" y2="233" stroke="#0ea5e9" strokeWidth="2.2" markerEnd="url(#b2p-arrow-sky)" />
    <text x="210" y="225" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9px] font-bold">
      Hỏi DNS
    </text>

    <rect x="240" y="204" width="212" height="58" rx="12" className="fill-purple-100 stroke-purple-500 dark:fill-purple-950/60 dark:stroke-purple-400" strokeWidth="1.6" />
    <text x="346" y="226" textAnchor="middle" className="fill-purple-950 dark:fill-purple-200 text-[11px] font-extrabold">
      DNS xấu / bị đầu độc
    </text>
    <text x="346" y="244" textAnchor="middle" className="fill-purple-800 dark:fill-purple-300 text-[9.5px]">
      Trả về IP của kẻ tấn công
    </text>

    <line x1="452" y1="233" x2="516" y2="233" stroke="#f43f5e" strokeWidth="2.2" markerEnd="url(#b2p-arrow-rose)" />
    <text x="484" y="225" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9px] font-bold">
      Bẻ hướng
    </text>

    <rect x="520" y="204" width="276" height="58" rx="12" className="fill-rose-100 stroke-rose-500 dark:fill-rose-950/50 dark:stroke-rose-400" strokeWidth="1.6" />
    <text x="658" y="226" textAnchor="middle" className="fill-rose-900 dark:fill-rose-200 text-[11px] font-extrabold">
      Website giả mạo
    </text>
    <text x="658" y="244" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 text-[9.5px]">
      (Thanh địa chỉ vẫn hiện tên miền thật)
    </text>
  </svg>
);

const AnonymityPathsDiagram: React.FC = () => {
  const paths = [
    {
      y: 48,
      name: '1. VPN Tunnel (tr. 51)',
      nodes: ['Máy nguồn', 'Đường hầm VPN', 'Đích'],
      fills: ['slate', 'sky', 'slate'],
      note1: 'ISP: Thấy kết nối VPN',
      note2: 'Đích: Thấy IP VPN',
    },
    {
      y: 112,
      name: '2. Proxy Chaining (tr. 52)',
      nodes: ['Máy nguồn', 'Proxy 1', 'Proxy 2', 'Proxy 3', 'Đích'],
      fills: ['slate', 'amber', 'amber', 'amber', 'slate'],
      note1: 'ISP: Thấy Proxy 1',
      note2: 'Đích: Thấy Proxy cuối',
    },
    {
      y: 176,
      name: '3. Mạng Tor (tr. 50)',
      nodes: ['Máy nguồn', 'Nút vào Tor', 'Nút giữa', 'Nút ra Tor', 'Đích'],
      fills: ['slate', 'purple', 'purple', 'purple', 'slate'],
      note1: 'ISP: Thấy kết nối Tor',
      note2: 'Đích: Thấy Exit Node',
    },
    {
      y: 240,
      name: '4. Tor to VPN (tr. 53)',
      nodes: ['Máy nguồn', 'Mạng Tor', 'VPN Server', 'Đích'],
      fills: ['slate', 'purple', 'sky', 'slate'],
      note1: 'ISP: Vẫn thấy dùng Tor',
      note2: 'VPN không biết IP thật',
    },
    {
      y: 304,
      name: '5. VPN to Tor (tr. 54)',
      nodes: ['Máy nguồn', 'VPN Server', 'Mạng Tor', 'Đích'],
      fills: ['slate', 'sky', 'purple', 'slate'],
      note1: 'ISP: Chỉ thấy VPN (giấu Tor)',
      note2: 'Đích: Thấy Exit Node',
    },
  ];

  const colorMap: Record<string, string> = {
    slate: 'fill-white stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-500',
    sky: 'fill-sky-100 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400',
    amber: 'fill-amber-100 stroke-amber-500 dark:fill-amber-950/60 dark:stroke-amber-400',
    purple: 'fill-purple-100 stroke-purple-500 dark:fill-purple-950/60 dark:stroke-purple-400',
  };

  return (
    <svg viewBox="0 0 860 370" className="w-full h-auto" role="img" aria-label="Đường đi gói tin của 5 mô hình ẩn danh">
      <ArrowDefs prefix="b2n" />
      <text x="430" y="24" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12.5px] font-extrabold tracking-wide">
        SO SÁNH ĐƯỜNG ĐI CỦA 5 MÔ HÌNH ẨN DANH (tr. 50–54)
      </text>

      {paths.map((p) => {
        const count = p.nodes.length;
        const startX = 186;
        const totalW = 446;
        const gap = 16;
        const nodeW = (totalW - gap * (count - 1)) / count;
        const cy = p.y + 24;

        return (
          <g key={p.name}>
            <rect x="16" y={p.y} width="828" height="48" rx="12" className="fill-slate-50/90 stroke-slate-200 dark:fill-slate-900/75 dark:stroke-slate-700" strokeWidth="1.2" />
            <text x="30" y={cy + 4} className="fill-slate-900 dark:fill-white text-[11px] font-extrabold">
              {p.name}
            </text>

            {p.nodes.map((label, idx) => {
              const x = startX + idx * (nodeW + gap);
              return (
                <g key={`${p.name}-${label}`}>
                  <rect x={x} y={p.y + 10} width={nodeW} height="28" rx="8" className={colorMap[p.fills[idx]]} strokeWidth="1.4" />
                  <text x={x + nodeW / 2} y={cy + 3.5} textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.5px] font-bold">
                    {label}
                  </text>
                  {idx < count - 1 && (
                    <line
                      x1={x + nodeW}
                      y1={cy}
                      x2={x + nodeW + gap - 1}
                      y2={cy}
                      stroke="#64748b"
                      strokeWidth="1.6"
                      markerEnd="url(#b2n-arrow-slate)"
                    />
                  )}
                </g>
              );
            })}

            <rect x="646" y={p.y + 6} width="186" height="36" rx="9" className="fill-emerald-50 stroke-emerald-300 dark:fill-emerald-950/35 dark:stroke-emerald-700" strokeWidth="1" />
            <text x="739" y={p.y + 21} textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[9.3px] font-bold">
              {p.note1}
            </text>
            <text x="739" y={p.y + 34} textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.1px]">
              {p.note2}
            </text>
          </g>
        );
      })}

      <text x="430" y="362" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.8px] font-semibold">
        Mẹo nhớ nhanh: Thứ nằm sát Máy nguồn là thứ ISP thấy; thứ nằm cuối cùng trước Đích là IP mà máy chủ đích ghi nhận.
      </text>
    </svg>
  );
};

const AttackLifecycleDiagram: React.FC = () => {
  const fivePhases = [
    { x: 20, w: 156, title: '1. Trinh sát', sub: 'Thụ động / Chủ động', page: 'tr. 57', cls: 'fill-sky-100 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400', tCls: 'fill-sky-900 dark:fill-sky-200' },
    { x: 196, w: 156, title: '2. Dò quét', sub: 'Cổng, IP, lỗ hổng, user', page: 'tr. 58', cls: 'fill-sky-100 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400', tCls: 'fill-sky-900 dark:fill-sky-200' },
    { x: 372, w: 156, title: '3. Truy cập', sub: 'Đột nhập & nâng quyền', page: 'tr. 59', cls: 'fill-amber-100 stroke-amber-500 dark:fill-amber-950/60 dark:stroke-amber-400', tCls: 'fill-amber-900 dark:fill-amber-200' },
    { x: 548, w: 156, title: '4. Duy trì truy cập', sub: 'Backdoor, dữ liệu, bàn đạp', page: 'tr. 60', cls: 'fill-orange-100 stroke-orange-500 dark:fill-orange-950/60 dark:stroke-orange-400', tCls: 'fill-orange-900 dark:fill-orange-200' },
    { x: 724, w: 156, title: '5. Xóa dấu vết', sub: 'Xóa log, ẩn mã độc', page: 'tr. 61', cls: 'fill-rose-100 stroke-rose-500 dark:fill-rose-950/60 dark:stroke-rose-400', tCls: 'fill-rose-900 dark:fill-rose-200' },
  ];

  const eightSteps = [
    { x: 28, w: 94, line1: 'FootPrinting', line2: '', sub: 'In dấu ấn', overlap: false },
    { x: 132, w: 94, line1: 'Scanning', line2: '', sub: 'Quét mạng', overlap: false },
    { x: 236, w: 94, line1: 'Enumeration', line2: '', sub: 'Điểm danh mạng', overlap: false },
    { x: 356, w: 96, line1: 'Gaining', line2: 'Access', sub: 'Đột nhập', overlap: false },
    { x: 462, w: 96, line1: 'Privilege', line2: 'Escalation', sub: 'Nâng quyền', overlap: false },
    { x: 568, w: 96, line1: 'Pilfering', line2: '(giao thoa)*', sub: 'Khai thác HT', overlap: true },
    { x: 690, w: 90, line1: 'Creating', line2: 'Backdoors', sub: 'Tạo cổng hậu', overlap: false },
    { x: 790, w: 84, line1: 'Covering', line2: 'Tracks', sub: 'Xóa dấu vết', overlap: false },
  ];

  return (
    <svg viewBox="0 0 900 358" className="w-full h-auto" role="img" aria-label="Ánh xạ 5 giai đoạn tấn công và sơ đồ 8 bước 3 chặng">
      <ArrowDefs prefix="b2l" />
      <text x="450" y="24" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12.5px] font-extrabold tracking-wide">
        ĐỐI CHIẾU QUY TRÌNH TẤN CÔNG: 5 GIAI ĐOẠN (tr. 55, 57–61) ↔ 8 BƯỚC / 3 CHẶNG (tr. 56)
      </text>

      <text x="20" y="50" className="fill-slate-600 dark:fill-slate-300 text-[10.5px] font-bold">
        A. MÔ HÌNH 5 GIAI ĐOẠN (chuẩn CEH — tr. 55, 57–61)
      </text>

      {fivePhases.map((p, idx) => (
        <g key={p.title}>
          <rect x={p.x} y="60" width={p.w} height="68" rx="12" className={p.cls} strokeWidth="1.6" />
          <text x={p.x + p.w / 2} y="84" textAnchor="middle" className={`${p.tCls} text-[11px] font-extrabold`}>
            {p.title}
          </text>
          <text x={p.x + p.w / 2} y="102" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.5px]">
            {p.sub}
          </text>
          <text x={p.x + p.w / 2} y="117" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono">
            {p.page}
          </text>
          {idx < 4 && (
            <line x1={p.x + p.w} y1="94" x2={p.x + p.w + 19} y2="94" stroke="#64748b" strokeWidth="1.8" markerEnd="url(#b2l-arrow-slate)" />
          )}
        </g>
      ))}

      {/* Dashed mapping connectors */}
      <line x1="98" y1="128" x2="75" y2="188" stroke="#0ea5e9" strokeWidth="1.35" strokeDasharray="4 4" />
      <line x1="274" y1="128" x2="179" y2="188" stroke="#0ea5e9" strokeWidth="1.35" strokeDasharray="4 4" />
      <line x1="274" y1="128" x2="283" y2="188" stroke="#0ea5e9" strokeWidth="1.35" strokeDasharray="4 4" />
      <line x1="450" y1="128" x2="404" y2="188" stroke="#f59e0b" strokeWidth="1.35" strokeDasharray="4 4" />
      <line x1="450" y1="128" x2="510" y2="188" stroke="#f59e0b" strokeWidth="1.35" strokeDasharray="4 4" />
      <line x1="626" y1="128" x2="616" y2="188" stroke="#f97316" strokeWidth="1.5" strokeDasharray="4 4" />
      <line x1="626" y1="128" x2="735" y2="188" stroke="#f97316" strokeWidth="1.35" strokeDasharray="4 4" />
      <line x1="802" y1="128" x2="832" y2="188" stroke="#f43f5e" strokeWidth="1.35" strokeDasharray="4 4" />

      <text x="20" y="162" className="fill-slate-600 dark:fill-slate-300 text-[10.5px] font-bold">
        B. SƠ ĐỒ 8 BƯỚC GOM VÀO 3 CHẶNG LỚN (Hacking Exposed — tr. 56)
      </text>

      {/* Group 1 */}
      <rect x="20" y="172" width="318" height="118" rx="14" className="fill-sky-50/75 stroke-sky-400 dark:fill-sky-950/25 dark:stroke-sky-500/70" strokeWidth="1.5" />
      <text x="179" y="276" textAnchor="middle" className="fill-sky-800 dark:fill-sky-300 text-[10.5px] font-extrabold">
        Giai đoạn 1 (Thăm dò)
      </text>

      {/* Group 2 */}
      <rect x="348" y="172" width="324" height="118" rx="14" className="fill-amber-50/75 stroke-amber-400 dark:fill-amber-950/25 dark:stroke-amber-500/70" strokeWidth="1.5" />
      <text x="510" y="276" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[10.5px] font-extrabold">
        Giai đoạn 2 (Đột nhập &amp; Khai thác)
      </text>

      {/* Group 3 */}
      <rect x="682" y="172" width="198" height="118" rx="14" className="fill-rose-50/75 stroke-rose-400 dark:fill-rose-950/25 dark:stroke-rose-500/70" strokeWidth="1.5" />
      <text x="781" y="276" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 text-[10.5px] font-extrabold">
        Giai đoạn 3 (Bám trụ &amp; Xóa)
      </text>

      {eightSteps.map((s, idx) => (
        <g key={`${s.line1}-${s.line2}`}>
          <rect
            x={s.x}
            y="188"
            width={s.w}
            height="68"
            rx="9"
            className={
              s.overlap
                ? 'fill-orange-100 stroke-orange-500 dark:fill-orange-950/60 dark:stroke-orange-400'
                : 'fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-600'
            }
            strokeWidth={s.overlap ? '1.8' : '1.3'}
            strokeDasharray={s.overlap ? '4 2' : undefined}
          />
          {s.line2 ? (
            <>
              <text
                x={s.x + s.w / 2}
                y="208"
                textAnchor="middle"
                className={
                  s.overlap
                    ? 'fill-orange-900 dark:fill-orange-200 text-[9.6px] font-extrabold'
                    : 'fill-slate-900 dark:fill-white text-[9.3px] font-extrabold'
                }
              >
                {s.line1}
              </text>
              <text
                x={s.x + s.w / 2}
                y="221"
                textAnchor="middle"
                className={
                  s.overlap
                    ? 'fill-orange-700 dark:fill-orange-300 text-[8.8px] font-bold'
                    : 'fill-slate-900 dark:fill-white text-[9.3px] font-extrabold'
                }
              >
                {s.line2}
              </text>
            </>
          ) : (
            <text
              x={s.x + s.w / 2}
              y="214"
              textAnchor="middle"
              className="fill-slate-900 dark:fill-white text-[9.6px] font-extrabold"
            >
              {s.line1}
            </text>
          )}
          <text
            x={s.x + s.w / 2}
            y="241"
            textAnchor="middle"
            className={
              s.overlap
                ? 'fill-orange-800 dark:fill-orange-300 text-[8.8px] font-semibold'
                : 'fill-slate-500 dark:fill-slate-400 text-[8.8px]'
            }
          >
            {s.sub}
          </text>
          {idx < eightSteps.length - 1 && (
            <line
              x1={s.x + s.w}
              y1="222"
              x2={eightSteps[idx + 1].x - 1}
              y2="222"
              stroke="#64748b"
              strokeWidth="1.5"
              markerEnd="url(#b2l-arrow-slate)"
            />
          )}
        </g>
      ))}

      {/* Bottom explanatory box */}
      <rect x="20" y="302" width="860" height="44" rx="12" className="fill-orange-50/80 stroke-orange-300 dark:fill-orange-950/30 dark:stroke-orange-700/70" strokeWidth="1.1" />
      <text x="450" y="320" textAnchor="middle" className="fill-orange-900 dark:fill-orange-200 text-[9.8px] font-semibold">
        * Giao thoa ranh giới ở bước Pilfering: tr. 56 đặt Pilfering ở cuối GĐ 2 (trước Creating Backdoors); tr. 60 gộp ý &quot;khai thác dữ liệu&quot; vào GĐ 4 (Duy trì truy cập).
      </text>
      <text x="450" y="336" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">
        Lưu ý lỗi đánh máy trên slide tr. 56: &quot;Pilfering&quot; ghi &quot;Khái thác hệ thống&quot; (đúng: Khai thác); &quot;Covering Tracks&quot; ghi &quot;Corvering Tracks&quot;.
      </text>
    </svg>
  );
};

const MalwareTaxonomyDiagram: React.FC = () => (
  <svg viewBox="0 0 860 360" className="w-full h-auto" role="img" aria-label="Sơ đồ cây phân loại mã độc theo đặc trưng thi hành và khả năng tự sao">
    <ArrowDefs prefix="b3t" />
    <rect
      x="12"
      y="10"
      width="836"
      height="340"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.4"
    />
    <text
      x="430"
      y="34"
      textAnchor="middle"
      className="fill-slate-500 dark:fill-slate-400 text-[11px] font-bold tracking-widest"
    >
      HỆ THỐNG PHÂN LOẠI MÃ ĐỘC THEO 2 TRỤC (SLIDE TR. 9–10)
    </text>

    {/* Root */}
    <rect x="330" y="50" width="200" height="40" rx="12" className="fill-white stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-500" strokeWidth="1.6" />
    <text x="430" y="74" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[13px] font-extrabold">
      Mã độc (Malware)
    </text>

    {/* Root -> Level 1 connectors */}
    <path d="M 380 90 L 380 106 L 285 106 L 285 120" fill="none" stroke="#0ea5e9" strokeWidth="1.8" markerEnd="url(#b3t-arrow-sky)" />
    <path d="M 480 90 L 480 106 L 690 106 L 690 120" fill="none" stroke="#f59e0b" strokeWidth="1.8" markerEnd="url(#b3t-arrow-amber)" />

    {/* Level 1: Need host vs Standalone */}
    <rect x="165" y="122" width="240" height="36" rx="10" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/40 dark:stroke-sky-500/70" strokeWidth="1.5" />
    <text x="285" y="144" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[12px] font-bold">
      Cần vật chủ (Need to host)
    </text>

    <rect x="570" y="122" width="240" height="36" rx="10" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/40 dark:stroke-amber-500/70" strokeWidth="1.5" />
    <text x="690" y="144" textAnchor="middle" className="fill-amber-800 dark:fill-amber-200 text-[12px] font-bold">
      Độc lập (Standalone)
    </text>

    {/* Dashed group box for Self-replicating (Virus, Worm, Zombie) */}
    <rect
      x="432"
      y="182"
      width="400"
      height="104"
      rx="14"
      className="fill-rose-50/60 stroke-rose-400 dark:fill-rose-950/20 dark:stroke-rose-500/70"
      strokeWidth="1.5"
      strokeDasharray="6 4"
    />
    <text
      x="632"
      y="274"
      textAnchor="middle"
      className="fill-rose-700 dark:fill-rose-300 text-[10.5px] font-bold tracking-wide"
    >
      NHÓM TỰ SAO (THEO SƠ ĐỒ TR. 10)
    </text>

    {/* Level 1 -> Level 2 connectors (Need host) */}
    <path d="M 215 158 L 215 173 L 92 173 L 92 192" fill="none" stroke="#64748b" strokeWidth="1.4" markerEnd="url(#b3t-arrow-slate)" />
    <path d="M 255 158 L 255 173 L 222 173 L 222 192" fill="none" stroke="#64748b" strokeWidth="1.4" markerEnd="url(#b3t-arrow-slate)" />
    <path d="M 305 158 L 305 173 L 352 173 L 352 192" fill="none" stroke="#64748b" strokeWidth="1.4" markerEnd="url(#b3t-arrow-slate)" />
    <path d="M 355 158 L 355 173 L 502 173 L 502 192" fill="none" stroke="#f43f5e" strokeWidth="1.6" markerEnd="url(#b3t-arrow-rose)" />

    {/* Level 1 -> Level 2 connectors (Standalone) */}
    <path d="M 655 158 L 655 173 L 632 173 L 632 192" fill="none" stroke="#f43f5e" strokeWidth="1.6" markerEnd="url(#b3t-arrow-rose)" />
    <path d="M 725 158 L 725 173 L 762 173 L 762 192" fill="none" stroke="#f43f5e" strokeWidth="1.6" markerEnd="url(#b3t-arrow-rose)" />

    {/* Leaf nodes: Non-self-replicating */}
    <rect x="32" y="194" width="120" height="58" rx="10" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.3" />
    <text x="92" y="216" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">Trapdoor /</text>
    <text x="92" y="230" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">Backdoor</text>
    <text x="92" y="244" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px]">Không tự sao</text>

    <rect x="162" y="194" width="120" height="58" rx="10" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.3" />
    <text x="222" y="218" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">Logic Bomb</text>
    <text x="222" y="232" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">(Bom hẹn giờ)</text>
    <text x="222" y="245" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px]">Không tự sao</text>

    <rect x="292" y="194" width="120" height="58" rx="10" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.3" />
    <text x="352" y="218" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">Trojan Horse</text>
    <text x="352" y="232" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">(Ngựa thành Troa)</text>
    <text x="352" y="245" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px]">Không tự sao</text>

    {/* Leaf nodes: Self-replicating */}
    <rect x="444" y="194" width="116" height="58" rx="10" className="fill-white stroke-rose-400 dark:fill-slate-800 dark:stroke-rose-500/80" strokeWidth="1.5" />
    <text x="502" y="218" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[11.5px] font-extrabold">Virus</text>
    <text x="502" y="233" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">Cần vật chủ</text>
    <text x="502" y="246" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[9.5px] font-bold">Tự sao</text>

    <rect x="574" y="194" width="116" height="58" rx="10" className="fill-white stroke-rose-400 dark:fill-slate-800 dark:stroke-rose-500/80" strokeWidth="1.5" />
    <text x="632" y="218" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[11.5px] font-extrabold">Worm (Sâu)</text>
    <text x="632" y="233" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">Độc lập</text>
    <text x="632" y="246" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[9.5px] font-bold">Tự sao</text>

    <rect x="704" y="194" width="116" height="58" rx="10" className="fill-white stroke-rose-400 dark:fill-slate-800 dark:stroke-rose-500/80" strokeWidth="1.5" />
    <text x="762" y="218" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[11.5px] font-extrabold">Zombie / Bot*</text>
    <text x="762" y="233" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">Độc lập</text>
    <text x="762" y="246" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[9.5px] font-bold">Tự sao (tr. 10)</text>

    {/* Footnote */}
    <rect x="28" y="300" width="804" height="38" rx="10" className="fill-amber-50/90 stroke-amber-300 dark:fill-amber-950/30 dark:stroke-amber-700/70" strokeWidth="1.1" />
    <text x="430" y="323" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[10px] font-semibold">
      * Lưu ý 2 tầng: Thực tế Bot/Zombie thường do payload của Virus/Worm cài lên (tr. 28); chỉ biến thể tích hợp sâu mạng (vd Mirai) mới tự quét và lây lan.
    </text>
  </svg>
);

const VirusLifecycleDiagram: React.FC = () => (
  <svg viewBox="0 0 860 306" className="w-full h-auto" role="img" aria-label="Vòng đời 4 pha của Virus và cơ chế Virus ký sinh trong file thực thi">
    <ArrowDefs prefix="b3v" />
    <rect
      x="12"
      y="10"
      width="836"
      height="286"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.4"
    />

    {/* Band 1: 4 Phases */}
    <rect x="28" y="26" width="804" height="122" rx="12" className="fill-white/80 stroke-sky-300/80 dark:fill-slate-800/40 dark:stroke-sky-700/60" strokeWidth="1.2" />
    <text x="430" y="48" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold tracking-widest">
      VÒNG ĐỜI 4 PHA HOẠT ĐỘNG CỦA VIRUS (SLIDE TR. 17)
    </text>

    {[
      { x: 48, title: '1. Không hoạt động', sub1: 'Dormant', sub2: 'Nằm im chờ sự kiện', cls: 'fill-slate-50 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600' },
      { x: 248, title: '2. Lan truyền', sub1: 'Propagation', sub2: 'Tự sao chép sang tệp/đĩa', cls: 'fill-amber-50 stroke-amber-400 dark:fill-amber-950/35 dark:stroke-amber-600/70' },
      { x: 448, title: '3. Kích hoạt', sub1: 'Triggering', sub2: 'Gặp điều kiện định trước', cls: 'fill-sky-50 stroke-sky-400 dark:fill-sky-950/35 dark:stroke-sky-600/70' },
      { x: 648, title: '4. Thực thi', sub1: 'Execution', sub2: 'Chạy payload phá hoại', cls: 'fill-rose-50 stroke-rose-400 dark:fill-rose-950/35 dark:stroke-rose-600/70' },
    ].map((item, i) => (
      <g key={item.title}>
        <rect x={item.x} y="62" width="166" height="68" rx="10" className={item.cls} strokeWidth="1.4" />
        <text x={item.x + 83} y="84" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11.5px] font-bold">
          {item.title}
        </text>
        <text x={item.x + 83} y="101" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
          {item.sub1}
        </text>
        <text x={item.x + 83} y="118" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10px]">
          {item.sub2}
        </text>
        {i < 3 && (
          <line x1={item.x + 166} y1="96" x2={item.x + 198} y2="96" stroke="#0ea5e9" strokeWidth="1.8" markerEnd="url(#b3v-arrow-sky)" />
        )}
      </g>
    ))}

    {/* Band 2: Parasitic virus CPU flow */}
    <rect x="28" y="160" width="804" height="122" rx="12" className="fill-white/80 stroke-emerald-300/80 dark:fill-slate-800/40 dark:stroke-emerald-700/60" strokeWidth="1.2" />
    <text x="430" y="182" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-bold tracking-widest">
      CƠ CHẾ VIRUS KÝ SINH TRONG TỆP THỰC THI (SLIDE TR. 19)
    </text>

    {[
      { x: 48, title: 'Mở ứng dụng chủ', sub1: '.com / .exe / .dll...', sub2: 'Nhiễm đầu / giữa / cuối', cls: 'fill-sky-50 stroke-sky-400 dark:fill-sky-950/35 dark:stroke-sky-600/70' },
      { x: 248, title: 'Pay-load nắm CPU', sub1: 'Giành quyền điều khiển', sub2: 'Chặn luồng chạy gốc', cls: 'fill-amber-50 stroke-amber-400 dark:fill-amber-950/35 dark:stroke-amber-600/70' },
      { x: 448, title: 'Vir-code phá hoại', sub1: 'Thực thi thủ tục độc', sub2: 'Dùng dữ liệu Vir-data', cls: 'fill-rose-50 stroke-rose-400 dark:fill-rose-950/35 dark:stroke-rose-600/70' },
      { x: 648, title: 'Trả CPU về chủ', sub1: 'Host tiếp tục chạy', sub2: 'Che giấu sự bất thường', cls: 'fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/35 dark:stroke-emerald-600/70' },
    ].map((item, i) => (
      <g key={item.title}>
        <rect x={item.x} y="196" width="166" height="68" rx="10" className={item.cls} strokeWidth="1.4" />
        <text x={item.x + 83} y="218" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11.5px] font-bold">
          {item.title}
        </text>
        <text x={item.x + 83} y="235" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">
          {item.sub1}
        </text>
        <text x={item.x + 83} y="252" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">
          {item.sub2}
        </text>
        {i < 3 && (
          <line x1={item.x + 166} y1="230" x2={item.x + 198} y2="230" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b3v-arrow-emerald)" />
        )}
      </g>
    ))}
  </svg>
);

const BotnetAttacksDiagram: React.FC = () => (
  <svg viewBox="0 0 860 300" className="w-full h-auto" role="img" aria-label="Sơ đồ hình thành mạng Botnet và 2 kịch bản tấn công DDoS và Spam">
    <ArrowDefs prefix="b3b" />
    <rect
      x="12"
      y="10"
      width="836"
      height="280"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.4"
    />
    <text
      x="430"
      y="34"
      textAnchor="middle"
      className="fill-slate-500 dark:fill-slate-400 text-[11px] font-bold tracking-widest"
    >
      QUY TRÌNH TẠO BOTNET &amp; 2 KỊCH BẢN TẤN CÔNG PHỔ BIẾN (SLIDE TR. 28–31)
    </text>

    {/* Left Column: Sources */}
    <rect x="34" y="64" width="210" height="84" rx="12" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/35 dark:stroke-amber-600/80" strokeWidth="1.5" />
    <text x="139" y="90" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[12px] font-extrabold">
      Virus / Worm Payload
    </text>
    <text x="139" y="110" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">
      Lây lan sang máy nạn nhân &amp;
    </text>
    <text x="139" y="126" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10.5px] font-semibold">
      cài đặt chương trình Bot
    </text>

    <rect x="34" y="176" width="210" height="84" rx="12" className="fill-rose-50 stroke-rose-400 dark:fill-rose-950/35 dark:stroke-rose-600/80" strokeWidth="1.5" />
    <text x="139" y="202" textAnchor="middle" className="fill-rose-800 dark:fill-rose-200 text-[12px] font-extrabold">
      Điều khiển của Hacker (C2)
    </text>
    <text x="139" y="222" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">
      Phát lệnh điều khiển từ xa
    </text>
    <text x="139" y="238" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">
      tới toàn bộ mạng botnet
    </text>

    {/* Connectors Left -> Center */}
    <path d="M 244 106 L 288 106 L 288 134 L 308 134" fill="none" stroke="#f59e0b" strokeWidth="1.8" markerEnd="url(#b3b-arrow-amber)" />
    <path d="M 244 218 L 288 218 L 288 190 L 308 190" fill="none" stroke="#f43f5e" strokeWidth="1.8" markerEnd="url(#b3b-arrow-rose)" />

    {/* Center Column: Botnet */}
    <rect x="310" y="64" width="224" height="196" rx="14" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/35 dark:stroke-sky-500/80" strokeWidth="1.8" />
    <text x="422" y="90" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[13px] font-extrabold">
      Mạng Botnet
    </text>
    <text x="422" y="108" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">
      Hàng trăm nghìn PC Zombie
    </text>
    <text x="422" y="122" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px]">
      (Bot chạy ngầm đợi lệnh)
    </text>

    <rect x="332" y="138" width="180" height="30" rx="8" className="fill-white stroke-sky-300 dark:fill-slate-800 dark:stroke-sky-700" strokeWidth="1.2" />
    <text x="422" y="157" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10.5px] font-semibold">
      Zombie PC #1 (chạy bot ngầm)
    </text>
    <rect x="332" y="176" width="180" height="30" rx="8" className="fill-white stroke-sky-300 dark:fill-slate-800 dark:stroke-sky-700" strokeWidth="1.2" />
    <text x="422" y="195" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10.5px] font-semibold">
      Zombie PC #2 (chạy bot ngầm)
    </text>
    <rect x="332" y="214" width="180" height="30" rx="8" className="fill-white stroke-sky-300 dark:fill-slate-800 dark:stroke-sky-700" strokeWidth="1.2" />
    <text x="422" y="233" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10.5px] font-semibold">
      ... Zombie PC #N
    </text>

    {/* Connectors Center -> Right */}
    <path d="M 534 134 L 568 134 L 568 106 L 594 106" fill="none" stroke="#f43f5e" strokeWidth="1.8" markerEnd="url(#b3b-arrow-rose)" />
    <path d="M 534 190 L 568 190 L 568 218 L 594 218" fill="none" stroke="#f43f5e" strokeWidth="1.8" markerEnd="url(#b3b-arrow-rose)" />

    {/* Right Column: Attack Goals */}
    <rect x="596" y="62" width="230" height="88" rx="12" className="fill-white stroke-rose-400 dark:fill-slate-800 dark:stroke-rose-500/80" strokeWidth="1.5" />
    <text x="711" y="86" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[12px] font-extrabold">
      Tấn công DDoS (tr. 30)
    </text>
    <text x="711" y="106" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10px] font-mono">
      &quot;Tấn công www.store.com&quot;
    </text>
    <text x="711" y="124" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">
      Làm ngập lụt mạng nạn nhân
    </text>
    <text x="711" y="138" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">
      bằng lượng dữ liệu cực lớn
    </text>

    <rect x="596" y="174" width="230" height="88" rx="12" className="fill-white stroke-amber-400 dark:fill-slate-800 dark:stroke-amber-500/80" strokeWidth="1.5" />
    <text x="711" y="198" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[12px] font-extrabold">
      Gửi Spam (tr. 31)
    </text>
    <text x="711" y="218" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10px] font-mono">
      &quot;Tiêu đề: Viagra!...&quot;
    </text>
    <text x="711" y="236" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">
      Khó bị chặn vì có hàng nghìn
    </text>
    <text x="711" y="250" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">
      nguồn gửi / IP khác nhau
    </text>
  </svg>
);

const DefenseLayersDiagram: React.FC = () => (
  <svg viewBox="0 0 860 350" className="w-full h-auto" role="img" aria-label="4 trụ cột phòng chống mã độc và tuyến 5 lớp kỹ thuật bảo vệ">
    <ArrowDefs prefix="b3d" />
    <rect
      x="12"
      y="10"
      width="836"
      height="330"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.4"
    />
    <text
      x="430"
      y="34"
      textAnchor="middle"
      className="fill-slate-500 dark:fill-slate-400 text-[11px] font-bold tracking-widest"
    >
      4 TRỤ CỘT PHÒNG CHỐNG MÃ ĐỘC (SLIDE TR. 33–47)
    </text>

    {/* Top 4 pillars */}
    {[
      { x: 30, title: '1. Chính sách', sub1: 'Quét USB trước khi dùng', sub2: 'Lưu & quét file email', tr: 'tr. 34', cls: 'fill-sky-50 stroke-sky-400 dark:fill-sky-950/35 dark:stroke-sky-600/80' },
      { x: 232, title: '2. Nhận thức & VNCERT', sub1: 'Cảnh giác thư giả mạo', sub2: 'Tắt AutoPlay • Tránh F12', tr: 'tr. 35–39', cls: 'fill-amber-50 stroke-amber-400 dark:fill-amber-950/35 dark:stroke-amber-600/80' },
      { x: 434, title: '3. Loại bỏ điểm yếu', sub1: 'Quản lý bản vá (chính)', sub2: 'Cấp quyền tối thiểu', tr: 'tr. 40', cls: 'fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/35 dark:stroke-emerald-600/80' },
      { x: 636, title: '4. Loại bỏ nguy cơ', sub1: 'Triển khai 5 lớp kỹ thuật', sub2: 'từ biên tới ứng dụng', tr: 'tr. 41–47', cls: 'fill-rose-50 stroke-rose-400 dark:fill-rose-950/35 dark:stroke-rose-600/80' },
    ].map((p) => (
      <g key={p.title}>
        <rect x={p.x} y="48" width="194" height="84" rx="12" className={p.cls} strokeWidth="1.4" />
        <text x={p.x + 97} y="72" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11.5px] font-extrabold">
          {p.title}
        </text>
        <text x={p.x + 97} y="92" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10px]">
          {p.sub1}
        </text>
        <text x={p.x + 97} y="107" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10px]">
          {p.sub2}
        </text>
        <text x={p.x + 97} y="123" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px] font-mono">
          {p.tr}
        </text>
      </g>
    ))}

    {/* Arrow from Pillar 4 down to Technical Layers */}
    <path d="M 733 132 L 733 158 L 430 158 L 430 176" fill="none" stroke="#f43f5e" strokeWidth="1.8" markerEnd="url(#b3d-arrow-rose)" />

    {/* Bottom band: 5 technical layers */}
    <rect x="28" y="180" width="804" height="142" rx="14" className="fill-white/85 stroke-rose-300/80 dark:fill-slate-800/50 dark:stroke-rose-700/60" strokeWidth="1.4" />
    <text x="430" y="202" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[10.8px] font-bold tracking-widest">
      TUYẾN 5 LỚP KỸ THUẬT LOẠI BỎ NGUY CƠ (TỪ INTERNET → ỨNG DỤNG)
    </text>

    {[
      { x: 44, t1: '1. Router', t2: 'Đứng trước FW', t3: 'Lọc đầu vào/ra', t4: 'tr. 46', c: 'fill-slate-50 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-500' },
      { x: 202, t1: '2. Firewall', t2: 'Chặn IP độc hại', t3: 'Host FW chặn lan', t4: 'tr. 45', c: 'fill-sky-50 stroke-sky-400 dark:fill-sky-950/35 dark:stroke-sky-600/80' },
      { x: 360, t1: '3. Hệ thống IPS', t2: 'Chữ ký + Mạng', t3: 'Bảo vệ DNS / Worm', t4: 'tr. 44', c: 'fill-amber-50 stroke-amber-400 dark:fill-amber-950/35 dark:stroke-amber-600/80' },
      { x: 518, t1: '4. AV & Công cụ', t2: 'Quét thời gian thực', t3: 'Trị Spyware/Rootkit', t4: 'tr. 42–43', c: 'fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/35 dark:stroke-emerald-600/80' },
      { x: 676, t1: '5. Cấu hình App', t2: 'Chặn đính kèm', t3: 'Spam, Cookie, Pop-up', t4: 'tr. 47', c: 'fill-purple-50 stroke-purple-400 dark:fill-purple-950/35 dark:stroke-purple-600/80' },
    ].map((l, idx) => (
      <g key={l.t1}>
        <rect x={l.x} y="218" width="136" height="86" rx="10" className={l.c} strokeWidth="1.4" />
        <text x={l.x + 68} y="240" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-extrabold">
          {l.t1}
        </text>
        <text x={l.x + 68} y="260" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.8px]">
          {l.t2}
        </text>
        <text x={l.x + 68} y="275" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.8px]">
          {l.t3}
        </text>
        <text x={l.x + 68} y="294" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.2px] font-mono">
          {l.t4}
        </text>
        {idx < 4 && (
          <line x1={l.x + 136} y1="261" x2={l.x + 156} y2="261" stroke="#f43f5e" strokeWidth="1.6" markerEnd="url(#b3d-arrow-rose)" />
        )}
      </g>
    ))}
  </svg>
);

const IncidentLifecycleDiagram: React.FC = () => (
  <svg viewBox="0 0 860 310" className="w-full h-auto" role="img" aria-label="Vòng đời ứng phó sự cố phần mềm mã độc 4 pha khép kín">
    <ArrowDefs prefix="b3i" />
    <rect
      x="12"
      y="10"
      width="836"
      height="290"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.4"
    />
    <text
      x="430"
      y="34"
      textAnchor="middle"
      className="fill-slate-500 dark:fill-slate-400 text-[11px] font-bold tracking-widest"
    >
      VÒNG ĐỜI ỨNG PHÓ SỰ CỐ PHẦN MỀM MÃ ĐỘC — 4 PHA KHÉP KÍN (SLIDE TR. 58–68)
    </text>

    {/* Phase 1 */}
    <rect x="28" y="60" width="166" height="164" rx="12" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/35 dark:stroke-amber-600/80" strokeWidth="1.6" />
    <text x="111" y="84" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[12px] font-extrabold">
      1. Chuẩn bị
    </text>
    <text x="111" y="99" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px] font-mono">
      tr. 59–60
    </text>
    <text x="111" y="124" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.8px]">• Chính sách &amp; vai trò</text>
    <text x="111" y="142" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.8px]">• Đào tạo định kỳ</text>
    <text x="111" y="160" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.8px]">• Nhóm điều phối</text>
    <text x="111" y="178" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.8px]">• Điểm liên lạc xác minh</text>
    <text x="111" y="196" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.8px]">• Sẵn sàng công cụ</text>

    <line x1="194" y1="142" x2="216" y2="142" stroke="#0ea5e9" strokeWidth="1.8" markerEnd="url(#b3i-arrow-sky)" />

    {/* Phase 2 */}
    <rect x="218" y="60" width="176" height="164" rx="12" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/35 dark:stroke-sky-500/80" strokeWidth="1.6" />
    <text x="306" y="84" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[12px] font-extrabold">
      2. Phát hiện &amp; Phân tích
    </text>
    <text x="306" y="99" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px] font-mono">
      tr. 61–63
    </text>
    <text x="306" y="126" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.8px]">• 9 dấu hiệu bất thường</text>
    <text x="306" y="144" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.8px]">(AV bị tắt, email trả về,</text>
    <text x="306" y="158" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.8px]">lưu lượng lệch chuẩn…)</text>
    <text x="306" y="182" textAnchor="middle" className="fill-sky-800 dark:fill-sky-300 text-[9.8px] font-semibold">Tương quan 3 nguồn:</text>
    <text x="306" y="198" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.8px]">User • IT • AV/IDS/IPS</text>

    <line x1="394" y1="142" x2="416" y2="142" stroke="#f43f5e" strokeWidth="1.8" markerEnd="url(#b3i-arrow-rose)" />

    {/* Phase 3 (larger box with 3 sub-steps) */}
    <rect x="418" y="60" width="222" height="164" rx="12" className="fill-rose-50 stroke-rose-400 dark:fill-rose-950/35 dark:stroke-rose-500/80" strokeWidth="1.6" />
    <text x="529" y="82" textAnchor="middle" className="fill-rose-800 dark:fill-rose-200 text-[11.5px] font-extrabold">
      3. Ngăn chặn • Loại bỏ • Khôi phục
    </text>
    <text x="529" y="96" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px] font-mono">
      tr. 64–67
    </text>

    <rect x="430" y="106" width="198" height="32" rx="7" className="fill-white stroke-rose-300 dark:fill-slate-800 dark:stroke-rose-700" strokeWidth="1.1" />
    <text x="529" y="126" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.7px] font-semibold">
      3A. Ngăn chặn: cô lập, tắt dịch vụ/mạng
    </text>

    <rect x="430" y="144" width="198" height="32" rx="7" className="fill-white stroke-rose-300 dark:fill-slate-800 dark:stroke-rose-700" strokeWidth="1.1" />
    <text x="529" y="164" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.7px] font-semibold">
      3B. Loại bỏ: xóa sạch, cài lại HĐH
    </text>

    <rect x="430" y="182" width="198" height="32" rx="7" className="fill-white stroke-rose-300 dark:fill-slate-800 dark:stroke-rose-700" strokeWidth="1.1" />
    <text x="529" y="202" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.7px] font-semibold">
      3C. Khôi phục: dữ liệu &amp; gỡ chặn tạm
    </text>

    <line x1="640" y1="142" x2="662" y2="142" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b3i-arrow-emerald)" />

    {/* Phase 4 */}
    <rect x="664" y="60" width="168" height="164" rx="12" className="fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/35 dark:stroke-emerald-600/80" strokeWidth="1.6" />
    <text x="748" y="84" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 text-[11.5px] font-extrabold">
      4. Sau sự cố
    </text>
    <text x="748" y="99" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px] font-mono">
      tr. 68
    </text>
    <text x="748" y="126" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.8px]">• Rút bài học kinh nghiệm</text>
    <text x="748" y="146" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.8px]">• Sửa chính sách bảo mật</text>
    <text x="748" y="166" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.8px]">• Sửa cấu hình phần mềm</text>
    <text x="748" y="186" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.8px]">• Nâng cấp phát hiện &amp;</text>
    <text x="748" y="200" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.8px]">triển khai phòng chống</text>

    {/* Feedback loop Phase 4 -> Phase 1 */}
    <path
      d="M 748 224 L 748 254 Q 748 266 736 266 L 123 266 Q 111 266 111 254 L 111 227"
      fill="none"
      stroke="#f59e0b"
      strokeWidth="2.2"
      markerEnd="url(#b3i-arrow-amber)"
    />
    <rect x="255" y="253" width="350" height="24" rx="12" className="fill-amber-100 stroke-amber-400 dark:fill-amber-950 dark:stroke-amber-600" strokeWidth="1.2" />
    <text x="430" y="269" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[10px] font-bold">
      Cải tiến liên tục: cập nhật chính sách, cấu hình &amp; quy trình chuẩn bị
    </text>
  </svg>
);

export const SlideDiagram: React.FC<SlideDiagramProps> = ({ diagramId, caption }) => {
  const renderDiagram = () => {
    switch (diagramId) {
      case 'b1-is-model':
        return <IsModelDiagram />;
      case 'b1-risk-chain':
        return <RiskChainDiagram />;
      case 'b1-availability-timeline':
        return <AvailabilityTimelineDiagram />;
      case 'b1-components-pdca':
        return <ComponentsPdcaDiagram />;
      case 'b1-seven-domains':
        return <SevenDomainsDiagram />;
      case 'b1-security-triangle':
        return <SecurityTriangleDiagram />;
      case 'b1-defense-models':
        return <DefenseModelsDiagram />;
      case 'b1-dcs-scada':
        return <DcsScadaDiagram />;
      case 'b2-hacker-matrix':
        return <HackerMatrixDiagram />;
      case 'b2-attack-tools':
        return <AttackToolsDiagram />;
      case 'b2-ip-spoofing':
        return <IpSpoofingDiagram />;
      case 'b2-phishing-pharming':
        return <PhishingPharmingDiagram />;
      case 'b2-anonymity-paths':
        return <AnonymityPathsDiagram />;
      case 'b2-attack-lifecycle':
        return <AttackLifecycleDiagram />;
      case 'b3-malware-taxonomy':
        return <MalwareTaxonomyDiagram />;
      case 'b3-virus-lifecycle':
        return <VirusLifecycleDiagram />;
      case 'b3-botnet-attacks':
        return <BotnetAttacksDiagram />;
      case 'b3-defense-layers':
        return <DefenseLayersDiagram />;
      case 'b3-incident-lifecycle':
        return <IncidentLifecycleDiagram />;
      default:
        return null;
    }
  };

  const content = renderDiagram();
  if (!content) return null;

  return (
    <figure className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/85 dark:bg-slate-950/75 p-3 sm:p-4 space-y-2 shadow-sm">
      <div className="overflow-x-auto">{content}</div>
      {caption && (
        <figcaption className="text-center text-[11px] sm:text-xs font-medium text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-200/60 dark:border-white/10">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
