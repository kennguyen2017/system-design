import React, { useState } from 'react';
import { ArrowUpDown, Check, ChevronDown, ChevronRight, Circle, CircleCheck } from 'lucide-react';
import type { Lang, LessonData, ModuleColor, ProgressState, SidebarSort } from '../types';
import { t } from '../i18n/ui';
import { useCourse } from '../course/CourseContext';

interface SidebarProps {
  lang: Lang;
  currentLessonId: string;
  progress: ProgressState;
  sortMode: SidebarSort;
  drawerOpen: boolean;
  onToggleSort: () => void;
  onSelectLesson: (lessonId: string) => void;
  onCloseDrawer: () => void;
}

const FolderIcon: React.FC<{ color: ModuleColor }> = ({ color }) => (
  <svg className={`folder-icon folder--${color}`} width="16" height="14" viewBox="0 0 18 15" aria-hidden="true">
    <path d="M1.2 3.2C1.2 2.2 2 1.4 3 1.4H6.8L8.4 3.4H15C16 3.4 16.8 4.2 16.8 5.2V12C16.8 13 16 13.8 15 13.8H3C2 13.8 1.2 13 1.2 12V3.2Z" />
  </svg>
);

export const Sidebar: React.FC<SidebarProps> = ({
  lang,
  currentLessonId,
  progress,
  sortMode,
  drawerOpen,
  onToggleSort,
  onSelectLesson,
  onCloseDrawer,
}) => {
  const { ui, lessons: LESSONS, modules: MODULES, getLessonById } = useCourse();
  const s = ui[lang];
  const [openMods, setOpenMods] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(MODULES.map((m) => [m.id, true]))
  );
  const [progressOpen, setProgressOpen] = useState(true);

  const toggleMod = (id: string) => {
    setOpenMods((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedSet = new Set(progress.completedLessons);
  const totalDone = completedSet.size;
  const pct = Math.round((totalDone / LESSONS.length) * 100);

  const renderLessonRow = (lesson: LessonData, flat = false) => {
    const isCurrent = lesson.id === currentLessonId;
    const isDone = completedSet.has(lesson.id);
    const numStr = String(lesson.num).padStart(2, '0');
    return (
      <li key={lesson.id} className={`lesson-row ${flat ? 'is-flat' : ''}`}>
        <a
          href={`#/${lesson.id}/1`}
          className={`lesson-link ${isCurrent ? 'is-current' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            onSelectLesson(lesson.id);
            onCloseDrawer();
          }}
        >
          <span className={`lesson-mark ${isDone ? 'is-done' : ''}`}>
            {isDone ? <CircleCheck size={13} /> : <Circle size={12} />}
          </span>
          <span className="lesson-num">{numStr}</span>
          <span className="lesson-title">{t(lesson.title, lang)}</span>
        </a>
      </li>
    );
  };

  return (
    <>
      <div
        className={`drawer-backdrop ${drawerOpen ? 'is-open' : ''}`}
        onClick={onCloseDrawer}
        aria-hidden="true"
      />
      <aside className={`sidebar ${drawerOpen ? 'is-drawer-open' : ''}`} aria-label={s.sidebarTitle}>
        <div className="sidebar__head">
          <div className="tree-root">
            <span>{s.sidebarTitle}</span>
          </div>
          <button type="button" className="sort-toggle" onClick={onToggleSort}>
            <ArrowUpDown size={11} />
            <span>{sortMode === 'module' ? s.sidebarSortModule : s.sidebarSortSlide}</span>
          </button>
        </div>

        <div className="course-tree">
          {sortMode === 'module' ? (
            MODULES.map((mod) => {
              const isOpen = !!openMods[mod.id];
              const modLessons = mod.lessonIds.map((id) => getLessonById(id));
              const modDone = modLessons.filter((l) => completedSet.has(l.id)).length;
              return (
                <div key={mod.id} className={`mod ${isOpen ? 'is-open' : ''}`}>
                  <button type="button" className="mod__head" onClick={() => toggleMod(mod.id)}>
                    <ChevronRight size={13} className="mod__chev" />
                    <FolderIcon color={mod.color} />
                    <span className="mod__title">{t(mod.title, lang)}</span>
                    <span className="mod__count">
                      {modDone}/{modLessons.length}
                    </span>
                  </button>
                  <div className="mod__body">
                    <div className="mod__clip">
                      <ul className="mod__lessons">
                        {modLessons.map((l) => renderLessonRow(l))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <ul>{LESSONS.map((l) => renderLessonRow(l, true))}</ul>
          )}
        </div>

        <div className={`progress-box ${progressOpen ? 'is-open' : ''}`}>
          <button
            type="button"
            className="progress-box__head"
            onClick={() => setProgressOpen((v) => !v)}
          >
            <span className="eyebrow">{s.progressTitle}</span>
            <span className="progress-box__pct">
              {totalDone}/{LESSONS.length} · {pct}%
            </span>
            <ChevronDown size={14} className="progress-box__chev" />
          </button>
          <div className="progress-bar" aria-label={`${pct}%`}>
            <div className="progress-bar__fill" style={{ width: `${pct}%` }} />
          </div>
          {progressOpen && (
            <ul className="progress-box__list">
              {MODULES.map((mod) => {
                const modDone = mod.lessonIds.filter((id) => completedSet.has(id)).length;
                const all = modDone === mod.lessonIds.length;
                const part = modDone > 0 && !all;
                return (
                  <li key={mod.id} className="progress-box__item">
                    <span className={`mini-check ${all ? 'is-done' : part ? 'is-part' : ''}`}>
                      {all && <Check size={10} strokeWidth={3} />}
                    </span>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {t(mod.title, lang)}
                    </span>
                    <span className="progress-box__item-count">
                      {modDone}/{mod.lessonIds.length}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </aside>
    </>
  );
};
