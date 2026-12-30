import React, { useState, useMemo } from 'react';
import { Question, QuestionTier, UserProgressStore } from '../types/quiz';
import { SlideModule } from '../types/slides';
import { SlideDiagram } from '../components/SlideDiagrams';
import { MathText } from '../components/MathText';
import { TIER_META } from '../utils/slide-quiz';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  AlertCircle,
  Bookmark,
  Activity,
  Shuffle,
  Play,
  Lock,
  Lightbulb,
  AlertTriangle,
  FileText,
  Sparkles,
  Brain,
  ChevronRight,
  Layers,
  Target,
  Zap,
} from 'lucide-react';

interface SlideStudyPageProps {
  slides: SlideModule[];
  slideQuestions: Question[];
  progressStore: UserProgressStore;
  selectedSlideId: string | null;
  onSelectSlide: (slideId: string | null) => void;
  onStartSlideQuiz: (
    mode: 'sequential' | 'random' | 'incorrect' | 'bookmarked',
    slideId?: string,
    tier?: QuestionTier
  ) => void;
}

export const SlideStudyPage: React.FC<SlideStudyPageProps> = ({
  slides,
  slideQuestions,
  progressStore,
  selectedSlideId,
  onSelectSlide,
  onStartSlideQuiz,
}) => {
  const [activeTab, setActiveTab] = useState<'theory' | 'quiz'>('theory');

  const selectedSlide = useMemo(
    () => slides.find((s) => s.id === selectedSlideId) || null,
    [slides, selectedSlideId]
  );

  // Overall slide stats
  const overallStats = useMemo(() => {
    const total = slideQuestions.length;
    const ids = new Set(slideQuestions.map((q) => q.id));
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
    const readyCount = slides.filter((s) => s.status === 'ready').length;

    return { total, answered, incorrectCount, bookmarkedCount, accuracy, readyCount };
  }, [slideQuestions, progressStore, slides]);

  const getSlideStats = (slideId: string) => {
    const qs = slideQuestions.filter((q) => q.topicId === slideId);
    const idSet = new Set(qs.map((q) => q.id));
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
    return { total: qs.length, answered, mastered, incorrect, pct, idSet };
  };

  const getTierStats = (slideId: string | undefined, tier: QuestionTier) => {
    const qs = slideQuestions.filter((q) => {
      if (tier === 4 || slideId === 'cross-slide') {
        return q.topicId === 'cross-slide' || q.tier === 4;
      }
      if (slideId && q.topicId !== slideId) return false;
      return q.tier === tier;
    });
    let answered = 0;
    let mastered = 0;
    let totalAttempts = 0;
    let totalCorrect = 0;

    qs.forEach((q) => {
      const st = progressStore.questionStats[q.id];
      if (st && st.timesAnswered > 0) {
        answered++;
        totalAttempts += st.timesAnswered;
        totalCorrect += st.timesCorrect;
        if (st.lastAnsweredCorrectly) mastered++;
      }
    });

    const pct = qs.length > 0 ? Math.round((answered / qs.length) * 100) : 0;
    const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
    return { total: qs.length, answered, mastered, pct, accuracy };
  };

  const handleOpenSlide = (slide: SlideModule) => {
    if (slide.status !== 'ready') return;
    setActiveTab('theory');
    onSelectSlide(slide.id);
  };

  // Detail View for a single Slide
  if (selectedSlide && selectedSlide.status === 'ready') {
    const stats = getSlideStats(selectedSlide.id);

    return (
      <div className="space-y-6 pb-16 max-w-5xl mx-auto">
        {/* Back Bar & Title */}
        <div className="spatial-glass rounded-3xl border border-slate-200/80 dark:border-white/15 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => onSelectSlide(null)}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200/80 dark:border-white/15 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition"
            >
              <ArrowLeft className="h-4 w-4" />
              Danh sách 7 Slide
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-mono font-semibold text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
              <FileText className="h-3.5 w-3.5" />
              {selectedSlide.pdfFile}
              {selectedSlide.pageCount ? ` • ${selectedSlide.pageCount} trang` : ''}
            </span>
          </div>

          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              {selectedSlide.shortTitle} // ÔN TẬP THEO SLIDE
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
              {selectedSlide.title}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              <MathText text={selectedSlide.summary} />
            </p>
          </div>

          {/* 2 Tabs: Theory & Quiz */}
          <div className="flex items-center gap-2 pt-2 border-t border-slate-200/70 dark:border-white/10">
            <button
              onClick={() => setActiveTab('theory')}
              className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs sm:text-sm font-bold transition ${
                activeTab === 'theory'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'bg-slate-100/80 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-white/10'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              Lý thuyết & Tư duy ({selectedSlide.sections.length} mục)
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs sm:text-sm font-bold transition ${
                activeTab === 'quiz'
                  ? 'bg-sky-500 text-slate-950 shadow-md shadow-sky-500/20'
                  : 'bg-slate-100/80 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-white/10'
              }`}
            >
              <ClipboardCheck className="h-4 w-4" />
              Trắc nghiệm bài này ({stats.total} câu)
            </button>
          </div>
        </div>

        {/* Tab 1: Theory */}
        {activeTab === 'theory' && (
          <div className="space-y-5">
            {selectedSlide.sections.map((section) => (
              <section
                key={section.id}
                className="spatial-glass rounded-3xl border border-slate-200/80 dark:border-white/12 p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-slate-200/60 dark:border-white/10">
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                    {section.title}
                  </h2>
                  <span className="rounded-lg bg-slate-100 dark:bg-white/10 px-2.5 py-1 text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-300">
                    {section.slidePages}
                  </span>
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  <MathText text={section.summary} />
                </p>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                    {section.bullets.map((b, i) => {
                      const colonIdx = b.indexOf(':');
                      const hasLabel =
                        colonIdx > 0 &&
                        colonIdx <= 85 &&
                        !b.slice(0, colonIdx).toLowerCase().includes('http');
                      return (
                        <li key={i} className="flex items-start gap-2.5">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">
                            {hasLabel ? (
                              <>
                                <strong className="font-bold text-slate-900 dark:text-white">
                                  <MathText text={b.slice(0, colonIdx + 1)} />
                                </strong>
                                <MathText text={b.slice(colonIdx + 1)} />
                              </>
                            ) : (
                              <MathText text={b} />
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                )}

                {(() => {
                  const renderTwoLayerNotes = (notes: NonNullable<typeof section.twoLayerNotes>) => (
                    <div className="space-y-2.5">
                      {notes.map((note, ni) => (
                        <div
                          key={ni}
                          className="rounded-2xl bg-amber-50/75 dark:bg-amber-950/25 border border-amber-300/70 dark:border-amber-500/35 p-4 space-y-2"
                        >
                          <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-200">
                            <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                            <span>
                              <MathText text={note.title} />
                            </span>
                          </div>
                          <div className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                            <div className="flex items-start gap-2">
                              <span className="inline-flex flex-shrink-0 rounded-md bg-sky-500/15 text-sky-800 dark:text-sky-200 border border-sky-500/25 px-2 py-0.5 text-[10.5px] font-bold mt-0.5">
                                Slide ghi gì
                              </span>
                              <span className="flex-1 min-w-0">
                                <MathText text={note.slideSays} />
                              </span>
                            </div>
                            <div className="flex items-start gap-2">
                              <span className="inline-flex flex-shrink-0 rounded-md bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 border border-emerald-500/25 px-2 py-0.5 text-[10.5px] font-bold mt-0.5">
                                Bản chất chuẩn
                              </span>
                              <span className="flex-1 min-w-0">
                                <MathText text={note.standardTruth} />
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  );

                  const renderTables = (tblList: NonNullable<typeof section.tables>) => {
                    if (tblList.length === 0) return null;
                    return (
                      <div className="space-y-4">
                        {tblList.map((tbl, ti) => (
                          <div key={ti} className="space-y-2">
                            {tbl.title && (
                              <div className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">
                                {tbl.title}
                              </div>
                            )}
                            <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 overflow-x-auto">
                              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                                <thead>
                                  <tr className="bg-slate-100/90 dark:bg-white/5 text-slate-800 dark:text-slate-100 font-bold border-b border-slate-200/80 dark:border-white/10">
                                    {tbl.headers.map((h, i) => (
                                      <th key={i} className="px-3.5 py-2.5 whitespace-nowrap">
                                        <MathText text={h} />
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200/60 dark:divide-white/10 text-slate-700 dark:text-slate-300">
                                  {tbl.rows.map((row, ri) => (
                                    <tr key={ri} className="hover:bg-slate-50/70 dark:hover:bg-white/5 transition-colors">
                                      {row.map((cell, ci) => (
                                        <td
                                          key={ci}
                                          className={`px-3.5 py-2.5 align-top leading-relaxed ${
                                            ci === 0 ? 'font-semibold text-slate-900 dark:text-white' : ''
                                          }`}
                                        >
                                          <MathText text={cell} />
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  };

                  const renderExample = (ex: NonNullable<typeof section.example>) => (
                    <div className="rounded-2xl bg-sky-50/80 dark:bg-sky-950/25 border border-sky-200/80 dark:border-sky-800/40 p-4 space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-300 uppercase tracking-wide">
                        <Lightbulb className="h-4 w-4" />
                        {ex.title}
                      </div>
                      {Array.isArray(ex.content) ? (
                        <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                          {ex.content.map((item, idx) => {
                            const colonIdx = item.indexOf(':');
                            const hasLabel = colonIdx > 0 && colonIdx <= 65;
                            return (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-sky-500 flex-shrink-0" />
                                <span>
                                  {hasLabel ? (
                                    <>
                                      <strong className="text-sky-900 dark:text-sky-200">
                                        <MathText text={item.slice(0, colonIdx + 1)} />
                                      </strong>
                                      <MathText text={item.slice(colonIdx + 1)} />
                                    </>
                                  ) : (
                                    <MathText text={item} />
                                  )}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      ) : (
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                          <MathText text={ex.content} />
                        </p>
                      )}
                    </div>
                  );

                  const sectionTables = [
                    ...(section.table ? [section.table] : []),
                    ...(section.tables ?? []),
                  ];

                  return (
                    <>
                      {section.blocks && section.blocks.length > 0 && (
                        <div className="space-y-3.5">
                          {section.blocks.map((block, bi) => {
                            const blockTables = [
                              ...(block.table ? [block.table] : []),
                              ...(block.tables ?? []),
                            ];
                            return (
                              <div
                                key={bi}
                                className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/75 dark:bg-slate-900/45 p-4 sm:p-4.5 space-y-2.5"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-slate-200/60 dark:border-white/10">
                                  <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                                    <MathText text={block.title} />
                                  </h4>
                                  {block.badge && (
                                    <span className="rounded-md bg-slate-100 dark:bg-white/10 px-2 py-0.5 text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-300 flex-shrink-0">
                                      {block.badge}
                                    </span>
                                  )}
                                </div>

                                {block.intro && (
                                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                    <MathText text={block.intro} />
                                  </p>
                                )}

                                {block.items && block.items.length > 0 && (
                                  <div className="space-y-2">
                                    {block.items.map((item, ii) => {
                                      const tone = item.tone ?? 'default';
                                      const boxCls =
                                        tone === 'rose'
                                          ? 'rounded-xl bg-rose-50/75 dark:bg-rose-950/25 border border-rose-200/80 dark:border-rose-500/30 px-3.5 py-2.5'
                                          : tone === 'amber'
                                            ? 'rounded-xl bg-amber-50/75 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-500/30 px-3.5 py-2.5'
                                            : tone === 'emerald'
                                              ? 'rounded-xl bg-emerald-50/75 dark:bg-emerald-950/25 border border-emerald-200/80 dark:border-emerald-500/30 px-3.5 py-2.5'
                                              : tone === 'sky'
                                                ? 'rounded-xl bg-sky-50/70 dark:bg-sky-950/25 border border-sky-200/75 dark:border-sky-500/30 px-3.5 py-2.5'
                                                : 'px-1 py-0.5';
                                      const labelCls =
                                        tone === 'rose'
                                          ? 'text-rose-800 dark:text-rose-200'
                                          : tone === 'amber'
                                            ? 'text-amber-900 dark:text-amber-200'
                                            : tone === 'emerald'
                                              ? 'text-emerald-800 dark:text-emerald-200'
                                              : tone === 'sky'
                                                ? 'text-sky-900 dark:text-sky-200'
                                                : 'text-slate-900 dark:text-white';

                                      return (
                                        <div key={ii} className={boxCls}>
                                          <div className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                                            {tone === 'default' &&
                                              (block.ordered ? (
                                                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 mt-0.5">
                                                  {ii + 1}
                                                </span>
                                              ) : (
                                                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-400 dark:bg-slate-500 flex-shrink-0" />
                                              ))}
                                            <div className="flex-1 min-w-0">
                                              {item.label && (
                                                <strong className={`font-bold mr-1.5 ${labelCls}`}>
                                                  <MathText text={`${item.label}:`} />
                                                </strong>
                                              )}
                                              <MathText text={item.text} />
                                            </div>
                                          </div>

                                          {item.subItems && item.subItems.length > 0 && (
                                            <ol className="mt-2 ml-1 space-y-1.5 pl-3 border-l-2 border-slate-300/70 dark:border-white/15">
                                              {item.subItems.map((sub, si) => {
                                                const subColon = sub.indexOf(':');
                                                const hasSubLabel =
                                                  subColon > 0 &&
                                                  subColon <= 70 &&
                                                  !sub.slice(0, subColon).toLowerCase().includes('http');
                                                return (
                                                  <li
                                                    key={si}
                                                    className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed"
                                                  >
                                                    <span className="flex h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0 items-center justify-center rounded-full bg-slate-200/80 dark:bg-white/10 text-[10px] font-bold text-slate-700 dark:text-slate-200 mt-0.5">
                                                      {si + 1}
                                                    </span>
                                                    <span className="flex-1 min-w-0">
                                                      {hasSubLabel ? (
                                                        <>
                                                          <strong className="font-semibold text-slate-900 dark:text-white">
                                                            <MathText text={sub.slice(0, subColon + 1)} />
                                                          </strong>
                                                          <MathText text={sub.slice(subColon + 1)} />
                                                        </>
                                                      ) : (
                                                        <MathText text={sub} />
                                                      )}
                                                    </span>
                                                  </li>
                                                );
                                              })}
                                            </ol>
                                          )}
                                        </div>
                                      );
                                    })}
                                  </div>
                                )}

                                {renderTables(blockTables)}
                                {block.example && renderExample(block.example)}
                                {block.twoLayerNotes &&
                                  block.twoLayerNotes.length > 0 &&
                                  renderTwoLayerNotes(block.twoLayerNotes)}
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {section.twoLayerNotes &&
                        section.twoLayerNotes.length > 0 &&
                        renderTwoLayerNotes(section.twoLayerNotes)}

                      {section.diagrams && section.diagrams.length > 0 && (
                        <div className="space-y-4">
                          {section.diagrams.map((diag) => (
                            <SlideDiagram key={diag.id} diagramId={diag.id} caption={diag.caption} />
                          ))}
                        </div>
                      )}

                      {!section.diagrams?.length && section.diagram && (
                        <div className="rounded-2xl bg-slate-950/90 border border-slate-800 p-4 overflow-x-auto">
                          <pre className="text-[11px] sm:text-xs leading-relaxed font-mono text-emerald-300 whitespace-pre">
                            {section.diagram}
                          </pre>
                        </div>
                      )}

                      {renderTables(sectionTables)}
                      {section.example && renderExample(section.example)}
                    </>
                  );
                })()}

                {section.mentalModel && (
                  <div className="rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/25 border border-emerald-200/80 dark:border-emerald-800/40 p-4 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wide">
                      <Brain className="h-4 w-4" />
                      Tiến trình tư duy phân biệt
                    </div>
                    {Array.isArray(section.mentalModel) ? (
                      <ol className="space-y-2 text-xs sm:text-sm text-slate-800 dark:text-emerald-100 leading-relaxed">
                        {section.mentalModel.map((step, idx) => {
                          const colonIdx = step.indexOf(':');
                          const hasLabel = colonIdx > 0 && colonIdx <= 65;
                          return (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-[11px] font-bold text-emerald-800 dark:text-emerald-200 mt-0.5">
                                {idx + 1}
                              </span>
                              <span className="font-medium">
                                {hasLabel ? (
                                  <>
                                    <strong className="font-extrabold text-emerald-900 dark:text-emerald-200">
                                      <MathText text={step.slice(0, colonIdx + 1)} />
                                    </strong>
                                    <MathText text={step.slice(colonIdx + 1)} />
                                  </>
                                ) : (
                                  <MathText text={step} />
                                )}
                              </span>
                            </li>
                          );
                        })}
                      </ol>
                    ) : (
                      <p className="text-xs sm:text-sm text-slate-800 dark:text-emerald-100 leading-relaxed font-medium">
                        <MathText text={section.mentalModel} />
                      </p>
                    )}
                  </div>
                )}
              </section>
            ))}

            {/* Exam Traps Section */}
            <section className="spatial-glass rounded-3xl border border-amber-300/70 dark:border-amber-500/30 p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Bẫy trắc nghiệm & Cách tư duy chọn đáp án
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Các điểm dễ nhầm nhất trong {selectedSlide.shortTitle}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {selectedSlide.examTraps.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/40 p-4 space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-200">
                        #{idx + 1}. <MathText text={item.trap} />
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-200/70 dark:bg-amber-900/50 text-amber-900 dark:text-amber-300 flex-shrink-0">
                        {item.slidePage}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      <strong className="text-emerald-700 dark:text-emerald-400">Tư duy đúng:</strong>{' '}
                      <MathText text={item.howToThink} />
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setActiveTab('quiz')}
                  className="flex items-center gap-2 rounded-2xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition shadow-lg shadow-emerald-500/20"
                >
                  Chuyển sang Thực hành Trắc nghiệm ({stats.total} câu)
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </section>
          </div>
        )}

        {/* Tab 2: Quiz Launch for this Slide */}
        {activeTab === 'quiz' && (() => {
          const tierCards: {
            tier: 1 | 2 | 3;
            badgeClass: string;
            borderClass: string;
            barClass: string;
            btnClass: string;
            mode: 'sequential' | 'random';
          }[] = [
            {
              tier: 1,
              badgeClass: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
              borderClass: 'border-emerald-500/35 hover:border-emerald-400',
              barClass: 'bg-emerald-500',
              btnClass: 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20',
              mode: 'sequential',
            },
            {
              tier: 2,
              badgeClass: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
              borderClass: 'border-sky-500/35 hover:border-sky-400',
              barClass: 'bg-sky-500',
              btnClass: 'bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-sky-500/20',
              mode: 'sequential',
            },
            {
              tier: 3,
              badgeClass: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/35',
              borderClass: 'border-amber-500/35 hover:border-amber-400',
              barClass: 'bg-amber-500',
              btnClass: 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20',
              mode: 'random',
            },
          ];

          return (
            <div className="spatial-glass rounded-3xl border border-slate-200/80 dark:border-white/15 p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200/70 dark:border-white/10">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    Thực hành Trắc nghiệm — {selectedSlide.shortTitle}
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Gợi ý lộ trình <strong>Bậc 1 → Bậc 2 → Bậc 3</strong>, nhưng bạn có thể tự do chọn bất kỳ bậc nào.
                  </p>
                </div>
                <div className="flex items-center gap-2 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 px-4 py-2 font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300">
                  {stats.answered} / {stats.total} câu đã làm ({stats.pct}%)
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {tierCards.map((card) => {
                  const meta = TIER_META[card.tier];
                  const tStats = getTierStats(selectedSlide.id, card.tier);
                  const hasQuestions = tStats.total > 0;

                  return (
                    <div
                      key={card.tier}
                      className={`crystal-pod rounded-2xl border p-4 flex flex-col justify-between gap-4 transition ${
                        hasQuestions
                          ? card.borderClass
                          : 'border-slate-200/60 dark:border-white/10 opacity-75'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-0.5 text-[11px] font-mono font-bold ${card.badgeClass}`}
                          >
                            {meta.shortLabel}
                          </span>
                          <span className="text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400">
                            {tStats.total} câu
                          </span>
                        </div>
                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                          {meta.title}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {meta.subtitle}
                        </p>
                        <div className="text-[10.5px] font-mono text-slate-500 dark:text-slate-400">
                          {meta.shuffleNote}
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                            <span>
                              {tStats.answered}/{tStats.total} • Đúng {tStats.mastered}
                            </span>
                            <span className="font-bold">{tStats.pct}%</span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-slate-200/70 dark:bg-white/10 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${card.barClass}`}
                              style={{ width: `${tStats.pct}%` }}
                            />
                          </div>
                        </div>
                        <button
                          onClick={() => onStartSlideQuiz(card.mode, selectedSlide.id, card.tier)}
                          disabled={!hasQuestions}
                          className={`w-full flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-bold transition shadow-md ${
                            hasQuestions
                              ? card.btnClass
                              : 'bg-slate-200/80 dark:bg-white/10 text-slate-400 cursor-not-allowed shadow-none'
                          }`}
                        >
                          {hasQuestions ? (
                            <>
                              <Play className="h-3.5 w-3.5 fill-current" />
                              Bắt đầu Bậc {card.tier}
                            </>
                          ) : (
                            'Chưa phân bậc'
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-200/60 dark:border-white/10">
                <div className="crystal-pod rounded-2xl border border-slate-200/70 dark:border-white/10 p-4 text-center">
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Đã làm</div>
                  <div className="mt-1 text-2xl font-black font-mono text-slate-900 dark:text-white">
                    {stats.answered}/{stats.total}
                  </div>
                </div>
                <div className="crystal-pod rounded-2xl border border-emerald-500/20 p-4 text-center">
                  <div className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Đúng lần gần nhất</div>
                  <div className="mt-1 text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">
                    {stats.mastered}
                  </div>
                </div>
                <div className="crystal-pod rounded-2xl border border-rose-500/20 p-4 text-center">
                  <div className="text-xs text-rose-600 dark:text-rose-400 font-semibold">Từng làm sai</div>
                  <div className="mt-1 text-2xl font-black font-mono text-rose-600 dark:text-rose-400">
                    {stats.incorrect}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onStartSlideQuiz('sequential', selectedSlide.id)}
                  className="flex items-center gap-2 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 px-5 py-3 text-sm font-bold hover:opacity-90 transition shadow-md"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Làm tuần tự cả 3 bậc ({stats.total} câu)
                </button>
                <button
                  onClick={() => onStartSlideQuiz('random', selectedSlide.id)}
                  className="flex items-center gap-2 rounded-2xl border border-sky-400/50 bg-sky-500/15 px-5 py-3 text-sm font-bold text-sky-700 dark:text-sky-300 hover:bg-sky-500/25 transition"
                >
                  <Shuffle className="h-4 w-4" />
                  Luyện ngẫu nhiên cả bài
                </button>
                <button
                  onClick={() => onStartSlideQuiz('incorrect', selectedSlide.id)}
                  disabled={stats.incorrect === 0}
                  className={`flex items-center gap-2 rounded-2xl border px-5 py-3 text-sm font-bold transition ${
                    stats.incorrect > 0
                      ? 'border-rose-400/60 bg-rose-500/15 text-rose-700 dark:text-rose-300 hover:bg-rose-500/25'
                      : 'border-slate-200/70 dark:border-white/10 text-slate-400 opacity-50 cursor-not-allowed'
                  }`}
                >
                  <AlertCircle className="h-4 w-4" />
                  Ôn câu sai bài này ({stats.incorrect})
                </button>
              </div>
            </div>
          );
        })()}
      </div>
    );
  }

  // Overview View: All 7 Slides + Overall Stats
  return (
    <div className="space-y-8 pb-16">
      {/* Hero / Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-sky-500/15 px-3.5 py-1 text-xs font-semibold text-sky-700 dark:text-sky-300 border border-sky-500/30 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            ÔN TẬP CUỐN CHIẾU • TIẾN ĐỘ TÁCH BIỆT VỚI 70 CÂU CŨ
          </div>

          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
            Ôn tập theo{' '}
            <span className="bg-gradient-to-r from-sky-500 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
              7 Slide Bài giảng
            </span>
          </h1>

          <p className="max-w-xl text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Mỗi slide sau khi chốt sẽ mở kèm tóm tắt lý thuyết theo lối tư duy phân biệt, bảng bẫy trắc nghiệm và bộ 15–20+ câu hỏi thực hành. Hiện đã mở{' '}
            <strong className="text-emerald-600 dark:text-emerald-400">
              {overallStats.readyCount}/{slides.length} slide
            </strong>{' '}
            ({overallStats.total} câu hỏi).
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={() => onStartSlideQuiz('random')}
              disabled={overallStats.total === 0}
              className="flex items-center gap-2 rounded-2xl bg-sky-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-sky-400 transition shadow-lg shadow-sky-500/25 disabled:opacity-50"
            >
              <Shuffle className="h-4 w-4" />
              Luyện tổng hợp ({overallStats.total} câu đã mở)
            </button>
            {(() => {
              const b3Global = getTierStats(undefined, 3);
              return (
                <button
                  onClick={() => onStartSlideQuiz('random', undefined, 3)}
                  disabled={b3Global.total === 0}
                  className={`flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-bold transition ${
                    b3Global.total > 0
                      ? 'border-amber-400/60 bg-amber-500/15 text-amber-800 dark:text-amber-300 hover:bg-amber-500/25'
                      : 'border-slate-300/70 dark:border-white/10 text-slate-400 opacity-60 cursor-not-allowed'
                  }`}
                >
                  <Zap className="h-4 w-4" />
                  Săn bẫy toàn môn (Bậc 3: {b3Global.total})
                </button>
              );
            })()}
            <button
              onClick={() => onStartSlideQuiz('incorrect')}
              disabled={overallStats.incorrectCount === 0}
              className={`spatial-glass flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                overallStats.incorrectCount > 0
                  ? 'border-rose-400/50 text-rose-700 dark:text-rose-300 hover:bg-rose-500/10'
                  : 'border-slate-300/70 dark:border-white/10 text-slate-400 opacity-60 cursor-not-allowed'
              }`}
            >
              <AlertCircle className="h-4 w-4" />
              Ôn câu sai Slide ({overallStats.incorrectCount})
            </button>
            <button
              onClick={() => onStartSlideQuiz('bookmarked')}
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
                <span className="text-[11px] font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400 font-bold block">
                  SLIDE TELEMETRY // OFFLINE
                </span>
                <h2 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                  {overallStats.answered} / {overallStats.total} câu Slide đã làm
                </h2>
              </div>
              <span className="rounded-xl bg-sky-500/15 border border-sky-500/30 px-2.5 py-1 text-xs font-mono font-bold text-sky-700 dark:text-sky-300">
                {overallStats.readyCount}/7 bài
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="crystal-pod rounded-2xl border border-slate-200/60 dark:border-white/10 p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-[11px] text-sky-600 dark:text-sky-400 font-semibold">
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

      {/* Cross-Slide Synthesis Banner (Tier 4) */}
      {(() => {
        const crossStats = getTierStats('cross-slide', 4);
        const ready = crossStats.total > 0;
        return (
          <div className="spatial-glass rounded-3xl border border-violet-500/40 bg-gradient-to-r from-violet-500/10 via-fuchsia-500/5 to-sky-500/10 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-lg bg-violet-500/20 border border-violet-500/40 px-2.5 py-0.5 text-[11px] font-mono font-bold text-violet-700 dark:text-violet-300">
                  <Layers className="h-3.5 w-3.5" />
                  Bậc 4 • Liên kết chéo
                </span>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {crossStats.answered}/{crossStats.total} câu đã làm • Chính xác {crossStats.accuracy}%
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                Thi tổng hợp — Liên kết chéo 7 Slide
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                Kịch bản tổng hợp kết nối 2–3 slide khác nhau trong toàn môn (SE → Malware → Phòng vệ mạng, Mật mã → Giao thức, Rủi ro → ISO & Pháp luật...).
              </p>
            </div>
            <button
              onClick={() => onStartSlideQuiz('random', 'cross-slide', 4)}
              disabled={!ready}
              className={`flex-shrink-0 flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition ${
                ready
                  ? 'bg-violet-500 hover:bg-violet-400 text-white shadow-lg shadow-violet-500/25'
                  : 'bg-slate-200/80 dark:bg-white/10 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Target className="h-4 w-4" />
              {ready
                ? `Bắt đầu Thi tổng hợp (${crossStats.total} câu)`
                : 'Chờ biên soạn (Wave 3)'}
            </button>
          </div>
        );
      })()}

      {/* 7 Slide Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {slides.map((slide) => {
          const isReady = slide.status === 'ready';
          const stats = getSlideStats(slide.id);

          return (
            <div
              key={slide.id}
              onClick={() => handleOpenSlide(slide)}
              className={`spatial-glass rounded-3xl border p-5 flex flex-col justify-between transition-all ${
                isReady
                  ? 'cursor-pointer border-emerald-500/40 hover:border-emerald-400 hover:-translate-y-0.5 shadow-md shadow-emerald-500/5'
                  : 'border-slate-200/60 dark:border-white/10 opacity-70 cursor-not-allowed'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-mono font-bold ${
                      isReady
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                        : 'bg-slate-200/70 dark:bg-white/10 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {String(slide.order).padStart(2, '0')} // {slide.shortTitle}
                  </span>
                  {isReady ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Đã mở
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                      <Lock className="h-3.5 w-3.5" /> Chờ chốt
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                    {slide.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                    <MathText text={slide.summary} />
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-200/60 dark:border-white/10 space-y-2">
                {isReady ? (
                  <>
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      <span>
                        {stats.answered}/{stats.total} câu đã làm
                      </span>
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        {stats.pct}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-200/70 dark:bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                        style={{ width: `${stats.pct}%` }}
                      />
                    </div>
                    <div className="pt-1 flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      <span>Mở Lý thuyết & Trắc nghiệm</span>
                      <ChevronRight className="h-4 w-4" />
                    </div>
                  </>
                ) : (
                  <div className="text-[11px] font-mono text-slate-400 truncate">
                    {slide.pdfFile}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
