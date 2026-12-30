import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Circle } from 'lucide-react';
import type { RailTab } from './types';
import { t } from './i18n/ui';
import { useCourse } from './course/CourseContext';
import { useHashRoute } from './hooks/useHashRoute';
import { usePrefs, useProgress } from './hooks/useProgress';
import { Topbar } from './components/Topbar';
import { Sidebar } from './components/Sidebar';
import { DiagramStage } from './components/DiagramStage';
import { Timeline } from './components/Timeline';
import { RightRail } from './components/RightRail';
import { SearchModal } from './components/SearchModal';
import { MapView } from './components/MapView';
import { QuizView } from './components/QuizView';
import { ResourcesView } from './components/ResourcesView';

export const App: React.FC = () => {
  const { id: ns, ui: UI, lessons: LESSONS, diagrams: DIAGRAMS, getLessonById, getModuleById } = useCourse();
  const { route, navigate } = useHashRoute(LESSONS);
  const { progress, markVisited, toggleComplete, setQuizAnswer, resetAllQuizzes } = useProgress(ns, LESSONS[0].id);
  const { lang, setLang, theme, toggleTheme, sidebarSort, toggleSidebarSort } = usePrefs(ns);

  const [railTab, setRailTab] = useState<RailTab>('step');
  const [isPlaying, setIsPlaying] = useState(false);
  const [altScenario, setAltScenario] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const s = UI[lang];
  const lesson = getLessonById(route.lessonId);
  const lessonIdx = LESSONS.findIndex((l) => l.id === lesson.id);
  const prevLesson = lessonIdx > 0 ? LESSONS[lessonIdx - 1] : null;
  const nextLesson = lessonIdx < LESSONS.length - 1 ? LESSONS[lessonIdx + 1] : null;
  const mod = getModuleById(lesson.moduleId);
  const diagramSpec = DIAGRAMS[lesson.id];
  const isCompleted = progress.completedLessons.includes(lesson.id);

  // Track visited step
  useEffect(() => {
    if (route.section === 'course') {
      markVisited(lesson.id, route.step);
    }
  }, [route.section, lesson.id, route.step, markVisited]);

  // Reset play state & scenario when switching lessons
  useEffect(() => {
    setIsPlaying(false);
    setAltScenario(false);
  }, [lesson.id]);

  // Auto-play timer advancing steps smoothly
  useEffect(() => {
    if (!isPlaying || route.section !== 'course') return;
    const timer = window.setInterval(() => {
      if (route.step < lesson.steps.length) {
        navigate({ section: 'course', lessonId: lesson.id, step: route.step + 1 }, true);
      } else {
        setIsPlaying(false);
      }
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isPlaying, route.section, route.step, lesson.id, lesson.steps.length, navigate]);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
        return;
      }

      if (e.key === 'Escape') {
        setSearchOpen(false);
        setDrawerOpen(false);
        return;
      }

      if (isInput || searchOpen || route.section !== 'course') return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setIsPlaying(false);
        if (route.step < lesson.steps.length) {
          navigate({ section: 'course', lessonId: lesson.id, step: route.step + 1 });
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setIsPlaying(false);
        if (route.step > 1) {
          navigate({ section: 'course', lessonId: lesson.id, step: route.step - 1 });
        }
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((v) => !v);
      } else if (e.key === '[' && prevLesson) {
        e.preventDefault();
        navigate({ section: 'course', lessonId: prevLesson.id, step: 1 });
      } else if (e.key === ']' && nextLesson) {
        e.preventDefault();
        navigate({ section: 'course', lessonId: nextLesson.id, step: 1 });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [route, lesson, prevLesson, nextLesson, searchOpen, navigate]);

  const goToLesson = (lessonId: string) => {
    setRailTab('step');
    navigate({ section: 'course', lessonId, step: 1 });
  };

  const goToStep = (step: number) => {
    setIsPlaying(false);
    navigate({ section: 'course', lessonId: lesson.id, step });
  };

  return (
    <div className="window">
      <Topbar
        lang={lang}
        theme={theme}
        section={route.section}
        onSelectSection={(section) => {
          setDrawerOpen(false);
          if (section === 'course') {
            navigate({ section: 'course', lessonId: lesson.id, step: route.step });
          } else {
            navigate({ section, lessonId: lesson.id, step: route.step });
          }
        }}
        onChangeLang={setLang}
        onToggleTheme={toggleTheme}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMenu={() => setDrawerOpen((v) => !v)}
      />

      <main className={`body ${route.section !== 'course' ? 'is-page' : ''}`}>
        {route.section === 'course' && (
          <>
            <Sidebar
              lang={lang}
              currentLessonId={lesson.id}
              progress={progress}
              sortMode={sidebarSort}
              drawerOpen={drawerOpen}
              onToggleSort={toggleSidebarSort}
              onSelectLesson={goToLesson}
              onCloseDrawer={() => setDrawerOpen(false)}
            />

            <section className="sheet">
              <div className="sheet__header">
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div className="sheet__meta-row">
                    <span className="fig-pill">
                      {s.figPrefix} {String(lesson.num).padStart(2, '0')} {s.ofTotal}
                    </span>
                    <span className="mod-pill">
                      {mod.num} · {t(mod.title, lang)}
                    </span>
                    <span className="eyebrow" style={{ fontSize: '10px' }}>
                      {t(lesson.tag, lang)}
                    </span>
                  </div>
                  <h1 className="sheet__title">{t(lesson.title, lang)}</h1>
                  <p className="sheet__caption">{t(lesson.caption, lang)}</p>
                </div>

                <button
                  type="button"
                  className={`done-toggle ${isCompleted ? 'is-done' : ''}`}
                  onClick={() => toggleComplete(lesson.id)}
                >
                  {isCompleted ? <Check size={14} strokeWidth={3} /> : <Circle size={13} />}
                  <span>{isCompleted ? s.markedDone : s.markDone}</span>
                </button>
              </div>

              <DiagramStage
                lang={lang}
                lesson={lesson}
                spec={diagramSpec}
                currentStep={route.step}
                isPlaying={isPlaying}
                altScenario={altScenario}
                onTogglePlay={() => {
                  if (!isPlaying && route.step >= lesson.steps.length) {
                    navigate({ section: 'course', lessonId: lesson.id, step: 1 });
                  }
                  setIsPlaying((v) => !v);
                }}
                onReset={() => {
                  setIsPlaying(false);
                  setAltScenario(false);
                  navigate({ section: 'course', lessonId: lesson.id, step: 1 });
                }}
                onToggleScenario={() => setAltScenario((v) => !v)}
              />

              <Timeline
                lang={lang}
                steps={lesson.steps}
                currentStep={route.step}
                visited={progress.visitedSteps[lesson.id] ?? []}
                onSelectStep={goToStep}
              />

              <div className="sheet__footer">
                <button
                  type="button"
                  className="pager-btn"
                  disabled={!prevLesson}
                  onClick={() => prevLesson && goToLesson(prevLesson.id)}
                >
                  <ArrowLeft size={14} style={{ flex: 'none' }} />
                  <span className="pager-btn__meta">
                    <span className="pager-btn__kicker">{s.prevLesson}</span>
                    <span className="pager-btn__title">
                      {prevLesson ? t(prevLesson.title, lang) : '—'}
                    </span>
                  </span>
                </button>

                <span className="shortcuts-hint">{s.shortcutsHint}</span>

                <button
                  type="button"
                  className="pager-btn"
                  disabled={!nextLesson}
                  onClick={() => nextLesson && goToLesson(nextLesson.id)}
                >
                  <span className="pager-btn__meta is-right">
                    <span className="pager-btn__kicker">{s.nextLesson}</span>
                    <span className="pager-btn__title">
                      {nextLesson ? t(nextLesson.title, lang) : '—'}
                    </span>
                  </span>
                  <ArrowRight size={14} style={{ flex: 'none' }} />
                </button>
              </div>
            </section>

            <RightRail
              lang={lang}
              lesson={lesson}
              currentStep={route.step}
              activeTab={railTab}
              savedQuizAnswer={progress.quizAnswers[lesson.id]}
              onChangeTab={setRailTab}
              onPrevStep={() => goToStep(Math.max(1, route.step - 1))}
              onNextStep={() => goToStep(Math.min(lesson.steps.length, route.step + 1))}
              onSubmitQuiz={(idx) => setQuizAnswer(lesson.id, idx)}
              onRetryQuiz={() => setQuizAnswer(lesson.id, null)}
            />
          </>
        )}

        {route.section === 'map' && (
          <MapView lang={lang} progress={progress} onSelectLesson={goToLesson} />
        )}

        {route.section === 'quiz' && (
          <QuizView
            lang={lang}
            progress={progress}
            onSubmitQuiz={setQuizAnswer}
            onRetryQuiz={(id) => setQuizAnswer(id, null)}
            onResetAll={resetAllQuizzes}
            onSelectLesson={goToLesson}
          />
        )}

        {route.section === 'resources' && (
          <ResourcesView lang={lang} onSelectLesson={goToLesson} />
        )}
      </main>

      <SearchModal
        lang={lang}
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectLesson={goToLesson}
      />
    </div>
  );
};
