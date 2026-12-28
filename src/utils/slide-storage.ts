import { UserProgressStore } from '../types/quiz';

const SLIDE_STORAGE_KEY = 'anm_slide_user_progress_v1';
const CURRENT_VERSION = 1;

export function getDefaultSlideProgressStore(): UserProgressStore {
  return {
    version: CURRENT_VERSION,
    bookmarkedQuestionIds: [],
    incorrectQuestionIds: [],
    questionStats: {},
    completedExams: [],
  };
}

export function loadSlideProgressStore(): UserProgressStore {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return getDefaultSlideProgressStore();
    }
    const raw = localStorage.getItem(SLIDE_STORAGE_KEY);
    if (!raw) {
      return getDefaultSlideProgressStore();
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return getDefaultSlideProgressStore();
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
    console.warn('Failed to parse slide localStorage progress, using default store:', err);
    return getDefaultSlideProgressStore();
  }
}

export function saveSlideProgressStore(store: UserProgressStore): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    localStorage.setItem(SLIDE_STORAGE_KEY, JSON.stringify(store));
  } catch (err) {
    console.warn('Failed to save slide progress to localStorage:', err);
  }
}

export function recordSlideQuestionAttempt(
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

  saveSlideProgressStore(updated);
  return updated;
}

export function toggleSlideBookmark(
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
  saveSlideProgressStore(updated);
  return updated;
}

export function resetSlideProgress(): UserProgressStore {
  const fresh = getDefaultSlideProgressStore();
  saveSlideProgressStore(fresh);
  return fresh;
}
