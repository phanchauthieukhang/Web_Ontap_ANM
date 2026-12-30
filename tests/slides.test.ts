import { describe, it, expect } from 'vitest';
import slideQuestionsData from '../src/data/slide-questions.json';
import { SLIDES } from '../src/data/slides';
import {
  getDefaultSlideProgressStore,
  recordSlideQuestionAttempt,
  toggleSlideBookmark,
} from '../src/utils/slide-storage';
import {
  getDefaultProgressStore,
  recordQuestionAttempt,
} from '../src/utils/storage';

describe('Slide Modules Structure', () => {
  it('should define all 7 slides in order', () => {
    expect(SLIDES.length).toBe(7);
    SLIDES.forEach((s, idx) => {
      expect(s.order).toBe(idx + 1);
      expect(s.id).toBe(`slide-${idx + 1}`);
      expect(s.pdfFile.endsWith('.pdf')).toBe(true);
    });
  });

  it('slide-1 should be ready with theory sections and exam traps', () => {
    const slide1 = SLIDES.find((s) => s.id === 'slide-1');
    expect(slide1).toBeDefined();
    expect(slide1?.status).toBe('ready');
    expect(slide1?.sections.length).toBe(6);
    expect(slide1?.examTraps.length).toBeGreaterThanOrEqual(8);
  });

  it('slide-2 should be ready with theory sections and exam traps', () => {
    const slide2 = SLIDES.find((s) => s.id === 'slide-2');
    expect(slide2).toBeDefined();
    expect(slide2?.status).toBe('ready');
    expect(slide2?.sections.length).toBe(8);
    expect(slide2?.examTraps.length).toBeGreaterThanOrEqual(9);
  });

  it('slide-3 should be ready with theory sections and exam traps', () => {
    const slide3 = SLIDES.find((s) => s.id === 'slide-3');
    expect(slide3).toBeDefined();
    expect(slide3?.status).toBe('ready');
    expect(slide3?.sections.length).toBe(8);
    expect(slide3?.examTraps.length).toBeGreaterThanOrEqual(10);
  });

  it('slide-4 should be ready with theory sections and exam traps', () => {
    const slide4 = SLIDES.find((s) => s.id === 'slide-4');
    expect(slide4).toBeDefined();
    expect(slide4?.status).toBe('ready');
    expect(slide4?.sections.length).toBe(9);
    expect(slide4?.examTraps.length).toBeGreaterThanOrEqual(10);
  });

  it('slide-5 should be ready with theory sections and exam traps', () => {
    const slide5 = SLIDES.find((s) => s.id === 'slide-5');
    expect(slide5).toBeDefined();
    expect(slide5?.status).toBe('ready');
    expect(slide5?.sections.length).toBe(10);
    expect(slide5?.examTraps.length).toBeGreaterThanOrEqual(12);
  });

  it('slide-6 should be ready with theory sections and exam traps', () => {
    const slide6 = SLIDES.find((s) => s.id === 'slide-6');
    expect(slide6).toBeDefined();
    expect(slide6?.status).toBe('ready');
    expect(slide6?.sections.length).toBe(11);
    expect(slide6?.examTraps.length).toBeGreaterThanOrEqual(12);
  });
});

describe('Slide Questions Bank Integrity', () => {
  it('should have at least 20 questions for slide-1', () => {
    const s1Questions = slideQuestionsData.filter((q) => q.topicId === 'slide-1');
    expect(s1Questions.length).toBeGreaterThanOrEqual(20);
  });

  it('should have at least 22 questions for slide-2 in range 2001..2999', () => {
    const s2Questions = slideQuestionsData.filter((q) => q.topicId === 'slide-2');
    expect(s2Questions.length).toBeGreaterThanOrEqual(22);
    s2Questions.forEach((q) => {
      expect(q.id).toBeGreaterThanOrEqual(2001);
      expect(q.id).toBeLessThanOrEqual(2999);
    });
  });

  it('should have at least 22 questions for slide-3 in range 3001..3999', () => {
    const s3Questions = slideQuestionsData.filter((q) => q.topicId === 'slide-3');
    expect(s3Questions.length).toBeGreaterThanOrEqual(22);
    s3Questions.forEach((q) => {
      expect(q.id).toBeGreaterThanOrEqual(3001);
      expect(q.id).toBeLessThanOrEqual(3999);
    });
  });

  it('should have at least 22 questions for slide-4 in range 4001..4999', () => {
    const s4Questions = slideQuestionsData.filter((q) => q.topicId === 'slide-4');
    expect(s4Questions.length).toBeGreaterThanOrEqual(22);
    s4Questions.forEach((q) => {
      expect(q.id).toBeGreaterThanOrEqual(4001);
      expect(q.id).toBeLessThanOrEqual(4999);
    });
  });

  it('should have at least 22 questions for slide-5 in range 5001..5999', () => {
    const s5Questions = slideQuestionsData.filter((q) => q.topicId === 'slide-5');
    expect(s5Questions.length).toBeGreaterThanOrEqual(22);
    s5Questions.forEach((q) => {
      expect(q.id).toBeGreaterThanOrEqual(5001);
      expect(q.id).toBeLessThanOrEqual(5999);
    });
  });

  it('should have at least 24 questions for slide-6 in range 6001..6999', () => {
    const s6Questions = slideQuestionsData.filter((q) => q.topicId === 'slide-6');
    expect(s6Questions.length).toBeGreaterThanOrEqual(24);
    s6Questions.forEach((q) => {
      expect(q.id).toBeGreaterThanOrEqual(6001);
      expect(q.id).toBeLessThanOrEqual(6999);
    });
  });

  it('all slide question IDs should be >= 1001 and unique', () => {
    const seen = new Set<number>();
    slideQuestionsData.forEach((q) => {
      expect(q.id).toBeGreaterThanOrEqual(1001);
      expect(seen.has(q.id)).toBe(false);
      seen.add(q.id);
    });
  });

  it('each slide question should have exactly one correct option and sourceReferences', () => {
    slideQuestionsData.forEach((q) => {
      const correctOpts = q.options.filter((o) => o.isCorrect);
      expect(correctOpts.length).toBe(1);
      expect(correctOpts[0].id).toBe(q.correctOptionId);
      expect(Array.isArray(q.sourceReferences)).toBe(true);
      expect(q.sourceReferences.length).toBeGreaterThan(0);
    });
  });
});

describe('Isolated Slide Progress Store', () => {
  it('records attempts and bookmarks independently from main 70-question store', () => {
    const mainStore = recordQuestionAttempt(1, true, getDefaultProgressStore());
    let slideStore = recordSlideQuestionAttempt(1001, false, getDefaultSlideProgressStore());
    slideStore = toggleSlideBookmark(1002, slideStore);

    expect(mainStore.questionStats[1001]).toBeUndefined();
    expect(mainStore.incorrectQuestionIds).not.toContain(1001);
    expect(slideStore.questionStats[1]).toBeUndefined();
    expect(slideStore.incorrectQuestionIds).toContain(1001);
    expect(slideStore.bookmarkedQuestionIds).toContain(1002);
  });
});
