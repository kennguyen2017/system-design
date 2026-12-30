import type { CourseConfig } from '../../course/CourseContext';
import { SD_LESSONS } from './lessons';
import { SD_MODULES } from './modules';
import { SD_DIAGRAMS } from './diagrams';
import { SD_UI } from './ui';

export const SYSTEM_DESIGN_COURSE: CourseConfig = {
  id: 'sd',
  lessons: SD_LESSONS,
  modules: SD_MODULES,
  diagrams: SD_DIAGRAMS,
  ui: SD_UI,
  credit: { handle: '@Avishekk_', url: 'https://x.com/Avishekk_/status/2137572310735589844' },
  slideSrc: (l) => `./system-design/blueprint-${String(l.num).padStart(2, '0')}.png`,
};
