import type { LText } from '../../types';

export type NodeTone = 'neutral' | 'primary' | 'green' | 'orange' | 'red' | 'violet' | 'blue' | 'sand' | 'dark';
export type NodeShape = 'rect' | 'diamond' | 'pill' | 'row' | 'checkpoint' | 'window';
export type PacketKind = 'req' | 'ok' | 'warn' | 'fail' | 'state' | 'control';

export interface DiagramGroup {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: LText;
  sublabel?: LText;
  tone?: 'neutral' | 'blue' | 'green' | 'orange' | 'violet' | 'sand';
  dashed?: boolean;
}

export interface DiagramNode {
  id: string;
  shape: NodeShape;
  x: number;
  y: number;
  w: number;
  h: number;
  label: LText;
  sublabel?: LText;
  badge?: LText;
  badgeTone?: NodeTone;
  tone?: NodeTone;
  dashed?: boolean;
  icon?: 'check' | 'x' | 'bolt' | 'lock' | 'doc' | 'cpu' | 'cursor' | 'clock' | 'layers' | 'bot';
  monoLabel?: boolean; // keeps code-like text monospace tightly
}

export interface DiagramEdge {
  id: string;
  d: string; // SVG path data in viewBox coordinates
  label?: LText;
  labelX?: number;
  labelY?: number;
  labelAnchor?: 'start' | 'middle' | 'end';
  dashed?: boolean;
  arrow?: boolean;
  arrowStart?: boolean;
  tone?: 'default' | 'primary' | 'ok' | 'warn' | 'fail' | 'violet' | 'muted';
}

export interface DiagramPacket {
  edgeId: string;
  kind: PacketKind;
  count?: number;
  dur?: number; // seconds
  reverse?: boolean;
  delay?: number;
}

export interface DiagramHudChip {
  label: LText;
  value: LText;
  tone?: 'neutral' | 'ok' | 'warn' | 'fail' | 'blue' | 'violet';
}

export interface ChartOverlay {
  type: 'drift';
  goalPath: string;
  driftPath: string;
  recoveredPath: string;
  points: { x: number; y: number; tone: 'ok' | 'fail' | 'warn' }[];
  recoveredPoints: { x: number; y: number; tone: 'ok' | 'blue' }[];
  labels: { x: number; y: number; text: LText; tone: 'ok' | 'fail' | 'blue'; anchor?: 'start' | 'middle' | 'end' }[];
}

export interface MatrixStripOverlay {
  type: 'pass-matrix';
  rows: {
    y: number;
    label: LText;
    cells: ('ok' | 'fail')[];
    altCells?: ('ok' | 'fail')[];
    note?: LText;
  }[];
  x: number;
  cellW: number;
  cellH: number;
  gap: number;
}

export interface BrowserCursorOverlay {
  type: 'cursor';
  targetX: number;
  targetY: number;
  altTargetX?: number;
  altTargetY?: number;
  label: LText;
  altLabel?: LText;
}

export type DiagramOverlay = ChartOverlay | MatrixStripOverlay | BrowserCursorOverlay;

export interface DiagramStepState {
  activeNodes?: string[];
  dimNodes?: string[];
  activeEdges?: string[];
  dimEdges?: string[];
  toneOverrides?: Record<string, NodeTone>;
  badgeOverrides?: Record<string, { text: LText; tone: NodeTone }>;
  labelOverrides?: Record<string, LText>;
  packets?: DiagramPacket[];
  hud?: DiagramHudChip[];
  showRecovered?: boolean;
  showAltOverlay?: boolean;
  hideIds?: string[];
  spotlightIds?: string[];
  legendKeys?: PacketKind[];
}

export interface DiagramScenario {
  labelNormal: LText;
  labelAlt: LText;
  altStepPatch: Record<number, Partial<DiagramStepState>>; // 0-indexed step patches when alt scenario enabled
}

export interface DiagramSpec {
  viewBox: [number, number]; // e.g. [920, 340]
  groups: DiagramGroup[];
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  overlays?: DiagramOverlay[];
  steps: DiagramStepState[]; // one entry per lesson step (matches lesson.steps length)
  scenario?: DiagramScenario;
  legendKeys: PacketKind[];
}
