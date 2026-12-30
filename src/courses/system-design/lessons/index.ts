import type { LessonData } from '../../../types';
import { SD_LESSONS_M1 } from './m1';
import { SD_LESSONS_M2 } from './m2';
import { SD_LESSONS_M3 } from './m3';
import { SD_LESSONS_M4 } from './m4';
import { SD_LESSONS_M5 } from './m5';
import { SD_LESSONS_M6 } from './m6';

export const SD_LESSONS: LessonData[] = [
  ...SD_LESSONS_M1,
  ...SD_LESSONS_M2,
  ...SD_LESSONS_M3,
  ...SD_LESSONS_M4,
  ...SD_LESSONS_M5,
  ...SD_LESSONS_M6,
];
