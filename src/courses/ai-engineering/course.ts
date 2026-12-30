import type { CourseConfig } from '../../course/CourseContext';
import { LESSONS } from '../../data/lessons';
import { MODULES } from '../../data/modules';
import { DIAGRAMS } from '../../data/diagrams';
import { UI } from '../../i18n/ui';

export const AI_ENGINEERING_COURSE: CourseConfig = {
  id: 'aie',
  lessons: LESSONS,
  modules: MODULES,
  diagrams: DIAGRAMS,
  ui: UI,
  credit: { handle: '@Av1dlive', url: 'https://x.com/Av1dlive/status/2136905265006141468' },
  slideSrc: (l) => `./slides/slide-${String(l.num).padStart(2, '0')}.${l.ext}`,
};
