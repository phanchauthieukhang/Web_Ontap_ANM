import React, { useState } from 'react';
import { tokenizeMathText } from './MathText';

function renderSvgMath(text: string): React.ReactNode {
  const tokens = tokenizeMathText(text);
  if (tokens.length === 1 && tokens[0].type === 'text') return text;

  const nodes: React.ReactNode[] = [];
  let offset = 0;

  tokens.forEach((tok, idx) => {
    if (tok.type === 'text') {
      const dy = offset !== 0 ? -offset : undefined;
      offset = 0;
      nodes.push(
        <tspan key={idx} dy={dy}>
          {tok.value}
        </tspan>
      );
      return;
    }

    const baseDy = offset !== 0 ? -offset : undefined;
    offset = 0;
    nodes.push(
      <tspan key={`${idx}-b`} dy={baseDy} fontFamily="Georgia, Cambria, serif" fontStyle="italic">
        {tok.base}
      </tspan>
    );

    if (tok.sub && tok.sup) {
      nodes.push(
        <tspan key={`${idx}-sub`} fontSize="66%" fontStyle="normal" dy={3.0}>
          {tok.sub}
        </tspan>
      );
      const dxBack = tok.sub.length === 1 ? -3.8 : 0.4;
      nodes.push(
        <tspan key={`${idx}-sup`} fontSize="66%" fontStyle="normal" dx={dxBack} dy={-6.8}>
          {tok.sup}
        </tspan>
      );
      offset = -3.8;
    } else if (tok.sub) {
      nodes.push(
        <tspan key={`${idx}-sub`} fontSize="66%" fontStyle="normal" dy={2.8}>
          {tok.sub}
        </tspan>
      );
      offset = 2.8;
    } else if (tok.sup) {
      nodes.push(
        <tspan key={`${idx}-sup`} fontSize="66%" fontStyle="normal" dy={-3.6}>
          {tok.sup}
        </tspan>
      );
      offset = -3.6;
    }
  });

  return nodes;
}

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

const SeLifecycleDiagram: React.FC = () => (
  <svg
    viewBox="0 0 860 340"
    className="w-full h-auto"
    role="img"
    aria-label="Tiến trình tấn công Social Engineering gồm 3 pha lớn, 4 bước liên hoàn và 6 hậu quả lên tổ chức"
  >
    <ArrowDefs prefix="b4a" />
    <rect
      x="14"
      y="12"
      width="832"
      height="316"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.5"
    />
    <text x="430" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold tracking-wide">
      TIẾN TRÌNH TẤN CÔNG SOCIAL ENGINEERING &amp; HẬU QUẢ LÊN TỔ CHỨC (TR. 10–11)
    </text>

    {/* Top 3 major phases */}
    <rect x="34" y="48" width="386" height="30" rx="8" className="fill-sky-100 stroke-sky-400 dark:fill-sky-950/60 dark:stroke-sky-500/70" strokeWidth="1.4" />
    <text x="227" y="67" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[11px] font-bold">
      PHA 1: NGHIÊN CỨU &amp; CHUẨN BỊ
    </text>

    <rect x="436" y="48" width="186" height="30" rx="8" className="fill-amber-100 stroke-amber-400 dark:fill-amber-950/60 dark:stroke-amber-500/70" strokeWidth="1.4" />
    <text x="529" y="67" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[11px] font-bold">
      PHA 2: PHÁT TRIỂN
    </text>

    <rect x="638" y="48" width="188" height="30" rx="8" className="fill-rose-100 stroke-rose-400 dark:fill-rose-950/60 dark:stroke-rose-500/70" strokeWidth="1.4" />
    <text x="732" y="67" textAnchor="middle" className="fill-rose-900 dark:fill-rose-200 text-[11px] font-bold">
      PHA 3: KHAI THÁC
    </text>

    {/* 4 steps */}
    <rect x="34" y="92" width="184" height="92" rx="12" className="fill-white stroke-sky-400 dark:fill-slate-800 dark:stroke-sky-500" strokeWidth="1.6" />
    <circle cx="54" cy="112" r="11" fill="#0ea5e9" />
    <text x="54" y="116" textAnchor="middle" className="fill-white text-[10px] font-bold">1</text>
    <text x="134" y="116" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10.5px] font-bold">Nghiên cứu công ty</text>
    <text x="126" y="138" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">Dumpster diving, website,</text>
    <text x="126" y="153" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">danh sách nhân sự,</text>
    <text x="126" y="168" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">lịch trình làm việc</text>

    <line x1="219" y1="138" x2="234" y2="138" stroke="#0ea5e9" strokeWidth="2" markerEnd="url(#b4a-arrow-sky)" />

    <rect x="236" y="92" width="184" height="92" rx="12" className="fill-white stroke-sky-400 dark:fill-slate-800 dark:stroke-sky-500" strokeWidth="1.6" />
    <circle cx="256" cy="112" r="11" fill="#0ea5e9" />
    <text x="256" y="116" textAnchor="middle" className="fill-white text-[10px] font-bold">2</text>
    <text x="336" y="116" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10.5px] font-bold">Lựa chọn nạn nhân</text>
    <text x="328" y="138" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">Khoanh vùng cá nhân</text>
    <text x="328" y="153" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">dễ thao túng — ưu tiên</text>
    <text x="328" y="168" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9.5px] font-semibold">nhân viên bất mãn</text>

    <line x1="421" y1="138" x2="434" y2="138" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#b4a-arrow-amber)" />

    <rect x="436" y="92" width="186" height="92" rx="12" className="fill-white stroke-amber-400 dark:fill-slate-800 dark:stroke-amber-500" strokeWidth="1.6" />
    <circle cx="456" cy="112" r="11" fill="#f59e0b" />
    <text x="456" y="116" textAnchor="middle" className="fill-white text-[10px] font-bold">3</text>
    <text x="537" y="116" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10.5px] font-bold">Phát triển quan hệ</text>
    <text x="529" y="138" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">Chủ động tiếp cận,</text>
    <text x="529" y="153" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">tạo thiện cảm và</text>
    <text x="529" y="168" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[9.5px] font-semibold">xây dựng lòng tin</text>

    <line x1="623" y1="138" x2="636" y2="138" stroke="#f43f5e" strokeWidth="2" markerEnd="url(#b4a-arrow-rose)" />

    <rect x="638" y="92" width="188" height="92" rx="12" className="fill-white stroke-rose-400 dark:fill-slate-800 dark:stroke-rose-500" strokeWidth="1.6" />
    <circle cx="658" cy="112" r="11" fill="#f43f5e" />
    <text x="658" y="116" textAnchor="middle" className="fill-white text-[10px] font-bold">4</text>
    <text x="740" y="116" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10.5px] font-bold">Khai thác quan hệ</text>
    <text x="732" y="138" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">Rút tài khoản nhạy cảm,</text>
    <text x="732" y="153" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">thông tin tài chính &amp;</text>
    <text x="732" y="168" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9.5px] font-semibold">kiến trúc công nghệ</text>

    {/* Arrow down to impacts */}
    <line x1="732" y1="184" x2="732" y2="208" stroke="#f43f5e" strokeWidth="2" markerEnd="url(#b4a-arrow-rose)" />

    {/* 6 Impacts frame */}
    <rect x="34" y="212" width="792" height="100" rx="12" className="fill-rose-50/80 stroke-rose-300 dark:fill-rose-950/30 dark:stroke-rose-500/60" strokeWidth="1.5" />
    <text x="430" y="232" textAnchor="middle" className="fill-rose-800 dark:fill-rose-200 text-[10.5px] font-bold">
      6 HẬU QUẢ LÊN TỔ CHỨC KHI TẤN CÔNG THÀNH CÔNG (TR. 11)
    </text>

    {/* Core impact */}
    <rect x="50" y="244" width="142" height="44" rx="9" className="fill-rose-600 stroke-rose-700 dark:fill-rose-700 dark:stroke-rose-500" strokeWidth="1.4" />
    <text x="121" y="263" textAnchor="middle" className="fill-white text-[9.5px] font-bold">TÂM ĐIỂM</text>
    <text x="121" y="278" textAnchor="middle" className="fill-rose-50 text-[10px] font-semibold">Mất sự riêng tư</text>

    {/* 5 surrounding impacts */}
    <rect x="204" y="244" width="114" height="44" rx="8" className="fill-white stroke-rose-300 dark:fill-slate-800 dark:stroke-rose-500/60" strokeWidth="1.2" />
    <text x="261" y="263" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.8px] font-semibold">Mất mát</text>
    <text x="261" y="278" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.8px] font-semibold">kinh tế</text>

    <rect x="328" y="244" width="114" height="44" rx="8" className="fill-white stroke-rose-300 dark:fill-slate-800 dark:stroke-rose-500/60" strokeWidth="1.2" />
    <text x="385" y="263" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.8px] font-semibold">Tổn hại</text>
    <text x="385" y="278" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.8px] font-semibold">uy tín</text>

    <rect x="452" y="244" width="114" height="44" rx="8" className="fill-white stroke-rose-300 dark:fill-slate-800 dark:stroke-rose-500/60" strokeWidth="1.2" />
    <text x="509" y="263" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.8px] font-semibold">Kiện tụng &amp;</text>
    <text x="509" y="278" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.8px] font-semibold">thủ tục pháp lý</text>

    <rect x="576" y="244" width="114" height="44" rx="8" className="fill-white stroke-rose-300 dark:fill-slate-800 dark:stroke-rose-500/60" strokeWidth="1.2" />
    <text x="633" y="263" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.8px] font-semibold">Đóng cửa tạm</text>
    <text x="633" y="278" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.8px] font-semibold">hoặc vĩnh viễn</text>

    <rect x="700" y="244" width="110" height="44" rx="8" className="fill-white stroke-rose-300 dark:fill-slate-800 dark:stroke-rose-500/60" strokeWidth="1.2" />
    <text x="755" y="263" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.8px] font-semibold">Nguy cơ</text>
    <text x="755" y="278" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.8px] font-semibold">khủng bố*</text>

    <text x="430" y="303" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[9px] italic">
      *Slide ghi &quot;chính sách khủng bố&quot; — gốc CEH là Terrorism (dữ liệu/hạ tầng bị lợi dụng để phá hoại).
    </text>
  </svg>
);

const SeTechniquesDiagram: React.FC = () => (
  <svg
    viewBox="0 0 860 390"
    className="w-full h-auto"
    role="img"
    aria-label="Phân loại hai nhánh kỹ thuật Social Engineering: Human-based và Computer-based"
  >
    <ArrowDefs prefix="b4b" />
    <rect
      x="14"
      y="12"
      width="832"
      height="366"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.5"
    />

    {/* Root node */}
    <rect x="275" y="26" width="310" height="38" rx="19" className="fill-slate-900 stroke-slate-700 dark:fill-sky-600 dark:stroke-sky-400" strokeWidth="1.5" />
    <text x="430" y="49" textAnchor="middle" className="fill-white text-[12px] font-bold">
      KỸ THUẬT SOCIAL ENGINEERING (TR. 17)
    </text>

    {/* Branches from root */}
    <path d="M 355 64 L 355 78 L 222 78 L 222 92" fill="none" stroke="#0ea5e9" strokeWidth="2" markerEnd="url(#b4b-arrow-sky)" />
    <path d="M 505 64 L 505 78 L 638 78 L 638 92" fill="none" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#b4b-arrow-amber)" />

    {/* Left column: Human-based */}
    <rect x="30" y="96" width="388" height="266" rx="14" className="fill-sky-50/80 stroke-sky-400 dark:fill-sky-950/30 dark:stroke-sky-500/70" strokeWidth="1.6" />
    <text x="224" y="118" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[12px] font-bold">
      HUMAN-BASED (DỰA TRÊN CON NGƯỜI)
    </text>
    <text x="224" y="133" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9.5px] font-medium">
      Khai thác sự tin tưởng • sợ hãi • lòng muốn giúp đỡ
    </text>

    <rect x="46" y="144" width="356" height="46" rx="9" className="fill-white stroke-sky-300 dark:fill-slate-800 dark:stroke-sky-500/60" strokeWidth="1.2" />
    <text x="60" y="162" className="fill-slate-900 dark:fill-white text-[10.5px] font-bold">1. Mạo danh vai trò (Impersonation, tr. 18–22, 25)</text>
    <text x="60" y="179" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">User hợp pháp • VIP • HTKT • Đối tác (HVAC) • Bên ủy quyền thứ 3</text>

    <rect x="46" y="198" width="356" height="46" rx="9" className="fill-white stroke-sky-300 dark:fill-slate-800 dark:stroke-sky-500/60" strokeWidth="1.2" />
    <text x="60" y="216" className="fill-slate-900 dark:fill-white text-[10.5px] font-bold">2. Thu thập thụ động (tr. 23–25)</text>
    <text x="60" y="233" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">Eavesdropping* • Shoulder Surfing • Dumpster Diving • In Person</text>

    <rect x="46" y="252" width="356" height="48" rx="9" className="fill-white stroke-sky-300 dark:fill-slate-800 dark:stroke-sky-500/60" strokeWidth="1.2" />
    <text x="60" y="270" className="fill-slate-900 dark:fill-white text-[10.5px] font-bold">3. Xâm nhập vật lý qua cửa kiểm soát (tr. 25–26)</text>
    <text x="60" y="287" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">Tailgating (bám đuôi, không đồng thuận) vs Piggybacking (giữ cửa giúp)</text>

    <rect x="46" y="308" width="356" height="42" rx="9" className="fill-rose-50 stroke-rose-300 dark:fill-rose-950/40 dark:stroke-rose-500/60" strokeWidth="1.2" />
    <text x="60" y="326" className="fill-rose-900 dark:fill-rose-200 text-[10.5px] font-bold">4. Reverse Social Engineering (tr. 26)</text>
    <text x="60" y="341" className="fill-rose-800 dark:fill-rose-300 text-[9.5px]">Phá hoại → Tiếp thị → Hỗ trợ (nạn nhân tự tìm đến giao tin)</text>

    {/* Right column: Computer-based */}
    <rect x="442" y="96" width="388" height="266" rx="14" className="fill-amber-50/80 stroke-amber-400 dark:fill-amber-950/30 dark:stroke-amber-500/70" strokeWidth="1.6" />
    <text x="636" y="118" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[12px] font-bold">
      COMPUTER-BASED (MÁY TÍNH &amp; DI ĐỘNG)
    </text>
    <text x="636" y="133" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[9.5px] font-medium">
      Thực hiện trên quy mô rộng qua web, email, chat &amp; SMS
    </text>

    <rect x="458" y="146" width="356" height="60" rx="9" className="fill-white stroke-amber-300 dark:fill-slate-800 dark:stroke-amber-500/60" strokeWidth="1.2" />
    <text x="472" y="166" className="fill-slate-900 dark:fill-white text-[10.5px] font-bold">1. Web &amp; Giả mạo tài khoản (tr. 29–32)</text>
    <text x="472" y="183" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">Pop-up Windows / Scareware (giả trúng thưởng, cảnh báo virus)</text>
    <text x="472" y="198" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">Phishing: email giả ngân hàng (Citibank, HSBC, Barclays...)</text>

    <rect x="458" y="216" width="356" height="60" rx="9" className="fill-white stroke-amber-300 dark:fill-slate-800 dark:stroke-amber-500/60" strokeWidth="1.2" />
    <text x="472" y="236" className="fill-slate-900 dark:fill-white text-[10.5px] font-bold">2. Email nhiễu &amp; Dây chuyền (tr. 29)</text>
    <text x="472" y="253" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">Hoax Letters (cảnh báo virus giả) • Spam Email (gửi hàng loạt)</text>
    <text x="472" y="268" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">Chain Letters (hứa quà miễn phí ép chuyển tiếp nhiều người)</text>

    <rect x="458" y="286" width="356" height="64" rx="9" className="fill-white stroke-amber-300 dark:fill-slate-800 dark:stroke-amber-500/60" strokeWidth="1.2" />
    <text x="472" y="306" className="fill-slate-900 dark:fill-white text-[10.5px] font-bold">3. Chat &amp; Di động (tr. 29, 33–34)</text>
    <text x="472" y="323" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">Instant Chat Messenger (moi tên tuổi, ngày sinh)</text>
    <text x="472" y="338" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">SMS/Smishing + Vishing (tr. 33) • Fake SMS Spying Tool (Trojan, tr. 34)</text>
  </svg>
);

const InsiderDefenseDiagram: React.FC = () => (
  <svg
    viewBox="0 0 860 340"
    className="w-full h-auto"
    role="img"
    aria-label="Mối đe dọa nội bộ với thống kê 60% phía sau tường lửa đối ứng với 6 lớp ngăn chặn nội bộ"
  >
    <ArrowDefs prefix="b4c" />
    <rect
      x="14"
      y="12"
      width="832"
      height="316"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.5"
    />
    <text x="430" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold tracking-wide">
      MỐI ĐE DỌA NỘI BỘ (INSIDER THREAT) &amp; 6 LỚP NGĂN CHẶN (TR. 35–37)
    </text>

    {/* Left: Insider threats */}
    <rect x="30" y="50" width="352" height="222" rx="14" className="fill-rose-50/85 stroke-rose-400 dark:fill-rose-950/35 dark:stroke-rose-500/70" strokeWidth="1.6" />
    <rect x="52" y="64" width="308" height="32" rx="16" className="fill-rose-600 dark:fill-rose-700" />
    <text x="206" y="84" textAnchor="middle" className="fill-white text-[11px] font-bold">
      60% TẤN CÔNG XẢY RA PHÍA SAU TƯỜNG LỬA
    </text>

    <rect x="46" y="108" width="320" height="72" rx="10" className="fill-white stroke-rose-300 dark:fill-slate-800 dark:stroke-rose-500/60" strokeWidth="1.3" />
    <text x="62" y="128" className="fill-rose-800 dark:fill-rose-200 text-[11px] font-bold">1. Gián điệp (Spying, tr. 35)</text>
    <text x="62" y="146" className="fill-slate-600 dark:fill-slate-300 text-[9.6px]">Đối thủ cài người vượt qua vòng phỏng vấn để</text>
    <text x="62" y="162" className="fill-slate-600 dark:fill-slate-300 text-[9.6px]">trở thành nhân sự hợp pháp đánh cắp bí mật.</text>

    <rect x="46" y="190" width="320" height="70" rx="10" className="fill-white stroke-rose-300 dark:fill-slate-800 dark:stroke-rose-500/60" strokeWidth="1.3" />
    <text x="62" y="210" className="fill-rose-800 dark:fill-rose-200 text-[11px] font-bold">2. Trả thù / Nhân viên bất mãn (Revenge, tr. 35–36)</text>
    <text x="62" y="228" className="fill-slate-600 dark:fill-slate-300 text-[9.6px]">Khó đối phó căng thẳng, thất vọng công việc →</text>
    <text x="62" y="244" className="fill-rose-700 dark:fill-rose-300 text-[9.6px] font-semibold">tuồn bí mật ra ngoài bằng Steganography.</text>

    {/* Middle arrow */}
    <line x1="384" y1="162" x2="424" y2="162" stroke="#10b981" strokeWidth="2.4" markerEnd="url(#b4c-arrow-emerald)" />
    <text x="404" y="148" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[8.8px] font-bold">CHẶN</text>

    {/* Right: 6 Defenses grid */}
    <rect x="428" y="50" width="402" height="222" rx="14" className="fill-emerald-50/80 stroke-emerald-400 dark:fill-emerald-950/30 dark:stroke-emerald-500/70" strokeWidth="1.6" />
    <text x="629" y="74" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[11.5px] font-bold">
      6 LỚP NGĂN CHẶN MỐI ĐE DỌA NỘI BỘ (TR. 37)
    </text>

    <rect x="444" y="88" width="180" height="52" rx="9" className="fill-white stroke-emerald-300 dark:fill-slate-800 dark:stroke-emerald-500/60" strokeWidth="1.2" />
    <text x="534" y="110" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">Tách biệt &amp;</text>
    <text x="534" y="125" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">Luân phiên nhiệm vụ</text>

    <rect x="634" y="88" width="180" height="52" rx="9" className="fill-white stroke-emerald-300 dark:fill-slate-800 dark:stroke-emerald-500/60" strokeWidth="1.2" />
    <text x="724" y="110" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">Tối thiểu đặc quyền</text>
    <text x="724" y="125" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9px]">(Least Privilege)</text>

    <rect x="444" y="148" width="180" height="52" rx="9" className="fill-white stroke-emerald-300 dark:fill-slate-800 dark:stroke-emerald-500/60" strokeWidth="1.2" />
    <text x="534" y="170" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">Kiểm soát truy cập</text>
    <text x="534" y="185" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9px]">(Access Control)</text>

    <rect x="634" y="148" width="180" height="52" rx="9" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/40 dark:stroke-amber-500/70" strokeWidth="1.3" />
    <text x="724" y="170" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[10px] font-bold">Ghi nhật ký &amp; Kiểm toán*</text>
    <text x="724" y="185" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[9px]">(Logging &amp; Auditing)</text>

    <rect x="444" y="208" width="180" height="52" rx="9" className="fill-white stroke-emerald-300 dark:fill-slate-800 dark:stroke-emerald-500/60" strokeWidth="1.2" />
    <text x="534" y="230" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">Pháp lý &amp; Chính sách</text>
    <text x="534" y="245" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9px]">(Legal, Policies)</text>

    <rect x="634" y="208" width="180" height="52" rx="9" className="fill-white stroke-emerald-300 dark:fill-slate-800 dark:stroke-emerald-500/60" strokeWidth="1.2" />
    <text x="724" y="230" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">Lưu trữ dữ liệu</text>
    <text x="724" y="245" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">quan trọng</text>

    {/* Bottom takeaway */}
    <rect x="30" y="284" width="800" height="32" rx="8" className="fill-amber-100/90 stroke-amber-400 dark:fill-amber-950/50 dark:stroke-amber-500/70" strokeWidth="1.3" />
    <text x="430" y="304" textAnchor="middle" className="fill-amber-950 dark:fill-amber-200 text-[10px] font-bold">
      Không có giải pháp đơn lẻ nào chống được Insider — *Slide dịch nhầm &quot;Logging&quot; thành &quot;Đăng nhập&quot; (bản chất: Ghi nhật ký).
    </text>
  </svg>
);

const IdentityTheftDiagram: React.FC = () => (
  <svg
    viewBox="0 0 860 320"
    className="w-full h-auto"
    role="img"
    aria-label="Quy trình 3 bước ăn cắp danh tính Steven Charles và 5 số liệu thống kê"
  >
    <ArrowDefs prefix="b4d" />
    <rect
      x="14"
      y="12"
      width="832"
      height="296"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.5"
    />
    <text x="430" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold tracking-wide">
      QUY TRÌNH 3 BƯỚC ĂN CẮP DANH TÍNH — CASE STUDY STEVEN CHARLES (TR. 49–56)
    </text>

    {/* Step 1 */}
    <rect x="34" y="52" width="246" height="128" rx="12" className="fill-white stroke-sky-400 dark:fill-slate-800 dark:stroke-sky-500" strokeWidth="1.6" />
    <rect x="34" y="52" width="246" height="28" rx="12" className="fill-sky-600" />
    <rect x="34" y="68" width="246" height="12" className="fill-sky-600" />
    <text x="157" y="70" textAnchor="middle" className="fill-white text-[10.5px] font-bold">BƯỚC 1: TRỘM HÓA ĐƠN PHỤ (TR. 52)</text>
    <text x="157" y="102" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-semibold">Lấy hóa đơn điện, nước, điện thoại</text>
    <text x="157" y="121" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">• Dumpster Diving (bới rác)</text>
    <text x="157" y="137" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">• Stolen Mail* (trộm thư tín giấy)</text>
    <text x="157" y="153" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">• Hoặc ăn trộm trực tiếp tại chỗ</text>

    <line x1="282" y1="116" x2="305" y2="116" stroke="#f59e0b" strokeWidth="2.2" markerEnd="url(#b4d-arrow-amber)" />

    {/* Step 2 */}
    <rect x="307" y="52" width="246" height="128" rx="12" className="fill-white stroke-amber-400 dark:fill-slate-800 dark:stroke-amber-500" strokeWidth="1.6" />
    <rect x="307" y="52" width="246" height="28" rx="12" className="fill-amber-500" />
    <rect x="307" y="68" width="246" height="12" className="fill-amber-500" />
    <text x="430" y="70" textAnchor="middle" className="fill-white text-[10.5px] font-bold">BƯỚC 2: ĐỔI BẰNG LÁI THẬT (TR. 53–54)</text>
    <text x="430" y="102" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-semibold">Đến Sở GTVT (DMV) báo mất bằng</text>
    <text x="430" y="121" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">• Chìa hóa đơn làm bằng chứng</text>
    <text x="430" y="137" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">• Điền 2 đơn: cấp lại + đổi địa chỉ</text>
    <text x="430" y="153" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[9.5px] font-semibold">→ Bằng thật: tên Steven + ảnh kẻ gian</text>

    <line x1="555" y1="116" x2="578" y2="116" stroke="#f43f5e" strokeWidth="2.2" markerEnd="url(#b4d-arrow-rose)" />

    {/* Step 3 */}
    <rect x="580" y="52" width="246" height="128" rx="12" className="fill-white stroke-rose-400 dark:fill-slate-800 dark:stroke-rose-500" strokeWidth="1.6" />
    <rect x="580" y="52" width="246" height="28" rx="12" className="fill-rose-600" />
    <rect x="580" y="68" width="246" height="12" className="fill-rose-600" />
    <text x="703" y="70" textAnchor="middle" className="fill-white text-[10.5px] font-bold">BƯỚC 3: MỞ THẺ TÍN DỤNG (TR. 55–56)</text>
    <text x="703" y="102" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-semibold">Tới ngân hàng nơi Steven có TK</text>
    <text x="703" y="121" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">• Báo &quot;quên STK&quot;, tìm bằng tên/địa chỉ</text>
    <text x="703" y="137" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">• Xuất trình bằng lái khớp mặt kẻ gian</text>
    <text x="703" y="153" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9.5px] font-semibold">→ Steven thật gánh nợ $40,000</text>

    {/* Stats bar */}
    <text x="430" y="204" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10.5px] font-bold">
      5 CON SỐ THỐNG KÊ ĂN CẮP DANH TÍNH (TR. 49 — SPENDONLIFE.COM)
    </text>

    <rect x="34" y="216" width="148" height="60" rx="10" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.2" />
    <text x="108" y="242" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[16px] font-extrabold">11.1 triệu</text>
    <text x="108" y="262" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.2px]">Người trưởng thành bị hại</text>

    <rect x="195" y="216" width="148" height="60" rx="10" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.2" />
    <text x="269" y="242" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[16px] font-extrabold">$54 tỷ</text>
    <text x="269" y="262" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.2px]">Tổng tiền gian lận</text>

    <rect x="356" y="216" width="148" height="60" rx="10" className="fill-rose-50 stroke-rose-400 dark:fill-rose-950/50 dark:stroke-rose-500" strokeWidth="1.5" />
    <text x="430" y="242" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[16px] font-extrabold">75%</text>
    <text x="430" y="262" textAnchor="middle" className="fill-rose-800 dark:fill-rose-200 text-[9.2px] font-semibold">Nhắm vào thẻ tín dụng</text>

    <rect x="517" y="216" width="148" height="60" rx="10" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.2" />
    <text x="591" y="242" textAnchor="middle" className="fill-purple-600 dark:fill-purple-400 text-[16px] font-extrabold">13%</text>
    <text x="591" y="262" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.2px]">Nạn nhân tự biết bị mất</text>

    <rect x="678" y="216" width="148" height="60" rx="10" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.2" />
    <text x="752" y="242" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[16px] font-extrabold">4.8%</text>
    <text x="752" y="262" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.2px]">Tỷ lệ nạn nhân lừa đảo</text>

    <text x="430" y="294" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9px] italic">
      *Slide tr. 52 gõ nhầm &quot;Sotolen Email&quot; — bản chất là Stolen Mail (trộm thư tín giấy gửi qua hộp thư vật lý).
    </text>
  </svg>
);

const SeCountermeasuresDiagram: React.FC = () => (
  <svg
    viewBox="0 0 860 360"
    className="w-full h-auto"
    role="img"
    aria-label="Kiến trúc phòng thủ 3 tầng chống Social Engineering, Phishing và ăn cắp danh tính"
  >
    <ArrowDefs prefix="b4e" />
    <rect
      x="14"
      y="12"
      width="832"
      height="336"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.5"
    />
    <text x="430" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold tracking-wide">
      KIẾN TRÚC PHÒNG THỦ 3 TẦNG CHỐNG SOCIAL ENGINEERING &amp; IDENTITY THEFT (TR. 59–66)
    </text>

    {/* Layer 1 */}
    <rect x="30" y="48" width="800" height="82" rx="12" className="fill-sky-50/85 stroke-sky-400 dark:fill-sky-950/35 dark:stroke-sky-500/70" strokeWidth="1.5" />
    <text x="48" y="68" className="fill-sky-900 dark:fill-sky-200 text-[10.8px] font-bold">
      TẦNG 1 — CHÍNH SÁCH &amp; ĐÀO TẠO NHẬN THỨC (TR. 59–60)
    </text>
    <rect x="46" y="78" width="246" height="40" rx="8" className="fill-white stroke-sky-300 dark:fill-slate-800 dark:stroke-sky-500/60" strokeWidth="1.2" />
    <text x="169" y="102" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-semibold">Chính sách bảo mật rõ ràng</text>

    <rect x="307" y="78" width="246" height="40" rx="8" className="fill-white stroke-sky-300 dark:fill-slate-800 dark:stroke-sky-500/60" strokeWidth="1.2" />
    <text x="430" y="102" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-semibold">Đào tạo nhận thức SE định kỳ</text>

    <rect x="568" y="78" width="246" height="40" rx="8" className="fill-white stroke-sky-300 dark:fill-slate-800 dark:stroke-sky-500/60" strokeWidth="1.2" />
    <text x="691" y="102" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-semibold">Nguyên tắc hoạt động &amp; ủy quyền</text>

    <line x1="430" y1="130" x2="430" y2="144" stroke="#10b981" strokeWidth="2" markerEnd="url(#b4e-arrow-emerald)" />

    {/* Layer 2 */}
    <rect x="30" y="146" width="392" height="104" rx="12" className="fill-emerald-50/85 stroke-emerald-400 dark:fill-emerald-950/35 dark:stroke-emerald-500/70" strokeWidth="1.5" />
    <text x="48" y="166" className="fill-emerald-900 dark:fill-emerald-200 text-[10.5px] font-bold">
      TẦNG 2A — 4 TRỤ CỘT QUẢN TRỊ (TR. 61)
    </text>
    <text x="50" y="187" className="fill-slate-700 dark:fill-slate-200 text-[9.6px]">• Phân loại 4 mức: tối mật, độc quyền, nội bộ, công cộng</text>
    <text x="50" y="205" className="fill-slate-700 dark:fill-slate-200 text-[9.6px]">• Đặc quyền truy cập: ủy quyền đúng người dùng/admin</text>
    <text x="50" y="223" className="fill-slate-700 dark:fill-slate-200 text-[9.6px]">• Kiểm tra lý lịch &amp; thu hồi quyền khi đình chỉ/thôi việc</text>
    <text x="50" y="241" className="fill-amber-800 dark:fill-amber-300 text-[9.6px] font-semibold">• Ứng phó sự cố thích hợp (Proper Incident Response)*</text>

    <rect x="438" y="146" width="392" height="104" rx="12" className="fill-emerald-50/85 stroke-emerald-400 dark:fill-emerald-950/35 dark:stroke-emerald-500/70" strokeWidth="1.5" />
    <text x="456" y="166" className="fill-emerald-900 dark:fill-emerald-200 text-[10.5px] font-bold">
      TẦNG 2B — 3 LỚP KỸ THUẬT &amp; QUY TRÌNH (TR. 62)
    </text>
    <text x="458" y="188" className="fill-slate-700 dark:fill-slate-200 text-[9.6px]">• 2FA cho dịch vụ nguy cơ cao: VPN &amp; Modem Pool</text>
    <text x="458" y="208" className="fill-slate-700 dark:fill-slate-200 text-[9.6px]">• Anti-Virus / Anti-Phishing: Endpoint + Mail Gateway</text>
    <text x="458" y="228" className="fill-slate-700 dark:fill-slate-200 text-[9.6px]">• Change Management văn bản hóa &gt; tự phát (ad-hoc)</text>

    <line x1="430" y1="250" x2="430" y2="264" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#b4e-arrow-amber)" />

    {/* Layer 3 */}
    <rect x="30" y="266" width="800" height="68" rx="12" className="fill-amber-50/85 stroke-amber-400 dark:fill-amber-950/35 dark:stroke-amber-500/70" strokeWidth="1.5" />
    <text x="48" y="285" className="fill-amber-900 dark:fill-amber-200 text-[10.5px] font-bold">
      TẦNG 3 — PHÁT HIỆN EMAIL GIẢ MẠO &amp; PHÒNG CHỐNG CÁ NHÂN (TR. 63–66)
    </text>
    <rect x="46" y="294" width="246" height="30" rx="7" className="fill-white stroke-amber-300 dark:fill-slate-800 dark:stroke-amber-500/60" strokeWidth="1.2" />
    <text x="169" y="313" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.5px] font-semibold">Hover link soi URL / IP đích thật</text>

    <rect x="307" y="294" width="246" height="30" rx="7" className="fill-white stroke-amber-300 dark:fill-slate-800 dark:stroke-amber-500/60" strokeWidth="1.2" />
    <text x="430" y="313" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.5px] font-semibold">Công cụ: Netcraft &amp; PhishTank</text>

    <rect x="568" y="294" width="246" height="30" rx="7" className="fill-white stroke-amber-300 dark:fill-slate-800 dark:stroke-amber-500/60" strokeWidth="1.2" />
    <text x="691" y="313" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.5px] font-semibold">9 nguyên tắc chống Identity Theft</text>
  </svg>
);

const SePentestDiagram: React.FC = () => (
  <svg
    viewBox="0 0 860 345"
    className="w-full h-auto"
    role="img"
    aria-label="Lưu đồ thử nghiệm xâm nhập Social Engineering gồm chuẩn bị, 3 mũi kiểm thử và báo cáo tổng hợp"
  >
    <ArrowDefs prefix="b4f" />
    <rect
      x="14"
      y="12"
      width="832"
      height="321"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.5"
    />
    <text x="430" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold tracking-wide">
      LƯU ĐỒ THỬ NGHIỆM XÂM NHẬP SOCIAL ENGINEERING (TR. 68–72)
    </text>

    {/* Preparation row */}
    <rect x="34" y="50" width="236" height="72" rx="11" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/40 dark:stroke-emerald-500" strokeWidth="1.8" />
    <text x="152" y="72" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[10.5px] font-bold">1. ỦY QUYỀN &amp; PHẠM VI</text>
    <text x="152" y="90" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.4px]">Bắt buộc có ủy quyền quản lý</text>
    <text x="152" y="106" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.2px]">Rõ phòng ban, nhân sự, vật lý</text>

    <line x1="271" y1="86" x2="296" y2="86" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#b4f-arrow-emerald)" />

    <rect x="298" y="50" width="264" height="72" rx="11" className="fill-white stroke-sky-400 dark:fill-slate-800 dark:stroke-sky-500" strokeWidth="1.6" />
    <text x="430" y="72" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[10.5px] font-bold">2. THU THẬP THÔNG TIN (TR. 69)</text>
    <text x="430" y="90" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.4px]">Footprinting • Dumpster Diving</text>
    <text x="430" y="106" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9.4px] font-semibold">USENET • Đoán email • Email Extractor</text>

    <line x1="563" y1="86" x2="588" y2="86" stroke="#0ea5e9" strokeWidth="2.2" markerEnd="url(#b4f-arrow-sky)" />

    <rect x="590" y="50" width="236" height="72" rx="11" className="fill-white stroke-amber-400 dark:fill-slate-800 dark:stroke-amber-500" strokeWidth="1.6" />
    <text x="708" y="72" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[10.5px] font-bold">3. XÂY DỰNG KỊCH BẢN</text>
    <text x="708" y="90" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.4px]">Tạo bối cảnh cụ thể theo</text>
    <text x="708" y="106" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.2px]">thông tin đã xác minh hợp lệ</text>

    {/* Branch lines down to 3 channels */}
    <path d="M 708 122 L 708 138 L 157 138 L 157 154" fill="none" stroke="#f59e0b" strokeWidth="1.8" markerEnd="url(#b4f-arrow-amber)" />
    <path d="M 430 138 L 430 154" fill="none" stroke="#f59e0b" strokeWidth="1.8" markerEnd="url(#b4f-arrow-amber)" />
    <path d="M 708 138 L 708 154" fill="none" stroke="#f59e0b" strokeWidth="1.8" markerEnd="url(#b4f-arrow-amber)" />

    {/* 3 execution channels */}
    <rect x="34" y="158" width="246" height="100" rx="12" className="fill-white stroke-sky-400 dark:fill-slate-800 dark:stroke-sky-500" strokeWidth="1.6" />
    <text x="157" y="180" textAnchor="middle" className="fill-sky-800 dark:fill-sky-300 text-[11px] font-bold">EMAIL (TR. 70)</text>
    <text x="157" y="200" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.4px]">• Giả QT mạng / HTKT xin mật khẩu</text>
    <text x="157" y="217" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.4px]">• Đính kèm tệp độc giả lập</text>
    <text x="157" y="234" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.4px]">• Phishing giả ngân hàng (có phép)</text>
    <text x="157" y="250" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9.2px] font-bold">Theo dõi bằng: ReadNotify</text>

    <rect x="307" y="158" width="246" height="100" rx="12" className="fill-white stroke-amber-400 dark:fill-slate-800 dark:stroke-amber-500" strokeWidth="1.6" />
    <text x="430" y="180" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[11px] font-bold">ĐIỆN THOẠI (TR. 71)</text>
    <text x="430" y="200" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.4px]">• Giả đồng nghiệp / VIP / HTKT</text>
    <text x="430" y="217" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.4px]">• Viện dẫn lãnh đạo, hứa phần thưởng</text>
    <text x="430" y="234" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.4px]">• Đe dọa khóa tài khoản</text>
    <text x="430" y="250" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[9.2px] font-bold">Kết hợp: Reverse Social Engineering</text>

    <rect x="580" y="158" width="246" height="100" rx="12" className="fill-white stroke-rose-400 dark:fill-slate-800 dark:stroke-rose-500" strokeWidth="1.6" />
    <text x="703" y="180" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 text-[11px] font-bold">TRỰC TIẾP IN-PERSON (TR. 72)</text>
    <text x="703" y="200" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.4px]">• Kết bạn tại cafeteria moi tin</text>
    <text x="703" y="217" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.4px]">• Giả kiểm toán viên / kỹ thuật viên</text>
    <text x="703" y="234" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.4px]">• Thẻ ID giả hoặc Piggyback</text>
    <text x="703" y="250" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9.2px] font-bold">Eavesdropping &amp; Shoulder Surfing</text>

    {/* Converge to report */}
    <path d="M 157 258 L 157 273 L 430 273 L 430 280" fill="none" stroke="#64748b" strokeWidth="1.7" />
    <path d="M 703 258 L 703 273 L 430 273" fill="none" stroke="#64748b" strokeWidth="1.7" />
    <line x1="430" y1="258" x2="430" y2="280" stroke="#64748b" strokeWidth="1.7" markerEnd="url(#b4f-arrow-slate)" />

    <rect x="112" y="282" width="636" height="36" rx="10" className="fill-slate-900 stroke-slate-700 dark:fill-sky-900/80 dark:stroke-sky-400" strokeWidth="1.4" />
    <text x="430" y="304" textAnchor="middle" className="fill-white text-[10.5px] font-bold">
      Tổng hợp báo cáo bằng chứng (Document*) &amp; Đào tạo lại — luôn kiểm tra tính hợp pháp từng bước
    </text>
  </svg>
);

const NetworkSecurityModelDiagram: React.FC = () => (
  <svg viewBox="0 0 860 320" className="w-full h-auto" role="img" aria-label="Mô hình Alice Bob Trudy và 4 thuộc tính bảo mật mạng">
    <ArrowDefs prefix="b5a" />
    <rect x="14" y="14" width="832" height="292" rx="16" className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700" strokeWidth="1.5" />
    <text x="430" y="38" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12.5px] font-bold">
      Mô hình Alice – Bob – Trudy &amp; 4 thuộc tính cốt lõi (tr. 4–7)
    </text>

    {/* 4 Security Properties Top Row */}
    {[
      { x: 56, label: '1. Sự bảo mật', sub: 'Mã hóa / Giải mã', cls: 'fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-500/70', txt: 'fill-emerald-800 dark:fill-emerald-200' },
      { x: 248, label: '2. Chứng thực', sub: 'Xác nhận danh tính', cls: 'fill-sky-50 stroke-sky-400 dark:fill-sky-950/60 dark:stroke-sky-500/70', txt: 'fill-sky-800 dark:fill-sky-200' },
      { x: 440, label: '3. Toàn vẹn', sub: 'Không sửa đổi lén', cls: 'fill-amber-50 stroke-amber-400 dark:fill-amber-950/60 dark:stroke-amber-500/70', txt: 'fill-amber-800 dark:fill-amber-200' },
      { x: 632, label: '4. Sẵn sàng', sub: 'Truy cập liên tục', cls: 'fill-purple-50 stroke-purple-400 dark:fill-purple-950/60 dark:stroke-purple-500/70', txt: 'fill-purple-800 dark:fill-purple-200' },
    ].map((p) => (
      <g key={p.label}>
        <rect x={p.x} y="54" width="172" height="44" rx="10" className={p.cls} strokeWidth="1.4" />
        <text x={p.x + 86} y="73" textAnchor="middle" className={`${p.txt} text-[11px] font-bold`}>{p.label}</text>
        <text x={p.x + 86} y="89" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">{p.sub}</text>
      </g>
    ))}

    {/* Alice -> Channel -> Bob */}
    <rect x="44" y="130" width="152" height="58" rx="12" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/80 dark:stroke-emerald-400" strokeWidth="1.6" />
    <text x="120" y="154" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-100 text-[12px] font-bold">Alice (Người gửi)</text>
    <text x="120" y="172" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">Web • Bank • Router</text>

    <rect x="276" y="132" width="308" height="54" rx="27" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.5" strokeDasharray="5 3" />
    <text x="430" y="155" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[11px] font-bold">Kênh truyền mạng công cộng</text>
    <text x="430" y="172" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">Dữ liệu &amp; thông điệp điều khiển</text>

    <rect x="664" y="130" width="152" height="58" rx="12" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/80 dark:stroke-emerald-400" strokeWidth="1.6" />
    <text x="740" y="154" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-100 text-[12px] font-bold">Bob (Người nhận)</text>
    <text x="740" y="172" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">Server • DNS • Router</text>

    <line x1="196" y1="159" x2="274" y2="159" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#b5a-arrow-emerald)" />
    <line x1="584" y1="159" x2="662" y2="159" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#b5a-arrow-emerald)" />

    {/* Trudy and 5 Attacks */}
    <rect x="290" y="218" width="280" height="30" rx="8" className="fill-rose-100 stroke-rose-500 dark:fill-rose-950/80 dark:stroke-rose-400" strokeWidth="1.6" />
    <text x="430" y="237" textAnchor="middle" className="fill-rose-900 dark:fill-rose-100 text-[11px] font-bold">Trudy — Kẻ xâm nhập đứng giữa kênh</text>
    <line x1="430" y1="218" x2="430" y2="188" stroke="#f43f5e" strokeWidth="2" markerEnd="url(#b5a-arrow-rose)" />

    {[
      { x: 34, w: 148, title: 'Nghe lén (Thụ động)', sub: 'Đe dọa: Bảo mật' },
      { x: 194, w: 152, title: 'Chèn thông điệp', sub: 'Đe dọa: Toàn vẹn' },
      { x: 358, w: 144, title: 'Giả danh IP/trường', sub: 'Đe dọa: Chứng thực' },
      { x: 514, w: 156, title: 'Cướp phiên (Hijack)', sub: 'Chứng thực & Toàn vẹn' },
      { x: 682, w: 144, title: 'Từ chối dịch vụ', sub: 'Đe dọa: Sẵn sàng' },
    ].map((atk) => (
      <g key={atk.title}>
        <rect x={atk.x} y="258" width={atk.w} height="36" rx="8" className="fill-white stroke-rose-300 dark:fill-slate-800/90 dark:stroke-rose-500/50" strokeWidth="1.2" />
        <text x={atk.x + atk.w / 2} y="273" textAnchor="middle" className="fill-rose-800 dark:fill-rose-200 text-[9.5px] font-bold">{atk.title}</text>
        <text x={atk.x + atk.w / 2} y="287" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.7px]">{atk.sub}</text>
      </g>
    ))}
  </svg>
);

const SymVsAsymDiagram: React.FC = () => (
  <svg viewBox="0 0 860 300" className="w-full h-auto" role="img" aria-label="So sánh mã hóa khóa đối xứng và mã hóa khóa công cộng">
    <ArrowDefs prefix="b5b" />
    <rect x="14" y="14" width="832" height="272" rx="16" className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700" strokeWidth="1.5" />

    {/* Lane 1: Symmetric */}
    <rect x="30" y="28" width="800" height="114" rx="12" className="fill-white stroke-sky-300 dark:fill-slate-800/80 dark:stroke-sky-500/60" strokeWidth="1.4" />
    <text x="48" y="50" className="fill-sky-800 dark:fill-sky-200 text-[11.5px] font-bold">{renderSvgMath('1. Mã hóa khóa đối xứng (tr. 10–13) — Dùng chung 1 khóa bí mật K_A-B')}</text>

    <rect x="48" y="68" width="96" height="38" rx="8" className="fill-slate-100 stroke-slate-400 dark:fill-slate-900 dark:stroke-slate-500" strokeWidth="1.3" />
    <text x="96" y="91" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10.5px] font-semibold">Bản rõ m</text>

    <rect x="180" y="64" width="132" height="46" rx="8" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/80 dark:stroke-sky-400" strokeWidth="1.4" />
    <text x="246" y="84" textAnchor="middle" className="fill-sky-900 dark:fill-sky-100 text-[10px] font-bold">{renderSvgMath('Mã hóa K_A-B')}</text>
    <text x="246" y="99" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">{renderSvgMath('m → K_A-B(m)')}</text>

    <rect x="352" y="68" width="116" height="38" rx="8" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/60 dark:stroke-amber-400" strokeWidth="1.3" />
    <text x="410" y="91" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[10px] font-bold">{renderSvgMath('K_A-B(m)')}</text>

    <rect x="508" y="64" width="132" height="46" rx="8" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/80 dark:stroke-sky-400" strokeWidth="1.4" />
    <text x="574" y="84" textAnchor="middle" className="fill-sky-900 dark:fill-sky-100 text-[10px] font-bold">{renderSvgMath('Giải mã K_A-B')}</text>
    <text x="574" y="99" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">{renderSvgMath('K_A-B(K_A-B(m)) = m')}</text>

    <rect x="676" y="64" width="138" height="46" rx="8" className="fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-500/70" strokeWidth="1.3" />
    <text x="745" y="81" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 text-[9.5px] font-bold">DES: khối 64b, khóa 56b</text>
    <text x="745" y="97" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9px]">AES: 128b, khóa 128/192/256b</text>

    <line x1="144" y1="87" x2="178" y2="87" stroke="#0ea5e9" strokeWidth="1.8" markerEnd="url(#b5b-arrow-sky)" />
    <line x1="312" y1="87" x2="350" y2="87" stroke="#0ea5e9" strokeWidth="1.8" markerEnd="url(#b5b-arrow-sky)" />
    <line x1="468" y1="87" x2="506" y2="87" stroke="#0ea5e9" strokeWidth="1.8" markerEnd="url(#b5b-arrow-sky)" />
    <line x1="640" y1="87" x2="674" y2="87" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b5b-arrow-emerald)" />
    <text x="430" y="130" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9.5px] font-semibold">
      {renderSvgMath('Hạn chế: Bắt buộc 2 bên phải thỏa thuận và chia sẻ trước khóa bí mật chung K_A-B')}
    </text>

    {/* Lane 2: Asymmetric */}
    <rect x="30" y="156" width="800" height="114" rx="12" className="fill-white stroke-emerald-300 dark:fill-slate-800/80 dark:stroke-emerald-500/60" strokeWidth="1.4" />
    <text x="48" y="178" className="fill-emerald-800 dark:fill-emerald-200 text-[11.5px] font-bold">2. Mã hóa khóa công cộng (tr. 14–15) — Cặp khóa riêng biệt của người nhận (Bob)</text>

    <rect x="48" y="196" width="96" height="38" rx="8" className="fill-slate-100 stroke-slate-400 dark:fill-slate-900 dark:stroke-slate-500" strokeWidth="1.3" />
    <text x="96" y="219" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10.5px] font-semibold">Bản rõ m</text>

    <rect x="180" y="192" width="144" height="46" rx="8" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/80 dark:stroke-emerald-400" strokeWidth="1.4" />
    <text x="252" y="212" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-100 text-[10px] font-bold">{renderSvgMath('Mã hóa bằng K_B+')}</text>
    <text x="252" y="227" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">Công khai cho mọi người</text>

    <rect x="364" y="196" width="112" height="38" rx="8" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/60 dark:stroke-amber-400" strokeWidth="1.3" />
    <text x="420" y="219" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[10px] font-bold">{renderSvgMath('K_B+(m)')}</text>

    <rect x="516" y="192" width="144" height="46" rx="8" className="fill-purple-100 stroke-purple-500 dark:fill-purple-950/80 dark:stroke-purple-400" strokeWidth="1.4" />
    <text x="588" y="212" textAnchor="middle" className="fill-purple-900 dark:fill-purple-100 text-[10px] font-bold">{renderSvgMath('Giải mã bằng K_B-')}</text>
    <text x="588" y="227" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">Chỉ duy nhất Bob giữ</text>

    <rect x="700" y="196" width="114" height="38" rx="8" className="fill-slate-100 stroke-slate-400 dark:fill-slate-900 dark:stroke-slate-500" strokeWidth="1.3" />
    <text x="757" y="219" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10.5px] font-semibold">Bản rõ m</text>

    <line x1="144" y1="215" x2="178" y2="215" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b5b-arrow-emerald)" />
    <line x1="324" y1="215" x2="362" y2="215" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b5b-arrow-emerald)" />
    <line x1="476" y1="215" x2="514" y2="215" stroke="#f59e0b" strokeWidth="1.8" markerEnd="url(#b5b-arrow-amber)" />
    <line x1="660" y1="215" x2="698" y2="215" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b5b-arrow-emerald)" />
    <text x="430" y="258" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9.5px] font-semibold">
      {renderSvgMath('Ưu điểm: Không cần chia sẻ khóa bí mật trước — m = K_B-(K_B+(m))')}
    </text>
  </svg>
);

type ApVersion = 'ap1.0' | 'ap2.0' | 'ap3.0' | 'ap3.1' | 'ap4.0' | 'ap5.0';

const AP_VERSIONS: Array<{
  code: ApVersion;
  x: number;
  line1: string;
  err: string;
  cls: string;
  activeStroke: string;
  activeFill: string;
  panelTitle: string;
  panelTone: string;
  footer: string;
  footerCls: string;
  footerTxt: string;
}> = [
  {
    code: 'ap1.0',
    x: 26,
    line1: 'Tự xưng tên',
    err: 'Mạo danh dễ',
    cls: 'fill-rose-50 stroke-rose-300 dark:fill-rose-950/50 dark:stroke-rose-500/60',
    activeStroke: '#f43f5e',
    activeFill: '#f43f5e',
    panelTitle: 'ap1.0 (tr. 17–18): Chỉ tự xưng danh — Trudy giả tên Alice dễ dàng',
    panelTone: 'fill-rose-800 dark:fill-rose-200',
    footer: 'Lỗ hổng: Trên mạng Bob không thấy mặt ai → lời tự xưng không có giá trị chứng thực.',
    footerCls: 'fill-rose-50 stroke-rose-300 dark:fill-rose-950/55 dark:stroke-rose-500/60',
    footerTxt: 'fill-rose-800 dark:fill-rose-200',
  },
  {
    code: 'ap2.0',
    x: 162,
    line1: 'Kèm IP nguồn',
    err: 'IP Spoofing',
    cls: 'fill-rose-50 stroke-rose-300 dark:fill-rose-950/50 dark:stroke-rose-500/60',
    activeStroke: '#f43f5e',
    activeFill: '#f43f5e',
    panelTitle: 'ap2.0 (tr. 19–20): Đối chiếu IP nguồn — Trudy giả mạo IP (IP Spoofing)',
    panelTone: 'fill-rose-800 dark:fill-rose-200',
    footer: 'Lỗ hổng: IP nguồn ở đầu gói tin dễ bị giả mạo như địa chỉ người gửi viết ngoài phong bì.',
    footerCls: 'fill-rose-50 stroke-rose-300 dark:fill-rose-950/55 dark:stroke-rose-500/60',
    footerTxt: 'fill-rose-800 dark:fill-rose-200',
  },
  {
    code: 'ap3.0',
    x: 298,
    line1: 'Mật khẩu rõ',
    err: 'Lộ & Replay',
    cls: 'fill-amber-50 stroke-amber-300 dark:fill-amber-950/50 dark:stroke-amber-500/60',
    activeStroke: '#f59e0b',
    activeFill: '#f59e0b',
    panelTitle: 'ap3.0 (tr. 21–22): Mật khẩu dạng rõ — Bị nghe lén & phát lại (Replay Attack)',
    panelTone: 'fill-amber-800 dark:fill-amber-200',
    footer: 'Lỗ hổng: Mật khẩu rõ vừa bị đọc trộm, vừa bị Trudy phát lại nguyên gói ("tấn công ngược lại").',
    footerCls: 'fill-amber-50 stroke-amber-300 dark:fill-amber-950/55 dark:stroke-amber-500/60',
    footerTxt: 'fill-amber-900 dark:fill-amber-200',
  },
  {
    code: 'ap3.1',
    x: 434,
    line1: 'MK mã hóa',
    err: 'Vẫn Replay',
    cls: 'fill-amber-50 stroke-amber-300 dark:fill-amber-950/50 dark:stroke-amber-500/60',
    activeStroke: '#f59e0b',
    activeFill: '#f59e0b',
    panelTitle: 'ap3.1 (tr. 23–24): Mật khẩu đã mã hóa — Vẫn chết trước tấn công phát lại',
    panelTone: 'fill-amber-800 dark:fill-amber-200',
    footer: 'Lỗ hổng: Chuỗi mã hóa tĩnh không đổi qua các phiên → Trudy phát lại y nguyên vẫn qua mặt Bob.',
    footerCls: 'fill-amber-50 stroke-amber-300 dark:fill-amber-950/55 dark:stroke-amber-500/60',
    footerTxt: 'fill-amber-900 dark:fill-amber-200',
  },
  {
    code: 'ap4.0',
    x: 570,
    line1: 'Nonce R + K_A-B',
    err: 'Khó chia khóa',
    cls: 'fill-sky-50 stroke-sky-300 dark:fill-sky-950/50 dark:stroke-sky-500/60',
    activeStroke: '#0ea5e9',
    activeFill: '#0ea5e9',
    panelTitle: 'ap4.0 (tr. 25): Nonce R dùng 1 lần + khóa đối xứng K_A-B — Chống được Replay!',
    panelTone: 'fill-sky-800 dark:fill-sky-200',
    footer: 'Chống triệt để Replay Attack! Hạn chế: Hai bên bắt buộc phải chia sẻ trước khóa đối xứng K_A-B.',
    footerCls: 'fill-sky-50 stroke-sky-300 dark:fill-sky-950/55 dark:stroke-sky-500/60',
    footerTxt: 'fill-sky-900 dark:fill-sky-200',
  },
  {
    code: 'ap5.0',
    x: 706,
    line1: 'Nonce R + K_A+',
    err: 'Bị MITM tráo khóa',
    cls: 'fill-purple-50 stroke-purple-400 dark:fill-purple-950/60 dark:stroke-purple-400',
    activeStroke: '#a855f7',
    activeFill: '#a855f7',
    panelTitle: 'ap5.0 (tr. 27–28): Tấn công Man-in-the-Middle — Trudy đóng 2 vai song song',
    panelTone: 'fill-rose-800 dark:fill-rose-200',
    footer: 'Khó phát hiện vì cả hai vẫn nhận đủ tin — cần bên thứ ba tin cậy (CA) chứng nhận khóa công cộng.',
    footerCls: 'fill-purple-50 stroke-purple-300 dark:fill-purple-950/55 dark:stroke-purple-500/60',
    footerTxt: 'fill-purple-900 dark:fill-purple-200',
  },
];

const AuthEvolutionMitmDiagram: React.FC = () => {
  const [selectedAp, setSelectedAp] = useState<ApVersion>('ap5.0');
  const [ap5Mode, setAp5Mode] = useState<'mitm' | 'normal'>('mitm');

  const activeMeta = AP_VERSIONS.find((v) => v.code === selectedAp)!;
  const activeCenterX = activeMeta.x + 63;

  const isAp5Normal = selectedAp === 'ap5.0' && ap5Mode === 'normal';
  const displayedTitle = isAp5Normal
    ? 'ap5.0 (tr. 26): Luồng chuẩn dùng Nonce R & khóa công cộng (chưa có Trudy)'
    : activeMeta.panelTitle;
  const displayedTone = isAp5Normal ? 'fill-emerald-800 dark:fill-emerald-200' : activeMeta.panelTone;
  const displayedFooter = isAp5Normal
    ? 'Không cần chia sẻ khóa trước — nhưng bước hỏi xin K_A+ trực tiếp qua mạng mở ra kẽ hở MITM!'
    : activeMeta.footer;

  return (
    <svg viewBox="0 0 860 424" className="w-full h-auto" role="img" aria-label="Sơ đồ tương tác tiến hóa giao thức chứng thực ap1.0 đến ap5.0">
      <ArrowDefs prefix="b5c" />
      <rect x="14" y="14" width="832" height="396" rx="16" className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700" strokeWidth="1.5" />
      <text x="430" y="34" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-bold">
        Tiến hóa chứng thực ap1.0 → ap5.0 (tr. 17–26) &amp; Kẻ tấn công ẩn MITM (tr. 27–28)
      </text>
      <text x="430" y="48" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px]">
        Nhấn trực tiếp vào từng ô ap1.0 – ap5.0 bên dưới để xem sơ đồ luồng tương ứng
      </text>

      {/* Top row: 6 clickable protocol boxes */}
      {AP_VERSIONS.map((v, i) => {
        const isActive = v.code === selectedAp;
        return (
          <g key={v.code}>
            <g
              role="button"
              tabIndex={0}
              aria-pressed={isActive}
              aria-label={`Xem sơ đồ giao thức ${v.code}`}
              className={`cursor-pointer focus:outline-none transition-opacity ${isActive ? 'opacity-100' : 'opacity-80 hover:opacity-100'}`}
              onClick={() => setSelectedAp(v.code)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedAp(v.code);
                }
              }}
            >
              <rect
                x={v.x}
                y="58"
                width="126"
                height="62"
                rx="9"
                className={v.cls}
                strokeWidth={isActive ? 2.5 : 1.3}
                style={isActive ? { stroke: v.activeStroke } : undefined}
              />
              {isActive && (
                <>
                  <rect x={v.x + 31} y="50" width="64" height="14" rx="7" fill={v.activeFill} />
                  <text x={v.x + 63} y="60.5" textAnchor="middle" className="fill-white text-[7.5px] font-bold tracking-wide">
                    ĐANG XEM
                  </text>
                </>
              )}
              <text x={v.x + 63} y="78" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">{v.code}</text>
              <text x={v.x + 63} y="95" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.5px]">{renderSvgMath(v.line1)}</text>
              <text x={v.x + 63} y="110" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9px] font-semibold">{v.err}</text>
            </g>
            {i < 5 && (
              <line x1={v.x + 126} y1="89" x2={v.x + 135} y2="89" stroke="#64748b" strokeWidth="1.6" markerEnd="url(#b5c-arrow-slate)" />
            )}
          </g>
        );
      })}

      {/* Active pointer triangle */}
      <polygon
        points={`${activeCenterX - 9},122 ${activeCenterX + 9},122 ${activeCenterX},134`}
        fill={activeMeta.activeFill}
      />

      {/* Bottom dynamic sequence diagram panel */}
      <rect x="28" y="134" width="804" height="264" rx="12" className="fill-white stroke-slate-300 dark:fill-slate-800/75 dark:stroke-slate-600" strokeWidth="1.4" />
      <text
        x={selectedAp === 'ap5.0' ? 320 : 430}
        y="156"
        textAnchor="middle"
        className={`${displayedTone} text-[10.8px] font-bold`}
      >
        {renderSvgMath(displayedTitle)}
      </text>

      {/* ap5.0 sub-toggle pills */}
      {selectedAp === 'ap5.0' && (
        <g>
          <g
            role="button"
            tabIndex={0}
            className="cursor-pointer"
            onClick={() => setAp5Mode('normal')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setAp5Mode('normal');
              }
            }}
          >
            <rect
              x="604"
              y="142"
              width="104"
              height="20"
              rx="10"
              className={ap5Mode === 'normal' ? 'fill-emerald-600 stroke-emerald-600' : 'fill-slate-100 stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-600'}
              strokeWidth="1.2"
            />
            <text
              x="656"
              y="155"
              textAnchor="middle"
              className={`text-[8.6px] font-bold ${ap5Mode === 'normal' ? 'fill-white' : 'fill-slate-600 dark:fill-slate-300'}`}
            >
              Luồng chuẩn (tr. 26)
            </text>
          </g>
          <g
            role="button"
            tabIndex={0}
            className="cursor-pointer"
            onClick={() => setAp5Mode('mitm')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setAp5Mode('mitm');
              }
            }}
          >
            <rect
              x="714"
              y="142"
              width="104"
              height="20"
              rx="10"
              className={ap5Mode === 'mitm' ? 'fill-rose-600 stroke-rose-600' : 'fill-slate-100 stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-600'}
              strokeWidth="1.2"
            />
            <text
              x="766"
              y="155"
              textAnchor="middle"
              className={`text-[8.6px] font-bold ${ap5Mode === 'mitm' ? 'fill-white' : 'fill-slate-600 dark:fill-slate-300'}`}
            >
              Bị MITM (tr. 27–28)
            </text>
          </g>
        </g>
      )}

      {/* Consistent 3 lifelines */}
      {[
        { x: 130, label: 'Alice (Khách hàng)', cls: 'fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950 dark:stroke-emerald-400', txt: 'fill-emerald-900 dark:fill-emerald-100', dim: false },
        { x: 430, label: isAp5Normal ? 'Mạng công cộng' : 'Trudy (Kẻ tấn công)', cls: isAp5Normal ? 'fill-slate-100 stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-600' : 'fill-rose-100 stroke-rose-500 dark:fill-rose-950 dark:stroke-rose-400', txt: isAp5Normal ? 'fill-slate-500 dark:fill-slate-400' : 'fill-rose-900 dark:fill-rose-100', dim: isAp5Normal },
        { x: 730, label: 'Bob (Ngân hàng)', cls: 'fill-sky-100 stroke-sky-500 dark:fill-sky-950 dark:stroke-sky-400', txt: 'fill-sky-900 dark:fill-sky-100', dim: false },
      ].map((p) => (
        <g key={p.label} opacity={p.dim ? 0.45 : 1}>
          <rect x={p.x - 82} y="169" width="164" height="27" rx="7" className={p.cls} strokeWidth="1.4" />
          <text x={p.x} y="186" textAnchor="middle" className={`${p.txt} text-[10.5px] font-bold`}>{p.label}</text>
          <line x1={p.x} y1="196" x2={p.x} y2="354" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 4" />
        </g>
      ))}

      {/* Dynamic scenario body */}
      {selectedAp === 'ap1.0' && (
        <g>
          <line x1="130" y1="226" x2="724" y2="226" stroke="#10b981" strokeWidth="1.9" markerEnd="url(#b5c-arrow-emerald)" />
          <text x="430" y="219" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 text-[10px] font-semibold">1. Alice gửi: "Tôi là Alice"</text>

          <line x1="730" y1="254" x2="136" y2="254" stroke="#0ea5e9" strokeWidth="1.8" markerEnd="url(#b5c-arrow-sky)" />
          <text x="430" y="247" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[9.5px]">Bob tin ngay (không có sổ kiểm chứng) → mở tài khoản Alice</text>

          <line x1="430" y1="298" x2="724" y2="298" stroke="#f43f5e" strokeWidth="2" markerEnd="url(#b5c-arrow-rose)" />
          <text x="580" y="291" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[10px] font-bold">2. Trudy giả gửi: "Tôi là Alice"</text>

          <rect x="520" y="314" width="210" height="26" rx="7" className="fill-rose-600 dark:fill-rose-700" />
          <text x="625" y="331" textAnchor="middle" className="fill-white text-[9.2px] font-bold">Bob nhận nhầm → Mở tài khoản cho Trudy!</text>
        </g>
      )}

      {selectedAp === 'ap2.0' && (
        <g>
          <rect x="615" y="201" width="204" height="20" rx="6" className="fill-sky-50 stroke-sky-300 dark:fill-sky-950/60 dark:stroke-sky-500/60" strokeWidth="1.1" />
          <text x="717" y="214" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[8.8px] font-semibold">Sổ IP: Alice ↔ 10.0.1.5</text>

          <line x1="130" y1="242" x2="724" y2="242" stroke="#10b981" strokeWidth="1.9" markerEnd="url(#b5c-arrow-emerald)" />
          <text x="430" y="235" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 text-[9.8px] font-semibold">1. [IP nguồn: 10.0.1.5 | "Tôi là Alice"] → Khớp sổ!</text>

          <rect x="315" y="266" width="230" height="22" rx="6" className="fill-rose-50 stroke-rose-400 dark:fill-rose-950/70 dark:stroke-rose-500" strokeWidth="1.2" />
          <text x="430" y="280" textAnchor="middle" className="fill-rose-800 dark:fill-rose-200 text-[9px] font-bold">Trudy tự điền giả IP nguồn = 10.0.1.5</text>

          <line x1="430" y1="306" x2="724" y2="306" stroke="#f43f5e" strokeWidth="2" markerEnd="url(#b5c-arrow-rose)" />
          <text x="580" y="299" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9.5px] font-bold">2. [IP giả: 10.0.1.5 | "Tôi là Alice"]</text>

          <rect x="518" y="318" width="212" height="25" rx="7" className="fill-rose-600 dark:fill-rose-700" />
          <text x="624" y="334" textAnchor="middle" className="fill-white text-[9.2px] font-bold">IP Spoofing thành công → Lọt vào tài khoản!</text>
        </g>
      )}

      {selectedAp === 'ap3.0' && (
        <g>
          <rect x="612" y="201" width="208" height="20" rx="6" className="fill-sky-50 stroke-sky-300 dark:fill-sky-950/60 dark:stroke-sky-500/60" strokeWidth="1.1" />
          <text x="716" y="214" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[8.8px] font-semibold">CSDL: (Alice, mật khẩu bí mật)</text>

          <line x1="130" y1="238" x2="724" y2="238" stroke="#10b981" strokeWidth="1.9" markerEnd="url(#b5c-arrow-emerald)" />
          <text x="430" y="231" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 text-[9.6px] font-semibold">1. [IP Alice | "Tôi là Alice" | Mật khẩu DẠNG RÕ]</text>

          <rect x="330" y="246" width="200" height="21" rx="6" className="fill-amber-100 stroke-amber-400 dark:fill-amber-950/80 dark:stroke-amber-400" strokeWidth="1.2" />
          <text x="430" y="260" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[8.8px] font-bold">Nghe lén: đọc rõ MK &amp; chép nguyên gói!</text>

          <line x1="730" y1="280" x2="136" y2="280" stroke="#0ea5e9" strokeWidth="1.7" markerEnd="url(#b5c-arrow-sky)" />
          <text x="430" y="275" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[9.2px]">Bob trả lời: "OK"</text>

          <line x1="430" y1="312" x2="724" y2="312" stroke="#f43f5e" strokeWidth="2" markerEnd="url(#b5c-arrow-rose)" />
          <text x="580" y="305" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9.4px] font-bold">2. Hôm sau phát lại: [IP Alice | MK rõ cũ]</text>

          <rect x="520" y="322" width="210" height="24" rx="7" className="fill-rose-600 dark:fill-rose-700" />
          <text x="625" y="338" textAnchor="middle" className="fill-white text-[9.1px] font-bold">Bob vẫn trả "OK" (Replay Attack!)</text>
        </g>
      )}

      {selectedAp === 'ap3.1' && (
        <g>
          <rect x="612" y="201" width="208" height="20" rx="6" className="fill-sky-50 stroke-sky-300 dark:fill-sky-950/60 dark:stroke-sky-500/60" strokeWidth="1.1" />
          <text x="716" y="214" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[8.8px] font-semibold">CSDL: (Alice, MK đã mã hóa cố định)</text>

          <line x1="130" y1="238" x2="724" y2="238" stroke="#10b981" strokeWidth="1.9" markerEnd="url(#b5c-arrow-emerald)" />
          <text x="430" y="231" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 text-[9.6px] font-semibold">1. [IP Alice | "Tôi là Alice" | Mật khẩu ĐÃ MÃ HÓA]</text>

          <rect x="314" y="246" width="232" height="21" rx="6" className="fill-amber-100 stroke-amber-400 dark:fill-amber-950/80 dark:stroke-amber-400" strokeWidth="1.2" />
          <text x="430" y="260" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[8.8px] font-bold">Không cần giải mã — chỉ thu âm bản mã cũ!</text>

          <line x1="730" y1="280" x2="136" y2="280" stroke="#0ea5e9" strokeWidth="1.7" markerEnd="url(#b5c-arrow-sky)" />
          <text x="430" y="275" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[9.2px]">Bob trả lời: "OK"</text>

          <line x1="430" y1="312" x2="724" y2="312" stroke="#f43f5e" strokeWidth="2" markerEnd="url(#b5c-arrow-rose)" />
          <text x="580" y="305" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9.3px] font-bold">2. Phát lại nguyên gói [MK đã mã hóa cũ]</text>

          <rect x="514" y="322" width="216" height="24" rx="7" className="fill-rose-600 dark:fill-rose-700" />
          <text x="622" y="338" textAnchor="middle" className="fill-white text-[9.1px] font-bold">Chuỗi cố định khớp → Vẫn dính Replay!</text>
        </g>
      )}

      {selectedAp === 'ap4.0' && (
        <g>
          <rect x="614" y="201" width="206" height="20" rx="6" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/70 dark:stroke-sky-400" strokeWidth="1.1" />
          <text x="717" y="214" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[8.8px] font-semibold">{renderSvgMath('Sổ lưu sẵn: Alice ↔ K_A-B')}</text>

          <line x1="130" y1="236" x2="724" y2="236" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b5c-arrow-emerald)" />
          <text x="430" y="230" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 text-[9.5px] font-semibold">1. "Tôi là Alice"</text>

          <line x1="730" y1="262" x2="136" y2="262" stroke="#0ea5e9" strokeWidth="1.8" markerEnd="url(#b5c-arrow-sky)" />
          <text x="430" y="256" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[9.4px] font-semibold">2. Bob tự sinh &amp; lưu bộ nhớ: Nonce R = 49271</text>

          <line x1="130" y1="288" x2="724" y2="288" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b5c-arrow-emerald)" />
          <text x="430" y="282" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 text-[9.5px] font-semibold">{renderSvgMath('3. Alice trả về: K_A-B(49271) → Khớp bộ nhớ Bob!')}</text>

          <line x1="430" y1="322" x2="724" y2="322" stroke="#f43f5e" strokeWidth="1.8" strokeDasharray="5 3" markerEnd="url(#b5c-arrow-rose)" />
          <text x="580" y="315" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9.2px] font-bold">{renderSvgMath('Hôm sau Trudy phát lại K_A-B(49271)')}</text>

          <rect x="518" y="328" width="212" height="22" rx="6" className="fill-emerald-600 dark:fill-emerald-700" />
          <text x="624" y="343" textAnchor="middle" className="fill-white text-[9px] font-bold">Lệch R mới = 88103 → Bị chặn đứng!</text>
        </g>
      )}

      {selectedAp === 'ap5.0' && ap5Mode === 'normal' && (
        <g>
          <line x1="130" y1="218" x2="724" y2="218" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b5c-arrow-emerald)" />
          <text x="430" y="212" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 text-[9.5px] font-semibold">1. "Tôi là Alice"</text>

          <line x1="730" y1="244" x2="136" y2="244" stroke="#0ea5e9" strokeWidth="1.8" markerEnd="url(#b5c-arrow-sky)" />
          <text x="430" y="238" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[9.4px] font-semibold">2. Bob tự sinh &amp; lưu bộ nhớ: Nonce R</text>

          <line x1="130" y1="270" x2="724" y2="270" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b5c-arrow-emerald)" />
          <text x="430" y="264" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 text-[9.5px] font-semibold">{renderSvgMath('3. Alice đóng dấu khóa riêng gửi K_A-(R)')}</text>

          <line x1="730" y1="296" x2="136" y2="296" stroke="#0ea5e9" strokeWidth="1.8" markerEnd="url(#b5c-arrow-sky)" />
          <text x="430" y="290" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[9.4px]">4. "Gửi cho tôi khóa công cộng của bạn"</text>

          <line x1="130" y1="322" x2="724" y2="322" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b5c-arrow-emerald)" />
          <text x="430" y="316" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 text-[9.5px] font-semibold">{renderSvgMath('5. Alice gửi K_A+')}</text>

          <rect x="520" y="328" width="212" height="23" rx="6" className="fill-emerald-600 dark:fill-emerald-700" />
          <text x="626" y="343" textAnchor="middle" className="fill-white text-[9.2px] font-bold">{renderSvgMath('Bob kiểm tra: K_A+(K_A-(R)) = R ✓')}</text>
        </g>
      )}

      {selectedAp === 'ap5.0' && ap5Mode === 'mitm' && (
        <g>
          <line x1="130" y1="214" x2="424" y2="214" stroke="#10b981" strokeWidth="1.7" markerEnd="url(#b5c-arrow-emerald)" />
          <text x="277" y="209" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.5px]">"Tôi là Alice"</text>

          <line x1="430" y1="220" x2="724" y2="220" stroke="#f43f5e" strokeWidth="1.7" markerEnd="url(#b5c-arrow-rose)" />
          <text x="577" y="215" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9.5px]">"Tôi là Alice"</text>

          <line x1="730" y1="244" x2="436" y2="244" stroke="#0ea5e9" strokeWidth="1.7" markerEnd="url(#b5c-arrow-sky)" />
          <text x="583" y="239" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.5px]">Nonce R (Bob lưu bộ nhớ)</text>

          <line x1="430" y1="268" x2="724" y2="268" stroke="#f43f5e" strokeWidth="1.7" markerEnd="url(#b5c-arrow-rose)" />
          <text x="577" y="263" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9.5px]">{renderSvgMath('K_T-(R) rồi gửi K_T+ (Bob mắc bẫy!)')}</text>

          <line x1="430" y1="280" x2="136" y2="280" stroke="#f43f5e" strokeWidth="1.7" markerEnd="url(#b5c-arrow-rose)" />
          <text x="283" y="275" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9.5px]">{renderSvgMath('R (giả Bob) → lấy K_A-(R) & K_A+')}</text>

          <line x1="730" y1="312" x2="436" y2="312" stroke="#0ea5e9" strokeWidth="1.8" markerEnd="url(#b5c-arrow-sky)" />
          <text x="583" y="306" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[9.5px] font-semibold">{renderSvgMath('Gửi mật: K_T+(m)')}</text>

          <rect x="330" y="320" width="200" height="23" rx="6" className="fill-rose-600 dark:fill-rose-700" />
          <text x="430" y="335" textAnchor="middle" className="fill-white text-[9.1px] font-bold">{renderSvgMath('Đọc trộm: m = K_T-(K_T+(m))')}</text>

          <line x1="430" y1="348" x2="136" y2="348" stroke="#f43f5e" strokeWidth="1.8" markerEnd="url(#b5c-arrow-rose)" />
          <text x="283" y="343" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.5px]">{renderSvgMath('Bọc lại K_A+(m) gửi Alice')}</text>
        </g>
      )}

      {/* Footer takeaway bar */}
      <rect x="44" y="362" width="772" height="28" rx="8" className={isAp5Normal ? 'fill-emerald-50 stroke-emerald-300 dark:fill-emerald-950/55 dark:stroke-emerald-500/60' : activeMeta.footerCls} strokeWidth="1.1" />
      <text x="430" y="380" textAnchor="middle" className={`${isAp5Normal ? 'fill-emerald-900 dark:fill-emerald-200' : activeMeta.footerTxt} text-[9.5px] font-semibold`}>
        {renderSvgMath(displayedFooter)}
      </text>
    </svg>
  );
};

const DigitalSignatureHashDiagram: React.FC = () => (
  <svg viewBox="0 0 860 300" className="w-full h-auto" role="img" aria-label="Quy trình chữ ký số kết hợp hàm băm mật mã">
    <ArrowDefs prefix="b5d" />
    <rect x="14" y="14" width="832" height="272" rx="16" className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700" strokeWidth="1.5" />
    <text x="430" y="36" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-bold">
      {renderSvgMath('Chữ ký số = Dấu tay hàm băm H(m) được ký bằng khóa riêng K_B- (tr. 33–36)')}
    </text>

    {/* Bob (Sender) */}
    <rect x="28" y="52" width="332" height="162" rx="12" className="fill-white stroke-sky-300 dark:fill-slate-800/80 dark:stroke-sky-500/60" strokeWidth="1.4" />
    <text x="194" y="72" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[11px] font-bold">Bob (Người gửi &amp; ký số)</text>

    <rect x="44" y="96" width="84" height="44" rx="8" className="fill-slate-100 stroke-slate-400 dark:fill-slate-900 dark:stroke-slate-500" strokeWidth="1.3" />
    <text x="86" y="116" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">Bản rõ m</text>
    <text x="86" y="131" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.8px]">(Dài, gốc)</text>

    <rect x="150" y="96" width="80" height="44" rx="8" className="fill-amber-100 stroke-amber-500 dark:fill-amber-950/80 dark:stroke-amber-400" strokeWidth="1.3" />
    <text x="190" y="115" textAnchor="middle" className="fill-amber-900 dark:fill-amber-100 text-[10px] font-bold">H(m)</text>
    <text x="190" y="130" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.5px]">Cố định</text>

    <rect x="252" y="92" width="94" height="52" rx="8" className="fill-purple-100 stroke-purple-500 dark:fill-purple-950/80 dark:stroke-purple-400" strokeWidth="1.3" />
    <text x="299" y="113" textAnchor="middle" className="fill-purple-900 dark:fill-purple-100 text-[9.5px] font-bold">{renderSvgMath('Ký bằng K_B-')}</text>
    <text x="299" y="129" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.5px]">{renderSvgMath('K_B-(H(m))')}</text>

    <line x1="128" y1="118" x2="148" y2="118" stroke="#f59e0b" strokeWidth="1.8" markerEnd="url(#b5d-arrow-amber)" />
    <line x1="230" y1="118" x2="250" y2="118" stroke="#0ea5e9" strokeWidth="1.8" markerEnd="url(#b5d-arrow-sky)" />
    <text x="194" y="182" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.2px]">
      MD5: 128-bit (RFC 1321) • SHA-1: 160-bit (FIPS PUB 180-1)
    </text>
    <text x="194" y="198" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9px] font-semibold">
      Bảo đảm: Toàn vẹn + Chứng thực + Không thể bác bỏ
    </text>

    {/* Transfer arrows */}
    <line x1="360" y1="100" x2="438" y2="100" stroke="#0ea5e9" strokeWidth="2" markerEnd="url(#b5d-arrow-sky)" />
    <text x="399" y="93" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9px] font-bold">Gửi m</text>
    <line x1="360" y1="158" x2="438" y2="158" stroke="#a855f7" strokeWidth="2" markerEnd="url(#b5d-arrow-sky)" />
    <text x="399" y="151" textAnchor="middle" className="fill-purple-700 dark:fill-purple-300 text-[8.8px] font-bold">{renderSvgMath('K_B-(H(m))')}</text>

    {/* Alice (Receiver) */}
    <rect x="440" y="52" width="392" height="162" rx="12" className="fill-white stroke-emerald-300 dark:fill-slate-800/80 dark:stroke-emerald-500/60" strokeWidth="1.4" />
    <text x="636" y="72" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 text-[11px] font-bold">Alice (Người nhận &amp; kiểm chứng 2 nhánh)</text>

    <rect x="456" y="84" width="110" height="36" rx="8" className="fill-amber-100 stroke-amber-500 dark:fill-amber-950/80 dark:stroke-amber-400" strokeWidth="1.3" />
    <text x="511" y="106" textAnchor="middle" className="fill-amber-900 dark:fill-amber-100 text-[9.5px] font-bold">Tự băm H(m)</text>

    <rect x="456" y="140" width="144" height="36" rx="8" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/80 dark:stroke-emerald-400" strokeWidth="1.3" />
    <text x="528" y="162" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-100 text-[9.5px] font-bold">{renderSvgMath('Mở chữ ký bằng K_B+')}</text>

    <rect x="656" y="102" width="156" height="58" rx="10" className="fill-emerald-600 dark:fill-emerald-700" />
    <text x="734" y="126" textAnchor="middle" className="fill-white text-[11px] font-bold">So sánh: == ?</text>
    <text x="734" y="145" textAnchor="middle" className="fill-emerald-100 text-[9px]">Khớp -&gt; Đúng Bob &amp; toàn vẹn</text>

    <line x1="566" y1="102" x2="654" y2="122" stroke="#f59e0b" strokeWidth="1.8" markerEnd="url(#b5d-arrow-amber)" />
    <line x1="600" y1="158" x2="654" y2="140" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b5d-arrow-emerald)" />

    <text x="636" y="198" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">
      Thông điệp gốc m vẫn phải gửi kèm vì H(m) một chiều không giải ngược được
    </text>

    {/* Footer warning: Checksum */}
    <rect x="28" y="228" width="804" height="44" rx="10" className="fill-rose-50 stroke-rose-400 dark:fill-rose-950/60 dark:stroke-rose-500/70" strokeWidth="1.4" />
    <text x="430" y="246" textAnchor="middle" className="fill-rose-800 dark:fill-rose-200 text-[10.5px] font-bold">
      Vì sao Internet Checksum 16-bit KHÔNG làm hàm băm mật mã được? (tr. 34)
    </text>
    <text x="430" y="262" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.5px]">
      "IOU100.99BOB" và "IOU900.19BOB" đều cho cùng checksum B2 C1 D2 AC — dễ tráo số tiền mà không báo lỗi!
    </text>
  </svg>
);

const KdcVsCaDiagram: React.FC = () => (
  <svg viewBox="0 0 860 300" className="w-full h-auto" role="img" aria-label="So sánh trung gian tin cậy KDC và CA">
    <ArrowDefs prefix="b5e" />
    <rect x="14" y="14" width="832" height="272" rx="16" className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700" strokeWidth="1.5" />
    <text x="430" y="36" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-bold">
      Hai trung gian được tin cậy: KDC (Khóa đối xứng) &amp; CA (Khóa công cộng) (tr. 38–42)
    </text>

    {/* Left: KDC */}
    <rect x="28" y="52" width="392" height="218" rx="12" className="fill-white stroke-sky-400 dark:fill-slate-800/80 dark:stroke-sky-500/70" strokeWidth="1.5" />
    <text x="224" y="74" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[11.5px] font-bold">KDC — Phân phối khóa đối xứng (kiểu Kerberos)</text>
    <text x="224" y="90" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9px]">Giảm số khóa từ N(N-1)/2 xuống còn N khóa đăng ký</text>

    {[
      { y: 104, text: '1. Alice -> KDC: Gửi yêu cầu "(A, B)" xin khóa phiên' },
      { y: 146, text: '2. KDC -> Alice: Trả 2 phong bì K_A-KDC(K_A,B) & K_B-KDC(K_A,B)' },
      { y: 188, text: '3. Alice -> Bob: Mở lấy K_A,B, chuyển [A, K_B-KDC(K_A,B)]' },
      { y: 230, text: 'Sau bước 3: Bob mở "tấm vé" lấy K_A,B -> dùng K_A,B(m)' },
    ].map((s, idx) => (
      <g key={s.text}>
        <rect x="44" y={s.y} width="360" height="30" rx="7" className={idx === 3 ? 'fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-500' : 'fill-sky-50 stroke-sky-300 dark:fill-sky-950/50 dark:stroke-sky-500/60'} strokeWidth="1.2" />
        <text x="224" y={s.y + 19} textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.3px] font-semibold">{renderSvgMath(s.text)}</text>
        {idx < 3 && <line x1="224" y1={s.y + 30} x2="224" y2={s.y + 42} stroke="#0ea5e9" strokeWidth="1.5" markerEnd="url(#b5e-arrow-sky)" />}
      </g>
    ))}

    {/* Right: CA */}
    <rect x="440" y="52" width="392" height="218" rx="12" className="fill-white stroke-emerald-400 dark:fill-slate-800/80 dark:stroke-emerald-500/70" strokeWidth="1.5" />
    <text x="636" y="74" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 text-[11.5px] font-bold">CA — Chứng chỉ số cho khóa công cộng</text>
    <text x="636" y="90" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9px]">Chặn đứng tấn công MITM của ap5.0 (như CCCD điện tử)</text>

    {[
      { y: 104, text: 'Bước A: Bob tự tạo cặp (K_B+, K_B-), giữ kín K_B- tại máy mình' },
      { y: 146, text: 'Bước B: Bob nộp K_B+ & bằng chứng nhận dạng cho CA' },
      { y: 188, text: 'Bước C: CA ký số bằng K_CA- tạo Chứng chỉ số của Bob' },
      { y: 230, text: 'Bước D: Alice dùng K_CA+ mở chứng chỉ trích K_B+ thật' },
    ].map((s, idx) => (
      <g key={s.text}>
        <rect x="456" y={s.y} width="360" height="30" rx="7" className={idx === 3 ? 'fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/80 dark:stroke-emerald-400' : 'fill-slate-50 stroke-slate-300 dark:fill-slate-900/70 dark:stroke-slate-600'} strokeWidth="1.2" />
        <text x="636" y={s.y + 19} textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.3px] font-semibold">{renderSvgMath(s.text)}</text>
        {idx < 3 && <line x1="636" y1={s.y + 30} x2="636" y2={s.y + 42} stroke="#10b981" strokeWidth="1.5" markerEnd="url(#b5e-arrow-emerald)" />}
      </g>
    ))}
  </svg>
);

const FirewallTypesDmzDiagram: React.FC = () => (
  <svg viewBox="0 0 860 286" className="w-full h-auto" role="img" aria-label="Kiến trúc tường lửa 2 lớp DMZ và 2 kiểu Firewall">
    <ArrowDefs prefix="b5f" />
    <rect x="14" y="14" width="832" height="258" rx="16" className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700" strokeWidth="1.5" />
    <text x="430" y="36" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-bold">
      Kiến trúc Tường lửa 2 lớp bảo vệ vùng DMZ (tr. 45) &amp; 2 kiểu lọc (tr. 47–49)
    </text>

    {/* Top DMZ architecture */}
    <rect x="30" y="56" width="96" height="58" rx="10" className="fill-rose-50 stroke-rose-400 dark:fill-rose-950/60 dark:stroke-rose-500" strokeWidth="1.4" />
    <text x="78" y="81" textAnchor="middle" className="fill-rose-800 dark:fill-rose-200 text-[10.5px] font-bold">Internet</text>
    <text x="78" y="97" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">Công cộng</text>

    <rect x="150" y="56" width="84" height="58" rx="10" className="fill-white stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-500" strokeWidth="1.4" />
    <text x="192" y="89" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10.5px] font-bold">Router</text>

    <rect x="258" y="52" width="112" height="66" rx="10" className="fill-amber-100 stroke-amber-500 dark:fill-amber-950/80 dark:stroke-amber-400" strokeWidth="1.6" />
    <text x="314" y="80" textAnchor="middle" className="fill-amber-900 dark:fill-amber-100 text-[10px] font-bold">Hardware FW</text>
    <text x="314" y="97" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">Lớp ngoài</text>

    <rect x="394" y="50" width="142" height="70" rx="10" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.5" strokeDasharray="4 3" />
    <text x="465" y="72" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[10px] font-bold">Vùng DMZ</text>
    <text x="465" y="89" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9px]">Web • FTP • DNS</text>
    <text x="465" y="105" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.5px]">Server công khai</text>

    <rect x="560" y="52" width="104" height="66" rx="10" className="fill-amber-100 stroke-amber-500 dark:fill-amber-950/80 dark:stroke-amber-400" strokeWidth="1.6" />
    <text x="612" y="80" textAnchor="middle" className="fill-amber-900 dark:fill-amber-100 text-[10px] font-bold">ISA Firewall</text>
    <text x="612" y="97" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">Lớp trong</text>

    <rect x="688" y="50" width="142" height="70" rx="10" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/60 dark:stroke-emerald-400" strokeWidth="1.5" />
    <text x="759" y="72" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-100 text-[10px] font-bold">Mạng nội bộ</text>
    <text x="759" y="89" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9px]">DC/GC • Exchange</text>
    <text x="759" y="105" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.5px]">Hệ thống máy trạm</text>

    {[
      [126, 148],
      [234, 256],
      [370, 392],
      [536, 558],
      [664, 686],
    ].map(([x1, x2]) => (
      <line key={x1} x1={x1} y1="85" x2={x2} y2="85" stroke="#0ea5e9" strokeWidth="1.8" markerEnd="url(#b5f-arrow-sky)" />
    ))}

    {/* Bottom comparison cards */}
    <rect x="30" y="142" width="388" height="114" rx="12" className="fill-white stroke-sky-300 dark:fill-slate-800/80 dark:stroke-sky-500/60" strokeWidth="1.4" />
    <text x="224" y="164" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[11px] font-bold">Lọc gói tin (Packet Filtering — tr. 47–48)</text>
    <text x="48" y="185" className="fill-slate-700 dark:fill-slate-200 text-[9.5px]">• Soi từng gói độc lập qua header: IP, port, ICMP, SYN/ACK</text>
    <text x="48" y="204" className="fill-slate-700 dark:fill-slate-200 text-[9.5px]">• VD 1: Chặn IP protocol = 17 (UDP) hoặc port = 23 (Telnet)</text>
    <text x="48" y="223" className="fill-slate-700 dark:fill-slate-200 text-[9.5px]">• VD 2: Chặn TCP ACK=0 chiều vào (cấm ngoài mở kết nối)</text>
    <text x="48" y="242" className="fill-emerald-700 dark:fill-emerald-300 text-[9.2px] font-semibold">• Máy trong vẫn mở kết nối ra ngoài bình thường</text>

    <rect x="442" y="142" width="388" height="114" rx="12" className="fill-white stroke-purple-300 dark:fill-slate-800/80 dark:stroke-purple-500/60" strokeWidth="1.4" />
    <text x="636" y="164" textAnchor="middle" className="fill-purple-800 dark:fill-purple-200 text-[11px] font-bold">Tường lửa mức ứng dụng (App Gateway — tr. 49)</text>
    <text x="460" y="185" className="fill-slate-700 dark:fill-slate-200 text-[9.5px]">• Lọc cả dữ liệu tầng ứng dụng lẫn trường IP/TCP/UDP</text>
    <text x="460" y="204" className="fill-slate-700 dark:fill-slate-200 text-[9.5px]">• Mọi user muốn Telnet phải đi qua gateway trung gian</text>
    <text x="460" y="223" className="fill-slate-700 dark:fill-slate-200 text-[9.5px]">• Gateway tạo phiên thứ 2 tới đích &amp; tiếp vận dữ liệu</text>
    <text x="460" y="242" className="fill-amber-700 dark:fill-amber-300 text-[9.2px] font-semibold">• Router chặn mọi Telnet không xuất phát từ gateway</text>
  </svg>
);

const IdsIpsTaxonomyDiagram: React.FC = () => (
  <svg viewBox="0 0 860 264" className="w-full h-auto" role="img" aria-label="4 nhiệm vụ và 2 trục phân loại IDS IPS">
    <ArrowDefs prefix="b5g" />
    <rect x="14" y="14" width="832" height="236" rx="16" className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700" strokeWidth="1.5" />
    <text x="430" y="36" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-bold">
      IDS (Phát hiện) &amp; IPS (Ngăn chặn): 4 nhiệm vụ &amp; 2 trục phân loại độc lập (tr. 52–54)
    </text>

    {/* 4 Core tasks */}
    {[
      { x: 40, t: '1. Giám sát', s: 'Lưu lượng / hành vi' },
      { x: 240, t: '2. Ghi logs', s: 'Phân tích sau này' },
      { x: 440, t: '3. Ngăn chặn (IPS)', s: 'Dừng hành vi tấn công' },
      { x: 640, t: '4. Thông báo', s: 'Cảnh báo quản trị viên' },
    ].map((c, i) => (
      <g key={c.t}>
        <rect x={c.x} y="52" width="180" height="46" rx="10" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/80 dark:stroke-sky-400" strokeWidth="1.4" />
        <text x={c.x + 90} y="72" textAnchor="middle" className="fill-sky-900 dark:fill-sky-100 text-[10.5px] font-bold">{c.t}</text>
        <text x={c.x + 90} y="88" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">{c.s}</text>
        {i < 3 && <line x1={c.x + 180} y1="75" x2={c.x + 198} y2="75" stroke="#0ea5e9" strokeWidth="1.8" markerEnd="url(#b5g-arrow-sky)" />}
      </g>
    ))}

    {/* Connectors down to 2 axes */}
    <path d="M 430 98 L 430 116 L 224 116 L 224 128" fill="none" stroke="#64748b" strokeWidth="1.6" markerEnd="url(#b5g-arrow-slate)" />
    <path d="M 430 116 L 636 116 L 636 128" fill="none" stroke="#64748b" strokeWidth="1.6" markerEnd="url(#b5g-arrow-slate)" />

    {/* Axis 1 */}
    <rect x="30" y="130" width="388" height="104" rx="12" className="fill-white stroke-emerald-400 dark:fill-slate-800/80 dark:stroke-emerald-500/70" strokeWidth="1.4" />
    <text x="224" y="152" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 text-[10.5px] font-bold">Trục 1: Phân loại theo NGUỒN DỮ LIỆU</text>
    <rect x="48" y="164" width="166" height="54" rx="8" className="fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-500" strokeWidth="1.2" />
    <text x="131" y="185" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-100 text-[10.5px] font-bold">NIDS</text>
    <text x="131" y="203" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">Lưu lượng trên đường mạng</text>
    <rect x="234" y="164" width="166" height="54" rx="8" className="fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-500" strokeWidth="1.2" />
    <text x="317" y="185" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-100 text-[10.5px] font-bold">HIDS</text>
    <text x="317" y="203" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">Log &amp; hành vi trên từng host</text>

    {/* Axis 2 */}
    <rect x="442" y="130" width="388" height="104" rx="12" className="fill-white stroke-amber-400 dark:fill-slate-800/80 dark:stroke-amber-500/70" strokeWidth="1.4" />
    <text x="636" y="152" textAnchor="middle" className="fill-amber-800 dark:fill-amber-200 text-[10.5px] font-bold">Trục 2: Phân loại theo PHƯƠNG PHÁP PHÂN TÍCH</text>
    <rect x="460" y="164" width="168" height="54" rx="8" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/60 dark:stroke-amber-500" strokeWidth="1.2" />
    <text x="544" y="184" textAnchor="middle" className="fill-amber-900 dark:fill-amber-100 text-[10px] font-bold">Signature / Misuse</text>
    <text x="544" y="203" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.8px]">Mẫu đã biết • Khó bắt mới</text>
    <rect x="644" y="164" width="168" height="54" rx="8" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/60 dark:stroke-amber-500" strokeWidth="1.2" />
    <text x="728" y="184" textAnchor="middle" className="fill-amber-900 dark:fill-amber-100 text-[10px] font-bold">Anomaly Detection</text>
    <text x="728" y="203" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.8px]">Bắt bất thường mới • Cảnh báo giả</text>
  </svg>
);

const PgpSslFlowDiagram: React.FC = () => (
  <svg viewBox="0 0 860 280" className="w-full h-auto" role="img" aria-label="Bảo mật Email PGP 3 khóa và luồng SSL TLS">
    <ArrowDefs prefix="b5h" />
    <rect x="14" y="14" width="832" height="252" rx="16" className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700" strokeWidth="1.5" />
    <text x="430" y="36" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-bold">
      Lớp Ứng dụng (E-mail / PGP — tr. 56–60) &amp; Lớp Vận chuyển (SSL / TLS — tr. 61–62)
    </text>

    {/* Left: PGP 3 keys */}
    <rect x="28" y="52" width="396" height="198" rx="12" className="fill-white stroke-purple-400 dark:fill-slate-800/80 dark:stroke-purple-500/70" strokeWidth="1.4" />
    <text x="226" y="74" textAnchor="middle" className="fill-purple-800 dark:fill-purple-200 text-[11px] font-bold">E-mail / PGP toàn diện: Alice dùng đúng 3 khóa</text>

    <rect x="44" y="92" width="120" height="36" rx="8" className="fill-purple-50 stroke-purple-400 dark:fill-purple-950/60 dark:stroke-purple-400" strokeWidth="1.2" />
    <text x="104" y="114" textAnchor="middle" className="fill-purple-900 dark:fill-purple-100 text-[9.3px] font-bold">{renderSvgMath('1. Khóa K_A- (Ký số)')}</text>

    <rect x="190" y="92" width="216" height="36" rx="8" className="fill-slate-50 stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-600" strokeWidth="1.2" />
    <text x="298" y="114" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.3px]">{renderSvgMath('Tạo chữ ký số K_A-(H(m)) gắn với m')}</text>

    <rect x="44" y="140" width="120" height="36" rx="8" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/60 dark:stroke-amber-400" strokeWidth="1.2" />
    <text x="104" y="162" textAnchor="middle" className="fill-amber-900 dark:fill-amber-100 text-[9.3px] font-bold">{renderSvgMath('2. Khóa K_S (Đối xứng)')}</text>

    <rect x="190" y="140" width="216" height="36" rx="8" className="fill-slate-50 stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-600" strokeWidth="1.2" />
    <text x="298" y="162" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.3px]">{renderSvgMath('Mã hóa trọn K_S(m + K_A-(H(m)))')}</text>

    <rect x="44" y="188" width="120" height="36" rx="8" className="fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-400" strokeWidth="1.2" />
    <text x="104" y="210" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-100 text-[9.3px] font-bold">{renderSvgMath('3. Khóa K_B+ (Công cộng)')}</text>

    <rect x="190" y="188" width="216" height="36" rx="8" className="fill-slate-50 stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-600" strokeWidth="1.2" />
    <text x="298" y="210" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.3px]">{renderSvgMath('Bọc khóa phiên thành K_B+(K_S)')}</text>

    <line x1="164" y1="110" x2="188" y2="110" stroke="#a855f7" strokeWidth="1.6" markerEnd="url(#b5h-arrow-sky)" />
    <line x1="164" y1="158" x2="188" y2="158" stroke="#f59e0b" strokeWidth="1.6" markerEnd="url(#b5h-arrow-amber)" />
    <line x1="164" y1="206" x2="188" y2="206" stroke="#10b981" strokeWidth="1.6" markerEnd="url(#b5h-arrow-emerald)" />

    <text x="226" y="241" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.8px]">PGP (Phil Zimmerman): Hash SHA-1, Bí mật + Toàn vẹn + Chứng thực</text>

    {/* Right: SSL/TLS */}
    <rect x="440" y="52" width="392" height="198" rx="12" className="fill-white stroke-sky-400 dark:fill-slate-800/80 dark:stroke-sky-500/70" strokeWidth="1.4" />
    <text x="636" y="74" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[11px] font-bold">SSL / TLS: Bảo mật mọi ứng dụng trên nền TCP</text>

    {[
      { y: 92, t: '1. Chứng thực Server qua CA (Bắt buộc)', s: 'Dùng K_CA+ trong trình duyệt trích K_server+ từ chứng chỉ' },
      { y: 142, t: '2. Trao đổi khóa phiên đối xứng', s: 'Trình duyệt mã hóa khóa phiên bằng K_server+ gửi lên server' },
      { y: 192, t: '3. Mã hóa toàn bộ TCP Socket', s: 'Web (HTTPS), Email (IMAP)... • Chứng thực client: tùy chọn' },
    ].map((st, idx) => (
      <g key={st.t}>
        <rect x="458" y={st.y} width="356" height="38" rx="8" className={idx === 2 ? 'fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-500' : 'fill-sky-50 stroke-sky-300 dark:fill-sky-950/50 dark:stroke-sky-500/60'} strokeWidth="1.2" />
        <text x="636" y={st.y + 15} textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9.6px] font-bold">{st.t}</text>
        <text x="636" y={st.y + 30} textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.8px]">{renderSvgMath(st.s)}</text>
        {idx < 2 && <line x1="636" y1={st.y + 38} x2="636" y2={st.y + 49} stroke="#0ea5e9" strokeWidth="1.6" markerEnd="url(#b5h-arrow-sky)" />}
      </g>
    ))}
    <text x="636" y="241" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.8px]">Thực tế hiện đại dùng TLS 1.2/1.3 (ECDHE Forward Secrecy)</text>
  </svg>
);

const IpsecAhEspDiagram: React.FC = () => (
  <svg viewBox="0 0 860 278" className="w-full h-auto" role="img" aria-label="Cấu trúc gói tin IPsec AH và ESP cùng phạm vi mã hóa chứng thực">
    <ArrowDefs prefix="b5i" />
    <rect x="14" y="14" width="832" height="250" rx="16" className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700" strokeWidth="1.5" />
    <text x="430" y="36" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-bold">
      IPsec (Lớp Mạng): So sánh cấu trúc AH (Protocol 51) &amp; ESP (Protocol 50) (tr. 63–65)
    </text>

    {/* AH Packet */}
    <text x="36" y="64" className="fill-amber-800 dark:fill-amber-200 text-[10.8px] font-bold">
      Giao thức AH (Protocol = 51) — Chứng thực nguồn &amp; Toàn vẹn (KHÔNG mã hóa bí mật)
    </text>
    <rect x="36" y="74" width="160" height="44" rx="6" className="fill-sky-100 stroke-sky-400 dark:fill-sky-950/70 dark:stroke-sky-400" strokeWidth="1.3" />
    <text x="116" y="100" textAnchor="middle" className="fill-sky-900 dark:fill-sky-100 text-[10.5px] font-bold">IP header</text>
    <rect x="196" y="74" width="180" height="44" rx="6" className="fill-rose-500 stroke-rose-600" strokeWidth="1.3" />
    <text x="286" y="95" textAnchor="middle" className="fill-white text-[10.5px] font-bold">AH header</text>
    <text x="286" y="110" textAnchor="middle" className="fill-rose-100 text-[8.5px]">ID, dữ liệu chứng thực, next</text>
    <rect x="376" y="74" width="446" height="44" rx="6" className="fill-sky-50 stroke-sky-400 dark:fill-slate-800 dark:stroke-sky-500/70" strokeWidth="1.3" />
    <text x="599" y="100" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10.5px] font-semibold">Dữ liệu dạng rõ (TCP / UDP / ICMP / SNMP)</text>

    {/* ESP Packet */}
    <text x="36" y="148" className="fill-emerald-800 dark:fill-emerald-200 text-[10.8px] font-bold">
      Giao thức ESP (Protocol = 50) — Bí mật + Toàn vẹn + Chứng thực host
    </text>

    {/* Auth span line */}
    <line x1="178" y1="164" x2="670" y2="164" stroke="#0ea5e9" strokeWidth="1.8" markerStart="url(#b5i-arrow-sky)" markerEnd="url(#b5i-arrow-sky)" />
    <text x="424" y="160" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9.3px] font-bold">Phạm vi ĐÃ CHỨNG THỰC (ESP header + Segment + ESP trailer)</text>

    {/* Encrypt span line */}
    <line x1="308" y1="181" x2="670" y2="181" stroke="#10b981" strokeWidth="1.8" markerStart="url(#b5i-arrow-emerald)" markerEnd="url(#b5i-arrow-emerald)" />
    <text x="489" y="177" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9.3px] font-bold">Phạm vi ĐÃ MÃ HÓA</text>

    <rect x="36" y="188" width="140" height="44" rx="6" className="fill-sky-100 stroke-sky-400 dark:fill-sky-950/70 dark:stroke-sky-400" strokeWidth="1.3" />
    <text x="106" y="214" textAnchor="middle" className="fill-sky-900 dark:fill-sky-100 text-[10.5px] font-bold">IP header</text>

    <rect x="176" y="188" width="130" height="44" rx="6" className="fill-rose-500 stroke-rose-600" strokeWidth="1.3" />
    <text x="241" y="214" textAnchor="middle" className="fill-white text-[10px] font-bold">ESP header</text>

    <rect x="306" y="188" width="234" height="44" rx="6" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/80 dark:stroke-emerald-400" strokeWidth="1.3" />
    <text x="423" y="214" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-100 text-[10.5px] font-bold">TCP / UDP segment</text>

    <rect x="540" y="188" width="130" height="44" rx="6" className="fill-rose-500 stroke-rose-600" strokeWidth="1.3" />
    <text x="605" y="209" textAnchor="middle" className="fill-white text-[10px] font-bold">ESP trailer</text>
    <text x="605" y="223" textAnchor="middle" className="fill-rose-100 text-[8.4px]">(chứa next header)</text>

    <rect x="670" y="188" width="152" height="44" rx="6" className="fill-amber-500 stroke-amber-600" strokeWidth="1.3" />
    <text x="746" y="214" textAnchor="middle" className="fill-white text-[10px] font-bold">ESP authent.</text>

    {/* Footer note SA */}
    <text x="430" y="252" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.3px] font-semibold">
      SA (Security Association): kênh logic 1 CHIỀU • Slide ghi định danh bởi: (AH/ESP, IP nguồn, ID 32-bit) | RFC 4301: dùng IP đích
    </text>
  </svg>
);

const WifiWep80211iDiagram: React.FC = () => (
  <svg viewBox="0 0 860 310" className="w-full h-auto" role="img" aria-label="Cơ chế WEP và 4 giai đoạn 802.11i kèm EAP">
    <ArrowDefs prefix="b5j" />
    <rect x="14" y="14" width="832" height="282" rx="16" className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700" strokeWidth="1.5" />
    <text x="430" y="36" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-bold">
      Bảo mật Wi-Fi IEEE 802.11: WEP (Lỗ hổng lặp IV) → 802.11i &amp; EAP (tr. 66–73)
    </text>

    {/* Top: WEP */}
    <rect x="28" y="50" width="804" height="92" rx="12" className="fill-white stroke-rose-400 dark:fill-slate-800/80 dark:stroke-rose-500/70" strokeWidth="1.4" />
    <text x="46" y="70" className="fill-rose-800 dark:fill-rose-200 text-[10.8px] font-bold">WEP — Mã hóa từng frame &amp; Nguyên nhân bị bẻ khóa (tr. 68–70)</text>

    <rect x="46" y="82" width="166" height="44" rx="8" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/60 dark:stroke-amber-400" strokeWidth="1.3" />
    <text x="129" y="101" textAnchor="middle" className="fill-amber-900 dark:fill-amber-100 text-[9.5px] font-bold">{renderSvgMath('K_S (40b) + IV rõ (24b)')}</text>
    <text x="129" y="116" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.8px]">= Khóa ghép 64-bit</text>

    <rect x="242" y="82" width="164" height="44" rx="8" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.3" />
    <text x="324" y="101" textAnchor="middle" className="fill-sky-900 dark:fill-sky-100 text-[9.5px] font-bold">Bộ sinh chuỗi khóa</text>
    <text x="324" y="116" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.8px]">{renderSvgMath('c_i = d_i ⊕ k_i^IV')}</text>

    <rect x="436" y="82" width="194" height="44" rx="8" className="fill-slate-100 stroke-slate-400 dark:fill-slate-900 dark:stroke-slate-500" strokeWidth="1.3" />
    <text x="533" y="100" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9.3px] font-bold">Frame: [Header | IV rõ | Mã+CRC]</text>
    <text x="533" y="116" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[8.6px]">IV 24-bit buộc phải lặp lại</text>

    <rect x="656" y="82" width="158" height="44" rx="8" className="fill-rose-100 stroke-rose-500 dark:fill-rose-950/80 dark:stroke-rose-400" strokeWidth="1.3" />
    <text x="735" y="100" textAnchor="middle" className="fill-rose-900 dark:fill-rose-100 text-[9.3px] font-bold">Lộ khóa XOR</text>
    <text x="735" y="116" textAnchor="middle" className="fill-rose-800 dark:fill-rose-200 text-[8.6px]">k = c XOR d -&gt; giải gói sau</text>

    <line x1="212" y1="104" x2="240" y2="104" stroke="#f59e0b" strokeWidth="1.7" markerEnd="url(#b5j-arrow-amber)" />
    <line x1="406" y1="104" x2="434" y2="104" stroke="#0ea5e9" strokeWidth="1.7" markerEnd="url(#b5j-arrow-sky)" />
    <line x1="630" y1="104" x2="654" y2="104" stroke="#f43f5e" strokeWidth="1.7" markerEnd="url(#b5j-arrow-rose)" />

    {/* Bottom: 802.11i & EAP */}
    <rect x="28" y="156" width="804" height="126" rx="12" className="fill-white stroke-emerald-400 dark:fill-slate-800/80 dark:stroke-emerald-500/70" strokeWidth="1.4" />
    <text x="46" y="176" className="fill-emerald-800 dark:fill-emerald-200 text-[10.8px] font-bold">IEEE 802.11i — 4 giai đoạn (chuỗi khóa MK → PMK → TK) &amp; Giao thức EAP (tr. 72–73)</text>

    {[
      { x: 46, t: '1. Discovery', s: 'STA & AP dò khả năng bảo mật' },
      { x: 244, t: '2. Tạo MK', s: 'STA & AS xác thực (AP trung chuyển)' },
      { x: 442, t: '3. Suy ra PMK', s: 'STA & AS tính -> AS gửi AP' },
      { x: 640, t: '4. Suy ra TK', s: 'STA & AP mã hóa dữ liệu thực' },
    ].map((st, idx) => (
      <g key={st.t}>
        <rect x={st.x} y="188" width="174" height="46" rx="8" className={idx === 3 ? 'fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/80 dark:stroke-emerald-400' : 'fill-sky-50 stroke-sky-300 dark:fill-sky-950/50 dark:stroke-sky-500/60'} strokeWidth="1.3" />
        <text x={st.x + 87} y="207" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">{st.t}</text>
        <text x={st.x + 87} y="223" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.8px]">{st.s}</text>
        {idx < 3 && <line x1={st.x + 174} y1="211" x2={st.x + 196} y2="211" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b5j-arrow-emerald)" />}
      </g>
    ))}

    {/* EAP bar */}
    <rect x="46" y="244" width="372" height="26" rx="6" className="fill-purple-100 stroke-purple-400 dark:fill-purple-950/70 dark:stroke-purple-400" strokeWidth="1.2" />
    <text x="232" y="261" textAnchor="middle" className="fill-purple-900 dark:fill-purple-100 text-[9.5px] font-bold">Chặng 1: Mobile (STA) ↔ AP — EAPoL trên IEEE 802.11</text>

    <rect x="442" y="244" width="372" height="26" rx="6" className="fill-sky-100 stroke-sky-400 dark:fill-sky-950/70 dark:stroke-sky-400" strokeWidth="1.2" />
    <text x="628" y="261" textAnchor="middle" className="fill-sky-900 dark:fill-sky-100 text-[9.5px] font-bold">Chặng 2: AP ↔ AS — RADIUS trên UDP/IP (mạng dây)</text>
  </svg>
);

const CryptosystemModelDiagram: React.FC = () => (
  <svg
    viewBox="0 0 860 280"
    className="w-full h-auto"
    role="img"
    aria-label="Mô hình truyền tin mật mã bộ 5 (P, C, K, E, D) và Nguyên lý Kerckhoffs"
  >
    <ArrowDefs prefix="b6a" />
    <rect
      x="14"
      y="10"
      width="832"
      height="260"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.5"
    />
    <text x="430" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold tracking-wide">
      MÔ HÌNH TRUYỀN TIN MẬT MÃ (P, C, K, E, D) &amp; NGUYÊN LÝ KERCKHOFFS (TR. 26–27, 40–41)
    </text>

    {/* Keys top */}
    <rect x="166" y="52" width="110" height="30" rx="8" className="fill-amber-100 stroke-amber-500 dark:fill-amber-950/70 dark:stroke-amber-400" strokeWidth="1.3" />
    <text x="221" y="71" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[10.5px] font-bold">Khóa K₁ ∈ K</text>
    <line x1="221" y1="82" x2="221" y2="105" stroke="#f59e0b" strokeWidth="1.8" markerEnd="url(#b6a-arrow-amber)" />

    <rect x="584" y="52" width="110" height="30" rx="8" className="fill-amber-100 stroke-amber-500 dark:fill-amber-950/70 dark:stroke-amber-400" strokeWidth="1.3" />
    <text x="639" y="71" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[10.5px] font-bold">Khóa K₂ ∈ K</text>
    <line x1="639" y1="82" x2="639" y2="105" stroke="#f59e0b" strokeWidth="1.8" markerEnd="url(#b6a-arrow-amber)" />

    {/* Main flow */}
    <rect x="30" y="108" width="96" height="52" rx="10" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.5" />
    <text x="78" y="131" textAnchor="middle" className="fill-sky-900 dark:fill-sky-100 text-[11px] font-bold">Người gửi</text>
    <text x="78" y="147" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">(Sender)</text>

    <line x1="126" y1="134" x2="156" y2="134" stroke="#0ea5e9" strokeWidth="1.9" markerEnd="url(#b6a-arrow-sky)" />
    <text x="141" y="125" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9.5px] font-bold">x ∈ P</text>

    <rect x="159" y="108" width="124" height="52" rx="10" className="fill-white stroke-emerald-500 dark:fill-slate-800 dark:stroke-emerald-400" strokeWidth="1.6" />
    <text x="221" y="131" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 text-[11px] font-bold">Mã hóa (E)</text>
    <text x="221" y="148" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">y = e_K₁(x)</text>

    <line x1="283" y1="134" x2="328" y2="134" stroke="#10b981" strokeWidth="1.9" markerEnd="url(#b6a-arrow-emerald)" />
    <text x="305" y="125" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9.5px] font-bold">y ∈ C</text>

    <rect x="331" y="104" width="198" height="60" rx="10" className="fill-rose-50 stroke-rose-400 dark:fill-rose-950/40 dark:stroke-rose-500" strokeDasharray="6 3" strokeWidth="1.5" />
    <text x="430" y="130" textAnchor="middle" className="fill-rose-900 dark:fill-rose-200 text-[10.8px] font-bold">Kênh truyền không an toàn</text>
    <text x="430" y="147" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9.5px]">(Insecured Channel)</text>

    <line x1="529" y1="134" x2="574" y2="134" stroke="#10b981" strokeWidth="1.9" markerEnd="url(#b6a-arrow-emerald)" />
    <text x="551" y="125" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9.5px] font-bold">y ∈ C</text>

    <rect x="577" y="108" width="124" height="52" rx="10" className="fill-white stroke-emerald-500 dark:fill-slate-800 dark:stroke-emerald-400" strokeWidth="1.6" />
    <text x="639" y="131" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 text-[11px] font-bold">Giải mã (D)</text>
    <text x="639" y="148" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">x = d_K₂(y)</text>

    <line x1="701" y1="134" x2="731" y2="134" stroke="#0ea5e9" strokeWidth="1.9" markerEnd="url(#b6a-arrow-sky)" />
    <text x="716" y="125" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9.5px] font-bold">x</text>

    <rect x="734" y="108" width="96" height="52" rx="10" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.5" />
    <text x="782" y="131" textAnchor="middle" className="fill-sky-900 dark:fill-sky-100 text-[11px] font-bold">Người nhận</text>
    <text x="782" y="147" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">(Receiver)</text>

    {/* Enemy below channel */}
    <line x1="430" y1="194" x2="430" y2="167" stroke="#f43f5e" strokeWidth="1.9" markerEnd="url(#b6a-arrow-rose)" />
    <rect x="336" y="196" width="188" height="28" rx="8" className="fill-rose-600 dark:fill-rose-700" />
    <text x="430" y="214" textAnchor="middle" className="fill-white text-[10px] font-bold">Enemy / Eve (Nghe trộm, COA/KPA/CPA)</text>

    {/* Bottom Kerckhoffs + condition bar */}
    <rect x="34" y="232" width="792" height="28" rx="8" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/50 dark:stroke-amber-600" strokeWidth="1.2" />
    <text x="430" y="250" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[9.8px] font-semibold">
      Điều kiện khôi phục: d_K(e_K(x)) = x ∀x ∈ P (e_K phải đơn ánh)  •  Kerckhoffs: Công khai thuật toán E, D — chỉ giữ bí mật KHÓA K
    </text>
  </svg>
);

const CryptoPrimitivesDiagram: React.FC = () => (
  <svg
    viewBox="0 0 860 300"
    className="w-full h-auto"
    role="img"
    aria-label="Đối chiếu 3 phương pháp mật mã: Đối xứng, Bất đối xứng và Hàm băm một chiều"
  >
    <ArrowDefs prefix="b6b" />
    <rect
      x="14"
      y="10"
      width="832"
      height="280"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.5"
    />
    <text x="430" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold tracking-wide">
      3 PHƯƠNG PHÁP MẬT MÃ CỐT LÕI &amp; QUY TRÌNH CHỮ KÝ SỐ (TR. 28–35)
    </text>

    {/* Column 1: Symmetric */}
    <rect x="28" y="50" width="256" height="224" rx="12" className="fill-sky-50/85 stroke-sky-400 dark:fill-sky-950/30 dark:stroke-sky-500/70" strokeWidth="1.5" />
    <text x="156" y="72" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[11px] font-bold">1. Đối xứng (1 khóa bí mật)</text>
    <rect x="52" y="88" width="208" height="32" rx="8" className="fill-white stroke-sky-300 dark:fill-slate-800 dark:stroke-sky-600" strokeWidth="1.2" />
    <text x="156" y="108" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-semibold">Bản rõ x → Mã hóa (K)</text>
    <line x1="156" y1="120" x2="156" y2="140" stroke="#0ea5e9" strokeWidth="1.7" markerEnd="url(#b6b-arrow-sky)" />
    <rect x="52" y="142" width="208" height="30" rx="8" className="fill-sky-100 stroke-sky-400 dark:fill-sky-900/50 dark:stroke-sky-500" strokeWidth="1.2" />
    <text x="156" y="161" textAnchor="middle" className="fill-sky-900 dark:fill-sky-100 text-[10px] font-bold">Bản mã y</text>
    <line x1="156" y1="172" x2="156" y2="192" stroke="#0ea5e9" strokeWidth="1.7" markerEnd="url(#b6b-arrow-sky)" />
    <rect x="52" y="194" width="208" height="32" rx="8" className="fill-white stroke-sky-300 dark:fill-slate-800 dark:stroke-sky-600" strokeWidth="1.2" />
    <text x="156" y="214" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-semibold">Giải mã (cùng K) → Bản rõ x</text>
    <text x="156" y="248" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px] font-medium">DES • 3DES • AES • RC4 • IDEA</text>
    <text x="156" y="263" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9px] font-semibold">Nhanh • Khó phân phối khóa bí mật</text>

    {/* Column 2: Asymmetric */}
    <rect x="302" y="50" width="256" height="224" rx="12" className="fill-emerald-50/85 stroke-emerald-400 dark:fill-emerald-950/30 dark:stroke-emerald-500/70" strokeWidth="1.5" />
    <text x="430" y="72" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[11px] font-bold">2. Bất đối xứng (Cặp Public / Private)</text>
    <rect x="318" y="88" width="224" height="72" rx="8" className="fill-white stroke-emerald-300 dark:fill-slate-800 dark:stroke-emerald-600" strokeWidth="1.2" />
    <text x="430" y="106" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 text-[10px] font-bold">Nhánh A: Mã hóa bảo mật</text>
    <text x="430" y="124" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.4px]">Mã: Public Key người NHẬN</text>
    <text x="430" y="140" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.4px]">Giải: Private Key người NHẬN</text>
    <text x="430" y="154" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.8px]">(RSA • chỉ người nhận mở được)</text>

    <rect x="318" y="168" width="224" height="72" rx="8" className="fill-white stroke-amber-400 dark:fill-slate-800 dark:stroke-amber-500" strokeWidth="1.2" />
    <text x="430" y="186" textAnchor="middle" className="fill-amber-800 dark:fill-amber-200 text-[10px] font-bold">Nhánh B: Tạo Chữ ký số (tr. 35)</text>
    <text x="430" y="203" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.4px]">Băm m (SHA/MD5) → digest</text>
    <text x="430" y="218" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.4px]">Ký: Private Key người GỬI</text>
    <text x="430" y="233" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.8px]">Kiểm: Public Key người GỬI</text>
    <text x="430" y="263" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9px] font-semibold">Lưu ý: Diffie-Hellman là trao đổi khóa</text>

    {/* Column 3: Hash */}
    <rect x="576" y="50" width="256" height="224" rx="12" className="fill-rose-50/85 stroke-rose-400 dark:fill-rose-950/30 dark:stroke-rose-500/70" strokeWidth="1.5" />
    <text x="704" y="72" textAnchor="middle" className="fill-rose-900 dark:fill-rose-200 text-[11px] font-bold">3. Hàm băm một chiều (Không khóa)</text>
    <rect x="600" y="92" width="208" height="36" rx="8" className="fill-white stroke-rose-300 dark:fill-slate-800 dark:stroke-rose-600" strokeWidth="1.2" />
    <text x="704" y="108" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-semibold">Thông điệp m</text>
    <text x="704" y="122" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.8px]">(độ dài bất kỳ)</text>
    <line x1="704" y1="128" x2="704" y2="152" stroke="#f43f5e" strokeWidth="1.8" markerEnd="url(#b6b-arrow-rose)" />
    <rect x="600" y="155" width="208" height="36" rx="8" className="fill-rose-100 stroke-rose-400 dark:fill-rose-900/50 dark:stroke-rose-500" strokeWidth="1.2" />
    <text x="704" y="171" textAnchor="middle" className="fill-rose-900 dark:fill-rose-100 text-[10px] font-bold">Chuỗi băm h = H(m)</text>
    <text x="704" y="185" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[8.8px]">(độ dài cố định: MD5, SHA)</text>
    <rect x="598" y="202" width="212" height="32" rx="8" className="fill-rose-600 dark:fill-rose-700" />
    <text x="704" y="222" textAnchor="middle" className="fill-white text-[9.6px] font-bold">✖ KHÔNG giải ngược được từ h về m</text>
    <text x="704" y="253" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px] font-medium">Kiểm tra toàn vẹn &amp; tạo digest ký số</text>
  </svg>
);

const ClassicalCiphersMapDiagram: React.FC = () => (
  <svg
    viewBox="0 0 860 300"
    className="w-full h-auto"
    role="img"
    aria-label="Sơ đồ tiến hóa 5 hệ mã cổ điển trên Z26: Shift, Affine, Substitution, Vigenère và Hill"
  >
    <ArrowDefs prefix="b6c" />
    <rect
      x="14"
      y="10"
      width="832"
      height="280"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.5"
    />
    <text x="430" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold tracking-wide">
      QUAN HỆ BAO HÀM &amp; TIẾN HÓA 5 HỆ MÃ CỔ ĐIỂN TRÊN Z₂₆ (TR. 51–81)
    </text>

    {/* Left: Nested single-alphabet family */}
    <rect x="30" y="52" width="420" height="220" rx="14" className="fill-sky-50/80 stroke-sky-400 dark:fill-sky-950/25 dark:stroke-sky-500/70" strokeWidth="1.5" />
    <text x="240" y="73" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[10.8px] font-bold">
      NHÓM ĐƠN BẢNG (1 chữ gốc → 1 chữ mã cố định)
    </text>
    <text x="240" y="88" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9.2px] font-semibold">
      Điểm yếu chung: Phân tích tần suất (E, T, TH, THE...)
    </text>

    {/* Substitution outer */}
    <rect x="48" y="98" width="384" height="158" rx="12" className="fill-white stroke-sky-500 dark:fill-slate-800 dark:stroke-sky-400" strokeWidth="1.4" />
    <text x="64" y="117" className="fill-slate-900 dark:fill-white text-[10.5px] font-bold">Substitution Cipher</text>
    <text x="416" y="117" textAnchor="end" className="fill-sky-700 dark:fill-sky-300 text-[9.8px] font-bold">|K| = 26! ≈ 4×10²⁶</text>
    <text x="64" y="132" className="fill-slate-600 dark:fill-slate-300 text-[9px]">Hoán vị tự do 26 chữ • Chống vét cạn nhưng thua phân tích tần suất</text>

    {/* Affine middle */}
    <rect x="68" y="142" width="344" height="102" rx="10" className="fill-amber-50/80 stroke-amber-400 dark:fill-amber-950/35 dark:stroke-amber-500" strokeWidth="1.4" />
    <text x="82" y="160" className="fill-amber-900 dark:fill-amber-200 text-[10.2px] font-bold">Affine Cipher: (ax + b) mod 26</text>
    <text x="398" y="160" textAnchor="end" className="fill-amber-800 dark:fill-amber-300 text-[9.6px] font-bold">|K| = 26×12 = 312</text>
    <text x="82" y="174" className="fill-slate-600 dark:fill-slate-300 text-[8.9px]">Bắt buộc gcd(a, 26) = 1 để song ánh &amp; tồn tại a⁻¹</text>

    {/* Shift inner */}
    <rect x="88" y="184" width="304" height="48" rx="8" className="fill-rose-50 stroke-rose-400 dark:fill-rose-950/50 dark:stroke-rose-500" strokeWidth="1.4" />
    <text x="102" y="203" className="fill-rose-900 dark:fill-rose-200 text-[10px] font-bold">Shift / Caesar (k=3, a=1): (x+k) mod 26</text>
    <text x="378" y="203" textAnchor="end" className="fill-rose-700 dark:fill-rose-300 text-[9.5px] font-bold">|K| = 26</text>
    <text x="102" y="220" className="fill-slate-600 dark:fill-slate-300 text-[8.9px]">Vét cạn trung bình ~13 lần thử (vd ATTACK → RKKRTB)</text>

    {/* Arrows to polyalphabetic / block */}
    <path d="M 450 138 L 490 138 L 490 108 L 512 108" fill="none" stroke="#10b981" strokeWidth="2" markerEnd="url(#b6c-arrow-emerald)" />
    <path d="M 450 198 L 490 198 L 490 220 L 512 220" fill="none" stroke="#a855f7" strokeWidth="2" markerEnd="url(#b6c-arrow-purple)" />

    {/* Right top: Vigenère */}
    <rect x="515" y="54" width="315" height="106" rx="12" className="fill-emerald-50/85 stroke-emerald-500 dark:fill-emerald-950/35 dark:stroke-emerald-400" strokeWidth="1.6" />
    <text x="532" y="76" className="fill-emerald-900 dark:fill-emerald-200 text-[11px] font-bold">Vigenère (Đa bảng — chu kỳ m)</text>
    <text x="532" y="95" className="fill-slate-700 dark:fill-slate-200 text-[9.4px]">• Chạy luân phiên m mã Shift theo từ khóa</text>
    <text x="532" y="111" className="fill-slate-700 dark:fill-slate-200 text-[9.4px]">• |K| = 26ᵐ (vd m=5 → 1,1×10⁷ • HELLO+KEY → RIJVS)</text>
    <text x="532" y="128" className="fill-emerald-800 dark:fill-emerald-300 text-[9.2px] font-semibold">✓ Làm phẳng tần suất ký tự đơn</text>
    <text x="532" y="145" className="fill-rose-700 dark:fill-rose-300 text-[9.2px] font-semibold">✗ Lộ chu kỳ m ⇒ tách thành m bài toán Shift</text>

    {/* Right bottom: Hill */}
    <rect x="515" y="172" width="315" height="100" rx="12" className="fill-purple-50/85 stroke-purple-500 dark:fill-purple-950/35 dark:stroke-purple-400" strokeWidth="1.6" />
    <text x="532" y="194" className="fill-purple-900 dark:fill-purple-200 text-[11px] font-bold">Hill (Khối tuyến tính m×m — 1929)</text>
    <text x="532" y="213" className="fill-slate-700 dark:fill-slate-200 text-[9.4px]">• Trộn khối m chữ qua ma trận K (gcd(det(K), 26)=1)</text>
    <text x="532" y="229" className="fill-slate-700 dark:fill-slate-200 text-[9.4px]">• Vd: HELP → DPLE (đổi 1 chữ đổi cả cặp)</text>
    <text x="532" y="246" className="fill-emerald-800 dark:fill-emerald-300 text-[9.2px] font-semibold">✓ Giấu tần suất đơn (chống COA tốt)</text>
    <text x="532" y="262" className="fill-rose-700 dark:fill-rose-300 text-[9.2px] font-semibold">✗ Tuyến tính ⇒ lộ m cặp KPA là giải sạch K</text>
  </svg>
);

const StreamOtpShannonDiagram: React.FC = () => (
  <svg
    viewBox="0 0 860 280"
    className="w-full h-auto"
    role="img"
    aria-label="Luồng XOR của Mã dòng và One-Time Pad kèm 2 nguyên lý Shannon Confusion và Diffusion"
  >
    <ArrowDefs prefix="b6d" />
    <rect
      x="14"
      y="10"
      width="832"
      height="260"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.5"
    />
    <text x="430" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold tracking-wide">
      MÃ DÒNG / ONE-TIME PAD (XOR) &amp; 2 NGUYÊN LÝ SHANNON (TR. 82–93)
    </text>

    {/* Left panel: Stream/OTP */}
    <rect x="28" y="48" width="496" height="206" rx="12" className="fill-white/90 stroke-sky-400 dark:fill-slate-800/70 dark:stroke-sky-500" strokeWidth="1.5" />
    <text x="276" y="69" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[11px] font-bold">
      Mã dòng nhị phân &amp; One-Time Pad (tr. 83–89)
    </text>

    <rect x="44" y="88" width="118" height="44" rx="8" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/60 dark:stroke-sky-500" strokeWidth="1.2" />
    <text x="103" y="106" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">Bản rõ &apos;A&apos;</text>
    <text x="103" y="122" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9.5px] font-mono">1000001</text>

    <line x1="162" y1="110" x2="188" y2="110" stroke="#0ea5e9" strokeWidth="1.8" markerEnd="url(#b6d-arrow-sky)" />
    <circle cx="206" cy="110" r="16" className="fill-amber-100 stroke-amber-500 dark:fill-amber-950 dark:stroke-amber-400" strokeWidth="1.6" />
    <text x="206" y="115" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[13px] font-bold">⊕</text>

    <line x1="206" y1="158" x2="206" y2="128" stroke="#f59e0b" strokeWidth="1.7" markerEnd="url(#b6d-arrow-amber)" />

    <line x1="222" y1="110" x2="248" y2="110" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b6d-arrow-emerald)" />
    <rect x="251" y="88" width="112" height="44" rx="8" className="fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-500" strokeWidth="1.2" />
    <text x="307" y="106" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">Bản mã &apos;l&apos;</text>
    <text x="307" y="122" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9.5px] font-mono">1101100</text>

    <line x1="363" y1="110" x2="389" y2="110" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b6d-arrow-emerald)" />
    <circle cx="407" cy="110" r="16" className="fill-amber-100 stroke-amber-500 dark:fill-amber-950 dark:stroke-amber-400" strokeWidth="1.6" />
    <text x="407" y="115" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[13px] font-bold">⊕</text>
    <line x1="407" y1="158" x2="407" y2="128" stroke="#f59e0b" strokeWidth="1.7" markerEnd="url(#b6d-arrow-amber)" />

    <line x1="423" y1="110" x2="444" y2="110" stroke="#0ea5e9" strokeWidth="1.8" markerEnd="url(#b6d-arrow-sky)" />
    <rect x="447" y="88" width="64" height="44" rx="8" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/70 dark:stroke-sky-400" strokeWidth="1.2" />
    <text x="479" y="106" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">&apos;A&apos;</text>
    <text x="479" y="122" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[8.5px] font-mono">1000001</text>

    {/* Keystream box */}
    <rect x="148" y="160" width="316" height="28" rx="7" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/60 dark:stroke-amber-500" strokeWidth="1.2" />
    <text x="306" y="178" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[9.6px] font-bold font-mono">
      Dòng khóa z_i = 0101101 (cùng 1 khóa → XOR 2 lần tự hủy)
    </text>

    {/* 3 OTP gold badges */}
    <rect x="44" y="200" width="146" height="38" rx="8" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/60 dark:stroke-emerald-500" strokeWidth="1.2" />
    <text x="117" y="216" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[9.3px] font-bold">1. |K| = |P| = |C|</text>
    <text x="117" y="230" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[8.5px]">Dài đúng bằng văn bản</text>

    <rect x="203" y="200" width="146" height="38" rx="8" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/60 dark:stroke-emerald-500" strokeWidth="1.2" />
    <text x="276" y="216" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[9.3px] font-bold">2. Dùng đúng 1 lần</text>
    <text x="276" y="230" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[8.5px]">Cấm lặp lại cho tin khác</text>

    <rect x="362" y="200" width="146" height="38" rx="8" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/60 dark:stroke-emerald-500" strokeWidth="1.2" />
    <text x="435" y="216" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[9.3px] font-bold">3. Ngẫu nhiên thực</text>
    <text x="435" y="230" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[8.5px]">TRNG (không dùng PRNG)</text>

    {/* Right panel: Shannon */}
    <rect x="542" y="48" width="290" height="206" rx="12" className="fill-white/90 stroke-purple-400 dark:fill-slate-800/70 dark:stroke-purple-500" strokeWidth="1.5" />
    <text x="687" y="69" textAnchor="middle" className="fill-purple-900 dark:fill-purple-200 text-[11px] font-bold">
      Nguyên lý Shannon (tr. 90–92)
    </text>

    <rect x="560" y="84" width="254" height="72" rx="10" className="fill-rose-50 stroke-rose-400 dark:fill-rose-950/45 dark:stroke-rose-500" strokeWidth="1.3" />
    <text x="687" y="104" textAnchor="middle" className="fill-rose-900 dark:fill-rose-200 text-[10.5px] font-bold">Confusion (&quot;lộn xộn&quot;) → THAY THẾ</text>
    <text x="687" y="122" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.2px]">Che giấu quan hệ giữa bản mã và khóa</text>
    <text x="687" y="139" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9px] font-semibold">Vd: Caesar, bảng thay thế, hộp S-box DES</text>

    <rect x="560" y="168" width="254" height="72" rx="10" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/45 dark:stroke-sky-500" strokeWidth="1.3" />
    <text x="687" y="188" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[10.5px] font-bold">Diffusion (&quot;rườm rà&quot;) → HOÁN VỊ</text>
    <text x="687" y="206" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.2px]">Lan tỏa ảnh hưởng bản rõ ra khắp bản mã</text>
    <text x="687" y="223" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9px] font-semibold">Vd: đổi chỗ bit, bảng IP &amp; P trong DES</text>
  </svg>
);

const DesFeistelOverviewDiagram: React.FC = () => (
  <svg
    viewBox="0 0 860 270"
    className="w-full h-auto"
    role="img"
    aria-label="Kiến trúc 3 giai đoạn và 16 vòng Feistel của chuẩn mã dữ liệu DES"
  >
    <ArrowDefs prefix="b6e" />
    <rect
      x="14"
      y="10"
      width="832"
      height="250"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.5"
    />
    <text x="430" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold tracking-wide">
      KIẾN TRÚC 3 GIAI ĐOẠN &amp; 16 VÒNG XÀO CHÉO FEISTEL CỦA DES (TR. 96–102, 118)
    </text>

    {/* Stage boxes left to right */}
    <rect x="28" y="88" width="90" height="58" rx="10" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.5" />
    <text x="73" y="113" textAnchor="middle" className="fill-sky-900 dark:fill-sky-100 text-[10.5px] font-bold">Bản rõ</text>
    <text x="73" y="130" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px] font-mono">64 bit</text>

    <line x1="118" y1="117" x2="138" y2="117" stroke="#0ea5e9" strokeWidth="1.8" markerEnd="url(#b6e-arrow-sky)" />

    <rect x="141" y="80" width="92" height="74" rx="10" className="fill-white stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-500" strokeWidth="1.4" />
    <text x="187" y="102" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10.5px] font-bold">Bước 1: IP</text>
    <text x="187" y="119" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.8px]">Đổi chỗ cố định</text>
    <text x="187" y="133" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.8px]">(bit 58 → vị trí 1)</text>
    <text x="187" y="147" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.3px]">không khóa</text>

    <line x1="233" y1="117" x2="253" y2="117" stroke="#0ea5e9" strokeWidth="1.8" markerEnd="url(#b6e-arrow-sky)" />

    {/* Split */}
    <rect x="256" y="76" width="68" height="36" rx="7" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/60 dark:stroke-sky-500" strokeWidth="1.3" />
    <text x="290" y="99" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[9.8px] font-bold">L₀ (32b)</text>
    <rect x="256" y="122" width="68" height="36" rx="7" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/60 dark:stroke-amber-500" strokeWidth="1.3" />
    <text x="290" y="145" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[9.8px] font-bold">R₀ (32b)</text>

    <line x1="324" y1="94" x2="346" y2="94" stroke="#0ea5e9" strokeWidth="1.6" markerEnd="url(#b6e-arrow-sky)" />
    <line x1="324" y1="140" x2="346" y2="140" stroke="#f59e0b" strokeWidth="1.6" markerEnd="url(#b6e-arrow-amber)" />

    {/* 16 Feistel rounds */}
    <rect x="349" y="64" width="210" height="106" rx="12" className="fill-emerald-50/90 stroke-emerald-500 dark:fill-emerald-950/40 dark:stroke-emerald-400" strokeWidth="1.8" />
    <text x="454" y="86" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[10.8px] font-bold">Bước 2: 16 vòng Feistel</text>
    <rect x="363" y="96" width="182" height="30" rx="7" className="fill-white stroke-emerald-300 dark:fill-slate-800 dark:stroke-emerald-600" strokeWidth="1.1" />
    <text x="454" y="115" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.5px] font-mono">Lᵢ = Rᵢ₋₁</text>
    <rect x="363" y="132" width="182" height="30" rx="7" className="fill-white stroke-emerald-300 dark:fill-slate-800 dark:stroke-emerald-600" strokeWidth="1.1" />
    <text x="454" y="151" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.5px] font-mono">Rᵢ = Lᵢ₋₁ ⊕ f(Rᵢ₋₁, Kᵢ)</text>

    <line x1="559" y1="117" x2="579" y2="117" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b6e-arrow-emerald)" />

    {/* Swap R16 L16 */}
    <rect x="582" y="82" width="76" height="70" rx="10" className="fill-rose-50 stroke-rose-400 dark:fill-rose-950/45 dark:stroke-rose-500" strokeWidth="1.4" />
    <text x="620" y="106" textAnchor="middle" className="fill-rose-900 dark:fill-rose-200 text-[10px] font-bold">Tráo cuối</text>
    <text x="620" y="124" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9.8px] font-bold font-mono">R₁₆ L₁₆</text>
    <text x="620" y="140" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.4px]">(đổi chỗ 2 nửa)</text>

    <line x1="658" y1="117" x2="678" y2="117" stroke="#f43f5e" strokeWidth="1.8" markerEnd="url(#b6e-arrow-rose)" />

    <rect x="681" y="88" width="60" height="58" rx="10" className="fill-white stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-500" strokeWidth="1.4" />
    <text x="711" y="114" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10.8px] font-bold">IP⁻¹</text>
    <text x="711" y="130" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.4px]">ngược IP</text>

    <line x1="741" y1="117" x2="758" y2="117" stroke="#0ea5e9" strokeWidth="1.8" markerEnd="url(#b6e-arrow-sky)" />

    <rect x="761" y="88" width="72" height="58" rx="10" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/70 dark:stroke-emerald-400" strokeWidth="1.5" />
    <text x="797" y="113" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-100 text-[10.5px] font-bold">Bản mã</text>
    <text x="797" y="130" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9.5px] font-mono">64 bit</text>

    {/* Bottom decrypt reversal banner */}
    <rect x="34" y="192" width="792" height="48" rx="10" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/45 dark:stroke-amber-600" strokeWidth="1.3" />
    <text x="430" y="212" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[10.3px] font-bold">
      Ưu điểm Feistel khi Giải mã (tr. 118): KHÔNG cần làm mạch ngược cho hàm f hay S-box!
    </text>
    <text x="430" y="229" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.5px]">
      Mã hóa: nạp khóa K₁ → K₂ → ... → K₁₆   •   Giải mã: chạy đúng y hệt bộ máy đó, chỉ nạp ngược K₁₆ → K₁₅ → ... → K₁ (K₁₇₋ᵢ)
    </text>
  </svg>
);

const DesFAndKeyScheduleDiagram: React.FC = () => (
  <svg
    viewBox="0 0 860 318"
    className="w-full h-auto"
    role="img"
    aria-label="Chi tiết 4 bước hàm f với hộp S-box và lịch sinh 16 khóa vòng PC-1/PC-2 của DES"
  >
    <ArrowDefs prefix="b6f" />
    <rect
      x="14"
      y="10"
      width="832"
      height="298"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.5"
    />
    <text x="430" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold tracking-wide">
      BÊN TRONG HÀM f(Rᵢ₋₁, Kᵢ) &amp; LỊCH SINH 16 KHÓA VÒNG DES (TR. 103–117)
    </text>

    {/* Left: f function */}
    <rect x="28" y="48" width="510" height="244" rx="12" className="fill-white/90 stroke-emerald-400 dark:fill-slate-800/70 dark:stroke-emerald-500" strokeWidth="1.5" />
    <text x="283" y="70" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[11px] font-bold">
      4 công đoạn hàm f (vào 32b + khóa 48b → ra 32b)
    </text>

    {[
      { x: 42, t: '1. Mở rộng E', s: '32 → 48 bit', c: 'fill-sky-50 stroke-sky-400 dark:fill-sky-950/50 dark:stroke-sky-500' },
      { x: 166, t: '2. XOR Kᵢ', s: 'chia 8 mẩu 6b', c: 'fill-amber-50 stroke-amber-400 dark:fill-amber-950/50 dark:stroke-amber-500' },
      { x: 290, t: '3. 8 S-box', s: '6 → 4 bit (phi tuyến)', c: 'fill-rose-50 stroke-rose-400 dark:fill-rose-950/50 dark:stroke-rose-500' },
      { x: 414, t: '4. Hoán vị P', s: '32 → 32 bit', c: 'fill-purple-50 stroke-purple-400 dark:fill-purple-950/50 dark:stroke-purple-500' },
    ].map((b, i) => (
      <g key={b.t}>
        <rect x={b.x} y="88" width="108" height="58" rx="9" className={b.c} strokeWidth="1.4" />
        <text x={b.x + 54} y="112" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">{b.t}</text>
        <text x={b.x + 54} y="130" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.8px]">{b.s}</text>
        {i < 3 && <line x1={b.x + 108} y1="117" x2={b.x + 122} y2="117" stroke="#10b981" strokeWidth="1.7" markerEnd="url(#b6f-arrow-emerald)" />}
      </g>
    ))}

    {/* S-box example box */}
    <rect x="42" y="166" width="480" height="112" rx="10" className="fill-rose-50/80 stroke-rose-300 dark:fill-rose-950/35 dark:stroke-rose-500/70" strokeWidth="1.3" />
    <text x="282" y="186" textAnchor="middle" className="fill-rose-900 dark:fill-rose-200 text-[10.2px] font-bold">
      Ví dụ tra bảng S₁ (4 hàng × 16 cột) với mẩu 6 bit B₁ = 011000 (tr. 112)
    </text>

    {/* 6 bit visual */}
    {[
      { x: 112, bit: '0', role: 'b₁', outer: true },
      { x: 158, bit: '1', role: 'b₂', outer: false },
      { x: 204, bit: '1', role: 'b₃', outer: false },
      { x: 250, bit: '0', role: 'b₄', outer: false },
      { x: 296, bit: '0', role: 'b₅', outer: false },
      { x: 342, bit: '0', role: 'b₆', outer: true },
    ].map((cell) => (
      <g key={cell.role}>
        <rect
          x={cell.x}
          y="198"
          width="40"
          height="32"
          rx="6"
          className={
            cell.outer
              ? 'fill-rose-600 stroke-rose-700 dark:fill-rose-600 dark:stroke-rose-400'
              : 'fill-sky-100 stroke-sky-500 dark:fill-sky-900/70 dark:stroke-sky-400'
          }
          strokeWidth="1.3"
        />
        <text x={cell.x + 20} y="219" textAnchor="middle" className={cell.outer ? 'fill-white text-[13px] font-bold font-mono' : 'fill-sky-900 dark:fill-sky-100 text-[13px] font-bold font-mono'}>
          {cell.bit}
        </text>
        <text x={cell.x + 20} y="242" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.5px] font-mono">{cell.role}</text>
      </g>
    ))}

    <text x="410" y="211" className="fill-rose-800 dark:fill-rose-200 text-[9.5px] font-bold">→ S₁(0, 12)</text>
    <text x="410" y="227" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-bold font-mono">= 5 = 0101₂</text>

    <text x="282" y="264" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.3px]">
      2 bit ngoài (b₁b₆) = 00₂ ⇒ <tspan className="font-bold">Hàng 0</tspan>   •   4 bit giữa (b₂b₃b₄b₅) = 1100₂ ⇒ <tspan className="font-bold">Cột 12</tspan>   (Confusion phi tuyến duy nhất!)
    </text>

    {/* Right: Key Schedule */}
    <rect x="556" y="48" width="276" height="244" rx="12" className="fill-white/90 stroke-amber-400 dark:fill-slate-800/70 dark:stroke-amber-500" strokeWidth="1.5" />
    <text x="694" y="70" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[11px] font-bold">
      Lịch sinh 16 khóa con (tr. 114–117)
    </text>

    <rect x="594" y="84" width="200" height="32" rx="8" className="fill-amber-100 stroke-amber-500 dark:fill-amber-950/70 dark:stroke-amber-400" strokeWidth="1.3" />
    <text x="694" y="104" textAnchor="middle" className="fill-amber-900 dark:fill-amber-100 text-[10px] font-bold">Khóa gốc K (64 bit)</text>
    <line x1="694" y1="116" x2="694" y2="132" stroke="#f59e0b" strokeWidth="1.7" markerEnd="url(#b6f-arrow-amber)" />

    <rect x="576" y="135" width="236" height="34" rx="8" className="fill-slate-50 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-500" strokeWidth="1.2" />
    <text x="694" y="150" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9.6px] font-bold">PC-1: Bỏ 8 bit parity (8,16,…,64)</text>
    <text x="694" y="163" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.8px]">Còn 56 bit → C₀ (28b) | D₀ (28b)</text>
    <line x1="694" y1="169" x2="694" y2="185" stroke="#f59e0b" strokeWidth="1.7" markerEnd="url(#b6f-arrow-amber)" />

    <rect x="576" y="188" width="236" height="32" rx="8" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/50 dark:stroke-sky-500" strokeWidth="1.2" />
    <text x="694" y="208" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[9.6px] font-bold">Dịch vòng trái LSᵢ (mỗi vòng)</text>
    <line x1="694" y1="220" x2="694" y2="236" stroke="#f59e0b" strokeWidth="1.7" markerEnd="url(#b6f-arrow-amber)" />

    <rect x="576" y="239" width="236" height="36" rx="8" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/60 dark:stroke-emerald-400" strokeWidth="1.3" />
    <text x="694" y="255" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-100 text-[9.8px] font-bold">PC-2: Nén chọn 48 bit → Kᵢ</text>
    <text x="694" y="269" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[8.6px]">Lặp 16 vòng (K₁..K₁₆)</text>

    {/* Arrow K_i to XOR */}
    <path d="M 576 257 L 548 257 L 548 156 L 220 156 L 220 148" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5 3" markerEnd="url(#b6f-arrow-amber)" />
  </svg>
);

const Des3DesPropertiesDiagram: React.FC = () => (
  <svg
    viewBox="0 0 860 286"
    className="w-full h-auto"
    role="img"
    aria-label="Cơ chế Triple-DES E-D-E và 3 đặc điểm nội tại của DES: Tính chất bù, khóa yếu, khóa nửa yếu"
  >
    <ArrowDefs prefix="b6g" />
    <rect
      x="14"
      y="10"
      width="832"
      height="266"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.5"
    />
    <text x="430" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold tracking-wide">
      TRIPLE-DES (E–D–E) &amp; 3 ĐẶC ĐIỂM NỘI TẠI CỦA DES (TR. 119–121)
    </text>

    {/* Top: Triple-DES E-D-E */}
    <rect x="28" y="48" width="804" height="108" rx="12" className="fill-white/90 stroke-emerald-400 dark:fill-slate-800/70 dark:stroke-emerald-500" strokeWidth="1.5" />
    <text x="430" y="68" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[10.8px] font-bold">
      Triple-DES với 2 khóa 56 bit (K₁, K₂): Mã hóa (E) → Giải mã (D) → Mã hóa (E) (tr. 121)
    </text>

    <rect x="46" y="82" width="110" height="44" rx="8" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/60 dark:stroke-sky-500" strokeWidth="1.2" />
    <text x="101" y="101" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">&quot;PIN 8899&quot;</text>
    <text x="101" y="117" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.8px]">Bản rõ P</text>

    <line x1="156" y1="104" x2="180" y2="104" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b6g-arrow-emerald)" />

    <rect x="183" y="80" width="132" height="48" rx="9" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/70 dark:stroke-emerald-400" strokeWidth="1.4" />
    <text x="249" y="101" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-100 text-[10.2px] font-bold">Trạm 1: Mã E(K₁)</text>
    <text x="249" y="117" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[8.8px]">ra chuỗi rối X₁</text>

    <line x1="315" y1="104" x2="341" y2="104" stroke="#f59e0b" strokeWidth="1.8" markerEnd="url(#b6g-arrow-amber)" />

    <rect x="344" y="80" width="136" height="48" rx="9" className="fill-amber-100 stroke-amber-500 dark:fill-amber-950/70 dark:stroke-amber-400" strokeWidth="1.4" />
    <text x="412" y="101" textAnchor="middle" className="fill-amber-900 dark:fill-amber-100 text-[10.2px] font-bold">Trạm 2: Giải D(K₂)</text>
    <text x="412" y="117" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[8.8px]">K₂≠K₁ ⇒ rối thêm X₂</text>

    <line x1="480" y1="104" x2="506" y2="104" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b6g-arrow-emerald)" />

    <rect x="509" y="80" width="132" height="48" rx="9" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/70 dark:stroke-emerald-400" strokeWidth="1.4" />
    <text x="575" y="101" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-100 text-[10.2px] font-bold">Trạm 3: Mã E(K₁)</text>
    <text x="575" y="117" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[8.8px]">khóa lần 3 → C</text>

    <line x1="641" y1="104" x2="665" y2="104" stroke="#0ea5e9" strokeWidth="1.8" markerEnd="url(#b6g-arrow-sky)" />

    <rect x="668" y="82" width="146" height="44" rx="8" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/70 dark:stroke-sky-400" strokeWidth="1.3" />
    <text x="741" y="101" textAnchor="middle" className="fill-sky-900 dark:fill-sky-100 text-[9.6px] font-bold">K₁ = K₂ = K</text>
    <text x="741" y="116" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[8.6px]">⇒ Tương thích ATM DES cũ!</text>

    <text x="430" y="146" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">
      Lưu ý 2 tầng: tr. 121 mô tả bản 2 khóa (112 bit) • tr. 31 ghi bản 3 khóa (168 bit danh nghĩa, an toàn hiệu dụng ~112 bit).
    </text>

    {/* Bottom: 3 DES properties cards */}
    <rect x="28" y="170" width="256" height="90" rx="12" className="fill-rose-50/90 stroke-rose-400 dark:fill-rose-950/35 dark:stroke-rose-500" strokeWidth="1.4" />
    <text x="156" y="191" textAnchor="middle" className="fill-rose-900 dark:fill-rose-200 text-[10.5px] font-bold">1. Tính chất bù (tr. 119)</text>
    <text x="156" y="210" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.6px] font-mono">E_K(P)=C ⇔ E_K̄(P̄)=C̄</text>
    <text x="156" y="229" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">Đảo bit 0↔1 giúp hacker (có CPA)</text>
    <text x="156" y="245" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9.2px] font-bold">giảm vét cạn 2 lần (2⁵⁶ → 2⁵⁵)</text>

    <rect x="302" y="170" width="256" height="90" rx="12" className="fill-amber-50/90 stroke-amber-400 dark:fill-amber-950/35 dark:stroke-amber-500" strokeWidth="1.4" />
    <text x="430" y="191" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[10.5px] font-bold">2. 4 khóa yếu (tr. 120)</text>
    <text x="430" y="210" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.6px] font-mono">E_K(E_K(P)) = P  (E_K = D_K)</text>
    <text x="430" y="229" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">16 khóa vòng giống hệt nhau</text>
    <text x="430" y="245" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[9.2px] font-bold">Mã 2 lần bằng chính K lại tự giải mã</text>

    <rect x="576" y="170" width="256" height="90" rx="12" className="fill-purple-50/90 stroke-purple-400 dark:fill-purple-950/35 dark:stroke-purple-500" strokeWidth="1.4" />
    <text x="704" y="191" textAnchor="middle" className="fill-purple-900 dark:fill-purple-200 text-[10.5px] font-bold">3. 6 cặp khóa nửa yếu (tr. 120)</text>
    <text x="704" y="210" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.6px] font-mono">E_K₁(E_K₂(P)) = P (E_K₁ = D_K₂)</text>
    <text x="704" y="229" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">Khóa vòng K₁ ngược y hệt K₂ (12 khóa)</text>
    <text x="704" y="245" textAnchor="middle" className="fill-purple-800 dark:fill-purple-300 text-[9.2px] font-bold">Cho 16 khóa đặc biệt vào danh sách đen</text>
  </svg>
);

const RiskApproachesDiagram: React.FC = () => (
  <svg
    viewBox="0 0 860 300"
    className="w-full h-auto"
    role="img"
    aria-label="So sánh 4 phương pháp tiếp cận đánh giá rủi ro ATTT: Đường cơ sở, Không chính thức, Phân tích chi tiết và Kết hợp"
  >
    <ArrowDefs prefix="b7a" />
    <rect
      x="14"
      y="10"
      width="832"
      height="280"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.5"
    />
    <text x="430" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold tracking-wide">
      4 PHƯƠNG PHÁP ĐÁNH GIÁ RỦI RO ATTT THEO QUY MÔ &amp; CHI PHÍ (TR. 3–5, SL. 10–18)
    </text>

    {/* Top row: 3 standalone approaches as ascending steps */}
    <rect x="34" y="78" width="234" height="84" rx="12" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/50 dark:stroke-sky-500" strokeWidth="1.5" />
    <text x="151" y="100" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[11px] font-bold">1. Đường cơ sở (Baseline)</text>
    <text x="151" y="119" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.5px]">Áp bộ chuẩn &amp; best practices chung</text>
    <text x="151" y="135" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9px]">Chi phí thấp • Nhân bản nhanh</text>
    <text x="151" y="151" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9px] font-bold">Quy mô: Nhỏ</text>

    <line x1="268" y1="112" x2="309" y2="104" stroke="#0ea5e9" strokeWidth="1.7" markerEnd="url(#b7a-arrow-sky)" />

    <rect x="313" y="64" width="234" height="98" rx="12" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/45 dark:stroke-amber-500" strokeWidth="1.5" />
    <text x="430" y="88" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[11px] font-bold">2. Không chính thức (Informal)</text>
    <text x="430" y="108" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.5px]">Kinh nghiệm chuyên gia nội bộ / tư vấn</text>
    <text x="430" y="124" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9px]">Không toàn diện • Nhanh &amp; sát hơn</text>
    <text x="430" y="140" textAnchor="middle" className="fill-rose-600 dark:fill-rose-300 text-[8.7px]">Dễ sót rủi ro / cảm tính cá nhân</text>
    <text x="430" y="154" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[9px] font-bold">Quy mô: Nhỏ &amp; Vừa</text>

    <line x1="547" y1="98" x2="588" y2="90" stroke="#f59e0b" strokeWidth="1.7" markerEnd="url(#b7a-arrow-amber)" />

    <rect x="592" y="50" width="234" height="112" rx="12" className="fill-rose-50 stroke-rose-400 dark:fill-rose-950/45 dark:stroke-rose-500" strokeWidth="1.5" />
    <text x="709" y="75" textAnchor="middle" className="fill-rose-900 dark:fill-rose-200 text-[11px] font-bold">3. Phân tích chi tiết (Detailed)</text>
    <text x="709" y="96" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.5px]">Đánh giá toàn diện, chính thức (9 bước)</text>
    <text x="709" y="112" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9px]">Lý giải rõ chi phí • Hồ sơ nâng cấp tốt</text>
    <text x="709" y="128" textAnchor="middle" className="fill-rose-600 dark:fill-rose-300 text-[8.7px]">Tốn thời gian, nguồn lực, chuyên gia cao</text>
    <text x="709" y="149" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 text-[9px] font-bold">Chính phủ / Lớn / Hạ tầng QG</text>

    {/* Axis hint */}
    <text x="34" y="64" className="fill-slate-500 dark:fill-slate-400 text-[8.8px] font-semibold">↑ Chi phí &amp; độ chi tiết tăng dần →</text>

    {/* Dashed vertical mapping arrows */}
    <line x1="151" y1="202" x2="151" y2="166" stroke="#10b981" strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#b7a-arrow-emerald)" />
    <line x1="430" y1="202" x2="430" y2="166" stroke="#10b981" strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#b7a-arrow-emerald)" />
    <line x1="709" y1="202" x2="709" y2="166" stroke="#10b981" strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#b7a-arrow-emerald)" />

    {/* Bottom row: Combined approach */}
    <rect x="28" y="190" width="804" height="86" rx="14" className="fill-emerald-50/85 stroke-emerald-500 dark:fill-emerald-950/30 dark:stroke-emerald-500" strokeWidth="1.6" />
    <text x="430" y="210" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[10.8px] font-bold">
      4. PHƯƠNG PHÁP KẾT HỢP (COMBINED) — QUY MÔ VỪA &amp; LỚN (SL. 17–18)
    </text>

    <rect x="46" y="220" width="210" height="44" rx="9" className="fill-white stroke-emerald-400 dark:fill-slate-800 dark:stroke-emerald-500" strokeWidth="1.3" />
    <text x="151" y="238" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[9.8px] font-bold">Tầng 1: Baseline</text>
    <text x="151" y="253" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.8px]">Phủ nhanh toàn hệ thống</text>

    <line x1="256" y1="242" x2="321" y2="242" stroke="#10b981" strokeWidth="1.9" markerEnd="url(#b7a-arrow-emerald)" />

    <rect x="325" y="220" width="210" height="44" rx="9" className="fill-white stroke-emerald-400 dark:fill-slate-800 dark:stroke-emerald-500" strokeWidth="1.3" />
    <text x="430" y="238" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[9.8px] font-bold">Tầng 2: Informal</text>
    <text x="430" y="253" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.8px]">Thành phần rủi ro cao / trọng yếu</text>

    <line x1="535" y1="242" x2="600" y2="242" stroke="#10b981" strokeWidth="1.9" markerEnd="url(#b7a-arrow-emerald)" />

    <rect x="604" y="220" width="210" height="44" rx="9" className="fill-white stroke-emerald-400 dark:fill-slate-800 dark:stroke-emerald-500" strokeWidth="1.3" />
    <text x="709" y="238" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[9.8px] font-bold">Tầng 3: Detailed</text>
    <text x="709" y="253" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.8px]">Đánh giá toàn diện hệ thống</text>
  </svg>
);

const NineStepRiskAnalysisDiagram: React.FC = () => (
  <svg
    viewBox="0 0 860 326"
    className="w-full h-auto"
    role="img"
    aria-label="Lưu đồ 3 chặng của quy trình 9 bước phân tích chi tiết rủi ro ATTT"
  >
    <ArrowDefs prefix="b7b" />
    <rect
      x="14"
      y="10"
      width="832"
      height="306"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.5"
    />
    <text x="430" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold tracking-wide">
      QUY TRÌNH 9 BƯỚC PHÂN TÍCH CHI TIẾT RỦI RO ATTT — NIST SP 800-30 (TR. 5–7, SL. 19–27)
    </text>

    {/* Stage 1 container */}
    <rect x="28" y="48" width="214" height="236" rx="12" className="fill-sky-50/80 stroke-sky-400 dark:fill-sky-950/30 dark:stroke-sky-500" strokeWidth="1.4" />
    <text x="135" y="68" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[10.2px] font-bold">CHẶNG 1: NỀN TẢNG (B1–B4)</text>

    <rect x="42" y="78" width="186" height="42" rx="8" className="fill-white stroke-sky-400 dark:fill-slate-800 dark:stroke-sky-500" strokeWidth="1.2" />
    <text x="135" y="96" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9.6px] font-bold">B1: Mô tả đặc điểm hệ thống</text>
    <text x="135" y="110" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.4px]">Ranh giới • Trọng yếu • Nhạy cảm</text>

    <rect x="42" y="128" width="186" height="42" rx="8" className="fill-white stroke-sky-400 dark:fill-slate-800 dark:stroke-sky-500" strokeWidth="1.2" />
    <text x="135" y="146" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9.6px] font-bold">B2: Nhận dạng mối đe dọa</text>
    <text x="135" y="160" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.4px]">Lịch sử • Tổ chức ATTT • Báo chí</text>

    <rect x="42" y="178" width="186" height="42" rx="8" className="fill-white stroke-sky-400 dark:fill-slate-800 dark:stroke-sky-500" strokeWidth="1.2" />
    <text x="135" y="196" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9.6px] font-bold">B3: Nhận dạng lỗ hổng</text>
    <text x="135" y="210" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.4px]">Kiểm toán • Test an ninh • ĐGRR cũ</text>

    <rect x="42" y="228" width="186" height="44" rx="8" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/50 dark:stroke-amber-500" strokeWidth="1.2" />
    <text x="135" y="246" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[9.6px] font-bold">B4: Phân tích kiểm soát</text>
    <text x="135" y="261" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[8.3px]">Hiện có &amp; Đã lập kế hoạch</text>

    {/* Stage 2 container */}
    <rect x="284" y="48" width="302" height="236" rx="12" className="fill-amber-50/75 stroke-amber-400 dark:fill-amber-950/25 dark:stroke-amber-500" strokeWidth="1.4" />
    <text x="435" y="68" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[10.2px] font-bold">CHẶNG 2: ĐỊNH LƯỢNG RỦI RO (B5–B7)</text>

    <rect x="298" y="84" width="136" height="62" rx="9" className="fill-white stroke-amber-400 dark:fill-slate-800 dark:stroke-amber-500" strokeWidth="1.2" />
    <text x="366" y="106" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9.8px] font-bold">B6: Phân tích</text>
    <text x="366" y="120" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9.8px] font-bold">ảnh hưởng</text>
    <text x="366" y="136" textAnchor="middle" className="fill-rose-600 dark:fill-rose-300 text-[8.4px] font-semibold">Vi phạm CIA tài sản</text>

    <rect x="298" y="168" width="136" height="62" rx="9" className="fill-white stroke-amber-400 dark:fill-slate-800 dark:stroke-amber-500" strokeWidth="1.2" />
    <text x="366" y="190" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9.8px] font-bold">B5: Xác định</text>
    <text x="366" y="204" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9.8px] font-bold">xác suất rủi ro</text>
    <text x="366" y="220" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[8.3px]">B2 + B3 + KS hiện có</text>

    <rect x="456" y="124" width="116" height="72" rx="10" className="fill-rose-100 stroke-rose-500 dark:fill-rose-950/60 dark:stroke-rose-400" strokeWidth="1.5" />
    <text x="514" y="148" textAnchor="middle" className="fill-rose-900 dark:fill-rose-100 text-[10px] font-bold">B7: Xác định</text>
    <text x="514" y="162" textAnchor="middle" className="fill-rose-900 dark:fill-rose-100 text-[10px] font-bold">các rủi ro</text>
    <text x="514" y="180" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[8.5px]">Mức rủi ro liên quan</text>

    {/* Stage 3 container */}
    <rect x="628" y="48" width="204" height="236" rx="12" className="fill-emerald-50/80 stroke-emerald-400 dark:fill-emerald-950/25 dark:stroke-emerald-500" strokeWidth="1.4" />
    <text x="730" y="68" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[10.2px] font-bold">CHẶNG 3: HỒ SƠ (B8–B9)</text>

    <rect x="644" y="96" width="172" height="62" rx="9" className="fill-white stroke-emerald-500 dark:fill-slate-800 dark:stroke-emerald-400" strokeWidth="1.4" />
    <text x="730" y="117" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[9.8px] font-bold">B8: Đề xuất kiểm soát</text>
    <text x="730" y="133" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.5px]">Khuyến nghị xử lý rủi ro</text>
    <text x="730" y="148" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[8.2px] font-bold">Vào ngoài: Không</text>

    <line x1="730" y1="158" x2="730" y2="188" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b7b-arrow-emerald)" />

    <rect x="644" y="192" width="172" height="64" rx="9" className="fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/70 dark:stroke-emerald-400" strokeWidth="1.5" />
    <text x="730" y="213" textAnchor="middle" className="fill-emerald-950 dark:fill-emerald-100 text-[9.8px] font-bold">B9: Viết tài liệu kết quả</text>
    <text x="730" y="229" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 text-[8.8px] font-semibold">Báo cáo đánh giá rủi ro</text>
    <text x="730" y="245" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[8.2px] font-bold">Vào ngoài: Không</text>

    {/* Connectors Stage 1 -> Stage 2 */}
    <path d="M 228 99 L 294 99" fill="none" stroke="#0ea5e9" strokeWidth="1.7" markerEnd="url(#b7b-arrow-sky)" />
    <path d="M 228 149 L 260 149 Q 266 149 266 155 L 266 178 Q 266 184 272 184 L 294 184" fill="none" stroke="#0ea5e9" strokeWidth="1.6" markerEnd="url(#b7b-arrow-sky)" />
    <path d="M 228 199 L 294 199" fill="none" stroke="#0ea5e9" strokeWidth="1.6" markerEnd="url(#b7b-arrow-sky)" />
    <path d="M 228 242 L 266 242 Q 272 242 272 236 L 272 222 Q 272 216 278 216 L 294 216" fill="none" stroke="#f59e0b" strokeWidth="1.6" markerEnd="url(#b7b-arrow-amber)" />
    {/* B4 -> B7 (controls existing & planned) */}
    <path d="M 228 258 L 514 258 L 514 200" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5 3" markerEnd="url(#b7b-arrow-amber)" />
    <text x="372" y="272" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[8px] font-semibold">KS hiện có &amp; kế hoạch → B7</text>

    {/* Inside Stage 2 -> B7 */}
    <path d="M 434 115 L 444 115 L 444 146 L 452 146" fill="none" stroke="#f43f5e" strokeWidth="1.7" markerEnd="url(#b7b-arrow-rose)" />
    <path d="M 434 199 L 444 199 L 444 174 L 452 174" fill="none" stroke="#f43f5e" strokeWidth="1.7" markerEnd="url(#b7b-arrow-rose)" />

    {/* B7 -> B8 */}
    <path d="M 572 160 L 606 160 L 606 127 L 640 127" fill="none" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b7b-arrow-emerald)" />

    {/* Footnote */}
    <text x="430" y="303" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">
      Lưu ý: B4 = kiểm kê kiểm soát hiện có/kế hoạch • B8 = đề xuất kiểm soát mới (chưa phải bước thực thi tại 5.1.4).
    </text>
  </svg>
);

const ControlMatrixDiagram: React.FC = () => (
  <svg
    viewBox="0 0 860 304"
    className="w-full h-auto"
    role="img"
    aria-label="Ma trận 2 trục trực giao phân loại 6 nhóm kiểm soát ATTT: Bản chất thực thi và Chức năng tác động"
  >
    <ArrowDefs prefix="b7c" />
    <rect
      x="14"
      y="10"
      width="832"
      height="284"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.5"
    />
    <text x="430" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold tracking-wide">
      MA TRẬN 2 TRỤC PHÂN LOẠI 6 NHÓM KIỂM SOÁT ATTT (TR. 8–9, SL. 29–35)
    </text>

    {/* Column headers (Axis 2: Function) */}
    <rect x="28" y="48" width="166" height="40" rx="8" className="fill-slate-200 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.2" />
    <text x="111" y="65" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[8.8px] font-bold">TRỤC 1: BẢN CHẤT ↓</text>
    <text x="111" y="79" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.6px] font-semibold">TRỤC 2: CHỨC NĂNG →</text>

    <rect x="204" y="48" width="202" height="40" rx="8" className="fill-sky-100 stroke-sky-400 dark:fill-sky-950/70 dark:stroke-sky-500" strokeWidth="1.3" />
    <text x="305" y="66" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[10px] font-bold">Hỗ trợ (Supportive)</text>
    <text x="305" y="80" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[8.5px]">Lớp nền dùng chung</text>

    <rect x="416" y="48" width="202" height="40" rx="8" className="fill-emerald-100 stroke-emerald-400 dark:fill-emerald-950/70 dark:stroke-emerald-500" strokeWidth="1.3" />
    <text x="517" y="66" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[10px] font-bold">Ngăn ngừa (Preventive)</text>
    <text x="517" y="80" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[8.5px]">Chặn trước khi vi phạm</text>

    <rect x="628" y="48" width="204" height="40" rx="8" className="fill-rose-100 stroke-rose-400 dark:fill-rose-950/70 dark:stroke-rose-500" strokeWidth="1.3" />
    <text x="730" y="66" textAnchor="middle" className="fill-rose-900 dark:fill-rose-200 text-[9.6px] font-bold">Phát hiện &amp; Phục hồi</text>
    <text x="730" y="80" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[8.5px]">Cảnh báo &amp; khôi phục tài nguyên</text>

    {/* Row 1: Management */}
    <rect x="28" y="96" width="166" height="54" rx="8" className="fill-purple-100 stroke-purple-400 dark:fill-purple-950/60 dark:stroke-purple-500" strokeWidth="1.3" />
    <text x="111" y="119" textAnchor="middle" className="fill-purple-900 dark:fill-purple-200 text-[10px] font-bold">Quản lý</text>
    <text x="111" y="135" textAnchor="middle" className="fill-purple-700 dark:fill-purple-300 text-[8.4px]">Chính sách, chuẩn, kế hoạch</text>

    <rect x="204" y="96" width="202" height="54" rx="8" className="fill-white stroke-slate-300 dark:fill-slate-800/80 dark:stroke-slate-600" strokeWidth="1.1" />
    <text x="305" y="119" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.3px] font-semibold">Khung quản trị &amp; phân loại tài sản</text>
    <text x="305" y="135" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.3px]">Định hướng toàn tổ chức</text>

    <rect x="416" y="96" width="202" height="54" rx="8" className="fill-white stroke-slate-300 dark:fill-slate-800/80 dark:stroke-slate-600" strokeWidth="1.1" />
    <text x="517" y="119" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.3px] font-semibold">Chính sách mật khẩu &amp; truy nhập</text>
    <text x="517" y="135" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.3px]">Đánh giá rủi ro định kỳ</text>

    <rect x="628" y="96" width="204" height="54" rx="8" className="fill-white stroke-slate-300 dark:fill-slate-800/80 dark:stroke-slate-600" strokeWidth="1.1" />
    <text x="730" y="119" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.3px] font-semibold">Kế hoạch ứng phó &amp; BCP/DRP</text>
    <text x="730" y="135" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.3px]">Rà soát kiểm toán ATTT</text>

    {/* Row 2: Operational */}
    <rect x="28" y="158" width="166" height="54" rx="8" className="fill-amber-100 stroke-amber-400 dark:fill-amber-950/60 dark:stroke-amber-500" strokeWidth="1.3" />
    <text x="111" y="181" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[10px] font-bold">Vận hành</text>
    <text x="111" y="197" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[8.4px]">Chủ yếu bởi con người</text>

    <rect x="204" y="158" width="202" height="54" rx="8" className="fill-white stroke-slate-300 dark:fill-slate-800/80 dark:stroke-slate-600" strokeWidth="1.1" />
    <text x="305" y="181" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.3px] font-semibold">Đào tạo nhận thức ATTT</text>
    <text x="305" y="197" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.3px]">Quy trình bàn giao thiết bị</text>

    <rect x="416" y="158" width="202" height="54" rx="8" className="fill-white stroke-slate-300 dark:fill-slate-800/80 dark:stroke-slate-600" strokeWidth="1.1" />
    <text x="517" y="181" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.3px] font-semibold">Bảo vệ vật lý &amp; gác phòng máy</text>
    <text x="517" y="197" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.3px]">Kiểm soát khách ra vào</text>

    <rect x="628" y="158" width="204" height="54" rx="8" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/35 dark:stroke-amber-500" strokeWidth="1.3" />
    <text x="730" y="181" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[9.3px] font-bold">Kiểm toán log thủ công</text>
    <text x="730" y="197" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.3px]">Diễn tập khôi phục sự cố</text>

    {/* Row 3: Technical */}
    <rect x="28" y="220" width="166" height="54" rx="8" className="fill-emerald-100 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-500" strokeWidth="1.3" />
    <text x="111" y="243" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[10px] font-bold">Kỹ thuật</text>
    <text x="111" y="259" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[8.4px]">Phần cứng &amp; phần mềm</text>

    <rect x="204" y="220" width="202" height="54" rx="8" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/35 dark:stroke-sky-500" strokeWidth="1.3" />
    <text x="305" y="243" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[9.3px] font-bold">Hạ tầng PKI, quản lý khóa, NTP</text>
    <text x="305" y="259" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.3px]">Định danh/xác thực nền</text>

    <rect x="416" y="220" width="202" height="54" rx="8" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/35 dark:stroke-emerald-400" strokeWidth="1.4" />
    <text x="517" y="243" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[9.3px] font-bold">Tường lửa, RBAC, Mã hóa</text>
    <text x="517" y="259" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.3px]">Khóa tài khoản sai mật khẩu</text>

    <rect x="628" y="220" width="204" height="54" rx="8" className="fill-white stroke-slate-300 dark:fill-slate-800/80 dark:stroke-slate-600" strokeWidth="1.1" />
    <text x="730" y="243" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.3px] font-semibold">IDS, SIEM, Backup tự động</text>
    <text x="730" y="259" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.3px]">Cảnh báo &amp; phục hồi dữ liệu</text>
  </svg>
);

const ImplFollowupDiagram: React.FC = () => (
  <svg
    viewBox="0 0 860 286"
    className="w-full h-auto"
    role="img"
    aria-label="Sơ đồ 2 pha của Thực thi quản lý ATTT: 7 bước triển khai và vòng lặp 4 trụ cột thực thi tiếp tục"
  >
    <ArrowDefs prefix="b7d" />
    <rect
      x="14"
      y="10"
      width="832"
      height="266"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.5"
    />
    <text x="430" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold tracking-wide">
      THỰC THI QUẢN LÝ ATTT: 7 BƯỚC TRIỂN KHAI &amp; 4 TRỤ CỘT FOLLOW-UP (TR. 7, 9–11, SL. 28, 36–44)
    </text>

    {/* Phase 1: 7 steps */}
    <rect x="26" y="48" width="808" height="96" rx="12" className="fill-white/90 stroke-sky-400 dark:fill-slate-800/70 dark:stroke-sky-500" strokeWidth="1.4" />
    <text x="430" y="67" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[10.4px] font-bold">
      PHA 1: THỰC THI (IMPLEMENTATION) — 7 BƯỚC TUẦN TỰ (SL. 36–39)
    </text>

    {[
      { x: 38, num: 'B1', l1: 'Ưu tiên', l2: 'hành động', cls: 'fill-sky-50 stroke-sky-400 dark:fill-sky-950/60 dark:stroke-sky-500' },
      { x: 150, num: 'B2', l1: 'Đánh giá', l2: 'khuyến nghị', cls: 'fill-sky-50 stroke-sky-400 dark:fill-sky-950/60 dark:stroke-sky-500' },
      { x: 262, num: 'B3', l1: 'Phân tích', l2: 'Lợi ích–Chi phí', cls: 'fill-amber-100 stroke-amber-500 dark:fill-amber-950/70 dark:stroke-amber-400' },
      { x: 374, num: 'B4', l1: 'Lựa chọn', l2: 'kiểm soát', cls: 'fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-500' },
      { x: 486, num: 'B5', l1: 'Giao trách', l2: 'nhiệm', cls: 'fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-500' },
      { x: 598, num: 'B6', l1: 'Security Plan', l2: '8 mục NIST', cls: 'fill-purple-100 stroke-purple-500 dark:fill-purple-950/70 dark:stroke-purple-400' },
      { x: 710, num: 'B7', l1: 'Thực thi &', l2: 'Đào tạo 2 tầng', cls: 'fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/70 dark:stroke-emerald-400' },
    ].map((s, idx) => (
      <g key={s.num}>
        <rect x={s.x} y="78" width="98" height="52" rx="8" className={s.cls} strokeWidth="1.3" />
        <text x={s.x + 49} y="94" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9.5px] font-bold">{s.num}</text>
        <text x={s.x + 49} y="108" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[8.8px]">{s.l1}</text>
        <text x={s.x + 49} y="121" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.3px]">{s.l2}</text>
        {idx < 6 && (
          <line x1={s.x + 98} y1="104" x2={s.x + 109} y2="104" stroke="#0ea5e9" strokeWidth="1.6" markerEnd="url(#b7d-arrow-sky)" />
        )}
      </g>
    ))}

    {/* Transition arrow B7 -> Phase 2 */}
    <path d="M 759 130 L 759 160" fill="none" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b7d-arrow-emerald)" />

    {/* Phase 2: 4 pillars follow-up */}
    <rect x="26" y="164" width="808" height="96" rx="12" className="fill-emerald-50/75 stroke-emerald-500 dark:fill-emerald-950/25 dark:stroke-emerald-500" strokeWidth="1.4" />
    <text x="430" y="183" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[10.4px] font-bold">
      PHA 2: THỰC THI TIẾP TỤC (FOLLOW-UP) — VÒNG LẶP 4 TRỤ CỘT (SL. 40–44)
    </text>

    {[
      { x: 46, t: '1. Bảo trì kiểm soát', d1: 'Xem xét định kỳ, nâng cấp', d2: 'Rà đe dọa / lỗ hổng mới' },
      { x: 244, t: '2. Kiểm tra hợp chuẩn', d1: 'Kiểm toán nội bộ / bên ngoài', d2: 'Checklist 3 điểm phù hợp' },
      { x: 442, t: '3. Thay đổi & Cấu hình', d1: 'Xét: vận hành • tính năng • an toàn', d2: 'Lưu vết phiên bản (Rollback)' },
      { x: 640, t: '4. Xử lý các sự cố', d1: 'Thủ tục phản ứng sự cố', d2: 'Gắn đào tạo 2 tầng' },
    ].map((f, idx) => (
      <g key={f.t}>
        <rect x={f.x} y="194" width="174" height="52" rx="9" className="fill-white stroke-emerald-400 dark:fill-slate-800 dark:stroke-emerald-500" strokeWidth="1.3" />
        <text x={f.x + 87} y="212" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[9.6px] font-bold">{f.t}</text>
        <text x={f.x + 87} y="226" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.4px]">{f.d1}</text>
        <text x={f.x + 87} y="239" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.2px]">{f.d2}</text>
        {idx < 3 && (
          <line x1={f.x + 174} y1="220" x2={f.x + 194} y2="220" stroke="#10b981" strokeWidth="1.6" markerEnd="url(#b7d-arrow-emerald)" />
        )}
      </g>
    ))}

    {/* Feedback loop from Follow-up back to B1 */}
    <path d="M 46 220 L 18 220 L 18 104 L 34 104" fill="none" stroke="#f59e0b" strokeWidth="1.6" strokeDasharray="5 3" markerEnd="url(#b7d-arrow-amber)" />
  </svg>
);

const Iso27000PdcaDiagram: React.FC = () => (
  <svg
    viewBox="0 0 860 304"
    className="w-full h-auto"
    role="img"
    aria-label="Phả hệ bộ chuẩn ISO/IEC 27000 và chu trình PDCA của ISO/IEC 27001:2005"
  >
    <ArrowDefs prefix="b7e" />
    <rect
      x="14"
      y="10"
      width="832"
      height="284"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.5"
    />
    <text x="430" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold tracking-wide">
      HỌ CHUẨN ISO/IEC 27000 &amp; CHU TRÌNH PDCA TRONG ISO/IEC 27001:2005 (TR. 12–14, SL. 46–55)
    </text>

    {/* Left: ISO 27000 family */}
    <rect x="28" y="48" width="388" height="232" rx="12" className="fill-white/90 stroke-sky-400 dark:fill-slate-800/70 dark:stroke-sky-500" strokeWidth="1.4" />
    <text x="222" y="69" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[10.4px] font-bold">
      NGUỒN GỐC &amp; CÁC CHUẨN CON ISO/IEC 27000
    </text>

    {/* Row 1: BS 7799:1 -> 17799 -> 27002 */}
    <rect x="42" y="84" width="84" height="36" rx="7" className="fill-slate-100 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-500" strokeWidth="1.1" />
    <text x="84" y="106" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9px] font-bold">BS 7799:1</text>
    <line x1="126" y1="102" x2="144" y2="102" stroke="#0ea5e9" strokeWidth="1.5" markerEnd="url(#b7e-arrow-sky)" />

    <rect x="148" y="84" width="98" height="36" rx="7" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/60 dark:stroke-sky-500" strokeWidth="1.1" />
    <text x="197" y="100" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[8.8px] font-bold">ISO/IEC 17799</text>
    <text x="197" y="113" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8px]">2000 / 2005</text>
    <line x1="246" y1="102" x2="264" y2="102" stroke="#0ea5e9" strokeWidth="1.5" markerEnd="url(#b7e-arrow-sky)" />

    <rect x="268" y="80" width="134" height="44" rx="8" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/70 dark:stroke-sky-400" strokeWidth="1.4" />
    <text x="335" y="99" textAnchor="middle" className="fill-sky-900 dark:fill-sky-100 text-[9.6px] font-bold">ISO/IEC 27002</text>
    <text x="335" y="113" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[8.1px]">127 điều khuyến nghị</text>

    {/* Row 2: BS 7799:2 -> 27001 */}
    <rect x="42" y="138" width="84" height="36" rx="7" className="fill-slate-100 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-500" strokeWidth="1.1" />
    <text x="84" y="160" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9px] font-bold">BS 7799:2</text>
    <line x1="126" y1="156" x2="264" y2="156" stroke="#10b981" strokeWidth="1.6" markerEnd="url(#b7e-arrow-emerald)" />

    <rect x="268" y="134" width="134" height="46" rx="8" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/70 dark:stroke-emerald-400" strokeWidth="1.5" />
    <text x="335" y="153" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-100 text-[9.6px] font-bold">ISO/IEC 27001:2005</text>
    <text x="335" y="168" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[8.1px]">ISMS • Chỉ nói What</text>

    <line x1="335" y1="124" x2="335" y2="132" stroke="#0ea5e9" strokeWidth="1.3" strokeDasharray="3 2" />

    {/* Row 3: Supporting standards */}
    <rect x="42" y="194" width="174" height="72" rx="9" className="fill-slate-50 stroke-slate-300 dark:fill-slate-800/80 dark:stroke-slate-600" strokeWidth="1.2" />
    <text x="129" y="212" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9.2px] font-bold">Nhóm nền tảng &amp; hỗ trợ</text>
    <text x="129" y="227" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.2px]">27000: Khái quát &amp; thuật ngữ</text>
    <text x="129" y="241" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.2px]">27003: Thực thi • 27004: Đo kiểm</text>
    <text x="129" y="255" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.2px]">27005: Rủi ro (không ép 1 PP)</text>

    <rect x="226" y="194" width="176" height="72" rx="9" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/35 dark:stroke-amber-500" strokeWidth="1.2" />
    <text x="314" y="212" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[9.2px] font-bold">Bộ ba Kiểm toán &amp; Chứng nhận</text>
    <text x="314" y="227" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[8.2px]">27006: Tổ chức chứng nhận ISMS</text>
    <text x="314" y="241" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[8.2px]">27007: Kiểm toán hệ thống quản lý</text>
    <text x="314" y="255" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[8.2px]">27008: Kiểm toán kiểm soát an ninh</text>

    {/* Connector 27001 -> PDCA */}
    <line x1="402" y1="157" x2="438" y2="157" stroke="#10b981" strokeWidth="2" markerEnd="url(#b7e-arrow-emerald)" />

    {/* Right: PDCA quadrants */}
    <rect x="442" y="48" width="390" height="232" rx="12" className="fill-white/90 stroke-emerald-400 dark:fill-slate-800/70 dark:stroke-emerald-500" strokeWidth="1.4" />
    <text x="637" y="69" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[10.4px] font-bold">
      CHU TRÌNH PDCA (ISO/IEC 27001:2005 — SL. 50–53)
    </text>

    {/* Q1: PLAN (top-left) */}
    <rect x="458" y="84" width="166" height="82" rx="10" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/55 dark:stroke-sky-400" strokeWidth="1.4" />
    <text x="541" y="103" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[10.2px] font-bold">1. PLAN (Lập KH)</text>
    <text x="541" y="120" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[8.3px]">Phạm vi, chính sách ISMS</text>
    <text x="541" y="134" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[8.3px]">Nhận dạng &amp; đánh giá rủi ro</text>
    <text x="541" y="149" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[8.2px] font-bold">Chọn KS &amp; Tuyên bố áp dụng (SoA)</text>

    <line x1="624" y1="125" x2="646" y2="125" stroke="#0ea5e9" strokeWidth="1.8" markerEnd="url(#b7e-arrow-sky)" />

    {/* Q2: DO (top-right) */}
    <rect x="650" y="84" width="166" height="82" rx="10" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/55 dark:stroke-emerald-400" strokeWidth="1.4" />
    <text x="733" y="103" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[10.2px] font-bold">2. DO (Thực thi)</text>
    <text x="733" y="120" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[8.3px]">Lập &amp; chạy KH xử lý rủi ro*</text>
    <text x="733" y="134" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[8.3px]">Thực thi KS, đào tạo, tài nguyên</text>
    <text x="733" y="149" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[8.2px] font-bold">Phát hiện &amp; phản ứng sự cố</text>

    <line x1="733" y1="166" x2="733" y2="184" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#b7e-arrow-emerald)" />

    {/* Q3: CHECK (bottom-right) */}
    <rect x="650" y="188" width="166" height="78" rx="10" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/55 dark:stroke-amber-400" strokeWidth="1.4" />
    <text x="733" y="207" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[10.2px] font-bold">3. CHECK (Kiểm tra)</text>
    <text x="733" y="224" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[8.3px]">Giám sát &amp; đánh giá hiệu quả</text>
    <text x="733" y="238" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[8.3px]">Kiểm toán nội bộ &amp; rà soát QL</text>
    <text x="733" y="252" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[8.2px] font-bold">Ghi sự kiện ảnh hưởng ISMS</text>

    <line x1="650" y1="227" x2="628" y2="227" stroke="#f59e0b" strokeWidth="1.8" markerEnd="url(#b7e-arrow-amber)" />

    {/* Q4: ACT (bottom-left) */}
    <rect x="458" y="188" width="166" height="78" rx="10" className="fill-purple-50 stroke-purple-500 dark:fill-purple-950/55 dark:stroke-purple-400" strokeWidth="1.4" />
    <text x="541" y="207" textAnchor="middle" className="fill-purple-900 dark:fill-purple-200 text-[10.2px] font-bold">4. ACT (Hành động)</text>
    <text x="541" y="224" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[8.3px]">Triển khai cải tiến đã nhận dạng</text>
    <text x="541" y="238" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[8.3px]">Sửa chữa &amp; ngăn chặn</text>
    <text x="541" y="252" textAnchor="middle" className="fill-purple-700 dark:fill-purple-300 text-[8.2px] font-bold">Bài học KN &amp; trao đổi các bên</text>

    <line x1="541" y1="188" x2="541" y2="170" stroke="#a855f7" strokeWidth="1.8" markerEnd="url(#b7e-arrow-purple)" />
  </svg>
);

const LawPolicyEthicsDiagram: React.FC = () => (
  <svg
    viewBox="0 0 860 288"
    className="w-full h-auto"
    role="img"
    aria-label="So sánh 3 trụ cột Đạo đức, Chính sách và Pháp luật ATTT cùng Trách nhiệm tổ chức và Quy tắc ứng xử"
  >
    <ArrowDefs prefix="b7f" />
    <rect
      x="14"
      y="10"
      width="832"
      height="268"
      rx="16"
      className="fill-slate-100/90 stroke-slate-300 dark:fill-slate-900/80 dark:stroke-slate-700"
      strokeWidth="1.5"
    />
    <text x="430" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold tracking-wide">
      3 TRỤ CỘT: ĐẠO ĐỨC – CHÍNH SÁCH – PHÁP LUẬT ATTT (TR. 15–16, 18; SL. 58–62, 70)
    </text>

    {/* Column 1: Ethics */}
    <rect x="30" y="50" width="252" height="142" rx="12" className="fill-amber-50/90 stroke-amber-400 dark:fill-amber-950/35 dark:stroke-amber-500" strokeWidth="1.5" />
    <text x="156" y="72" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[11px] font-bold">1. ĐẠO ĐỨC (Ethics)</text>
    <text x="156" y="92" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.3px]">Hành vi xã hội chấp nhận được</text>
    <text x="156" y="110" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">Dựa trên văn hóa • Khác giữa các nơi</text>
    <rect x="52" y="122" width="208" height="26" rx="6" className="fill-white/90 stroke-amber-300 dark:fill-slate-800 dark:stroke-amber-600" strokeWidth="1" />
    <text x="156" y="139" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[8.8px] font-bold">KHÔNG do chính quyền thực thi</text>
    <text x="156" y="168" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.6px]">10 điều răn Viện Đạo đức Máy tính</text>
    <text x="156" y="182" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.6px]">Bản quyền • Lạm dụng tài nguyên</text>

    {/* Column 2: Policy */}
    <rect x="304" y="50" width="252" height="142" rx="12" className="fill-sky-50/90 stroke-sky-400 dark:fill-sky-950/35 dark:stroke-sky-500" strokeWidth="1.5" />
    <text x="430" y="72" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[11px] font-bold">2. CHÍNH SÁCH (Policy)</text>
    <text x="430" y="92" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.3px]">&quot;Luật&quot; nội bộ tại nơi làm việc</text>
    <rect x="320" y="102" width="220" height="28" rx="6" className="fill-white/90 stroke-sky-400 dark:fill-slate-800 dark:stroke-sky-500" strokeWidth="1.1" />
    <text x="430" y="120" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[8.7px] font-bold">Không biết: ĐƯỢC bào chữa!</text>
    <text x="430" y="145" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[8.8px] font-bold">⇒ Bắt buộc đủ 5 yêu cầu (sl. 61):</text>
    <text x="430" y="162" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.5px]">Phổ biến • Xem xét • Có thể hiểu</text>
    <text x="430" y="177" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.5px]">Tuân thủ (ký) • Áp dụng đồng đều</text>

    {/* Column 3: Law */}
    <rect x="578" y="50" width="252" height="142" rx="12" className="fill-rose-50/90 stroke-rose-400 dark:fill-rose-950/35 dark:stroke-rose-500" strokeWidth="1.5" />
    <text x="704" y="72" textAnchor="middle" className="fill-rose-900 dark:fill-rose-200 text-[11px] font-bold">3. PHÁP LUẬT (Law)</text>
    <text x="704" y="92" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[9.3px]">Điều khoản bắt buộc / cấm hành vi</text>
    <rect x="594" y="102" width="220" height="28" rx="6" className="fill-white/90 stroke-rose-400 dark:fill-slate-800 dark:stroke-rose-500" strokeWidth="1.1" />
    <text x="704" y="120" textAnchor="middle" className="fill-rose-800 dark:fill-rose-200 text-[8.7px] font-bold">Chính quyền thực thi • Luôn bắt buộc</text>
    <text x="704" y="145" textAnchor="middle" className="fill-rose-900 dark:fill-rose-200 text-[8.8px] font-bold">4 kiểu luật trên slide (sl. 62):</text>
    <text x="704" y="162" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.5px]">Dân sự (Civil) • Hình sự (Criminal)</text>
    <text x="704" y="177" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.5px]">Công cộng (Public) • Riêng (Private)</text>

    {/* Connecting arrows top */}
    <line x1="282" y1="121" x2="300" y2="121" stroke="#f59e0b" strokeWidth="1.6" strokeDasharray="3 2" markerEnd="url(#b7f-arrow-amber)" />
    <line x1="556" y1="121" x2="574" y2="121" stroke="#0ea5e9" strokeWidth="1.6" strokeDasharray="3 2" markerEnd="url(#b7f-arrow-sky)" />

    {/* Bottom left: Code of conduct */}
    <rect x="30" y="210" width="386" height="54" rx="10" className="fill-white/95 stroke-amber-400 dark:fill-slate-800 dark:stroke-amber-500" strokeWidth="1.3" />
    <text x="223" y="230" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[9.6px] font-bold">
      Quy tắc ứng xử nghề nghiệp (Code of Conduct — sl. 70)
    </text>
    <text x="223" y="248" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.7px]">
      Luật sư / Bác sĩ: bắt buộc • ACM / ISSA / VNISA (2015): chỉ khuyến nghị
    </text>

    {/* Bottom right: Organizational liability */}
    <rect x="444" y="210" width="386" height="54" rx="10" className="fill-emerald-50/90 stroke-emerald-500 dark:fill-emerald-950/35 dark:stroke-emerald-400" strokeWidth="1.3" />
    <text x="637" y="230" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[9.6px] font-bold">
      Trách nhiệm của tổ chức (Organizational Liability — sl. 59)
    </text>
    <text x="637" y="248" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.7px]">
      Nhân viên phạm pháp / gây hại ⇒ Tổ chức vẫn chịu trách nhiệm đền bù
    </text>

    <line x1="156" y1="192" x2="156" y2="207" stroke="#f59e0b" strokeWidth="1.4" markerEnd="url(#b7f-arrow-amber)" />
    <line x1="486" y1="192" x2="530" y2="207" stroke="#10b981" strokeWidth="1.4" markerEnd="url(#b7f-arrow-emerald)" />
    <line x1="704" y1="192" x2="704" y2="207" stroke="#10b981" strokeWidth="1.4" markerEnd="url(#b7f-arrow-emerald)" />
  </svg>
);

type LawTab = 'us' | 'vn-slide' | 'vn-now';

interface LawItem {
  code: string;
  desc: string;
  note?: string;
}

interface LawCluster {
  id: string;
  year: string;
  clusterTag?: string;
  accent: 'sky' | 'amber' | 'rose' | 'emerald' | 'purple';
  items: LawItem[];
}

const LAW_TIMELINE_DATA: Record<
  LawTab,
  {
    subtitle: string;
    badge: string;
    footer: string;
    rows: LawCluster[][];
  }
> = {
  us: {
    subtitle: 'Trục năm ban hành — gom 4 cụm trùng năm (1986, 1996, 1999, 2001) • Đi thi bám đúng mốc trên slide',
    badge: 'ĐI THI — SLIDE 63–67',
    footer:
      'Ghi chú không gắn 1 năm cố định trên slide: U.S. Copyright Law (bản quyền tài liệu số) • TRIPS (WTO đàm phán 1986–1994) • DMCA (slide xếp ở mục quốc tế; thực tế là luật liên bang Mỹ 1998).',
    rows: [
      [
        {
          id: 'us-1966',
          year: '1966',
          accent: 'sky',
          items: [{ code: 'FOIA', desc: 'Tự do thông tin' }],
        },
        {
          id: 'us-1974',
          year: '1974',
          accent: 'sky',
          items: [{ code: 'Federal Privacy Act', desc: 'Riêng tư liên bang' }],
        },
        {
          id: 'us-1986',
          year: '1986',
          clusterTag: 'Cụm ×2',
          accent: 'amber',
          items: [
            { code: 'CFAA', desc: 'Tội phạm / lạm dụng máy tính' },
            { code: 'ECPA', desc: 'Riêng tư giao tiếp điện tử' },
          ],
        },
        {
          id: 'us-1987',
          year: '1987',
          accent: 'sky',
          items: [{ code: 'Computer Security Act', desc: 'Nguyên tắc an toàn HTTT' }],
        },
      ],
      [
        {
          id: 'us-1996',
          year: '1996',
          clusterTag: 'Cụm ×3',
          accent: 'rose',
          items: [
            { code: 'NIIPA', desc: 'Sửa CFAA • đến 20 năm tù' },
            { code: 'HIPAA', desc: 'Y tế • 250k USD / 10 năm tù' },
            { code: 'Economic Espionage', desc: 'Chống gián điệp kinh tế' },
          ],
        },
        {
          id: 'us-1999',
          year: '1999',
          clusterTag: 'Cụm ×2',
          accent: 'emerald',
          items: [
            { code: 'GLBA', desc: 'Ngân hàng, bảo hiểm, CK*' },
            { code: 'SAFE Act', desc: 'Mã hóa & tự do thông tin' },
          ],
        },
        {
          id: 'us-2001',
          year: '2001',
          clusterTag: 'Cụm ×2',
          accent: 'purple',
          items: [
            { code: 'USA PATRIOT Act', desc: 'Chống khủng bố (Mỹ)' },
            { code: 'CoE Cybercrime', desc: 'Hiệp ước châu Âu' },
          ],
        },
      ],
    ],
  },
  'vn-slide': {
    subtitle: 'Trục năm ban hành — gom 2 cụm trùng năm (2008, 2011) & cặp luật trụ cột (2015, 2018) • Đi thi bám đúng bảng này',
    badge: 'ĐI THI — SLIDE 68–69',
    footer:
      'Mẹo nhớ: 2006 (Luật CNTT) → 2008 (90 + 59) → 2010 (QĐ 63) → 2011 (897 + 23) → 2012 (77 sửa 90) → 2013 (NĐ 72) → 2015 (86 ATTT mạng) → 2018 (24 ANM).',
    rows: [
      [
        {
          id: 'vns-2006',
          year: '2006',
          accent: 'sky',
          items: [{ code: 'Luật CNTT 67/QH11', desc: '12/07/2006' }],
        },
        {
          id: 'vns-2008',
          year: '2008',
          clusterTag: 'Cụm ×2',
          accent: 'amber',
          items: [
            { code: 'NĐ 90/2008', desc: 'Chống thư rác' },
            { code: 'QĐ 59/2008', desc: 'Tiêu chuẩn chữ ký số' },
          ],
        },
        {
          id: 'vns-2010',
          year: '2010',
          accent: 'sky',
          items: [{ code: 'QĐ 63/QĐ-TTg', desc: 'Quy hoạch ATTT số đến 2020' }],
        },
        {
          id: 'vns-2011',
          year: '2011',
          clusterTag: 'Cụm ×2',
          accent: 'emerald',
          items: [
            { code: 'CT 897/CT-TTg', desc: 'Tăng cường ATTT số' },
            { code: 'TT 23/2011', desc: 'Mạng TSLCD Đảng, NN' },
          ],
        },
      ],
      [
        {
          id: 'vns-2012',
          year: '2012',
          accent: 'sky',
          items: [{ code: 'NĐ 77/2012', desc: 'Sửa đổi NĐ 90 chống thư rác' }],
        },
        {
          id: 'vns-2013',
          year: '2013',
          accent: 'sky',
          items: [{ code: 'NĐ 72/2013', desc: 'Dịch vụ Internet & MXH' }],
        },
        {
          id: 'vns-2015',
          year: '2015',
          clusterTag: 'Luật trụ cột',
          accent: 'rose',
          items: [{ code: 'Luật ATTT mạng 86/QH13', desc: '19/11/2015 • Kỹ thuật & mật mã' }],
        },
        {
          id: 'vns-2018',
          year: '2018',
          clusterTag: 'Luật trụ cột',
          accent: 'purple',
          items: [{ code: 'Luật ANM 24/QH14', desc: '12/06/2018 • ANQG & không gian mạng' }],
        },
      ],
    ],
  },
  'vn-now': {
    subtitle: 'Trục chính = NĂM BAN HÀNH (ghi phụ ngày hiệu lực HL) • Không dùng nhóm này làm đáp án bẫy khi thi theo slide cũ',
    badge: 'THỰC TẾ 2016–2026',
    footer:
      'Siêu năm 2025: 5 văn bản lớn ban hành cùng năm, tạo hành lang pháp lý thống nhất (hợp nhất 86/2015 & 24/2018 thành Luật ANM 116/2025, nâng NĐ 13 lên Luật 91/2025).',
    rows: [
      [
        {
          id: 'vnn-2016',
          year: '2016',
          accent: 'sky',
          items: [{ code: 'NĐ 85/2016', desc: 'ATTT theo 5 cấp độ' }],
        },
        {
          id: 'vnn-2020',
          year: '2020',
          accent: 'sky',
          items: [{ code: 'NĐ 91/2020', desc: 'Rác • Brandname • 5656', note: 'HL: 10/2020' }],
        },
        {
          id: 'vnn-2022',
          year: '2022',
          accent: 'sky',
          items: [{ code: 'NĐ 53/2022', desc: 'Chi tiết Luật ANM / lưu trữ VN', note: 'HL: 10/2022' }],
        },
        {
          id: 'vnn-2023',
          year: '2023',
          clusterTag: 'Cụm ×3',
          accent: 'amber',
          items: [
            { code: 'Luật GDĐT 20/2023', desc: 'Chữ ký số', note: 'HL: 07/2024' },
            { code: 'NĐ 13/2023', desc: 'Bảo vệ DLCN (cũ)' },
            { code: 'QĐ 08 & TT 19/2023', desc: 'Mạng TSLCD mới' },
          ],
        },
      ],
      [
        {
          id: 'vnn-2024',
          year: '2024',
          clusterTag: 'Cụm ×2',
          accent: 'emerald',
          items: [
            { code: 'Luật Dữ liệu 60/2024', desc: 'TT Dữ liệu QG', note: 'HL: 07/2025' },
            { code: 'NĐ 147/2024', desc: 'Internet & xác thực MXH', note: 'HL: 12/2024' },
          ],
        },
        {
          id: 'vnn-2025',
          year: '2025',
          clusterTag: 'Siêu năm ×5',
          accent: 'rose',
          items: [
            { code: 'NĐ 23/2025', desc: 'Chữ ký điện tử & dịch vụ tin cậy', note: 'HL: 04/2025' },
            { code: 'Luật CN số 71/2025', desc: 'Công nghiệp công nghệ số', note: 'HL: 01/2026' },
            { code: 'Luật BVDLCN 91/2025', desc: 'Nâng tầm từ NĐ 13/2023', note: 'HL: 01/2026' },
            { code: 'Luật ANM 116/2025', desc: 'Hợp nhất 86/2015 + 24/2018', note: 'HL: 07/2026' },
            { code: 'Luật CĐS 148/2025', desc: 'Thay thế Luật CNTT 2006', note: 'HL: 07/2026' },
          ],
        },
      ],
    ],
  },
};

const CLUSTER_STYLE_MAP = {
  sky: {
    card: 'border-sky-300 bg-sky-50/80 dark:border-sky-700/80 dark:bg-sky-950/30',
    badge: 'bg-sky-600 text-white dark:bg-sky-500',
    tag: 'bg-sky-100 text-sky-800 dark:bg-sky-900/70 dark:text-sky-200',
  },
  amber: {
    card: 'border-amber-400 bg-amber-50/85 dark:border-amber-600/80 dark:bg-amber-950/30',
    badge: 'bg-amber-500 text-white dark:bg-amber-500',
    tag: 'bg-amber-200/80 text-amber-900 dark:bg-amber-900/70 dark:text-amber-200',
  },
  rose: {
    card: 'border-rose-400 bg-rose-50/85 dark:border-rose-600/80 dark:bg-rose-950/30',
    badge: 'bg-rose-600 text-white dark:bg-rose-500',
    tag: 'bg-rose-200/80 text-rose-900 dark:bg-rose-900/70 dark:text-rose-200',
  },
  emerald: {
    card: 'border-emerald-400 bg-emerald-50/85 dark:border-emerald-600/80 dark:bg-emerald-950/30',
    badge: 'bg-emerald-600 text-white dark:bg-emerald-500',
    tag: 'bg-emerald-200/80 text-emerald-900 dark:bg-emerald-900/70 dark:text-emerald-200',
  },
  purple: {
    card: 'border-purple-400 bg-purple-50/85 dark:border-purple-600/80 dark:bg-purple-950/30',
    badge: 'bg-purple-600 text-white dark:bg-purple-500',
    tag: 'bg-purple-200/80 text-purple-900 dark:bg-purple-900/70 dark:text-purple-200',
  },
};

const LawTimelineDiagram: React.FC = () => {
  const [tab, setTab] = useState<LawTab>('us');
  const [hideYears, setHideYears] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const data = LAW_TIMELINE_DATA[tab];

  const handleSelectTab = (next: LawTab) => {
    setTab(next);
    setRevealedIds({});
  };

  const handleToggleHide = () => {
    setHideYears((prev) => !prev);
    setRevealedIds({});
  };

  const toggleReveal = (id: string) => {
    if (!hideYears) return;
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const tabs: { id: LawTab; label: string }[] = [
    { id: 'us', label: 'Mỹ & QT (Slide)' },
    { id: 'vn-slide', label: 'VN trên Slide (2006–2018)' },
    { id: 'vn-now', label: 'VN Hiện hành (2016–2026)' },
  ];

  return (
    <div
      className="rounded-xl border border-slate-300 bg-slate-100/90 p-3 sm:p-4 dark:border-slate-700 dark:bg-slate-900/80 space-y-3"
      role="region"
      aria-label="Sơ đồ dòng thời gian tương tác các văn bản pháp luật ATTT theo năm ban hành"
    >
      {/* Hidden SVG ArrowDefs to keep unique prefix convention */}
      <svg className="sr-only" aria-hidden="true">
        <ArrowDefs prefix="b7g" />
      </svg>

      {/* Header + Controls */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold tracking-wide text-slate-900 dark:text-white uppercase">
            Dòng thời gian văn bản pháp luật ATTT theo năm ban hành
          </p>
          <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
            {data.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={handleToggleHide}
          className={`shrink-0 rounded-lg border px-3 py-1.5 text-[11px] font-bold transition ${
            hideYears
              ? 'border-amber-500 bg-amber-500 text-white hover:bg-amber-600'
              : 'border-slate-300 bg-white text-slate-700 hover:border-amber-400 hover:text-amber-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-amber-500 dark:hover:text-amber-300'
          }`}
        >
          {hideYears ? 'Hiện lại tất cả năm' : 'Ẩn năm để tự nhẩm'}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-1.5">
        {tabs.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => handleSelectTab(t.id)}
              aria-pressed={active}
              className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold transition border ${
                active
                  ? 'border-sky-600 bg-sky-600 text-white shadow-sm dark:border-sky-500 dark:bg-sky-500'
                  : 'border-slate-300 bg-white/90 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {t.label}
            </button>
          );
        })}
        <span className="ml-auto rounded-full bg-slate-200/90 px-2.5 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          {data.badge}
        </span>
      </div>

      {hideYears && (
        <p className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-[11px] font-medium text-amber-900 dark:border-amber-700/70 dark:bg-amber-950/40 dark:text-amber-200">
          Đang ẩn năm ban hành — nhấn trực tiếp vào từng thẻ năm <span className="font-bold">????</span> để lật đáp án kiểm tra trí nhớ.
        </p>
      )}

      {/* Timeline Rows */}
      <div className="space-y-3">
        {data.rows.map((row, rowIdx) => (
          <div key={`${tab}-${rowIdx}`} className="relative">
            {/* Horizontal connecting SVG rail behind cards on desktop */}
            <svg
              viewBox="0 0 800 8"
              preserveAspectRatio="none"
              className="hidden sm:block absolute left-2 right-2 top-[18px] h-2 w-[calc(100%-16px)] pointer-events-none"
              aria-hidden="true"
            >
              <line
                x1="0"
                y1="4"
                x2="788"
                y2="4"
                className="stroke-slate-300 dark:stroke-slate-600"
                strokeWidth="2.5"
                strokeDasharray="6 4"
              />
              <polygon points="788,0 800,4 788,8" className="fill-slate-400 dark:fill-slate-500" />
            </svg>

            <div
              className={`relative grid gap-2.5 ${
                row.length === 2
                  ? 'grid-cols-1 md:grid-cols-[260px_1fr]'
                  : row.length === 3
                  ? 'grid-cols-1 sm:grid-cols-3'
                  : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
              }`}
            >
              {row.map((cluster) => {
                const st = CLUSTER_STYLE_MAP[cluster.accent];
                const isHidden = hideYears && !revealedIds[cluster.id];
                const isWideCluster = tab === 'vn-now' && cluster.id === 'vnn-2025';
                return (
                  <div
                    key={cluster.id}
                    className={`rounded-xl border p-2.5 transition ${st.card}`}
                  >
                    <div className="flex items-center gap-1.5 mb-2">
                      <button
                        type="button"
                        onClick={() => toggleReveal(cluster.id)}
                        disabled={!hideYears}
                        className={`rounded-md px-2 py-0.5 text-[11px] font-bold tracking-wide transition ${
                          isHidden
                            ? 'bg-amber-500 text-white hover:bg-amber-600 cursor-pointer ring-2 ring-amber-300 dark:ring-amber-700'
                            : `${st.badge} ${hideYears ? 'cursor-pointer' : 'cursor-default'}`
                        }`}
                        title={hideYears ? 'Nhấn để ẩn/hiện năm' : undefined}
                      >
                        {isHidden ? '????' : cluster.year}
                      </button>
                      {cluster.clusterTag && (
                        <span className={`rounded-full px-1.5 py-0.5 text-[9.5px] font-bold ${st.tag}`}>
                          {cluster.clusterTag}
                        </span>
                      )}
                    </div>

                    <div
                      className={`grid gap-1.5 ${
                        isWideCluster ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                      }`}
                    >
                      {cluster.items.map((item) => (
                        <div
                          key={item.code}
                          className="rounded-lg border border-white/80 bg-white/90 px-2 py-1.5 shadow-sm dark:border-slate-700/70 dark:bg-slate-900/75"
                        >
                          <p className="text-[11px] font-bold text-slate-900 dark:text-white leading-tight">
                            {item.code}
                          </p>
                          <p className="text-[10px] text-slate-600 dark:text-slate-300 leading-snug mt-0.5">
                            {item.desc}
                          </p>
                          {item.note && (
                            <p className="text-[9px] font-semibold text-sky-700 dark:text-sky-300 mt-0.5">
                              {item.note}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Footer note */}
      <p className="rounded-lg border border-slate-200 bg-white/75 px-3 py-1.5 text-[10.5px] text-slate-600 dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-slate-300">
        {data.footer}
      </p>
    </div>
  );
};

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
      case 'b4-se-lifecycle':
        return <SeLifecycleDiagram />;
      case 'b4-se-techniques':
        return <SeTechniquesDiagram />;
      case 'b4-insider-defense':
        return <InsiderDefenseDiagram />;
      case 'b4-identity-theft':
        return <IdentityTheftDiagram />;
      case 'b4-se-countermeasures':
        return <SeCountermeasuresDiagram />;
      case 'b4-se-pentest':
        return <SePentestDiagram />;
      case 'b5-network-security-model':
        return <NetworkSecurityModelDiagram />;
      case 'b5-sym-vs-asym':
        return <SymVsAsymDiagram />;
      case 'b5-auth-evolution-mitm':
        return <AuthEvolutionMitmDiagram />;
      case 'b5-digital-signature-hash':
        return <DigitalSignatureHashDiagram />;
      case 'b5-kdc-vs-ca':
        return <KdcVsCaDiagram />;
      case 'b5-firewall-types-dmz':
        return <FirewallTypesDmzDiagram />;
      case 'b5-ids-ips-taxonomy':
        return <IdsIpsTaxonomyDiagram />;
      case 'b5-pgp-ssl-flow':
        return <PgpSslFlowDiagram />;
      case 'b5-ipsec-ah-esp':
        return <IpsecAhEspDiagram />;
      case 'b5-wifi-wep-80211i':
        return <WifiWep80211iDiagram />;
      case 'b6-cryptosystem-model':
        return <CryptosystemModelDiagram />;
      case 'b6-crypto-primitives':
        return <CryptoPrimitivesDiagram />;
      case 'b6-classical-ciphers-map':
        return <ClassicalCiphersMapDiagram />;
      case 'b6-stream-otp-shannon':
        return <StreamOtpShannonDiagram />;
      case 'b6-des-feistel-overview':
        return <DesFeistelOverviewDiagram />;
      case 'b6-des-f-and-keyschedule':
        return <DesFAndKeyScheduleDiagram />;
      case 'b6-des-3des-properties':
        return <Des3DesPropertiesDiagram />;
      case 'b7-risk-approaches':
        return <RiskApproachesDiagram />;
      case 'b7-9step-risk-analysis':
        return <NineStepRiskAnalysisDiagram />;
      case 'b7-control-matrix':
        return <ControlMatrixDiagram />;
      case 'b7-impl-followup':
        return <ImplFollowupDiagram />;
      case 'b7-iso27000-pdca':
        return <Iso27000PdcaDiagram />;
      case 'b7-law-policy-ethics':
        return <LawPolicyEthicsDiagram />;
      case 'b7-law-timeline':
        return <LawTimelineDiagram />;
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
