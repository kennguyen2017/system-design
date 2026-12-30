import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Eye,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type { Lang, LessonData } from '../types';
import type {
  DiagramEdge,
  DiagramGroup,
  DiagramNode,
  DiagramSpec,
  DiagramStepState,
  NodeTone,
  PacketKind,
} from '../data/diagrams/schema';
import { t } from '../i18n/ui';
import { useCourse } from '../course/CourseContext';

interface DiagramStageProps {
  lang: Lang;
  lesson: LessonData;
  spec: DiagramSpec;
  currentStep: number; // 1-indexed
  isPlaying: boolean;
  altScenario: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  onToggleScenario: () => void;
}

const TONE_FILL: Record<NodeTone, string> = {
  neutral: 'var(--node-bg)',
  primary: 'var(--blue-strong)',
  blue: 'var(--blue)',
  green: 'var(--green)',
  orange: 'var(--orange)',
  red: 'var(--red)',
  violet: 'var(--violet)',
  sand: 'var(--sand)',
  dark: 'var(--ink)',
};

const TONE_STROKE: Record<NodeTone, string> = {
  neutral: 'var(--stroke)',
  primary: 'var(--blue-strong)',
  blue: 'var(--blue-line)',
  green: 'var(--green-line)',
  orange: 'var(--orange-line)',
  red: 'var(--red-line)',
  violet: 'var(--violet-line)',
  sand: 'var(--sand-line)',
  dark: 'var(--ink)',
};

const TONE_TEXT: Record<NodeTone, string> = {
  neutral: 'var(--ink)',
  primary: 'var(--blue-strong-ink)',
  blue: 'var(--blue-ink)',
  green: 'var(--green-ink)',
  orange: 'var(--orange-ink)',
  red: 'var(--red-ink)',
  violet: 'var(--violet-ink)',
  sand: 'var(--sand-ink)',
  dark: 'var(--paper)',
};

const GROUP_FILL: Record<NonNullable<DiagramGroup['tone']>, string> = {
  neutral: 'var(--card-2)',
  blue: 'var(--blue)',
  green: 'var(--green-soft)',
  orange: 'var(--orange)',
  violet: 'var(--violet)',
  sand: 'var(--sand)',
};

const GROUP_STROKE: Record<NonNullable<DiagramGroup['tone']>, string> = {
  neutral: 'var(--line-strong)',
  blue: 'var(--blue-line)',
  green: 'var(--green-line)',
  orange: 'var(--orange-line)',
  violet: 'var(--violet-line)',
  sand: 'var(--sand-line)',
};

const EDGE_COLOR: Record<NonNullable<DiagramEdge['tone']>, string> = {
  default: 'var(--wire)',
  primary: 'var(--blue-strong)',
  ok: 'var(--green-3)',
  warn: 'var(--orange-strong)',
  fail: 'var(--red-strong)',
  violet: '#7c63d0',
  muted: 'var(--wire-muted)',
};

const PACKET_COLOR: Record<PacketKind, string> = {
  req: '#5b8def',
  ok: '#5ac46e',
  warn: '#efb041',
  fail: '#e5534b',
  state: '#a88ce6',
  control: '#e8834d',
};

function mergeStepState(base: DiagramStepState, patch?: Partial<DiagramStepState>): DiagramStepState {
  if (!patch) return base;
  return {
    ...base,
    ...patch,
    toneOverrides: { ...(base.toneOverrides ?? {}), ...(patch.toneOverrides ?? {}) },
    badgeOverrides: { ...(base.badgeOverrides ?? {}), ...(patch.badgeOverrides ?? {}) },
    labelOverrides: { ...(base.labelOverrides ?? {}), ...(patch.labelOverrides ?? {}) },
  };
}

export const DiagramStage: React.FC<DiagramStageProps> = ({
  lang,
  lesson,
  spec,
  currentStep,
  isPlaying,
  altScenario,
  onTogglePlay,
  onReset,
  onToggleScenario,
}) => {
  const { ui, slideSrc, credit } = useCourse();
  const s = ui[lang];
  const [showOriginal, setShowOriginal] = useState(false);

  const stepIdx = Math.max(0, Math.min(spec.steps.length - 1, currentStep - 1));
  const stepState = useMemo(() => {
    const base = spec.steps[stepIdx] ?? {};
    const patch = altScenario ? spec.scenario?.altStepPatch[stepIdx] : undefined;
    return mergeStepState(base, patch);
  }, [spec, stepIdx, altScenario]);

  const hiddenSet = useMemo(() => new Set(stepState.hideIds ?? []), [stepState.hideIds]);
  const activeNodes = useMemo(() => new Set(stepState.activeNodes ?? []), [stepState.activeNodes]);
  const dimNodes = useMemo(() => new Set(stepState.dimNodes ?? []), [stepState.dimNodes]);
  const activeEdges = useMemo(() => new Set(stepState.activeEdges ?? []), [stepState.activeEdges]);
  const dimEdges = useMemo(() => new Set(stepState.dimEdges ?? []), [stepState.dimEdges]);
  const spotlightSet = useMemo(() => new Set(stepState.spotlightIds ?? []), [stepState.spotlightIds]);

  const [vbW, vbH] = spec.viewBox;
  const uid = lesson.id;
  const slideFile = slideSrc(lesson);
  const legendKeys = stepState.legendKeys ?? spec.legendKeys;

  const renderNode = (node: DiagramNode) => {
    if (hiddenSet.has(node.id)) return null;
    const tone: NodeTone = stepState.toneOverrides?.[node.id] ?? node.tone ?? 'neutral';
    const isActive = activeNodes.has(node.id);
    const isDim = dimNodes.has(node.id);
    const isSpot = spotlightSet.has(node.id);
    const labelText = stepState.labelOverrides?.[node.id]
      ? t(stepState.labelOverrides[node.id], lang)
      : t(node.label, lang);
    const sublabelText = node.sublabel ? t(node.sublabel, lang) : '';
    const badgeOv = stepState.badgeOverrides?.[node.id];
    const badgeText = badgeOv ? t(badgeOv.text, lang) : node.badge ? t(node.badge, lang) : '';
    const badgeTone: NodeTone = badgeOv?.tone ?? node.badgeTone ?? 'neutral';

    const strokeW = isActive ? 2.2 : 1.5;
    const strokeCol = isActive ? (tone === 'primary' ? 'var(--ink)' : TONE_STROKE[tone]) : TONE_STROKE[tone];
    const cx = node.x + node.w / 2;
    const cy = node.y + node.h / 2;

    if (node.shape === 'diamond') {
      const pts = `${cx},${node.y} ${node.x + node.w},${cy} ${cx},${node.y + node.h} ${node.x},${cy}`;
      return (
        <g key={node.id} className={`dg-node ${isDim ? 'is-dim' : ''}`}>
          {isSpot && (
            <polygon
              className="dg-pulse"
              points={pts}
              fill="none"
              stroke="var(--green-3)"
              strokeWidth={3.5}
            />
          )}
          <polygon
            points={pts}
            fill="var(--drop-2)"
            transform="translate(1.5, 2.5)"
            opacity={0.45}
          />
          <polygon
            points={pts}
            fill={TONE_FILL[tone]}
            stroke={strokeCol}
            strokeWidth={strokeW}
            strokeLinejoin="round"
          />
          <foreignObject x={node.x + node.w * 0.16} y={node.y + node.h * 0.22} width={node.w * 0.68} height={node.h * 0.56}>
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                color: TONE_TEXT[tone],
                fontSize: '10.5px',
                fontWeight: 800,
                lineHeight: 1.2,
                padding: '0 2px',
              }}
            >
              <span>{labelText}</span>
              {sublabelText && (
                <span style={{ fontSize: '9px', fontWeight: 500, opacity: 0.78, marginTop: '2px' }}>
                  {sublabelText}
                </span>
              )}
            </div>
          </foreignObject>
        </g>
      );
    }

    if (node.shape === 'checkpoint') {
      const sSize = Math.min(node.w, node.h) / 2;
      const pts = `${cx},${cy - sSize} ${cx + sSize},${cy} ${cx},${cy + sSize} ${cx - sSize},${cy}`;
      return (
        <g key={node.id} className={`dg-node ${isDim ? 'is-dim' : ''}`}>
          {isSpot && (
            <polygon
              className="dg-pulse"
              points={pts}
              fill="none"
              stroke="var(--blue-strong)"
              strokeWidth={3}
            />
          )}
          <polygon
            points={pts}
            fill={TONE_FILL[tone]}
            stroke={strokeCol}
            strokeWidth={1.6}
          />
          <text
            x={cx}
            y={cy - sSize - 6}
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fill="var(--ink-2)"
          >
            {labelText}
          </text>
        </g>
      );
    }

    if (node.shape === 'row') {
      return (
        <g key={node.id} className={`dg-node ${isDim ? 'is-dim' : ''}`}>
          {isSpot && (
            <rect
              className="dg-pulse"
              x={node.x - 2}
              y={node.y - 2}
              width={node.w + 4}
              height={node.h + 4}
              rx={8}
              fill="none"
              stroke="var(--green-3)"
              strokeWidth={2.5}
            />
          )}
          <rect
            x={node.x}
            y={node.y}
            width={node.w}
            height={node.h}
            rx={6}
            fill={TONE_FILL[tone]}
            stroke={strokeCol}
            strokeWidth={strokeW}
            strokeDasharray={node.dashed ? '4 3' : undefined}
          />
          <foreignObject x={node.x + 8} y={node.y} width={node.w - 14} height={node.h}>
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '6px',
                color: TONE_TEXT[tone],
                fontSize: '10px',
                fontWeight: 700,
                lineHeight: 1.15,
              }}
            >
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {labelText}
              </span>
              {badgeText && (
                <span
                  style={{
                    flex: 'none',
                    padding: '2px 5px',
                    borderRadius: '4px',
                    fontSize: '8.5px',
                    fontWeight: 800,
                    letterSpacing: '0.03em',
                    background: TONE_FILL[badgeTone],
                    color: TONE_TEXT[badgeTone],
                    border: `1px solid ${TONE_STROKE[badgeTone]}`,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {badgeText}
                </span>
              )}
            </div>
          </foreignObject>
        </g>
      );
    }

    if (node.shape === 'window') {
      return (
        <g key={node.id} className={`dg-node ${isDim ? 'is-dim' : ''}`}>
          <rect
            x={node.x + 2}
            y={node.y + 3}
            width={node.w}
            height={node.h}
            rx={10}
            fill="var(--drop-2)"
            opacity={0.4}
          />
          <rect
            x={node.x}
            y={node.y}
            width={node.w}
            height={node.h}
            rx={10}
            fill={TONE_FILL[tone]}
            stroke={strokeCol}
            strokeWidth={strokeW}
          />
          <line
            x1={node.x}
            y1={node.y + 24}
            x2={node.x + node.w}
            y2={node.y + 24}
            stroke={strokeCol}
            strokeWidth={1.1}
            opacity={0.65}
          />
          <circle cx={node.x + 14} cy={node.y + 12} r={3.5} fill="#e5534b" opacity={0.85} />
          <circle cx={node.x + 26} cy={node.y + 12} r={3.5} fill="#efb041" opacity={0.85} />
          <circle cx={node.x + 38} cy={node.y + 12} r={3.5} fill="#5ac46e" opacity={0.85} />
          <text
            x={node.x + 52}
            y={node.y + 15}
            fontSize="9.5"
            fontWeight="700"
            fill="var(--muted)"
          >
            {labelText}
          </text>
          {/* Decorative skeleton blocks inside GUI browser window */}
          <rect x={node.x + 14} y={node.y + 36} width={node.w - 28} height={24} rx={5} fill="var(--line-soft)" />
          <rect x={node.x + 14} y={node.y + 70} width={(node.w - 36) / 2} height={node.h - 118} rx={5} fill="var(--line-soft)" />
          <rect x={node.x + 22 + (node.w - 36) / 2} y={node.y + 70} width={(node.w - 36) / 2} height={node.h - 118} rx={5} fill="var(--line-soft)" />
        </g>
      );
    }

    const rx = node.shape === 'pill' ? node.h / 2 : 9;
    return (
      <g key={node.id} className={`dg-node ${isDim ? 'is-dim' : ''}`}>
        {isSpot && (
          <rect
            className="dg-pulse"
            x={node.x - 3}
            y={node.y - 3}
            width={node.w + 6}
            height={node.h + 6}
            rx={rx + 2}
            fill="none"
            stroke="var(--green-3)"
            strokeWidth={3}
          />
        )}
        <rect
          x={node.x + 1.5}
          y={node.y + 2.5}
          width={node.w}
          height={node.h}
          rx={rx}
          fill="var(--drop-2)"
          opacity={0.42}
        />
        <rect
          x={node.x}
          y={node.y}
          width={node.w}
          height={node.h}
          rx={rx}
          fill={TONE_FILL[tone]}
          stroke={strokeCol}
          strokeWidth={strokeW}
          strokeDasharray={node.dashed ? '4.5 3.5' : undefined}
        />
        <foreignObject x={node.x + 6} y={node.y + 2} width={node.w - 12} height={node.h - 4}>
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              color: TONE_TEXT[tone],
              fontSize: node.shape === 'pill' ? '9.8px' : '11px',
              fontWeight: 800,
              lineHeight: 1.22,
              overflow: 'hidden',
              wordBreak: 'break-word',
            }}
          >
            <span>{labelText}</span>
            {sublabelText && (
              <span
                style={{
                  fontSize: '9.2px',
                  fontWeight: 500,
                  opacity: tone === 'primary' ? 0.9 : 0.78,
                  marginTop: '2px',
                  lineHeight: 1.2,
                }}
              >
                {sublabelText}
              </span>
            )}
            {badgeText && (
              <span
                style={{
                  marginTop: '3px',
                  padding: '1px 6px',
                  borderRadius: '4px',
                  fontSize: '8.5px',
                  fontWeight: 800,
                  background: TONE_FILL[badgeTone],
                  color: TONE_TEXT[badgeTone],
                  border: `1px solid ${TONE_STROKE[badgeTone]}`,
                }}
              >
                {badgeText}
              </span>
            )}
          </div>
        </foreignObject>
      </g>
    );
  };

  return (
    <div className="stage">
      <div className="stage__topbar">
        <div className="stage__hud">
          {stepState.hud?.map((chip, i) => (
            <div key={i} className={`hud-chip ${chip.tone ? `hud-chip--${chip.tone}` : ''}`}>
              <span className="hud-chip__label">{t(chip.label, lang)}</span>
              <span className="hud-chip__value">{t(chip.value, lang)}</span>
            </div>
          ))}
        </div>

        <div className="stage__tools">
          {spec.scenario && (
            <button
              type="button"
              className={`tool ${altScenario ? 'is-alert' : ''}`}
              onClick={onToggleScenario}
              title={t(altScenario ? spec.scenario.labelAlt : spec.scenario.labelNormal, lang)}
            >
              <AlertTriangle size={12} />
              <span>{t(altScenario ? spec.scenario.labelAlt : spec.scenario.labelNormal, lang)}</span>
            </button>
          )}
          <button
            type="button"
            className={`tool ${isPlaying ? 'is-on' : ''}`}
            onClick={() => {
              setShowOriginal(false);
              onTogglePlay();
            }}
          >
            {isPlaying ? <Pause size={12} /> : <Play size={12} />}
            <span>{isPlaying ? s.pause : s.play}</span>
          </button>
          <button
            type="button"
            className="tool"
            onClick={() => {
              setShowOriginal(false);
              onReset();
            }}
            title={s.reset}
          >
            <RotateCcw size={12} />
            <span>{s.reset}</span>
          </button>
          <button
            type="button"
            className={`tool ${showOriginal ? 'is-on' : ''}`}
            onClick={() => setShowOriginal((v) => !v)}
          >
            {showOriginal ? <Sparkles size={12} /> : <Eye size={12} />}
            <span>{showOriginal ? s.backToDiagram : s.originalSlide}</span>
          </button>
        </div>
      </div>

      <div className="stage__canvas">
        <svg
          className="stage-svg"
          viewBox={`0 0 ${vbW} ${vbH}`}
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={t(lesson.title, lang)}
        >
          <defs>
            {(['default', 'primary', 'ok', 'warn', 'fail', 'violet', 'muted'] as const).map((k) => (
              <marker
                key={k}
                id={`${uid}-arr-${k}`}
                viewBox="0 0 10 10"
                refX="8.2"
                refY="5"
                markerWidth="5.8"
                markerHeight="5.8"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill={EDGE_COLOR[k]} />
              </marker>
            ))}
          </defs>

          {/* 1. Groups */}
          {spec.groups.map((g) => {
            if (hiddenSet.has(g.id)) return null;
            const tone = g.tone ?? 'neutral';
            return (
              <g key={g.id}>
                <rect
                  className="dg-group-box"
                  x={g.x}
                  y={g.y}
                  width={g.w}
                  height={g.h}
                  rx={11}
                  fill={GROUP_FILL[tone]}
                  fillOpacity={tone === 'neutral' ? 0.58 : 0.3}
                  stroke={GROUP_STROKE[tone]}
                  strokeDasharray={g.dashed ? '5 4' : undefined}
                />
                <text
                  x={g.x + 11}
                  y={g.y + 15}
                  fontSize="9.2"
                  fontWeight="800"
                  letterSpacing="0.06em"
                  fill="var(--muted)"
                >
                  {t(g.label, lang).toUpperCase()}
                </text>
                {g.sublabel && (
                  <text
                    x={g.x + g.w - 11}
                    y={g.y + 15}
                    textAnchor="end"
                    fontSize="8.8"
                    fontWeight="600"
                    fill="var(--muted-2)"
                  >
                    {t(g.sublabel, lang)}
                  </text>
                )}
              </g>
            );
          })}

          {/* 2. Edges */}
          {spec.edges.map((e) => {
            if (hiddenSet.has(e.id)) return null;
            const isActive = activeEdges.has(e.id);
            const isDim = dimEdges.has(e.id);
            const eTone = e.tone ?? (isActive ? 'primary' : 'default');
            const pathId = `${uid}-edge-${e.id}`;
            return (
              <g key={e.id}>
                <path
                  id={pathId}
                  d={e.d}
                  className={`dg-edge ${isActive ? 'is-active' : ''} ${isDim ? 'is-dim' : ''} ${
                    e.dashed ? 'is-dashed' : ''
                  } ${isActive && e.dashed ? 'is-flowing' : ''}`}
                  stroke={EDGE_COLOR[eTone]}
                  strokeWidth={isActive ? 2.4 : 1.55}
                  markerEnd={e.arrow === false ? undefined : `url(#${uid}-arr-${eTone})`}
                  markerStart={e.arrowStart ? `url(#${uid}-arr-${eTone})` : undefined}
                />
                {e.label && e.labelX !== undefined && e.labelY !== undefined && (
                  <text
                    x={e.labelX}
                    y={e.labelY}
                    textAnchor={e.labelAnchor ?? 'middle'}
                    fontSize="9.2"
                    fontWeight="700"
                    fill={eTone === 'fail' ? 'var(--red-ink)' : eTone === 'ok' ? 'var(--green-ink)' : 'var(--muted)'}
                    style={{ opacity: isDim ? 0.3 : 1 }}
                  >
                    {t(e.label, lang)}
                  </text>
                )}
              </g>
            );
          })}

          {/* 3. Custom Chart Overlays (under nodes) */}
          {spec.overlays?.map((ov, i) => {
            if (ov.type === 'drift') {
              const showRec = !!stepState.showRecovered;
              return (
                <g key={`ov-${i}`}>
                  <path
                    d={ov.goalPath}
                    fill="none"
                    stroke="var(--green-3)"
                    strokeWidth={2}
                    strokeDasharray="6 4"
                  />
                  <path
                    d={showRec ? ov.recoveredPath : ov.driftPath}
                    fill="none"
                    stroke={showRec ? 'var(--blue-strong)' : 'var(--red-strong)'}
                    strokeWidth={2.5}
                    strokeLinecap="round"
                  />
                  {showRec && (
                    <path
                      d={ov.driftPath}
                      fill="none"
                      stroke="var(--red-strong)"
                      strokeWidth={1.5}
                      strokeDasharray="4 4"
                      opacity={0.35}
                    />
                  )}
                  {(showRec ? ov.recoveredPoints : ov.points).map((pt, idx) => (
                    <circle
                      key={idx}
                      cx={pt.x}
                      cy={pt.y}
                      r={5}
                      fill={
                        pt.tone === 'fail'
                          ? 'var(--red-strong)'
                          : pt.tone === 'warn'
                          ? '#efb041'
                          : pt.tone === 'blue'
                          ? 'var(--blue-strong)'
                          : 'var(--green-3)'
                      }
                      stroke="var(--node-bg)"
                      strokeWidth={2}
                    />
                  ))}
                  {ov.labels.map((lb, idx) => (
                    <text
                      key={idx}
                      x={lb.x}
                      y={lb.y}
                      textAnchor={lb.anchor ?? 'start'}
                      fontSize="10"
                      fontWeight="800"
                      fill={
                        lb.tone === 'ok'
                          ? 'var(--green-ink)'
                          : lb.tone === 'fail'
                          ? 'var(--red-ink)'
                          : 'var(--blue-ink)'
                      }
                    >
                      {t(lb.text, lang)}
                    </text>
                  ))}
                </g>
              );
            }
            if (ov.type === 'pass-matrix') {
              return (
                <g key={`ov-${i}`}>
                  {ov.rows.map((row, ri) => {
                    const cells = stepState.showAltOverlay && row.altCells ? row.altCells : row.cells;
                    return (
                      <g key={ri}>
                        <text x={ov.x - 10} y={row.y + ov.cellH * 0.68} textAnchor="end" fontSize="10" fontWeight="700" fill="var(--ink-2)">
                          {t(row.label, lang)}
                        </text>
                        {cells.map((c, ci) => (
                          <g key={ci}>
                            <rect
                              x={ov.x + ci * (ov.cellW + ov.gap)}
                              y={row.y}
                              width={ov.cellW}
                              height={ov.cellH}
                              rx={5}
                              fill={c === 'ok' ? 'var(--green)' : 'var(--red)'}
                              stroke={c === 'ok' ? 'var(--green-line)' : 'var(--red-line)'}
                              strokeWidth={1.5}
                            />
                            <text
                              x={ov.x + ci * (ov.cellW + ov.gap) + ov.cellW / 2}
                              y={row.y + ov.cellH * 0.68}
                              textAnchor="middle"
                              fontSize="10"
                              fontWeight="800"
                              fill={c === 'ok' ? 'var(--green-ink)' : 'var(--red-ink)'}
                            >
                              {c === 'ok' ? '✓' : '✗'}
                            </text>
                          </g>
                        ))}
                        {row.note && (
                          <text
                            x={ov.x + cells.length * (ov.cellW + ov.gap) + 6}
                            y={row.y + ov.cellH * 0.68}
                            fontSize="9.5"
                            fontWeight="700"
                            fill="var(--muted)"
                          >
                            {t(row.note, lang)}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </g>
              );
            }
            return null;
          })}

          {/* 4. Nodes */}
          {spec.nodes.map(renderNode)}

          {/* 5. Cursor Overlay (above nodes, e.g. CUA slide 5) */}
          {spec.overlays?.map((ov, i) => {
            if (ov.type !== 'cursor') return null;
            const useAlt = !!stepState.showAltOverlay && ov.altTargetX !== undefined && ov.altTargetY !== undefined;
            const tx = useAlt ? ov.altTargetX! : ov.targetX;
            const ty = useAlt ? ov.altTargetY! : ov.targetY;
            const lbl = useAlt && ov.altLabel ? t(ov.altLabel, lang) : t(ov.label, lang);
            return (
              <g key={`cur-${i}`} style={{ transition: 'transform 0.45s ease' }} transform={`translate(${tx}, ${ty})`}>
                <circle className="dg-pulse" cx={0} cy={0} r={19} fill="none" stroke={useAlt ? 'var(--red-strong)' : 'var(--orange-strong)'} strokeWidth={2.4} />
                <circle cx={0} cy={0} r={13} fill="none" stroke={useAlt ? 'var(--red-strong)' : 'var(--orange-strong)'} strokeWidth={1.6} strokeDasharray="3 2" />
                <path
                  d="M 2 2 L 5 18 L 9 13 L 15 12 Z"
                  fill="var(--ink)"
                  stroke="var(--node-bg)"
                  strokeWidth={1.4}
                  strokeLinejoin="round"
                />
                <text x={-18} y={6} textAnchor="end" fontSize="9.5" fontWeight="800" fill={useAlt ? 'var(--red-ink)' : 'var(--orange-ink)'}>
                  {lbl}
                </text>
              </g>
            );
          })}

          {/* 6. Animated traveling packets */}
          {stepState.packets?.map((p, pi) => {
            const count = p.count ?? 1;
            const dur = p.dur ?? 2.0;
            const color = PACKET_COLOR[p.kind];
            const pathHref = `#${uid}-edge-${p.edgeId}`;
            return Array.from({ length: count }).map((_, ci) => {
              const begin = `${(p.delay ?? 0) + (ci * dur) / count}s`;
              return (
                <g key={`${uid}-pkt-${stepIdx}-${altScenario ? 1 : 0}-${pi}-${ci}`}>
                  {p.kind === 'control' ? (
                    <rect
                      x={-5}
                      y={-5}
                      width={10}
                      height={10}
                      rx={2.5}
                      fill={color}
                      stroke="var(--ink)"
                      strokeWidth={1.3}
                    >
                      <animateMotion
                        dur={`${dur}s`}
                        begin={begin}
                        repeatCount="indefinite"
                        keyPoints={p.reverse ? '1;0' : '0;1'}
                        keyTimes="0;1"
                        calcMode="linear"
                      >
                        <mpath href={pathHref} />
                      </animateMotion>
                    </rect>
                  ) : (
                    <circle r={5.2} fill={color} stroke="var(--ink)" strokeWidth={1.4}>
                      <animateMotion
                        dur={`${dur}s`}
                        begin={begin}
                        repeatCount="indefinite"
                        keyPoints={p.reverse ? '1;0' : '0;1'}
                        keyTimes="0;1"
                        calcMode="linear"
                      >
                        <mpath href={pathHref} />
                      </animateMotion>
                    </circle>
                  )}
                </g>
              );
            });
          })}
        </svg>

        {showOriginal && (
          <div className="stage__slide-peek">
            <img src={slideFile} alt={`${t(lesson.title, lang)} — original ${credit.handle} figure`} />
          </div>
        )}
      </div>

      <div className="stage__legend">
        {legendKeys.map((k) => (
          <span key={k} className="legend-item">
            <i className={`lg-dot lg-dot--${k}`} />
            {s.legendLabels[k]}
          </span>
        ))}
      </div>
    </div>
  );
};
