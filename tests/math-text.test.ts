import { describe, it, expect } from 'vitest';
import { tokenizeMathText } from '../src/components/MathText';

describe('tokenizeMathText', () => {
  it('parses symmetric and KDC keys without splitting subscripts', () => {
    expect(tokenizeMathText('K_A-B')).toEqual([
      { type: 'math', base: 'K', sub: 'A-B', sup: undefined },
    ]);
    expect(tokenizeMathText('K_A-KDC(K_A,B)')).toEqual([
      { type: 'math', base: 'K', sub: 'A-KDC', sup: undefined },
      { type: 'text', value: '(' },
      { type: 'math', base: 'K', sub: 'A,B', sup: undefined },
      { type: 'text', value: ')' },
    ]);
    expect(tokenizeMathText('K_B-KDC')).toEqual([
      { type: 'math', base: 'K', sub: 'B-KDC', sup: undefined },
    ]);
  });

  it('parses public/private keys with unicode minus sign', () => {
    expect(tokenizeMathText('K_B+')).toEqual([
      { type: 'math', base: 'K', sub: 'B', sup: '+' },
    ]);
    expect(tokenizeMathText('K_A-')).toEqual([
      { type: 'math', base: 'K', sub: 'A', sup: '\u2212' },
    ]);
    expect(tokenizeMathText('K_CA-')).toEqual([
      { type: 'math', base: 'K', sub: 'CA', sup: '\u2212' },
    ]);
    expect(tokenizeMathText('K_server+')).toEqual([
      { type: 'math', base: 'K', sub: 'server', sup: '+' },
    ]);
    expect(tokenizeMathText('K+(K-(R)) = R')).toEqual([
      { type: 'math', base: 'K', sup: '+' },
      { type: 'text', value: '(' },
      { type: 'math', base: 'K', sup: '\u2212' },
      { type: 'text', value: '(R)) = R' },
    ]);
  });

  it('parses stream cipher tokens including superscripts and Vietnamese subscripts', () => {
    expect(tokenizeMathText('c_i = d_i ⊕ k_i^IV')).toEqual([
      { type: 'math', base: 'c', sub: 'i', sup: undefined },
      { type: 'text', value: ' = ' },
      { type: 'math', base: 'd', sub: 'i', sup: undefined },
      { type: 'text', value: ' ⊕ ' },
      { type: 'math', base: 'k', sub: 'i', sup: 'IV' },
    ]);
    expect(tokenizeMathText('c_mới = 0011')).toEqual([
      { type: 'math', base: 'c', sub: 'mới', sup: undefined },
      { type: 'text', value: ' = 0011' },
    ]);
  });

  it('does not touch filenames, identifiers, or kebab-case IDs', () => {
    const safeStrings = [
      'bai_1_tong_quan_ve_attt.pdf',
      'File_cau_hinh',
      'slide-5',
      'anm_quiz_user_progress_v1',
    ];
    safeStrings.forEach((s) => {
      expect(tokenizeMathText(s)).toEqual([{ type: 'text', value: s }]);
    });
  });
});
