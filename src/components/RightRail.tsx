import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileText,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Wrench,
  XCircle,
} from 'lucide-react';
import type { Lang, LessonData, RailTab } from '../types';
import { t } from '../i18n/ui';
import { useCourse } from '../course/CourseContext';

interface RightRailProps {
  lang: Lang;
  lesson: LessonData;
  currentStep: number; // 1-indexed
  activeTab: RailTab;
  savedQuizAnswer: number | undefined;
  onChangeTab: (tab: RailTab) => void;
  onPrevStep: () => void;
  onNextStep: () => void;
  onSubmitQuiz: (optionIndex: number) => void;
  onRetryQuiz: () => void;
}

function renderRichText(raw: string): React.ReactNode[] {
  const parts = raw.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <span key={idx} className="term">
          {part.slice(2, -2)}
        </span>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={idx}>{part.slice(1, -1)}</code>;
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

const CalloutIcon: React.FC<{ kind: 'key' | 'warn' | 'tip' | 'pattern' }> = ({ kind }) => {
  switch (kind) {
    case 'warn':
      return <AlertTriangle size={14} />;
    case 'tip':
      return <Lightbulb size={14} />;
    case 'pattern':
      return <Wrench size={14} />;
    default:
      return <Sparkles size={14} />;
  }
};

export const RightRail: React.FC<RightRailProps> = ({
  lang,
  lesson,
  currentStep,
  activeTab,
  savedQuizAnswer,
  onChangeTab,
  onPrevStep,
  onNextStep,
  onSubmitQuiz,
  onRetryQuiz,
}) => {
  const { ui } = useCourse();
  const s = ui[lang];
  const stepData = lesson.steps[currentStep - 1] ?? lesson.steps[0];
  const [selected, setSelected] = useState<number | null>(savedQuizAnswer ?? null);

  useEffect(() => {
    setSelected(savedQuizAnswer ?? null);
  }, [lesson.id, savedQuizAnswer]);

  const answered = savedQuizAnswer !== undefined;
  const isCorrect = answered && savedQuizAnswer === lesson.quiz.correctIndex;
  const letters = ['A', 'B', 'C', 'D'];

  return (
    <aside className="rail" aria-label={s.tabStep}>
      <div className="rail-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'step'}
          className={`rail-tab ${activeTab === 'step' ? 'is-active' : ''}`}
          onClick={() => onChangeTab('step')}
        >
          <Sparkles size={12} />
          <span>{s.tabStep}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'notes'}
          className={`rail-tab ${activeTab === 'notes' ? 'is-active' : ''}`}
          onClick={() => onChangeTab('notes')}
        >
          <BookOpen size={12} />
          <span>{s.tabNotes}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'quiz'}
          className={`rail-tab ${activeTab === 'quiz' ? 'is-active' : ''}`}
          onClick={() => onChangeTab('quiz')}
        >
          <HelpCircle size={12} />
          <span>{s.tabQuiz}</span>
          {answered && <span className={`rail-tab__dot ${isCorrect ? '' : 'is-wrong'}`} />}
        </button>
      </div>

      <div className="guide card">
        {activeTab === 'step' && (
          <div key={`${lesson.id}-${currentStep}-${lang}`} className="guide__scroll swap-anim">
            <div className="guide__meta">
              <span className="eyebrow">
                {s.stepWord} {currentStep} / {lesson.steps.length}
              </span>
              <span className={`chapter chapter--${stepData.badgeTone}`}>
                {t(stepData.badge, lang)}
              </span>
            </div>
            <h2 className="guide__title">{t(stepData.title, lang)}</h2>
            <div className="guide__body">
              {stepData.body.map((para, i) => (
                <p key={i}>{renderRichText(t(para, lang))}</p>
              ))}
            </div>
            <div className={`callout callout--${stepData.callout.kind}`}>
              <span className="callout__icon">
                <CalloutIcon kind={stepData.callout.kind} />
              </span>
              <div>
                <div className="callout__title">
                  {s.calloutLabels[stepData.callout.kind]} · {t(stepData.callout.title, lang)}
                </div>
                <div className="callout__body">{renderRichText(t(stepData.callout.body, lang))}</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'notes' && (
          <div key={`${lesson.id}-notes-${lang}`} className="guide__scroll swap-anim">
            <div className="notes-section">
              <div className="eyebrow">{s.theIdea}</div>
              <p className="notes-idea">{t(lesson.idea, lang)}</p>
            </div>

            <div className="notes-section">
              <div className="eyebrow">{s.whatToKnow}</div>
              <ol className="point-list">
                {lesson.points.map((pt, idx) => (
                  <li key={idx} className="point-item">
                    <span className="point-num">{idx + 1}</span>
                    <div>
                      <div className="point-title">{t(pt.title, lang)}</div>
                      <div className="point-detail">{t(pt.detail, lang)}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="notes-section">
              <div className="eyebrow">{s.resourcesTitle}</div>
              <div className="resource-list">
                {lesson.resources.map((res, idx) => (
                  <a
                    key={idx}
                    className="resource-link"
                    href={res.url}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <div>
                      <div className="resource-link__title">{res.title}</div>
                      <div className="resource-link__src">{res.source}</div>
                    </div>
                    <ExternalLink size={12} style={{ flex: 'none', marginTop: '2px', opacity: 0.6 }} />
                  </a>
                ))}
              </div>
            </div>

            <div className="notes-section">
              <div className="eyebrow" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <FileText size={11} />
                {s.paperTitle}
              </div>
              <a
                className="paper-box"
                href={lesson.paperUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                {lesson.paper}
              </a>
            </div>
          </div>
        )}

        {activeTab === 'quiz' && (
          <div key={`${lesson.id}-quiz-${lang}`} className="guide__scroll swap-anim">
            <div className="guide__meta">
              <span className="eyebrow">{s.tabQuiz}</span>
              <span className="chapter chapter--sand">
                {s.figPrefix} {String(lesson.num).padStart(2, '0')}
              </span>
            </div>
            <div className="quiz-question">{t(lesson.quiz.question, lang)}</div>
            <div className="quiz-options">
              {lesson.quiz.options.map((opt, idx) => {
                let cls = '';
                if (answered) {
                  if (idx === lesson.quiz.correctIndex) cls = 'is-correct';
                  else if (idx === savedQuizAnswer) cls = 'is-wrong';
                } else if (selected === idx) {
                  cls = 'is-selected';
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    className={`quiz-opt ${cls}`}
                    disabled={answered}
                    onClick={() => setSelected(idx)}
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
                    height: '34px',
                    padding: '0 14px',
                    fontSize: '12px',
                    opacity: selected === null ? 0.45 : 1,
                    cursor: selected === null ? 'not-allowed' : 'pointer',
                  }}
                  onClick={() => {
                    if (selected !== null) onSubmitQuiz(selected);
                  }}
                >
                  {s.quizCheck}
                </button>
              </div>
            ) : (
              <>
                <div className={`quiz-feedback ${isCorrect ? 'is-ok' : 'is-bad'}`}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 800, marginBottom: '4px' }}>
                    {isCorrect ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                    <span>{isCorrect ? s.quizCorrect : s.quizWrong}</span>
                  </div>
                  <div>{t(lesson.quiz.explanation, lang)}</div>
                </div>
                <div className="quiz-actions">
                  <button type="button" className="tool" onClick={onRetryQuiz}>
                    <RotateCcw size={12} />
                    <span>{s.quizRetry}</span>
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        <div className="guide__footer">
          <button
            type="button"
            className="step-nav-btn"
            onClick={onPrevStep}
            disabled={currentStep <= 1}
          >
            <ArrowLeft size={13} />
            <span>{s.prevStep}</span>
          </button>
          <button
            type="button"
            className="step-nav-btn is-primary"
            onClick={onNextStep}
            disabled={currentStep >= lesson.steps.length}
          >
            <span>{s.nextStep}</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </aside>
  );
};
