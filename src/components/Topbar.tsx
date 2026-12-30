import React from 'react';
import { BookOpen, Compass, HelpCircle, Library, Menu, Moon, Search, Sun } from 'lucide-react';
import type { Lang, NavSection, ThemeMode } from '../types';
import { LANGS } from '../types';
import { LANG_META } from '../i18n/ui';
import { useCourse } from '../course/CourseContext';

interface TopbarProps {
  lang: Lang;
  theme: ThemeMode;
  section: NavSection;
  onSelectSection: (section: NavSection) => void;
  onChangeLang: (lang: Lang) => void;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onOpenMenu: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({
  lang,
  theme,
  section,
  onSelectSection,
  onChangeLang,
  onToggleTheme,
  onOpenSearch,
  onOpenMenu,
}) => {
  const { ui, lessons } = useCourse();
  const s = ui[lang];

  return (
    <header className="topbar">
      <button
        type="button"
        className="menu-btn"
        onClick={onOpenMenu}
        aria-label={s.menuOpen}
        title={s.menuOpen}
      >
        <Menu size={18} />
      </button>

      <a
        className="brand"
        href={`#/${lessons[0].id}/1`}
        onClick={(e) => {
          e.preventDefault();
          onSelectSection('course');
        }}
      >
        <svg className="brand__logo" width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
          <path
            d="M16 10.6V15.4M8.2 19.4V15.4H23.8V18.6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <rect x="9" y="2.4" width="14" height="8.6" rx="2.6" fill="#fcd4ad" stroke="#1d1b18" strokeWidth="2" />
          <rect x="2" y="19.4" width="12.4" height="9" rx="2.6" fill="#a9c5e8" stroke="#1d1b18" strokeWidth="2" />
          <rect x="17.6" y="19.4" width="12.4" height="9" rx="2.6" fill="#cfe3b2" stroke="#1d1b18" strokeWidth="2" />
        </svg>
        <span className="brand__text">
          <span className="brand__name">
            {s.brandName} <span>{s.brandAccent}</span>
          </span>
          <span className="brand__sub">{s.brandSub}</span>
        </span>
      </a>

      <nav className="nav" aria-label="Primary">
        <button
          type="button"
          className={`nav__item ${section === 'course' ? 'is-active' : ''}`}
          onClick={() => onSelectSection('course')}
        >
          <BookOpen size={14} />
          <span>{s.navCourse}</span>
        </button>
        <button
          type="button"
          className={`nav__item ${section === 'map' ? 'is-active' : ''}`}
          onClick={() => onSelectSection('map')}
        >
          <Compass size={14} />
          <span>{s.navMap}</span>
        </button>
        <button
          type="button"
          className={`nav__item ${section === 'quiz' ? 'is-active' : ''}`}
          onClick={() => onSelectSection('quiz')}
        >
          <HelpCircle size={14} />
          <span>{s.navQuiz}</span>
        </button>
        <button
          type="button"
          className={`nav__item ${section === 'resources' ? 'is-active' : ''}`}
          onClick={() => onSelectSection('resources')}
        >
          <Library size={14} />
          <span>{s.navResources}</span>
        </button>
      </nav>

      <div className="topbar__actions">
        <button type="button" className="search-trigger" onClick={onOpenSearch} aria-label={s.searchTitle}>
          <Search size={14} />
          <span className="search-trigger__hint">{s.searchHint}</span>
          <kbd>Ctrl K</kbd>
        </button>

        <div className="lang-pills" role="group" aria-label={s.langLabel}>
          {LANGS.map((code) => (
            <button
              key={code}
              type="button"
              className={`lang-pill ${lang === code ? 'is-active' : ''}`}
              onClick={() => onChangeLang(code)}
              title={LANG_META[code].native}
              aria-pressed={lang === code}
            >
              {LANG_META[code].short}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          title={theme === 'dark' ? s.themeToLight : s.themeToDark}
          aria-label={theme === 'dark' ? s.themeToLight : s.themeToDark}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  );
};
