import React, { createContext, useContext, useMemo } from 'react';
import type { Lang, LessonData, ModuleDef } from '../types';
import type { DiagramSpec } from '../data/diagrams/schema';
import type { UIStrings } from '../i18n/ui';

/** Everything that differs between two courses rendered by the same interactive engine. */
export interface CourseConfig {
  /** localStorage namespace, e.g. 'aie' or 'sd'. */
  id: string;
  lessons: LessonData[];
  modules: ModuleDef[];
  diagrams: Record<string, DiagramSpec>;
  ui: Record<Lang, UIStrings>;
  /** URL of the original source figure for a lesson. */
  slideSrc: (lesson: LessonData) => string;
  /** Original author credit shown in the footer of map/resources pages. */
  credit: { handle: string; url: string };
}

export interface Course extends CourseConfig {
  getLessonById: (id: string) => LessonData;
  getModuleById: (id: string) => ModuleDef;
}

export function buildCourse(config: CourseConfig): Course {
  const lessons = [...config.lessons].sort((a, b) => a.num - b.num);
  return {
    ...config,
    lessons,
    getLessonById: (id) => lessons.find((l) => l.id === id) ?? lessons[0],
    getModuleById: (id) => config.modules.find((m) => m.id === id) ?? config.modules[0],
  };
}

const CourseCtx = createContext<Course | null>(null);

export const CourseProvider: React.FC<{ config: CourseConfig; children: React.ReactNode }> = ({
  config,
  children,
}) => {
  const course = useMemo(() => buildCourse(config), [config]);
  return <CourseCtx.Provider value={course}>{children}</CourseCtx.Provider>;
};

export function useCourse(): Course {
  const c = useContext(CourseCtx);
  if (!c) throw new Error('useCourse must be used inside <CourseProvider>');
  return c;
}
