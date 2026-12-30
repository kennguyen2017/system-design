import type { LessonData } from '../../types';
import { LESSONS_PART1 } from './part1';
import { LESSONS_PART2 } from './part2';
import { LESSONS_PART3 } from './part3';
import { LESSONS_PART4 } from './part4';

export const LESSONS: LessonData[] = [
  ...LESSONS_PART1,
  ...LESSONS_PART2,
  ...LESSONS_PART3,
  ...LESSONS_PART4,
].sort((a, b) => a.num - b.num);

export function getLessonById(id: string): LessonData {
  return LESSONS.find((l) => l.id === id) ?? LESSONS[0];
}
