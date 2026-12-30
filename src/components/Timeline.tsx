import React from 'react';
import type { Lang, StepGuide } from '../types';
import { t } from '../i18n/ui';
import { useCourse } from '../course/CourseContext';

interface TimelineProps {
  lang: Lang;
  steps: StepGuide[];
  currentStep: number; // 1-indexed
  visited: number[];
  onSelectStep: (step: number) => void;
}

export const Timeline: React.FC<TimelineProps> = ({
  lang,
  steps,
  currentStep,
  visited,
  onSelectStep,
}) => {
  const { ui } = useCourse();
  const s = ui[lang];
  const n = steps.length;
  const pct = n <= 1 ? 100 : ((currentStep - 1) / (n - 1)) * 100;
  const visitedSet = new Set(visited);

  return (
    <div className="timeline card">
      <div className="timeline__head">
        <span className="eyebrow">{s.timelineTitle}</span>
        <span className="timeline__count">
          {s.stepWord} {currentStep} / {n}
        </span>
      </div>
      <div className="timeline__track" style={{ '--n': n } as React.CSSProperties}>
        <div className="timeline__rail">
          <span style={{ width: `${pct}%` }} />
        </div>
        <ol className="timeline__steps">
          {steps.map((st, idx) => {
            const stepNum = idx + 1;
            const isCurrent = stepNum === currentStep;
            const isDone = !isCurrent && (stepNum < currentStep || visitedSet.has(stepNum));
            return (
              <li
                key={stepNum}
                className={isCurrent ? 'is-current' : isDone ? 'is-done' : ''}
              >
                <button
                  type="button"
                  onClick={() => onSelectStep(stepNum)}
                  aria-current={isCurrent ? 'step' : undefined}
                >
                  <span className="timeline__dot">{stepNum}</span>
                  <span className="timeline__label">{t(st.label, lang)}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
};
