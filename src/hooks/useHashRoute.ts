import { useEffect, useState, useCallback } from 'react';
import type { LessonData, NavSection, RouteState } from '../types';

export function parseHash(hash: string, lessons: LessonData[]): RouteState {
  const DEFAULT_LESSON_ID = lessons[0].id;
  const clean = hash.replace(/^#\/?/, '').split('?')[0].trim();
  if (!clean) {
    return { section: 'course', lessonId: DEFAULT_LESSON_ID, step: 1 };
  }
  const parts = clean.split('/').filter(Boolean);
  const first = parts[0];

  if (first === 'map' || first === 'quiz' || first === 'resources') {
    return { section: first as NavSection, lessonId: DEFAULT_LESSON_ID, step: 1 };
  }

  const lesson = lessons.find((l) => l.id === first);
  if (lesson) {
    const rawStep = parseInt(parts[1] ?? '1', 10);
    const step = Number.isFinite(rawStep)
      ? Math.max(1, Math.min(lesson.steps.length, rawStep))
      : 1;
    return { section: 'course', lessonId: lesson.id, step };
  }

  return { section: 'course', lessonId: DEFAULT_LESSON_ID, step: 1 };
}

export function formatHash(route: RouteState): string {
  if (route.section === 'course') {
    return `#/${route.lessonId}/${route.step}`;
  }
  return `#/${route.section}`;
}

export function useHashRoute(lessons: LessonData[]) {
  const [route, setRoute] = useState<RouteState>(() => parseHash(window.location.hash, lessons));

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, '', formatHash(route));
    }
    const onHash = () => setRoute(parseHash(window.location.hash, lessons));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const navigate = useCallback((next: RouteState, replace = false) => {
    const hash = formatHash(next);
    if (replace) {
      window.history.replaceState(null, '', hash);
    } else if (window.location.hash !== hash) {
      window.location.hash = hash;
    }
    setRoute(next);
  }, []);

  return { route, navigate };
}
