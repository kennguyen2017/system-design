export type Lang = 'vi' | 'en' | 'ja';

export const LANGS: Lang[] = ['vi', 'en', 'ja'];

export interface LText {
  vi: string;
  en: string;
  ja: string;
}

export type ModuleColor = 'blue' | 'green' | 'orange' | 'violet' | 'teal' | 'red';

export interface ModuleDef {
  id: string;
  num: string;
  color: ModuleColor;
  title: LText;
  description: LText;
  lessonIds: string[];
}

export type BadgeTone = 'sand' | 'red' | 'green' | 'blue' | 'amber' | 'violet' | 'ink';

export interface Callout {
  kind: 'key' | 'warn' | 'tip' | 'pattern';
  title: LText;
  body: LText;
}

export interface StepGuide {
  label: LText;         // Short label under timeline dot
  badge: LText;         // Pill chip e.g. FAN-OUT, CRASH, VERIFY
  badgeTone: BadgeTone;
  title: LText;
  body: LText[];        // Paragraphs; supports `code` and **term** inline markup
  callout: Callout;
}

export interface KeyPoint {
  title: LText;
  detail: LText;
}

export interface ResourceItem {
  title: string;
  source: string;
  url: string;
}

export interface QuizQuestion {
  question: LText;
  options: [LText, LText, LText, LText];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: LText;
}

export interface LessonData {
  id: string;
  num: number;          // 1..20 matching original @Av1dlive slide order
  moduleId: string;
  ext: 'jpg' | 'png';   // extension of original slide image in public/slides
  tag: LText;
  title: LText;
  caption: LText;
  idea: LText;
  points: [KeyPoint, KeyPoint, KeyPoint];
  resources: ResourceItem[];
  paper: string;
  paperUrl: string;
  steps: StepGuide[];
  quiz: QuizQuestion;
}

export type NavSection = 'course' | 'map' | 'quiz' | 'resources';

export interface RouteState {
  section: NavSection;
  lessonId: string;
  step: number; // 1-indexed
}

export type SidebarSort = 'module' | 'slide';
export type RailTab = 'step' | 'notes' | 'quiz';
export type ThemeMode = 'light' | 'dark';

export interface ProgressState {
  completedLessons: string[];
  visitedSteps: Record<string, number[]>;
  quizAnswers: Record<string, number>; // lessonId -> selected option index
  lastLessonId: string;
}
