import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Lang, ProgressState } from '../types';
import { t } from '../i18n/ui';
import { useCourse } from '../course/CourseContext';

interface MapViewProps {
  lang: Lang;
  progress: ProgressState;
  onSelectLesson: (lessonId: string) => void;
}

export const MapView: React.FC<MapViewProps> = ({ lang, progress, onSelectLesson }) => {
  const { ui, credit, lessons: LESSONS, modules: MODULES, getLessonById } = useCourse();
  const s = ui[lang];
  const [filterMod, setFilterMod] = useState<string>('all');

  const completedSet = new Set(progress.completedLessons);
  const totalSteps = LESSONS.reduce((acc, l) => acc + l.steps.length, 0);
  const visitedSteps = Object.values(progress.visitedSteps).reduce((acc, arr) => acc + arr.length, 0);
  const quizzesPassed = LESSONS.filter(
    (l) => progress.quizAnswers[l.id] === l.quiz.correctIndex
  ).length;

  const visibleModules = filterMod === 'all' ? MODULES : MODULES.filter((m) => m.id === filterMod);

  return (
    <div className="page-scroll">
      <div className="page-inner">
        <div className="page-hero">
          <div>
            <h1 className="page-title">{s.mapTitle}</h1>
            <p className="page-sub">{s.mapSubtitle}</p>
          </div>
          <div className="stats-strip">
            <div className="stat-card card">
              <div className="stat-card__val">
                {completedSet.size}/{LESSONS.length}
              </div>
              <div className="stat-card__label">{s.mapCompletedStat}</div>
            </div>
            <div className="stat-card card">
              <div className="stat-card__val">
                {quizzesPassed}/{LESSONS.length}
              </div>
              <div className="stat-card__label">{s.mapQuizzesStat}</div>
            </div>
            <div className="stat-card card">
              <div className="stat-card__val">
                {visitedSteps}/{totalSteps}
              </div>
              <div className="stat-card__label">{s.mapStepsStat}</div>
            </div>
          </div>
        </div>

        <div className="filter-bar">
          <button
            type="button"
            className={`chip-btn ${filterMod === 'all' ? 'is-active' : ''}`}
            onClick={() => setFilterMod('all')}
          >
            {s.mapAllModules}
          </button>
          {MODULES.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`chip-btn ${filterMod === m.id ? 'is-active' : ''}`}
              onClick={() => setFilterMod(m.id)}
            >
              {m.num} · {t(m.title, lang)}
            </button>
          ))}
        </div>

        {visibleModules.map((mod) => (
          <section key={mod.id} className="map-module">
            <div className="map-module__head">
              <span className="fig-pill">{mod.num}</span>
              <div>
                <div className="map-module__title">{t(mod.title, lang)}</div>
                <div className="map-module__desc">{t(mod.description, lang)}</div>
              </div>
            </div>

            <div className="map-grid">
              {mod.lessonIds.map((id) => {
                const lesson = getLessonById(id);
                const isDone = completedSet.has(id);
                const visited = progress.visitedSteps[id] ?? [];
                const isProg = !isDone && visited.length > 0;
                const quizPassed = progress.quizAnswers[id] === lesson.quiz.correctIndex;
                return (
                  <a
                    key={id}
                    href={`#/${id}/1`}
                    className="map-card card"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectLesson(id);
                    }}
                  >
                    <div className="map-card__top">
                      <span className="mod-pill">
                        {s.figPrefix} {String(lesson.num).padStart(2, '0')}
                      </span>
                      <span
                        className={`status-tag ${isDone ? 'is-done' : isProg ? 'is-progress' : ''}`}
                      >
                        {isDone && <CheckCircle2 size={10} />}
                        {isDone ? s.mapDoneTag : isProg ? s.mapInProgressTag : s.mapNewTag}
                      </span>
                    </div>
                    <div className="map-card__title">{t(lesson.title, lang)}</div>
                    <div className="map-card__tag">{t(lesson.tag, lang)}</div>
                    <p className="map-card__caption">{t(lesson.caption, lang)}</p>
                    <div className="map-card__foot">
                      <span>
                        {visited.length}/{lesson.steps.length} {s.stepWord.toLowerCase()}
                        {quizPassed ? ' · Quiz ✓' : ''}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--ink)' }}>
                        {s.mapOpenLesson}
                        <ArrowRight size={12} />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
        ))}

        <div className="credit-line">
          <span>
            {s.creditLabel}{' '}
            <a href={credit.url} target="_blank" rel="noreferrer noopener">
              {credit.handle}
            </a>
          </span>
          <span>{s.creditNote}</span>
        </div>
      </div>
    </div>
  );
};
