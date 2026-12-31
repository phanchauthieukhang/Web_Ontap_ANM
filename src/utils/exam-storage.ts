import { UserProgressStore } from '../types/quiz';

const EXAM_STORAGE_KEY = 'anm_exam_style_progress_v1';
const CURRENT_VERSION = 1;

export function getDefaultExamProgressStore(): UserProgressStore {
  return {
    version: CURRENT_VERSION,
    bookmarkedQuestionIds: [],
    incorrectQuestionIds: [],
    questionStats: {},
    completedExams: [],
  };
}

export function loadExamProgressStore(): UserProgressStore {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return getDefaultExamProgressStore();
    }
    const raw = localStorage.getItem(EXAM_STORAGE_KEY);
    if (!raw) {
      return getDefaultExamProgressStore();
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return getDefaultExamProgressStore();
    }
    return {
      version: parsed.version || CURRENT_VERSION,
      bookmarkedQuestionIds: Array.isArray(parsed.bookmarkedQuestionIds)
        ? parsed.bookmarkedQuestionIds
        : [],
      incorrectQuestionIds: Array.isArray(parsed.incorrectQuestionIds)
        ? parsed.incorrectQuestionIds
        : [],
      questionStats:
        parsed.questionStats && typeof parsed.questionStats === 'object'
          ? parsed.questionStats
          : {},
      completedExams: Array.isArray(parsed.completedExams) ? parsed.completedExams : [],
    };
  } catch (err) {
    console.warn('Failed to parse exam localStorage progress, using default store:', err);
    return getDefaultExamProgressStore();
  }
}

export function saveExamProgressStore(store: UserProgressStore): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    localStorage.setItem(EXAM_STORAGE_KEY, JSON.stringify(store));
  } catch (err) {
    console.warn('Failed to save exam progress to localStorage:', err);
  }
}

export function recordExamQuestionAttempt(
  questionId: number,
  isCorrect: boolean,
  currentStore: UserProgressStore
): UserProgressStore {
  const updated = { ...currentStore };
  const currentStat = updated.questionStats[questionId] || {
    timesAnswered: 0,
    timesCorrect: 0,
  };

  updated.questionStats = {
    ...updated.questionStats,
    [questionId]: {
      timesAnswered: currentStat.timesAnswered + 1,
      timesCorrect: currentStat.timesCorrect + (isCorrect ? 1 : 0),
      lastAnsweredCorrectly: isCorrect,
      lastAttemptTimestamp: Date.now(),
    },
  };

  const incorrectSet = new Set(updated.incorrectQuestionIds);
  if (!isCorrect) {
    incorrectSet.add(questionId);
  }
  updated.incorrectQuestionIds = Array.from(incorrectSet);

  saveExamProgressStore(updated);
  return updated;
}

export function toggleExamBookmark(
  questionId: number,
  currentStore: UserProgressStore
): UserProgressStore {
  const updated = { ...currentStore };
  const set = new Set(updated.bookmarkedQuestionIds);
  if (set.has(questionId)) {
    set.delete(questionId);
  } else {
    set.add(questionId);
  }
  updated.bookmarkedQuestionIds = Array.from(set);
  saveExamProgressStore(updated);
  return updated;
}

export function resetExamProgress(): UserProgressStore {
  const fresh = getDefaultExamProgressStore();
  saveExamProgressStore(fresh);
  return fresh;
}
