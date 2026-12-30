import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CornerDownLeft, Search, X } from 'lucide-react';
import type { Lang } from '../types';
import { t } from '../i18n/ui';
import { useCourse } from '../course/CourseContext';

interface SearchModalProps {
  lang: Lang;
  open: boolean;
  onClose: () => void;
  onSelectLesson: (lessonId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  lang,
  open,
  onClose,
  onSelectLesson,
}) => {
  const { ui, lessons: LESSONS, getModuleById } = useCourse();
  const s = ui[lang];
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  const hits = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LESSONS;
    return LESSONS.filter((l) => {
      const hay = [
        String(l.num).padStart(2, '0'),
        l.title.vi,
        l.title.en,
        l.title.ja,
        l.tag.vi,
        l.tag.en,
        l.tag.ja,
        l.caption.vi,
        l.caption.en,
        l.caption.ja,
        l.paper,
        ...l.resources.map((r) => `${r.title} ${r.source}`),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => Math.min(hits.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter' && hits[activeIdx]) {
      e.preventDefault();
      onSelectLesson(hits[activeIdx].id);
      onClose();
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={s.searchTitle}
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()} onKeyDown={handleKeyDown}>
        <div className="modal-head">
          <Search size={16} style={{ color: 'var(--muted)', flex: 'none' }} />
          <input
            ref={inputRef}
            className="modal-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={s.searchPlaceholder}
          />
          <button
            type="button"
            className="icon-btn"
            style={{ width: '28px', height: '28px' }}
            onClick={onClose}
            aria-label={s.searchClose}
          >
            <X size={14} />
          </button>
        </div>

        <div className="modal-results">
          {hits.length === 0 ? (
            <div style={{ padding: '24px 16px', textAlign: 'center', color: 'var(--muted)' }}>
              {s.searchEmpty}
            </div>
          ) : (
            hits.map((lesson, idx) => {
              const mod = getModuleById(lesson.moduleId);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  className={`search-hit ${idx === activeIdx ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    onSelectLesson(lesson.id);
                    onClose();
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div className="search-hit__title">
                      <span style={{ opacity: 0.55, marginRight: '7px' }}>
                        {String(lesson.num).padStart(2, '0')}
                      </span>
                      {t(lesson.title, lang)}
                    </div>
                    <div className="search-hit__sub">
                      {t(mod.title, lang)} · {t(lesson.tag, lang)}
                    </div>
                  </div>
                  <CornerDownLeft size={13} style={{ flex: 'none', opacity: 0.55 }} />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
