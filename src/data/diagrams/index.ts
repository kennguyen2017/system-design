import type { DiagramSpec } from './schema';
import { DIAGRAMS_PART1 } from './specs1';
import { DIAGRAMS_PART2 } from './specs2';
import { DIAGRAMS_PART3 } from './specs3';
import { DIAGRAMS_PART4 } from './specs4';

export const DIAGRAMS: Record<string, DiagramSpec> = {
  ...DIAGRAMS_PART1,
  ...DIAGRAMS_PART2,
  ...DIAGRAMS_PART3,
  ...DIAGRAMS_PART4,
};
