import React from 'react';

export type MathToken =
  | { type: 'text'; value: string }
  | { type: 'math'; base: string; sub?: string; sup?: string };

/**
 * Regex khớp an toàn các ký hiệu khóa & mật mã phổ biến trong bài giảng ANM:
 * 1. K_<sub có thể chứa dấu - hoặc ,> + tùy chọn dấu mũ (+/-)
 *    (ưu tiên các subscript dài như A-KDC, B-KDC, A-B, A,B, CA, server trước A/B/T/S)
 * 2. K+ / K- đứng độc lập (không nối tiếp chữ/số/_)
 * 3. Biến mật mã có chỉ số dưới + tùy chọn chỉ số trên (k_i^IV, c_i, d_i, c_mới, C_1, P_i, M_i)
 */
const MATH_TOKEN_REGEX =
  /\bK_(A-KDC|B-KDC|A-B|A,B|CA|server|client|E|A|B|T|S|[0-9]+)([+-])?|\bK([+-])(?![A-Za-z0-9_])|\b([cdkmPCE])_(i|j|n|mới|[0-9]+)(?:\^([A-Za-z0-9+-]+))?/g;

const normalizeSup = (sup?: string): string | undefined => {
  if (!sup) return undefined;
  return sup.replace(/-/g, '\u2212');
};

export function tokenizeMathText(input: string): MathToken[] {
  if (!input) return [];

  const tokens: MathToken[] = [];
  let lastIndex = 0;

  MATH_TOKEN_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = MATH_TOKEN_REGEX.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', value: input.slice(lastIndex, match.index) });
    }

    if (match[1] !== undefined) {
      // Branch 1: K_<sub>[+/-]
      tokens.push({
        type: 'math',
        base: 'K',
        sub: match[1],
        sup: normalizeSup(match[2]),
      });
    } else if (match[3] !== undefined) {
      // Branch 2: K+ / K-
      tokens.push({
        type: 'math',
        base: 'K',
        sup: normalizeSup(match[3]),
      });
    } else if (match[4] !== undefined && match[5] !== undefined) {
      // Branch 3: c_i, d_i, k_i^IV, c_mới...
      tokens.push({
        type: 'math',
        base: match[4],
        sub: match[5],
        sup: normalizeSup(match[6]),
      });
    }

    lastIndex = MATH_TOKEN_REGEX.lastIndex;
  }

  if (lastIndex < input.length) {
    tokens.push({ type: 'text', value: input.slice(lastIndex) });
  }

  return tokens;
}

interface MathTextProps {
  text: string;
  className?: string;
}

export const MathText: React.FC<MathTextProps> = ({ text, className }) => {
  const tokens = tokenizeMathText(text);

  if (tokens.length === 1 && tokens[0].type === 'text') {
    return className ? <span className={className}>{text}</span> : <>{text}</>;
  }

  const content = tokens.map((tok, idx) => {
    if (tok.type === 'text') {
      return <React.Fragment key={idx}>{tok.value}</React.Fragment>;
    }

    if (tok.sub && tok.sup) {
      return (
        <span key={idx} className="inline-flex items-baseline whitespace-nowrap mx-[0.04em]">
          <span className="font-serif italic font-semibold">{tok.base}</span>
          <span className="inline-flex flex-col justify-center leading-none text-[0.68em] not-italic font-sans font-semibold ml-[0.05em] -my-[0.2em] align-middle">
            <span className="leading-[0.95]">{tok.sup}</span>
            <span className="leading-[0.95] mt-[0.06em]">{tok.sub}</span>
          </span>
        </span>
      );
    }

    if (tok.sub) {
      return (
        <span key={idx} className="inline-flex items-baseline whitespace-nowrap mx-[0.02em]">
          <span className="font-serif italic font-semibold">{tok.base}</span>
          <sub className="text-[0.72em] leading-none not-italic font-sans font-semibold ml-[0.04em] bottom-[-0.2em]">
            {tok.sub}
          </sub>
        </span>
      );
    }

    return (
      <span key={idx} className="inline-flex items-baseline whitespace-nowrap mx-[0.02em]">
        <span className="font-serif italic font-semibold">{tok.base}</span>
        <sup className="text-[0.72em] leading-none not-italic font-sans font-semibold ml-[0.04em] top-[-0.35em]">
          {tok.sup}
        </sup>
      </span>
    );
  });

  return className ? <span className={className}>{content}</span> : <>{content}</>;
};
