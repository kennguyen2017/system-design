import { useCallback, useEffect, useState } from 'react';
import type { Lang, ProgressState, SidebarSort, ThemeMode } from '../types';
import { LANGS } from '../types';

const keys = (ns: string) => ({
  progress: `${ns}:progress:v1`,
  theme: `${ns}:theme`,
  lang: `${ns}:lang`,
  sort: `${ns}:sidebar-sort`,
});

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function getInitialLang(ns: string): Lang {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q && (LANGS as string[]).includes(q)) return q as Lang;
  } catch {
    // ignore
  }
  const saved = readJson<string | null>(keys(ns).lang, null);
  if (saved && (LANGS as string[]).includes(saved)) return saved as Lang;
  return 'vi';
}

export function getInitialTheme(ns: string): ThemeMode {
  const saved = readJson<string | null>(keys(ns).theme, null);
  return saved === 'dark' ? 'dark' : 'light';
}

export function getInitialSort(ns: string): SidebarSort {
  const saved = readJson<string | null>(keys(ns).sort, null);
  return saved === 'slide' ? 'slide' : 'module';
}

export function useProgress(ns: string, firstLessonId: string) {
  const [progress, setProgress] = useState<ProgressState>(() =>
    readJson<ProgressState>(keys(ns).progress, {
      completedLessons: [],
      visitedSteps: {},
      quizAnswers: {},
      lastLessonId: firstLessonId,
    })
  );

  useEffect(() => {
    try {
      localStorage.setItem(keys(ns).progress, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [ns, progress]);

  const markVisited = useCallback((lessonId: string, step: number) => {
    setProgress((prev) => {
      const existing = prev.visitedSteps[lessonId] ?? [];
      if (existing.includes(step) && prev.lastLessonId === lessonId) return prev;
      const nextVisited = existing.includes(step) ? existing : [...existing, step].sort((a, b) => a - b);
      return {
        ...prev,
        lastLessonId: lessonId,
        visitedSteps: {
          ...prev.visitedSteps,
          [lessonId]: nextVisited,
        },
      };
    });
  }, []);

  const toggleComplete = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const has = prev.completedLessons.includes(lessonId);
      const completedLessons = has
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      return { ...prev, completedLessons };
    });
  }, []);

  const setQuizAnswer = useCallback((lessonId: string, optionIndex: number | null) => {
    setProgress((prev) => {
      const nextAnswers = { ...prev.quizAnswers };
      if (optionIndex === null) {
        delete nextAnswers[lessonId];
      } else {
        nextAnswers[lessonId] = optionIndex;
      }
      return { ...prev, quizAnswers: nextAnswers };
    });
  }, []);

  const resetAllQuizzes = useCallback(() => {
    setProgress((prev) => ({ ...prev, quizAnswers: {} }));
  }, []);

  return { progress, markVisited, toggleComplete, setQuizAnswer, resetAllQuizzes };
}

export function usePrefs(ns: string) {
  const [lang, setLangState] = useState<Lang>(() => getInitialLang(ns));
  const [theme, setThemeState] = useState<ThemeMode>(() => getInitialTheme(ns));
  const [sidebarSort, setSidebarSortState] = useState<SidebarSort>(() => getInitialSort(ns));

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem(keys(ns).lang, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, [ns]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(keys(ns).theme, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, [ns]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.dataset.theme = 'dark';
    } else {
      delete document.documentElement.dataset.theme;
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b0c11' : '#f4ebe0');
  }, [theme]);

  const toggleSidebarSort = useCallback(() => {
    setSidebarSortState((prev) => {
      const next: SidebarSort = prev === 'module' ? 'slide' : 'module';
      try {
        localStorage.setItem(keys(ns).sort, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, [ns]);

  return { lang, setLang, theme, toggleTheme, sidebarSort, toggleSidebarSort };
}
