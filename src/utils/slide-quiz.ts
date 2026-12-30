import { Question, QuestionTier, UserProgressStore } from '../types/quiz';
import { shuffleArray } from './quiz-engine';

export interface TierMeta {
  shortLabel: string;
  title: string;
  subtitle: string;
  shuffleNote: string;
}

export const TIER_META: Record<QuestionTier, TierMeta> = {
  1: {
    shortLabel: 'Bậc 1 • Khái niệm',
    title: 'Bậc 1 — Hiểu khái niệm',
    subtitle: 'Flashcard gọn nhẹ bám sát mạch bài, sai xem giải thích ngay.',
    shuffleNote: 'Thứ tự cố định • Không trộn đáp án',
  },
  2: {
    shortLabel: 'Bậc 2 • Phân biệt',
    title: 'Bậc 2 — Phân biệt khái niệm',
    subtitle: 'Tình huống đối chiếu ranh giới giữa các cặp dễ nhầm trong bài.',
    shuffleNote: 'Giữ mạch nhóm • Có trộn đáp án',
  },
  3: {
    shortLabel: 'Bậc 3 • Săn bẫy',
    title: 'Bậc 3 — Kiểm tra & Săn bẫy',
    subtitle: 'Thực chiến, suy luận phủ định & bẫy 2 tầng (Slide vs. Chuẩn).',
    shuffleNote: 'Xáo trộn câu hỏi & đáp án',
  },
  4: {
    shortLabel: 'Bậc 4 • Liên kết chéo',
    title: 'Thi tổng hợp — Liên kết chéo 7 Slide',
    subtitle: 'Kịch bản tổng hợp kết nối 2–3 slide khác nhau trong toàn môn.',
    shuffleNote: 'Xáo trộn câu hỏi & đáp án',
  },
};

export interface PreparedSlideQuiz {
  questionIds: number[];
  shouldShuffleOptions: boolean;
  resolvedTopicId?: string;
}

const bySequenceThenId = (a: Question, b: Question): number =>
  (a.sequenceOrder ?? a.id) - (b.sequenceOrder ?? b.id) || a.id - b.id;

const byTierThenSequence = (a: Question, b: Question): number =>
  (a.tier ?? 99) - (b.tier ?? 99) || bySequenceThenId(a, b);

/**
 * Pure helper to filter, order and decide option shuffling for any Slide quiz session.
 */
export function prepareSlideQuizSession(
  allSlideQuestions: Question[],
  mode: 'sequential' | 'random' | 'incorrect' | 'bookmarked',
  slideId: string | undefined,
  tier: QuestionTier | undefined,
  progressStore: UserProgressStore
): PreparedSlideQuiz {
  const isCrossSlide = tier === 4 || slideId === 'cross-slide';
  const resolvedTopicId = isCrossSlide ? 'cross-slide' : slideId;

  const pool = allSlideQuestions.filter((q) => {
    if (isCrossSlide) {
      return q.topicId === 'cross-slide' || q.tier === 4;
    }
    if (slideId && q.topicId !== slideId) {
      return false;
    }
    if (tier !== undefined && q.tier !== tier) {
      return false;
    }
    return true;
  });

  if (mode === 'incorrect') {
    const poolSet = new Set(pool.map((q) => q.id));
    return {
      questionIds: progressStore.incorrectQuestionIds.filter((id) => poolSet.has(id)),
      shouldShuffleOptions: false,
      resolvedTopicId,
    };
  }

  if (mode === 'bookmarked') {
    const poolSet = new Set(pool.map((q) => q.id));
    return {
      questionIds: progressStore.bookmarkedQuestionIds.filter((id) => poolSet.has(id)),
      shouldShuffleOptions: false,
      resolvedTopicId,
    };
  }

  if (tier === 1) {
    return {
      questionIds: [...pool].sort(bySequenceThenId).map((q) => q.id),
      shouldShuffleOptions: false,
      resolvedTopicId,
    };
  }

  if (tier === 2) {
    const ordered =
      mode === 'random'
        ? shuffleArray([...pool].map((q) => q.id))
        : [...pool].sort(bySequenceThenId).map((q) => q.id);
    return {
      questionIds: ordered,
      shouldShuffleOptions: true,
      resolvedTopicId,
    };
  }

  if (tier === 3 || tier === 4) {
    return {
      questionIds: shuffleArray(pool.map((q) => q.id)),
      shouldShuffleOptions: true,
      resolvedTopicId,
    };
  }

  if (mode === 'random') {
    return {
      questionIds: shuffleArray(pool.map((q) => q.id)),
      shouldShuffleOptions: true,
      resolvedTopicId,
    };
  }

  return {
    questionIds: [...pool].sort(byTierThenSequence).map((q) => q.id),
    shouldShuffleOptions: false,
    resolvedTopicId,
  };
}
