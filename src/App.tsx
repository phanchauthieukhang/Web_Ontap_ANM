import React, { useState, useEffect, useCallback } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Question, QuestionTier, QuizMode, QuizSessionState, UserProgressStore } from './types/quiz';
import questionsRaw from './data/questions.json';
import slideQuestionsRaw from './data/slide-questions.json';
import { SLIDES } from './data/slides';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { SlideStudyPage } from './pages/SlideStudyPage';
import { QuizPage } from './pages/QuizPage';
import { ResultPage } from './pages/ResultPage';
import { KnowledgeLibraryModal } from './components/KnowledgeLibraryModal';
import { CommandPalette } from './components/CommandPalette';
import { CyberCanvas3D, TopologyType } from './components/CyberCanvas3D';
import { Eye, EyeOff } from 'lucide-react';
import {
  loadProgressStore,
  recordQuestionAttempt,
  toggleBookmark,
  resetAllProgress
} from './utils/storage';
import {
  loadSlideProgressStore,
  recordSlideQuestionAttempt,
  toggleSlideBookmark,
  resetSlideProgress,
} from './utils/slide-storage';
import { shuffleArray, shuffleQuestionOptions, evaluateAnswer } from './utils/quiz-engine';
import { prepareSlideQuizSession, TIER_META } from './utils/slide-quiz';

const buildQuestionsMapFromList = (
  list: Question[],
  shouldShuffleOptions: boolean
): Record<number, Question> => {
  const map: Record<number, Question> = {};
  list.forEach((q) => {
    map[q.id] = shouldShuffleOptions ? shuffleQuestionOptions(q) : q;
  });
  return map;
};

const buildQuestionsMap = (shouldShuffleOptions: boolean): Record<number, Question> =>
  buildQuestionsMapFromList(questionsRaw as Question[], shouldShuffleOptions);

const slideQuestions = slideQuestionsRaw as Question[];
const readySlideCount = SLIDES.filter((s) => s.status === 'ready').length;

export const App: React.FC = () => {
  // Theme dark/light state (Default dark mode for cybersecurity aesthetic)
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('theme');
      if (stored) return stored === 'dark';
      return true; // Default to dark for cybersecurity theme
    }
    return true;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Questions Database map (supports option shuffling per session in random/exam modes)
  const [questionsMap, setQuestionsMap] = useState<Record<number, Question>>(() =>
    buildQuestionsMap(false)
  );

  // Persistent Progress Stores (completely separated)
  const [progressStore, setProgressStore] = useState<UserProgressStore>(() => loadProgressStore());
  const [slideProgressStore, setSlideProgressStore] = useState<UserProgressStore>(() =>
    loadSlideProgressStore()
  );

  // Active Learning Space: 'bank' (70 questions) | 'slides' (7 slide modules)
  const [activeSpace, setActiveSpace] = useState<'bank' | 'slides'>('bank');
  const [selectedSlideId, setSelectedSlideId] = useState<string | null>(null);
  const [activeSessionSource, setActiveSessionSource] = useState<'bank' | 'slides'>('bank');

  // App Page state: 'home' | 'quiz' | 'result'
  const [currentPage, setCurrentPage] = useState<'home' | 'quiz' | 'result'>('home');
  const [activeSession, setActiveSession] = useState<QuizSessionState | null>(null);

  // Modals State
  const [isLibraryOpen, setIsLibraryOpen] = useState<boolean>(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);

  // Global Keyboard Listener for Ctrl+K
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  // Start a Quiz Mode
  const handleStartMode = useCallback(
    (
      mode: QuizMode,
      topicId?: string,
      examConfig?: { questionCount: number; timeMinutes: number }
    ) => {
      let questionIds: number[] = [];

      if (mode === 'sequential') {
        questionIds = (questionsRaw as Question[]).map((q) => q.id);
      } else if (mode === 'random') {
        questionIds = shuffleArray((questionsRaw as Question[]).map((q) => q.id));
      } else if (mode === 'topic' && topicId) {
        questionIds = (questionsRaw as Question[])
          .filter((q) => q.topicId === topicId)
          .map((q) => q.id);
      } else if (mode === 'incorrect') {
        questionIds = [...progressStore.incorrectQuestionIds];
        if (questionIds.length === 0) {
          alert('Hiện bạn chưa có câu hỏi nào bị trả lời sai!');
          return;
        }
      } else if (mode === 'bookmarked') {
        questionIds = [...progressStore.bookmarkedQuestionIds];
        if (questionIds.length === 0) {
          alert('Hiện bạn chưa đánh dấu câu hỏi nào!');
          return;
        }
      } else if (mode === 'exam') {
        const allIds = (questionsRaw as Question[]).map((q) => q.id);
        const count = examConfig?.questionCount || 40;
        questionIds = shuffleArray(allIds).slice(0, count);
      }

      const session: QuizSessionState = {
        mode,
        topicId,
        questionIds,
        currentIndex: 0,
        userAnswers: {},
        bookmarkedIds: [...progressStore.bookmarkedQuestionIds],
        startTime: Date.now(),
        timeLimitSeconds: mode === 'exam' ? (examConfig?.timeMinutes || 30) * 60 : undefined,
        isCompleted: false,
      };

      setActiveSessionSource('bank');
      setActiveSpace('bank');
      setQuestionsMap(buildQuestionsMap(mode === 'random' || mode === 'exam'));
      setActiveSession(session);
      setCurrentPage('quiz');
    },
    [progressStore]
  );

  // Start a Slide Quiz Mode (supports optional tier: 1 | 2 | 3 | 4)
  const handleStartSlideQuiz = useCallback(
    (
      mode: 'sequential' | 'random' | 'incorrect' | 'bookmarked',
      slideId?: string,
      tier?: QuestionTier
    ) => {
      const prepared = prepareSlideQuizSession(
        slideQuestions,
        mode,
        slideId,
        tier,
        slideProgressStore
      );

      if (prepared.questionIds.length === 0) {
        if (mode === 'incorrect') {
          alert('Hiện bạn chưa có câu hỏi nào bị trả lời sai trong phần này!');
        } else if (mode === 'bookmarked') {
          alert('Hiện bạn chưa đánh dấu câu hỏi nào trong phần Slide!');
        } else {
          alert('Chưa có câu hỏi nào được mở cho phần/bậc này!');
        }
        return;
      }

      const session: QuizSessionState = {
        mode: prepared.resolvedTopicId && mode === 'sequential' ? 'topic' : mode,
        topicId: prepared.resolvedTopicId,
        tier,
        questionIds: prepared.questionIds,
        currentIndex: 0,
        userAnswers: {},
        bookmarkedIds: [...slideProgressStore.bookmarkedQuestionIds],
        startTime: Date.now(),
        isCompleted: false,
      };

      setActiveSessionSource('slides');
      setActiveSpace('slides');
      setQuestionsMap(buildQuestionsMapFromList(slideQuestions, prepared.shouldShuffleOptions));
      setActiveSession(session);
      setCurrentPage('quiz');
    },
    [slideProgressStore]
  );

  // Jump to specific question from Command Palette
  const handleJumpToQuestion = (questionId: number) => {
    const allIds = (questionsRaw as Question[]).map((q) => q.id);
    const targetIndex = allIds.indexOf(questionId);

    const session: QuizSessionState = {
      mode: 'sequential',
      questionIds: allIds,
      currentIndex: targetIndex >= 0 ? targetIndex : 0,
      userAnswers: {},
      bookmarkedIds: [...progressStore.bookmarkedQuestionIds],
      startTime: Date.now(),
      isCompleted: false,
    };

    setActiveSessionSource('bank');
    setActiveSpace('bank');
    setQuestionsMap(buildQuestionsMap(false));
    setActiveSession(session);
    setCurrentPage('quiz');
  };

  // Handle User Answer
  const handleAnswerQuestion = (questionId: number, selectedOptionId: string) => {
    if (!activeSession) return;
    const question = questionsMap[questionId];
    if (!question) return;

    const isCorrect = evaluateAnswer(question, selectedOptionId);

    const updatedAnswers = {
      ...activeSession.userAnswers,
      [questionId]: {
        questionId,
        selectedOptionId,
        isCorrect,
        timestamp: Date.now(),
      },
    };

    setActiveSession({
      ...activeSession,
      userAnswers: updatedAnswers,
    });

    if (activeSessionSource === 'slides') {
      const updatedStore = recordSlideQuestionAttempt(questionId, isCorrect, slideProgressStore);
      setSlideProgressStore(updatedStore);
    } else {
      const updatedStore = recordQuestionAttempt(questionId, isCorrect, progressStore);
      setProgressStore(updatedStore);
    }
  };

  // Handle Next Question
  const handleNextQuestion = () => {
    if (!activeSession) return;
    if (activeSession.currentIndex < activeSession.questionIds.length - 1) {
      setActiveSession({
        ...activeSession,
        currentIndex: activeSession.currentIndex + 1,
      });
    } else {
      handleFinishSession();
    }
  };

  // Handle Question Index Jump
  const handleSelectIndex = (index: number) => {
    if (!activeSession) return;
    if (index >= 0 && index < activeSession.questionIds.length) {
      setActiveSession({
        ...activeSession,
        currentIndex: index,
      });
    }
  };

  // Handle Toggle Bookmark
  const handleToggleBookmark = (questionId: number) => {
    if (activeSessionSource === 'slides') {
      const updatedStore = toggleSlideBookmark(questionId, slideProgressStore);
      setSlideProgressStore(updatedStore);
    } else {
      const updatedStore = toggleBookmark(questionId, progressStore);
      setProgressStore(updatedStore);
    }
  };

  // Handle Finish Session
  const handleFinishSession = () => {
    if (!activeSession) return;
    setActiveSession({
      ...activeSession,
      isCompleted: true,
    });
    setCurrentPage('result');
  };

  // Handle Reset Progress (scoped to active space)
  const handleResetProgress = () => {
    const isSlideSpace = activeSpace === 'slides';
    const confirmed = window.confirm(
      isSlideSpace
        ? 'Bạn có chắc chắn muốn đặt lại toàn bộ tiến độ phần Ôn tập theo Slide không? (Tiến độ bộ 70 câu cũ vẫn được giữ nguyên)'
        : 'Bạn có chắc chắn muốn đặt lại toàn bộ tiến độ bộ 70 câu hỏi không? (Tiến độ phần Slide vẫn được giữ nguyên)'
    );
    if (confirmed) {
      if (isSlideSpace) {
        const fresh = resetSlideProgress();
        setSlideProgressStore(fresh);
        alert('Đã đặt lại tiến độ phần Ôn tập theo Slide!');
      } else {
        const fresh = resetAllProgress();
        setProgressStore(fresh);
        alert('Đã đặt lại tiến độ bộ 70 câu hỏi!');
      }
    }
  };

  // Handle Retry only incorrect questions
  const handleRetryIncorrect = (incorrectIds: number[]) => {
    if (incorrectIds.length === 0) return;
    const isSlide = activeSessionSource === 'slides';
    const session: QuizSessionState = {
      mode: 'incorrect',
      topicId: activeSession?.topicId,
      questionIds: [...incorrectIds],
      currentIndex: 0,
      userAnswers: {},
      bookmarkedIds: isSlide
        ? [...slideProgressStore.bookmarkedQuestionIds]
        : [...progressStore.bookmarkedQuestionIds],
      startTime: Date.now(),
      isCompleted: false,
    };
    setActiveSession(session);
    setCurrentPage('quiz');
  };

  const handleSwitchSpace = (space: 'bank' | 'slides') => {
    setActiveSpace(space);
    setCurrentPage('home');
    if (space === 'bank') {
      setSelectedSlideId(null);
    }
  };

  // Spatial 3D Stage State
  const [enableSpatial3D, setEnableSpatial3D] = useState<boolean>(true);
  const [homeTopology, setHomeTopology] = useState<TopologyType>('cryptography');

  // Derive active 3D topology & feedback state for the full-viewport 3D stage
  const currentQuizQuestionId =
    activeSession && currentPage === 'quiz'
      ? activeSession.questionIds[activeSession.currentIndex]
      : undefined;
  const currentQuizQuestion = currentQuizQuestionId ? questionsMap[currentQuizQuestionId] : undefined;
  const currentAnswerRec =
    activeSession && currentQuizQuestionId
      ? activeSession.userAnswers[currentQuizQuestionId]
      : undefined;

  const currentSlideObj =
    activeSessionSource === 'slides' && activeSession?.topicId
      ? SLIDES.find((s) => s.id === activeSession.topicId)
      : undefined;

  const globalTopology: TopologyType =
    currentPage === 'quiz' && currentQuizQuestion
      ? currentQuizQuestion.topicId === 'topic-governance-iso' ||
        currentQuizQuestion.topicId === 'slide-1' ||
        currentQuizQuestion.topicId === 'slide-7'
        ? 'governance'
        : currentQuizQuestion.topicId === 'topic-cryptography' ||
          currentQuizQuestion.topicId === 'slide-6'
        ? 'cryptography'
        : 'threats'
      : currentPage === 'home' && activeSpace === 'slides' && selectedSlideId
      ? SLIDES.find((s) => s.id === selectedSlideId)?.topology || 'governance'
      : homeTopology;

  // Dynamic Result breakdown groups for Slide sessions
  const hasCrossSlideInSession = Boolean(
    activeSessionSource === 'slides' &&
      activeSession?.questionIds.some((id) => questionsMap[id]?.topicId === 'cross-slide')
  );

  const slideResultBreakdown =
    activeSessionSource === 'slides' && activeSession
      ? activeSession.topicId
        ? Array.from(
            new Map(
              activeSession.questionIds
                .map((id) => questionsMap[id])
                .filter((q): q is Question => !!q)
                .map((q) => [q.conceptId, { id: q.conceptId, title: q.conceptName }])
            ).values()
          )
        : [
            ...SLIDES.filter((s) => s.status === 'ready').map((s) => ({
              id: s.id,
              title: `${s.shortTitle}: ${s.title}`,
            })),
            ...(hasCrossSlideInSession
              ? [{ id: 'cross-slide', title: 'Liên kết chéo 7 Slide' }]
              : []),
          ]
      : undefined;

  const slideSessionTitle =
    activeSessionSource === 'slides' && activeSession
      ? activeSession.topicId === 'cross-slide' || activeSession.tier === 4
        ? TIER_META[4].title
        : currentSlideObj
        ? activeSession.tier
          ? `${currentSlideObj.shortTitle} — ${TIER_META[activeSession.tier].title}`
          : `${currentSlideObj.shortTitle}: ${currentSlideObj.title}`
        : activeSession.tier === 3
        ? 'Săn bẫy toàn môn — 7 Slide (Bậc 3)'
        : activeSession.mode === 'incorrect'
        ? 'Ôn câu sai — Slide'
        : activeSession.mode === 'bookmarked'
        ? 'Câu đánh dấu — Slide'
        : 'Luyện tổng hợp các Slide đã mở'
      : undefined;

  const globalFeedbackState: 'idle' | 'correct' | 'incorrect' =
    currentPage === 'quiz' && activeSession?.mode !== 'exam' && currentAnswerRec
      ? currentAnswerRec.isCorrect
        ? 'correct'
        : 'incorrect'
      : 'idle';

  return (
    <div className="relative min-h-screen bg-slate-100 text-slate-900 dark:bg-[#050609] dark:text-[#f4f4f6] flex flex-col font-sans transition-colors duration-200">
      {/* Full-Viewport Ambient Spatial 3D Stage */}
      {enableSpatial3D && (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          <CyberCanvas3D
            isGlobalStage={true}
            sceneMode={currentPage}
            topology={globalTopology}
            feedbackState={globalFeedbackState}
            className="w-full h-full opacity-80 dark:opacity-95"
          />
          {/* Subtle Edge-Only Vignette (Leaves the center 3D core 100% bright & clear) */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(241,245,249,0.45)_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_55%,rgba(4,6,11,0.52)_100%)]" />
        </div>
      )}

      {/* Universal Header */}
      <Header
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        onResetProgress={handleResetProgress}
        onOpenLibrary={() => setIsLibraryOpen(true)}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onGoHome={() => handleSwitchSpace('bank')}
        activeSpace={activeSpace}
        onSwitchSpace={handleSwitchSpace}
      />

      {/* Main Container Content */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        {currentPage === 'home' && activeSpace === 'bank' && (
          <HomePage
            progressStore={progressStore}
            onStartMode={handleStartMode}
            onOpenLibrary={() => setIsLibraryOpen(true)}
            onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
            onOpenSlides={() => handleSwitchSpace('slides')}
            readySlideCount={readySlideCount}
            totalSlideCount={SLIDES.length}
            activeTopology={homeTopology}
            onChangeTopology={setHomeTopology}
          />
        )}

        {currentPage === 'home' && activeSpace === 'slides' && (
          <SlideStudyPage
            slides={SLIDES}
            slideQuestions={slideQuestions}
            progressStore={slideProgressStore}
            selectedSlideId={selectedSlideId}
            onSelectSlide={setSelectedSlideId}
            onStartSlideQuiz={handleStartSlideQuiz}
          />
        )}

        {currentPage === 'quiz' && activeSession && (
          <QuizPage
            session={activeSession}
            questionsMap={questionsMap}
            progressStore={activeSessionSource === 'slides' ? slideProgressStore : progressStore}
            onAnswerQuestion={handleAnswerQuestion}
            onToggleBookmark={handleToggleBookmark}
            onNextQuestion={handleNextQuestion}
            onSelectIndex={handleSelectIndex}
            onFinishSession={handleFinishSession}
            onExitToHome={() => setCurrentPage('home')}
            sessionTitle={slideSessionTitle}
            exitLabel={activeSessionSource === 'slides' ? 'Quay lại Slide' : 'Trang chủ'}
          />
        )}

        {currentPage === 'result' && activeSession && (
          <ResultPage
            session={activeSession}
            questionsMap={questionsMap}
            onRetryIncorrect={handleRetryIncorrect}
            onRestartSameMode={() => {
              if (activeSessionSource === 'slides') {
                const retryMode =
                  activeSession.mode === 'random' ? 'random' : 'sequential';
                handleStartSlideQuiz(retryMode, activeSession.topicId, activeSession.tier);
              } else {
                handleStartMode(activeSession.mode, activeSession.topicId);
              }
            }}
            onGoHome={() => setCurrentPage('home')}
            breakdownGroups={slideResultBreakdown}
            breakdownTitle={
              activeSessionSource === 'slides'
                ? activeSession.topicId === 'cross-slide'
                  ? 'Phân tích Năng lực theo Tuyến liên kết chéo'
                  : activeSession.topicId
                  ? 'Phân tích Năng lực theo từng Mảng kiến thức'
                  : 'Phân tích Năng lực theo từng Slide'
                : undefined
            }
            groupByField={
              activeSessionSource === 'slides' && activeSession.topicId
                ? 'conceptId'
                : 'topicId'
            }
            backLabel={
              activeSessionSource === 'slides' ? 'Quay lại Ôn tập theo Slide' : 'Về trang chủ'
            }
          />
        )}
      </main>

      {/* Spatial 3D HUD Toggle Button (Bottom Right) */}
      <div className="fixed bottom-4 right-4 z-30">
        <button
          onClick={() => setEnableSpatial3D((prev) => !prev)}
          className="spatial-glass flex items-center gap-2 rounded-full border border-slate-200/80 dark:border-white/15 px-3.5 py-1.5 text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-200 hover:border-emerald-500/60 transition shadow-lg"
          title="Bật/Tắt Không gian 3D Toàn cảnh"
        >
          {enableSpatial3D ? (
            <>
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <Eye className="h-3.5 w-3.5 text-emerald-400" />
              <span>3D Spatial: ON</span>
            </>
          ) : (
            <>
              <EyeOff className="h-3.5 w-3.5 text-slate-400" />
              <span>Focus 2D</span>
            </>
          )}
        </button>
      </div>

      {/* Knowledge Library Modal */}
      <KnowledgeLibraryModal
        isOpen={isLibraryOpen}
        onClose={() => setIsLibraryOpen(false)}
      />

      {/* Command Palette (Ctrl+K) */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectQuestion={handleJumpToQuestion}
        onActionStartExam={() => handleStartMode('exam', undefined, { questionCount: 40, timeMinutes: 30 })}
        onActionReviewIncorrect={() => handleStartMode('incorrect')}
        onActionOpenLibrary={() => setIsLibraryOpen(true)}
      />

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-200/80 dark:border-white/10 py-6 text-center text-xs text-slate-500 dark:text-slate-400 bg-white/40 dark:bg-[#050609]/60 backdrop-blur-xl transition-colors">
        <div className="max-w-7xl mx-auto px-4">
          <p>
            Hệ thống Ôn tập Trắc nghiệm An toàn thông tin • 70 câu hỏi chuẩn hóa & Spatial 3D Lab.
          </p>
          <p className="mt-1 font-mono text-[11px] text-slate-400">
            Offline 100% • LocalStorage Schema v1.0 • Bấm <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-white/10 font-mono text-[10px] text-slate-500 dark:text-slate-300">Ctrl + K</kbd> để tìm kiếm
          </p>
        </div>
      </footer>
      <Analytics />
    </div>
  );
};

export default App;
