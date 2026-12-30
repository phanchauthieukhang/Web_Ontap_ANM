import { describe, it, expect } from 'vitest';
import { prepareSlideQuizSession } from '../src/utils/slide-quiz';
import { Question } from '../src/types/quiz';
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

  it('slide-7 should be ready with theory sections and exam traps', () => {
    const slide7 = SLIDES.find((s) => s.id === 'slide-7');
    expect(slide7).toBeDefined();
    expect(slide7?.status).toBe('ready');
    expect(slide7?.sections.length).toBe(9);
    expect(slide7?.examTraps.length).toBeGreaterThanOrEqual(12);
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

  it('should have at least 24 questions for slide-7 in range 7001..7999', () => {
    const s7Questions = slideQuestionsData.filter((q) => q.topicId === 'slide-7');
    expect(s7Questions.length).toBeGreaterThanOrEqual(24);
    s7Questions.forEach((q) => {
      expect(q.id).toBeGreaterThanOrEqual(7001);
      expect(q.id).toBeLessThanOrEqual(7999);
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

describe('Tiered Slide Quiz Engine', () => {
  const mkQ = (overrides: Partial<Question> & { id: number; topicId: string }): Question => ({
    originalQuestion: 'Q',
    displayQuestion: 'Q',
    originalAnswer: 'A',
    answerType: 'single_choice',
    questionPolarity: 'positive',
    topicName: 'T',
    conceptId: 'c1',
    conceptName: 'C1',
    options: [
      { id: 'A', text: 'Opt A', isCorrect: true },
      { id: 'B', text: 'Opt B', isCorrect: false, distractorRationale: 'Wrong B' },
      { id: 'C', text: 'Opt C', isCorrect: false, distractorRationale: 'Wrong C' },
      { id: 'D', text: 'Opt D', isCorrect: false, distractorRationale: 'Wrong D' },
    ],
    correctOptionId: 'A',
    explanation: { correctRationale: 'R', keyTakeaway: 'K' },
    sourceReferences: ['test.pdf - tr. 1'],
    reviewStatus: 'verified',
    ...overrides,
  });

  const sampleQuestions: Question[] = [
    mkQ({ id: 1005, topicId: 'slide-1', tier: 1, sectionId: 'b1-s1', sequenceOrder: 2 }),
    mkQ({ id: 1023, topicId: 'slide-1', tier: 1, sectionId: 'b1-s1', sequenceOrder: 1 }),
    mkQ({ id: 1002, topicId: 'slide-1', tier: 2 }),
    mkQ({ id: 1003, topicId: 'slide-1', tier: 3 }),
    mkQ({ id: 2001, topicId: 'slide-2', tier: 3 }),
    mkQ({ id: 8001, topicId: 'cross-slide', tier: 4, relatedSlideIds: ['slide-1', 'slide-2'] }),
  ];

  it('orders tier 1 strictly by sequenceOrder with no option shuffling', () => {
    const res = prepareSlideQuizSession(
      sampleQuestions,
      'sequential',
      'slide-1',
      1,
      getDefaultSlideProgressStore()
    );
    expect(res.questionIds).toEqual([1023, 1005]);
    expect(res.shouldShuffleOptions).toBe(false);
    expect(res.resolvedTopicId).toBe('slide-1');
  });

  it('enables option shuffling for tier 2', () => {
    const res = prepareSlideQuizSession(
      sampleQuestions,
      'sequential',
      'slide-1',
      2,
      getDefaultSlideProgressStore()
    );
    expect(res.questionIds).toEqual([1002]);
    expect(res.shouldShuffleOptions).toBe(true);
  });

  it('filters tier 3 globally when slideId is omitted and enables shuffling', () => {
    const res = prepareSlideQuizSession(
      sampleQuestions,
      'random',
      undefined,
      3,
      getDefaultSlideProgressStore()
    );
    expect(res.questionIds.sort((a, b) => a - b)).toEqual([1003, 2001]);
    expect(res.shouldShuffleOptions).toBe(true);
  });

  it('filters tier 4 strictly to cross-slide questions with shuffling', () => {
    const res = prepareSlideQuizSession(
      sampleQuestions,
      'random',
      'cross-slide',
      4,
      getDefaultSlideProgressStore()
    );
    expect(res.questionIds).toEqual([8001]);
    expect(res.shouldShuffleOptions).toBe(true);
    expect(res.resolvedTopicId).toBe('cross-slide');
  });

  it('orders full sequential slide quiz by tier then sequenceOrder', () => {
    const res = prepareSlideQuizSession(
      sampleQuestions,
      'sequential',
      'slide-1',
      undefined,
      getDefaultSlideProgressStore()
    );
    expect(res.questionIds).toEqual([1023, 1005, 1002, 1003]);
    expect(res.shouldShuffleOptions).toBe(false);
  });
});

describe('Full Tiered Slide Question Bank Integrity', () => {
  it('assigns a valid tier (1..4) to 100% of slide questions', () => {
    const validTiers = new Set([1, 2, 3, 4]);
    const untiered = slideQuestionsData.filter(
      (q) => q.tier === undefined || !validTiers.has(q.tier)
    );
    expect(untiered.length).toBe(0);
  });

  it('meets tier quotas and valid B1 sectionId/sequenceOrder for each slide-1..7', () => {
    for (let i = 1; i <= 7; i++) {
      const slideId = `slide-${i}`;
      const slide = SLIDES.find((s) => s.id === slideId);
      expect(slide).toBeDefined();
      const validSectionIds = new Set((slide?.sections ?? []).map((s) => s.id));

      const qs = slideQuestionsData.filter((q) => q.topicId === slideId);
      expect(qs.length).toBeGreaterThanOrEqual(36);
      expect(qs.length).toBeLessThanOrEqual(46);

      const b1 = qs.filter((q) => q.tier === 1);
      const b2 = qs.filter((q) => q.tier === 2);
      const b3 = qs.filter((q) => q.tier === 3);

      expect(b1.length).toBeGreaterThanOrEqual(14);
      expect(b2.length).toBeGreaterThanOrEqual(10);
      expect(b3.length).toBeGreaterThanOrEqual(10);

      const seenSeq = new Set<number>();
      b1.forEach((q) => {
        expect(q.sectionId).toBeDefined();
        expect(validSectionIds.has(q.sectionId as string)).toBe(true);
        expect(typeof q.sequenceOrder).toBe('number');
        expect(Number.isInteger(q.sequenceOrder)).toBe(true);
        expect((q.sequenceOrder as number) >= 1).toBe(true);
        expect(seenSeq.has(q.sequenceOrder as number)).toBe(false);
        seenSeq.add(q.sequenceOrder as number);
      });
    }
  });

  it('has 20..28 valid cross-slide tier 4 questions covering every slide >= 5 times', () => {
    const crossQs = slideQuestionsData.filter((q) => q.topicId === 'cross-slide');
    expect(crossQs.length).toBeGreaterThanOrEqual(20);
    expect(crossQs.length).toBeLessThanOrEqual(28);

    const slideCounts: Record<string, number> = {};
    for (let i = 1; i <= 7; i++) {
      slideCounts[`slide-${i}`] = 0;
    }

    crossQs.forEach((q) => {
      expect(q.tier).toBe(4);
      expect(q.id).toBeGreaterThanOrEqual(8001);
      expect(q.id).toBeLessThanOrEqual(8999);
      expect(Array.isArray(q.relatedSlideIds)).toBe(true);
      const related = q.relatedSlideIds ?? [];
      expect(related.length).toBeGreaterThanOrEqual(2);
      expect(new Set(related).size).toBe(related.length);
      related.forEach((sid) => {
        expect(slideCounts[sid]).toBeDefined();
        slideCounts[sid]++;
      });
    });

    for (let i = 1; i <= 7; i++) {
      expect(slideCounts[`slide-${i}`]).toBeGreaterThanOrEqual(5);
    }
  });
});
