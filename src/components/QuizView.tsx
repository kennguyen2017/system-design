import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type { Lang, ProgressState } from '../types';
import { t } from '../i18n/ui';
import { useCourse } from '../course/CourseContext';

interface QuizViewProps {
  lang: Lang;
  progress: ProgressState;
  onSubmitQuiz: (lessonId: string, optionIndex: number) => void;
  onRetryQuiz: (lessonId: string) => void;
  onResetAll: () => void;
  onSelectLesson: (lessonId: string) => void;
}

type QuizFilter = 'all' | 'todo' | 'wrong';

export const QuizView: React.FC<QuizViewProps> = ({
  lang,
  progress,
  onSubmitQuiz,
  onRetryQuiz,
  onResetAll,
  onSelectLesson,
}) => {
  const { ui, lessons: LESSONS } = useCourse();
  const s = ui[lang];
  const [filter, setFilter] = useState<QuizFilter>('all');
  const [drafts, setDrafts] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(progress.quizAnswers).length;
  const correctCount = LESSONS.filter(
    (l) => progress.quizAnswers[l.id] === l.quiz.correctIndex
  ).length;
  const wrongCount = answeredCount - correctCount;

  const filtered = LESSONS.filter((l) => {
    const ans = progress.quizAnswers[l.id];
    if (filter === 'todo') return ans === undefined;
    if (filter === 'wrong') return ans !== undefined && ans !== l.quiz.correctIndex;
    return true;
  });

  const letters = ['A', 'B', 'C', 'D'];

  return (
    <div className="page-scroll">
      <div className="page-inner">
        <div className="page-hero">
          <div>
            <h1 className="page-title">{s.navQuiz}</h1>
            <p className="page-sub">{s.mapSubtitle}</p>
          </div>
          <div className="stats-strip">
            <div className="stat-card card">
              <div className="stat-card__val">
                {correctCount}/{LESSONS.length}
              </div>
              <div className="stat-card__label">{s.quizScoreLabel}</div>
            </div>
            <div className="stat-card card">
              <div className="stat-card__val">{wrongCount}</div>
              <div className="stat-card__label">{s.quizFilterWrong}</div>
            </div>
          </div>
        </div>

        <div className="filter-bar">
          <button
            type="button"
            className={`chip-btn ${filter === 'all' ? 'is-active' : ''}`}
            onClick={() => setFilter('all')}
          >
            {s.quizFilterAll}
          </button>
          <button
            type="button"
            className={`chip-btn ${filter === 'todo' ? 'is-active' : ''}`}
            onClick={() => setFilter('todo')}
          >
            {s.quizFilterTodo} ({LESSONS.length - answeredCount})
          </button>
          <button
            type="button"
            className={`chip-btn ${filter === 'wrong' ? 'is-active' : ''}`}
            onClick={() => setFilter('wrong')}
          >
            {s.quizFilterWrong} ({wrongCount})
          </button>
          <button type="button" className="tool" style={{ marginLeft: 'auto' }} onClick={onResetAll}>
            <RotateCcw size={12} />
            <span>{s.quizResetAll}</span>
          </button>
        </div>

        {filtered.length === 0 ? (
          <div className="card" style={{ padding: '28px', textAlign: 'center', color: 'var(--muted)' }}>
            {s.quizEmptyFilter}
          </div>
        ) : (
          <div className="quiz-grid">
            {filtered.map((lesson) => {
              const saved = progress.quizAnswers[lesson.id];
              const answered = saved !== undefined;
              const isCorrect = answered && saved === lesson.quiz.correctIndex;
              const selected = drafts[lesson.id] ?? null;

              return (
                <div key={lesson.id} className="quiz-card card">
                  <div className="quiz-card__head">
                    <span className="fig-pill">
                      {s.figPrefix} {String(lesson.num).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      className="mod-pill"
                      style={{ cursor: 'pointer', gap: '4px' }}
                      onClick={() => onSelectLesson(lesson.id)}
                    >
                      {s.quizGoLesson}
                      <ArrowRight size={10} />
                    </button>
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--muted)', marginBottom: '4px', fontWeight: 700 }}>
                    {t(lesson.title, lang)}
                  </div>
                  <div className="quiz-question">{t(lesson.quiz.question, lang)}</div>

                  <div className="quiz-options">
                    {lesson.quiz.options.map((opt, idx) => {
                      let cls = '';
                      if (answered) {
                        if (idx === lesson.quiz.correctIndex) cls = 'is-correct';
                        else if (idx === saved) cls = 'is-wrong';
                      } else if (selected === idx) {
                        cls = 'is-selected';
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          className={`quiz-opt ${cls}`}
                          disabled={answered}
                          onClick={() => setDrafts((prev) => ({ ...prev, [lesson.id]: idx }))}
                        >
                          <span className="quiz-opt__key">{letters[idx]}</span>
                          <span>{t(opt, lang)}</span>
                        </button>
                      );
                    })}
                  </div>

                  {!answered ? (
                    <div className="quiz-actions">
                      <button
                        type="button"
                        className="btn-pop"
                        disabled={selected === null}
                        style={{
                          height: '32px',
                          padding: '0 13px',
                          fontSize: '11.5px',
                          opacity: selected === null ? 0.45 : 1,
                        }}
                        onClick={() => {
                          if (selected !== null) {
                            onSubmitQuiz(lesson.id, selected);
                          }
                        }}
                      >
                        {s.quizCheck}
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className={`quiz-feedback ${isCorrect ? 'is-ok' : 'is-bad'}`}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 800, marginBottom: '3px' }}>
                          {isCorrect ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                          <span>{isCorrect ? s.quizCorrect : s.quizWrong}</span>
                        </div>
                        <div>{t(lesson.quiz.explanation, lang)}</div>
                      </div>
                      <div className="quiz-actions">
                        <button
                          type="button"
                          className="tool"
                          onClick={() => {
                            onRetryQuiz(lesson.id);
                            setDrafts((prev) => {
                              const copy = { ...prev };
                              delete copy[lesson.id];
                              return copy;
                            });
                          }}
                        >
                          <RotateCcw size={12} />
                          <span>{s.quizRetry}</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
