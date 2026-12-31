import React, { useMemo } from 'react';
import { Question, UserProgressStore } from '../types/quiz';
import { SlideModule } from '../types/slides';
import {
  FileCheck2,
  Shuffle,
  Play,
  AlertCircle,
  Bookmark,
  Activity,
  Sparkles,
  BookMarked,
  Scale,
} from 'lucide-react';

interface ExamPracticePageProps {
  slides: SlideModule[];
  examQuestions: Question[];
  progressStore: UserProgressStore;
  onStartExamPractice: (
    mode: 'sequential' | 'random' | 'incorrect' | 'bookmarked',
    groupId?: string
  ) => void;
}

export const ExamPracticePage: React.FC<ExamPracticePageProps> = ({
  slides,
  examQuestions,
  progressStore,
  onStartExamPractice,
}) => {
  const overallStats = useMemo(() => {
    const total = examQuestions.length;
    const ids = new Set(examQuestions.map((q) => q.id));
    let answered = 0;
    let totalAttempts = 0;
    let totalCorrect = 0;

    ids.forEach((id) => {
      const stat = progressStore.questionStats[id];
      if (stat && stat.timesAnswered > 0) {
        answered++;
        totalAttempts += stat.timesAnswered;
        totalCorrect += stat.timesCorrect;
      }
    });

    const incorrectCount = progressStore.incorrectQuestionIds.filter((id) => ids.has(id)).length;
    const bookmarkedCount = progressStore.bookmarkedQuestionIds.filter((id) => ids.has(id)).length;
    const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

    return { total, answered, incorrectCount, bookmarkedCount, accuracy };
  }, [examQuestions, progressStore]);

  const getGroupStats = (groupId: string) => {
    const qs = examQuestions.filter((q) => q.topicId === groupId);
    let answered = 0;
    let mastered = 0;
    let incorrect = 0;

    qs.forEach((q) => {
      const st = progressStore.questionStats[q.id];
      if (st && st.timesAnswered > 0) {
        answered++;
        if (st.lastAnsweredCorrectly) mastered++;
      }
      if (progressStore.incorrectQuestionIds.includes(q.id)) incorrect++;
    });

    const pct = qs.length > 0 ? Math.round((answered / qs.length) * 100) : 0;
    return { total: qs.length, answered, mastered, incorrect, pct };
  };

  const file2Stats = getGroupStats('exam-file2');
  const lawStats = getGroupStats('exam-law');

  return (
    <div className="space-y-8 pb-16">
      {/* Hero & Telemetry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 px-3.5 py-1 text-xs font-semibold text-amber-800 dark:text-amber-300 border border-amber-500/35 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            PHONG CÁCH ĐỀ THI THẬT • CHẤM NGAY TỪNG CÂU
          </div>

          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
            Luyện đề{' '}
            <span className="bg-gradient-to-r from-amber-500 via-orange-400 to-rose-400 bg-clip-text text-transparent">
              Thi thật ({overallStats.total} câu)
            </span>
          </h1>

          <p className="max-w-xl text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Luyện phản xạ nhanh sát phong cách đề thi máy (định nghĩa/viết tắt, con số–cổng–mốc, liệt kê, phủ định, so sánh, bài tập ngắn & tình huống thực tế). Không bấm giờ, chọn đáp án là xem giải thích ngay. Kho tiến độ tách biệt hoàn toàn với 70 câu cũ và 325 câu Slide.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={() => onStartExamPractice('random')}
              disabled={overallStats.total === 0}
              className="flex items-center gap-2 rounded-2xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400 transition shadow-lg shadow-amber-500/25 disabled:opacity-50"
            >
              <Shuffle className="h-4 w-4" />
              Luyện ngẫu nhiên ({overallStats.total} câu)
            </button>
            <button
              onClick={() => onStartExamPractice('sequential')}
              disabled={overallStats.total === 0}
              className="spatial-glass flex items-center gap-2 rounded-2xl border border-slate-300/70 dark:border-white/15 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-white/10 transition disabled:opacity-50"
            >
              <Play className="h-4 w-4 fill-current" />
              Làm tuần tự
            </button>
            <button
              onClick={() => onStartExamPractice('incorrect')}
              disabled={overallStats.incorrectCount === 0}
              className={`spatial-glass flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                overallStats.incorrectCount > 0
                  ? 'border-rose-400/50 text-rose-700 dark:text-rose-300 hover:bg-rose-500/10'
                  : 'border-slate-300/70 dark:border-white/10 text-slate-400 opacity-60 cursor-not-allowed'
              }`}
            >
              <AlertCircle className="h-4 w-4" />
              Ôn câu sai ({overallStats.incorrectCount})
            </button>
            <button
              onClick={() => onStartExamPractice('bookmarked')}
              disabled={overallStats.bookmarkedCount === 0}
              className={`spatial-glass flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                overallStats.bookmarkedCount > 0
                  ? 'border-amber-400/50 text-amber-700 dark:text-amber-300 hover:bg-amber-500/10'
                  : 'border-slate-300/70 dark:border-white/10 text-slate-400 opacity-60 cursor-not-allowed'
              }`}
            >
              <Bookmark className="h-4 w-4" />
              Đã lưu ({overallStats.bookmarkedCount})
            </button>
          </div>
        </div>

        {/* Telemetry Card */}
        <div className="lg:col-span-5">
          <div className="spatial-glass hud-corners rounded-3xl border border-slate-200/70 dark:border-white/15 p-5 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200/60 dark:border-white/10">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 font-bold block">
                  EXAM TELEMETRY // OFFLINE
                </span>
                <h2 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                  {overallStats.answered} / {overallStats.total} câu đã làm
                </h2>
              </div>
              <span className="rounded-xl bg-amber-500/15 border border-amber-500/30 px-2.5 py-1 text-xs font-mono font-bold text-amber-800 dark:text-amber-300">
                9 nhóm
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="crystal-pod rounded-2xl border border-slate-200/60 dark:border-white/10 p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-[11px] text-amber-600 dark:text-amber-400 font-semibold">
                  <Activity className="h-3.5 w-3.5" /> Chính xác
                </div>
                <div className="mt-1 text-lg font-black font-mono text-slate-900 dark:text-white">
                  {overallStats.accuracy}%
                </div>
              </div>
              <div className="crystal-pod rounded-2xl border border-rose-500/20 p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-[11px] text-rose-600 dark:text-rose-400 font-semibold">
                  <AlertCircle className="h-3.5 w-3.5" /> Câu sai
                </div>
                <div className="mt-1 text-lg font-black font-mono text-rose-600 dark:text-rose-400">
                  {overallStats.incorrectCount}
                </div>
              </div>
              <div className="crystal-pod rounded-2xl border border-amber-500/20 p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-[11px] text-amber-600 dark:text-amber-400 font-semibold">
                  <Bookmark className="h-3.5 w-3.5" /> Đã lưu
                </div>
                <div className="mt-1 text-lg font-black font-mono text-amber-600 dark:text-amber-400">
                  {overallStats.bookmarkedCount}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Card: File_Cau_hoi_2 (70 questions) */}
      <div className="spatial-glass rounded-3xl border border-amber-500/45 bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-rose-500/10 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/20 border border-amber-500/40 px-2.5 py-0.5 text-[11px] font-mono font-bold text-amber-800 dark:text-amber-300">
                <FileCheck2 className="h-3.5 w-3.5" />
                NGUỒN GỐC // File_Cau_hoi_2.docx
              </span>
              <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">
                {file2Stats.answered}/{file2Stats.total} câu đã làm • Đúng gần nhất {file2Stats.mastered}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Đề bổ sung — File_Cau_hoi_2 (70 câu)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Giữ nguyên <strong>100% đáp án đúng theo file gốc</strong>, bổ sung 3 phương án nhiễu chất lượng cho từng câu kèm giải thích và lưu ý 2 tầng (<em>Đề gốc ghi gì / Bản chất chuẩn</em>) cho các câu đặc thù.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
            <button
              onClick={() => onStartExamPractice('sequential', 'exam-file2')}
              disabled={file2Stats.total === 0}
              className="flex items-center gap-1.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2.5 text-xs sm:text-sm font-bold transition shadow-md shadow-amber-500/20 disabled:opacity-50"
            >
              <Play className="h-4 w-4 fill-current" />
              Tuần tự
            </button>
            <button
              onClick={() => onStartExamPractice('random', 'exam-file2')}
              disabled={file2Stats.total === 0}
              className="flex items-center gap-1.5 rounded-2xl border border-amber-400/60 bg-amber-500/15 text-amber-800 dark:text-amber-300 hover:bg-amber-500/25 px-4 py-2.5 text-xs sm:text-sm font-bold transition disabled:opacity-50"
            >
              <Shuffle className="h-4 w-4" />
              Ngẫu nhiên
            </button>
            <button
              onClick={() => onStartExamPractice('incorrect', 'exam-file2')}
              disabled={file2Stats.incorrect === 0}
              className={`flex items-center gap-1.5 rounded-2xl border px-4 py-2.5 text-xs sm:text-sm font-bold transition ${
                file2Stats.incorrect > 0
                  ? 'border-rose-400/60 bg-rose-500/15 text-rose-700 dark:text-rose-300 hover:bg-rose-500/25'
                  : 'border-slate-200/70 dark:border-white/10 text-slate-400 opacity-50 cursor-not-allowed'
              }`}
            >
              <AlertCircle className="h-4 w-4" />
              Sai ({file2Stats.incorrect})
            </button>
          </div>
        </div>

        <div className="h-1.5 w-full rounded-full bg-slate-200/70 dark:bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-amber-500 transition-all duration-500"
            style={{ width: `${file2Stats.pct}%` }}
          />
        </div>
      </div>

      {/* Featured Card 2: Specialized Law Deck (24 questions) */}
      <div className="spatial-glass rounded-3xl border border-sky-500/45 bg-gradient-to-r from-sky-500/10 via-indigo-500/5 to-cyan-500/10 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500/20 border border-sky-500/40 px-2.5 py-0.5 text-[11px] font-mono font-bold text-sky-800 dark:text-sky-300">
                <Scale className="h-3.5 w-3.5" />
                CHUYÊN ĐỀ // Luật Slide Bài 5 + Mốc thi 2018–2023
              </span>
              <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">
                {lawStats.answered}/{lawStats.total} câu đã làm • Đúng gần nhất {lawStats.mastered}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Chuyên đề Pháp luật ATTT ({lawStats.total} câu)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Bao phủ trọn 5 mảng: <strong>Luật–Chính sách–Đạo đức & 4 kiểu luật</strong>, <strong>5 nhóm Luật Mỹ & cụm năm</strong>, <strong>Hiệp ước quốc tế</strong>, <strong>Pháp luật VN trên slide (2006–2018)</strong> và <strong>Chi tiết Luật VN mốc thi 2018–2023</strong> (kèm lưu ý 2 tầng đối chiếu thực tế 2025–2026).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
            <button
              onClick={() => onStartExamPractice('sequential', 'exam-law')}
              disabled={lawStats.total === 0}
              className="flex items-center gap-1.5 rounded-2xl bg-sky-500 hover:bg-sky-400 text-slate-950 px-4 py-2.5 text-xs sm:text-sm font-bold transition shadow-md shadow-sky-500/20 disabled:opacity-50"
            >
              <Play className="h-4 w-4 fill-current" />
              Tuần tự
            </button>
            <button
              onClick={() => onStartExamPractice('random', 'exam-law')}
              disabled={lawStats.total === 0}
              className="flex items-center gap-1.5 rounded-2xl border border-sky-400/60 bg-sky-500/15 text-sky-800 dark:text-sky-300 hover:bg-sky-500/25 px-4 py-2.5 text-xs sm:text-sm font-bold transition disabled:opacity-50"
            >
              <Shuffle className="h-4 w-4" />
              Ngẫu nhiên
            </button>
            <button
              onClick={() => onStartExamPractice('incorrect', 'exam-law')}
              disabled={lawStats.incorrect === 0}
              className={`flex items-center gap-1.5 rounded-2xl border px-4 py-2.5 text-xs sm:text-sm font-bold transition ${
                lawStats.incorrect > 0
                  ? 'border-rose-400/60 bg-rose-500/15 text-rose-700 dark:text-rose-300 hover:bg-rose-500/25'
                  : 'border-slate-200/70 dark:border-white/10 text-slate-400 opacity-50 cursor-not-allowed'
              }`}
            >
              <AlertCircle className="h-4 w-4" />
              Sai ({lawStats.incorrect})
            </button>
          </div>
        </div>

        <div className="h-1.5 w-full rounded-full bg-slate-200/70 dark:bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-sky-500 transition-all duration-500"
            style={{ width: `${lawStats.pct}%` }}
          />
        </div>
      </div>

      {/* 7 Slide Exam-Style Cards */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <BookMarked className="h-5 w-5 text-orange-500" />
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
            Đề mẫu phong cách thi thật theo từng Slide (20 câu/bài)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {slides.map((slide) => {
            const groupId = `exam-${slide.id}`;
            const stats = getGroupStats(groupId);
            const hasQuestions = stats.total > 0;

            return (
              <div
                key={groupId}
                className={`spatial-glass rounded-3xl border p-5 flex flex-col justify-between gap-4 transition ${
                  hasQuestions
                    ? 'border-orange-500/35 hover:border-orange-400'
                    : 'border-slate-200/60 dark:border-white/10 opacity-75'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-orange-500/15 text-orange-800 dark:text-orange-300 border border-orange-500/30 px-2.5 py-0.5 text-[11px] font-mono font-bold">
                      {String(slide.order).padStart(2, '0')} // {slide.shortTitle}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400">
                      {stats.total} câu
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                    {slide.title}
                  </h3>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-200/60 dark:border-white/10">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      <span>
                        {stats.answered}/{stats.total} • Đúng {stats.mastered}
                      </span>
                      <span className="font-bold text-orange-600 dark:text-orange-400">
                        {stats.pct}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-200/70 dark:bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-orange-500 transition-all duration-500"
                        style={{ width: `${stats.pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onStartExamPractice('sequential', groupId)}
                      disabled={!hasQuestions}
                      className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                        hasQuestions
                          ? 'bg-orange-500 hover:bg-orange-400 text-slate-950 shadow-sm'
                          : 'bg-slate-200/80 dark:bg-white/10 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Tuần tự
                    </button>
                    <button
                      onClick={() => onStartExamPractice('random', groupId)}
                      disabled={!hasQuestions}
                      className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                        hasQuestions
                          ? 'border-orange-400/50 bg-orange-500/10 text-orange-800 dark:text-orange-300 hover:bg-orange-500/20'
                          : 'border-slate-200/70 dark:border-white/10 text-slate-400 opacity-60 cursor-not-allowed'
                      }`}
                    >
                      <Shuffle className="h-3.5 w-3.5" />
                      Ngẫu nhiên
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
