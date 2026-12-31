import { describe, it, expect } from 'vitest';
import examQuestionsData from '../src/data/exam-questions.json';
import {
  getDefaultExamProgressStore,
  recordExamQuestionAttempt,
  toggleExamBookmark,
  resetExamProgress,
} from '../src/utils/exam-storage';
import {
  getDefaultSlideProgressStore,
  recordSlideQuestionAttempt,
} from '../src/utils/slide-storage';
import {
  getDefaultProgressStore,
  recordQuestionAttempt,
} from '../src/utils/storage';

describe('Isolated Exam-Style Progress Store', () => {
  it('tracks attempts, bookmarks, and resets independently from bank and slide stores', () => {
    const bankStore = recordQuestionAttempt(1, true, getDefaultProgressStore());
    const slideStore = recordSlideQuestionAttempt(1001, true, getDefaultSlideProgressStore());
    let examStore = recordExamQuestionAttempt(9001, false, getDefaultExamProgressStore());
    examStore = toggleExamBookmark(9101, examStore);

    expect(bankStore.questionStats[9001]).toBeUndefined();
    expect(slideStore.questionStats[9001]).toBeUndefined();
    expect(examStore.questionStats[1]).toBeUndefined();
    expect(examStore.questionStats[1001]).toBeUndefined();
    expect(examStore.incorrectQuestionIds).toContain(9001);
    expect(examStore.bookmarkedQuestionIds).toContain(9101);

    const fresh = resetExamProgress();
    expect(fresh.incorrectQuestionIds).toEqual([]);
    expect(fresh.bookmarkedQuestionIds).toEqual([]);
    expect(Object.keys(fresh.questionStats)).toHaveLength(0);
  });
});

describe('Full Exam-Style Question Bank Integrity', () => {
  it('contains exactly 234 unique questions with IDs in 9001..9899', () => {
    expect(examQuestionsData.length).toBe(234);
    const seen = new Set<number>();
    examQuestionsData.forEach((q) => {
      expect(q.id).toBeGreaterThanOrEqual(9001);
      expect(q.id).toBeLessThanOrEqual(9899);
      expect(seen.has(q.id)).toBe(false);
      seen.add(q.id);
    });
  });

  it('has exactly 24 questions for exam-law in range 9801..9824 covering 5 law concepts', () => {
    const lawQs = examQuestionsData.filter((q) => q.topicId === 'exam-law');
    expect(lawQs.length).toBe(24);
    const concepts = new Set<string>();
    lawQs.forEach((q) => {
      expect(q.id).toBeGreaterThanOrEqual(9801);
      expect(q.id).toBeLessThanOrEqual(9824);
      concepts.add(q.conceptId);
    });
    expect(concepts).toEqual(
      new Set([
        'law-foundations',
        'law-us-acts',
        'law-intl-treaties',
        'law-vn-slide',
        'law-vn-exam-2018-2023',
      ])
    );
  });

  it('has exactly 70 questions for exam-file2 in range 9001..9070', () => {
    const file2Qs = examQuestionsData.filter((q) => q.topicId === 'exam-file2');
    expect(file2Qs.length).toBe(70);
    file2Qs.forEach((q) => {
      expect(q.id).toBeGreaterThanOrEqual(9001);
      expect(q.id).toBeLessThanOrEqual(9070);
    });
  });

  it('has exactly 20 questions for each exam-slide-1..7 in range 9N01..9N20', () => {
    for (let i = 1; i <= 7; i++) {
      const topicId = `exam-slide-${i}`;
      const minId = 9000 + i * 100 + 1;
      const maxId = 9000 + i * 100 + 20;
      const qs = examQuestionsData.filter((q) => q.topicId === topicId);
      expect(qs.length).toBe(20);
      qs.forEach((q) => {
        expect(q.id).toBeGreaterThanOrEqual(minId);
        expect(q.id).toBeLessThanOrEqual(maxId);
      });
    }
  });

  it('satisfies answer consistency, distractor rationale, sourceReferences, bullet-free text, and 2-layer rules', () => {
    examQuestionsData.forEach((q) => {
      const correctOpts = q.options.filter((o) => o.isCorrect);
      expect(correctOpts.length).toBe(1);
      expect(correctOpts[0].id).toBe(q.correctOptionId);
      expect(correctOpts[0].text).toBe(q.originalAnswer);

      const wrongOpts = q.options.filter((o) => !o.isCorrect);
      expect(wrongOpts.length).toBeGreaterThanOrEqual(1);
      wrongOpts.forEach((o) => {
        expect(typeof o.distractorRationale).toBe('string');
        expect((o.distractorRationale ?? '').trim().length).toBeGreaterThan(0);
      });

      expect(Array.isArray(q.sourceReferences)).toBe(true);
      expect(q.sourceReferences.length).toBeGreaterThan(0);

      expect(q.originalQuestion.includes('•')).toBe(false);
      expect(q.displayQuestion.includes('•')).toBe(false);
      q.options.forEach((o) => {
        expect(o.text.includes('•')).toBe(false);
      });

      if (q.reviewStatus === 'verified') {
        expect(q.academicNote).toBeUndefined();
      } else {
        expect(q.reviewStatus).toBe('academic_caution');
        expect(typeof q.academicNote).toBe('string');
        expect((q.academicNote ?? '').trim().length).toBeGreaterThan(0);
      }
    });
  });
});
