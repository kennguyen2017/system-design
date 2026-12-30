import React, { useMemo, useState } from 'react';
import { ExternalLink, FileText } from 'lucide-react';
import type { Lang } from '../types';
import { t } from '../i18n/ui';
import { useCourse } from '../course/CourseContext';

interface ResourcesViewProps {
  lang: Lang;
  onSelectLesson: (lessonId: string) => void;
}

export const ResourcesView: React.FC<ResourcesViewProps> = ({ lang, onSelectLesson }) => {
  const { ui, credit, lessons: LESSONS } = useCourse();
  const s = ui[lang];
  const [tab, setTab] = useState<'guides' | 'papers'>('guides');
  const [query, setQuery] = useState('');

  const guides = useMemo(() => {
    const q = query.trim().toLowerCase();
    const all = LESSONS.flatMap((l) =>
      l.resources.map((r) => ({
        ...r,
        lessonId: l.id,
        lessonNum: l.num,
        lessonTitle: l.title,
      }))
    );
    if (!q) return all;
    return all.filter((item) =>
      `${item.title} ${item.source} ${item.lessonTitle.vi} ${item.lessonTitle.en} ${item.lessonTitle.ja}`
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  const papers = useMemo(() => {
    const seen = new Set<string>();
    const unique = LESSONS.filter((l) => {
      if (seen.has(l.paper)) return false;
      seen.add(l.paper);
      return true;
    }).map((l) => ({
      paper: l.paper,
      paperUrl: l.paperUrl,
      relatedLessons: LESSONS.filter((x) => x.paper === l.paper),
    }));
    const q = query.trim().toLowerCase();
    if (!q) return unique;
    return unique.filter((p) =>
      `${p.paper} ${p.relatedLessons.map((x) => `${x.title.vi} ${x.title.en} ${x.title.ja}`).join(' ')}`
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  return (
    <div className="page-scroll">
      <div className="page-inner">
        <div className="page-hero">
          <div>
            <h1 className="page-title">{s.resourcesPageTitle}</h1>
            <p className="page-sub">{s.resourcesPageSubtitle}</p>
          </div>
          <div style={{ width: '320px', maxWidth: '100%' }}>
            <input
              type="text"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={s.resourcesSearchPlaceholder}
            />
          </div>
        </div>

        <div className="filter-bar">
          <button
            type="button"
            className={`chip-btn ${tab === 'guides' ? 'is-active' : ''}`}
            onClick={() => setTab('guides')}
          >
            {s.resourcesGuidesTab} ({guides.length})
          </button>
          <button
            type="button"
            className={`chip-btn ${tab === 'papers' ? 'is-active' : ''}`}
            onClick={() => setTab('papers')}
          >
            {s.resourcesPapersTab} ({papers.length})
          </button>
        </div>

        {tab === 'guides' ? (
          <div className="res-grid">
            {guides.map((item, idx) => (
              <a
                key={idx}
                className="res-card card"
                href={item.url}
                target="_blank"
                rel="noreferrer noopener"
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                  <div className="res-card__title">{item.title}</div>
                  <ExternalLink size={13} style={{ flex: 'none', opacity: 0.55 }} />
                </div>
                <div className="res-card__source">{item.source}</div>
                <div className="res-card__foot">
                  <span>
                    {s.figPrefix} {String(item.lessonNum).padStart(2, '0')} · {t(item.lessonTitle, lang)}
                  </span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="res-grid">
            {papers.map((item, idx) => (
              <div key={idx} className="res-card card">
                <a
                  href={item.paperUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', textDecoration: 'none' }}
                >
                  <FileText size={15} style={{ flex: 'none', marginTop: '2px', color: 'var(--blue-strong)' }} />
                  <span className="res-card__title">{item.paper}</span>
                </a>
                <div className="res-card__foot" style={{ flexWrap: 'wrap', gap: '6px', justifyContent: 'flex-start' }}>
                  {item.relatedLessons.map((rl) => (
                    <button
                      key={rl.id}
                      type="button"
                      className="mod-pill"
                      style={{ cursor: 'pointer' }}
                      onClick={() => onSelectLesson(rl.id)}
                    >
                      {String(rl.num).padStart(2, '0')} · {t(rl.title, lang)}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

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
