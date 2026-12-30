import type { DiagramSpec } from '../../../data/diagrams/schema';
import { SD_DIAGRAMS_M1 } from './m1';
import { SD_DIAGRAMS_M2 } from './m2';
import { SD_DIAGRAMS_M3 } from './m3';
import { SD_DIAGRAMS_M4 } from './m4';
import { SD_DIAGRAMS_M5 } from './m5';
import { SD_DIAGRAMS_M6 } from './m6';

export const SD_DIAGRAMS: Record<string, DiagramSpec> = {
  ...SD_DIAGRAMS_M1,
  ...SD_DIAGRAMS_M2,
  ...SD_DIAGRAMS_M3,
  ...SD_DIAGRAMS_M4,
  ...SD_DIAGRAMS_M5,
  ...SD_DIAGRAMS_M6,
};
