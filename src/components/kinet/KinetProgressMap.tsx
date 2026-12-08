'use client';

import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Flame, Sparkles, Target, Trophy, Zap } from 'lucide-react';
import type { GeneratedExercise } from './routineGenerator';
import type { SavedSessionRecord } from './SessionInspector';
import type { WeightUnit } from './KinetOptionsMenu';

interface KinetProgressMapProps {
  routineLabel: string;
  exercises: GeneratedExercise[];
  history: SavedSessionRecord[];
  unit: WeightUnit;
  accentHex: string;
  completedSets: number;
  totalSets: number;
  volume: number;
}

interface GraphNode {
  id: string;
  row: 0 | 1 | 2;
  col: 0 | 1 | 2;
  title: string;
  sub: string;
  color: string;
  done: boolean;
  active?: boolean;
  linksTo: string[];
}

const WEEK_DAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const MONTH_WEEKS = ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6', 'Hoy'];

/**
 * Combines:
 * 1. @AadiChowdhury7 Agent-Style 3x3 Orthogonal SVG Node-Graph for live workout progress & milestones
 *    (hovering/tapping any node dims unrelated nodes and illuminates its upstream/downstream SVG paths).
 * 2. @pankajstwt Smooth Scrubbable Pixel-Matrix Volume Chart + KPI cards with border isolation.
 */
export function KinetProgressMap({
  routineLabel,
  exercises,
  history,
  unit,
  accentHex,
  completedSets,
  totalSets,
  volume,
}: KinetProgressMapProps) {
  const prefersReduced = useReducedMotion();
  const [focusedNodeId, setFocusedNodeId] = useState<string | null>(null);
  const [timeframe, setTimeframe] = useState<'week' | 'month'>('week');
  const [scrubIndex, setScrubIndex] = useState<number | null>(null);

  const ex0 = exercises[0];
  const ex1 = exercises[1];
  const ex2 = exercises[2];

  const exStats = (ex?: GeneratedExercise) => {
    if (!ex) return { done: 0, total: 0, isDone: false, isActive: false };
    const done = ex.sets.filter((s) => s.done).length;
    const total = ex.sets.length;
    return { done, total, isDone: total > 0 && done === total, isActive: done > 0 && done < total };
  };

  const s0 = exStats(ex0);
  const s1 = exStats(ex1);
  const s2 = exStats(ex2);
  const pct = totalSets > 0 ? Math.round((completedSets / totalSets) * 100) : 0;

  const nodes: GraphNode[] = useMemo(
    () => [
      // Row 0: Session Pillars
      {
        id: 'warmup',
        row: 0,
        col: 0,
        title: 'Activación',
        sub: completedSets > 0 ? 'Listo' : 'En espera',
        color: '#059669',
        done: completedSets > 0,
        linksTo: ['ex-0', 'ex-1'],
      },
      {
        id: 'focus',
        row: 0,
        col: 1,
        title: routineLabel,
        sub: `${completedSets}/${totalSets} series`,
        color: accentHex,
        done: pct === 100,
        active: pct > 0 && pct < 100,
        linksTo: ['ex-0', 'ex-1', 'ex-2'],
      },
      {
        id: 'readiness',
        row: 0,
        col: 2,
        title: 'Ritmo',
        sub: history.length > 0 ? `${history.length} sesiones` : 'Primera sesión',
        color: '#2563EB',
        done: history.length > 0,
        linksTo: ['ex-2'],
      },

      // Row 1: Live Exercises
      {
        id: 'ex-0',
        row: 1,
        col: 0,
        title: ex0?.name ?? 'Compuesto 1',
        sub: `${s0.done}/${s0.total} series`,
        color: accentHex,
        done: s0.isDone,
        active: s0.isActive,
        linksTo: ['milestone-pr', 'milestone-vol'],
      },
      {
        id: 'ex-1',
        row: 1,
        col: 1,
        title: ex1?.name ?? 'Compuesto 2',
        sub: `${s1.done}/${s1.total} series`,
        color: '#2563EB',
        done: s1.isDone,
        active: s1.isActive,
        linksTo: ['milestone-vol'],
      },
      {
        id: 'ex-2',
        row: 1,
        col: 2,
        title: ex2?.name ?? 'Accesorio',
        sub: `${s2.done}/${s2.total} series`,
        color: '#7C3AED',
        done: s2.isDone,
        active: s2.isActive,
        linksTo: ['milestone-vol', 'milestone-done'],
      },

      // Row 2: Milestones & PRs
      {
        id: 'milestone-pr',
        row: 2,
        col: 0,
        title: 'Carga máxima',
        sub: ex0?.sets[0]?.weight ? `${ex0.sets[0].weight} ${unit}` : `0 ${unit}`,
        color: accentHex,
        done: s0.isDone,
        linksTo: [],
      },
      {
        id: 'milestone-vol',
        row: 2,
        col: 1,
        title: 'Volumen hoy',
        sub: `${volume.toLocaleString('es-ES')} ${unit}`,
        color: '#D97706',
        done: volume > 0,
        linksTo: [],
      },
      {
        id: 'milestone-done',
        row: 2,
        col: 2,
        title: 'Sesión lista',
        sub: pct === 100 ? 'Completada' : `${pct}% avance`,
        color: '#059669',
        done: pct === 100,
        linksTo: [],
      },
    ],
    [
      accentHex,
      completedSets,
      ex0,
      ex1,
      ex2,
      history.length,
      pct,
      routineLabel,
      s0.done,
      s0.isActive,
      s0.isDone,
      s0.total,
      s1.done,
      s1.isActive,
      s1.isDone,
      s1.total,
      s2.done,
      s2.isActive,
      s2.isDone,
      s2.total,
      totalSets,
      unit,
      volume,
    ]
  );

  // Build connected set for hover/tap dependency tracing (@AadiChowdhury7)
  const connectedIds = useMemo(() => {
    if (!focusedNodeId) return null;
    const set = new Set<string>([focusedNodeId]);
    for (const n of nodes) {
      if (n.id === focusedNodeId) {
        n.linksTo.forEach((t) => set.add(t));
      }
      if (n.linksTo.includes(focusedNodeId)) {
        set.add(n.id);
      }
    }
    return set;
  }, [focusedNodeId, nodes]);

  // Pixel-Matrix Volume Series (@pankajstwt)
  const matrixData = useMemo(() => {
    const labels = timeframe === 'week' ? WEEK_DAYS : MONTH_WEEKS;
    const base = timeframe === 'week' ? [4, 7, 5, 8, 6, 9, Math.max(3, Math.min(10, Math.round(pct / 10) + 3))] : [5, 6, 7, 6, 8, 9, Math.max(4, Math.min(10, Math.round(pct / 10) + 4))];
    return labels.map((label, idx) => {
      const histVol = history[history.length - 1 - idx]?.volume;
      const val = idx === labels.length - 1 && volume > 0 ? volume : histVol ?? base[idx] * (unit === 'kg' ? 420 : 900);
      const level = Math.max(2, Math.min(10, base[idx]));
      return { label, level, val };
    });
  }, [timeframe, history, pct, volume, unit]);

  const activeCol = scrubIndex !== null ? matrixData[scrubIndex] : matrixData[matrixData.length - 1];

  // Orthogonal connector coordinates on a 600x260 SVG grid matching the 3x3 layout
  const nodePos = (row: number, col: number) => ({
    x: col === 0 ? 100 : col === 1 ? 300 : 500,
    y: row === 0 ? 44 : row === 1 ? 130 : 216,
  });

  const renderIcon = (id: string) => {
    if (id === 'warmup' || id === 'milestone-done') return <Check size={13} strokeWidth={2.4} />;
    if (id === 'focus') return <Flame size={13} />;
    if (id === 'milestone-pr') return <Trophy size={13} />;
    if (id === 'milestone-vol') return <Zap size={13} />;
    if (id === 'readiness') return <Sparkles size={13} />;
    return <Target size={13} />;
  };

  return (
    <div className="space-y-5">
      {/* 1. Agent-Style 3x3 Orthogonal Progress Map (@AadiChowdhury7) */}
      <section className="p-5 rounded-[22px] border border-[#EAECEF] bg-white shadow-[0_4px_20px_rgba(15,23,42,0.03)] space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-[16px] font-semibold tracking-[-0.02em] text-[#18181B]">
              Mapa de progreso
            </h2>
            <p className="text-xs text-[#71717A]">
              Pasa el cursor o toca cualquier nodo para trazar su impacto en tus hitos.
            </p>
          </div>
          <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-[#FAFAFB] border border-[#EAECEF] text-[#52525B] tabular-nums">
            {routineLabel} · {pct}%
          </span>
        </div>

        <div
          className="relative rounded-[18px] border border-[#F1F3F5] bg-[#FAFAFB]/60 p-4 overflow-x-auto"
          onMouseLeave={() => setFocusedNodeId(null)}
        >
          <div className="relative min-w-[540px]">
            {/* Orthogonal SVG Connectors Layer */}
            <svg
              viewBox="0 0 600 260"
              className="absolute inset-0 w-full h-full pointer-events-none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {nodes.flatMap((src) =>
                src.linksTo.map((targetId) => {
                  const dst = nodes.find((n) => n.id === targetId);
                  if (!dst) return null;
                  const p1 = nodePos(src.row, src.col);
                  const p2 = nodePos(dst.row, dst.col);
                  const midY = (p1.y + p2.y) / 2;
                  const d = `M ${p1.x} ${p1.y + 18} L ${p1.x} ${midY} L ${p2.x} ${midY} L ${p2.x} ${p2.y - 18}`;
                  const isHighlighted =
                    focusedNodeId !== null &&
                    (src.id === focusedNodeId || dst.id === focusedNodeId);
                  const isDimmed = focusedNodeId !== null && !isHighlighted;
                  const strokeColor = isHighlighted
                    ? src.color
                    : src.done && dst.done
                    ? accentHex
                    : '#E4E4E7';

                  return (
                    <g key={`${src.id}-${dst.id}`}>
                      <motion.path
                        d={d}
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth={isHighlighted ? 2.2 : 1.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        animate={{ opacity: isDimmed ? 0.2 : 1 }}
                        transition={{ duration: 0.18 }}
                      />
                      <circle
                        cx={p2.x}
                        cy={p2.y - 18}
                        r={isHighlighted ? 3.2 : 2.2}
                        fill={strokeColor}
                        opacity={isDimmed ? 0.2 : 1}
                      />
                    </g>
                  );
                })
              )}
            </svg>

            {/* 3x3 Interactive Node Cards */}
            <div className="relative z-10 grid grid-cols-3 gap-x-4 gap-y-6 py-1">
              {nodes.map((node) => {
                const isFocused = focusedNodeId === node.id;
                const isDimmed = connectedIds !== null && !connectedIds.has(node.id);
                return (
                  <motion.button
                    key={node.id}
                    type="button"
                    onMouseEnter={() => setFocusedNodeId(node.id)}
                    onClick={() =>
                      setFocusedNodeId((curr) => (curr === node.id ? null : node.id))
                    }
                    animate={{
                      opacity: isDimmed ? 0.3 : 1,
                      scale: isFocused && !prefersReduced ? 1.02 : 1,
                    }}
                    transition={{ duration: 0.16 }}
                    className={`p-3 rounded-[14px] border text-left bg-white flex items-center gap-2.5 transition-shadow cursor-pointer ${
                      isFocused
                        ? 'border-[#18181B] shadow-[0_8px_24px_rgba(15,23,42,0.08)]'
                        : 'border-[#EAECEF] hover:border-[#D4D4D8] shadow-[0_1px_4px_rgba(15,23,42,0.03)]'
                    }`}
                  >
                    <span
                      style={{
                        backgroundColor: `${node.color}18`,
                        color: node.color,
                      }}
                      className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                    >
                      {renderIcon(node.id)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="block text-[12px] font-semibold text-[#18181B] truncate">
                        {node.title}
                      </span>
                      <span className="block font-mono text-[10px] text-[#71717A] truncate">
                        {node.sub}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Scrubbable Pixel-Matrix Volume Chart + KPI Isolation (@pankajstwt) */}
      <section className="p-5 rounded-[22px] border border-[#EAECEF] bg-white shadow-[0_4px_20px_rgba(15,23,42,0.03)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-[16px] font-semibold tracking-[-0.02em] text-[#18181B]">
              Actividad y volumen
            </h2>
            <p className="text-xs text-[#71717A]">
              Desliza sobre las columnas para inspeccionar tu carga estimada.
            </p>
          </div>
          <div className="inline-flex p-0.5 rounded-full bg-[#FAFAFB] border border-[#EAECEF] text-[11px]">
            {(
              [
                { id: 'week', label: 'Semana' },
                { id: 'month', label: 'Tendencia' },
              ] as const
            ).map((tf) => (
              <button
                key={tf.id}
                type="button"
                onClick={() => setTimeframe(tf.id)}
                className={`px-3 py-1 rounded-full font-medium transition-colors cursor-pointer ${
                  timeframe === tf.id
                    ? 'bg-white text-[#18181B] shadow-sm'
                    : 'text-[#71717A] hover:text-[#18181B]'
                }`}
              >
                {tf.label}
              </button>
            ))}
          </div>
        </div>

        {/* Pixel-Matrix Columns */}
        <div
          className="p-4 rounded-[18px] border border-[#F1F3F5] bg-[#FAFAFB] space-y-3"
          onMouseLeave={() => setScrubIndex(null)}
        >
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#71717A]">{activeCol.label}</span>
            <span style={{ color: accentHex }} className="font-semibold tabular-nums">
              {activeCol.val.toLocaleString('es-ES')} {unit}
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2.5 items-end pt-1">
            {matrixData.map((col, colIdx) => {
              const isScrubbed = scrubIndex === colIdx || (scrubIndex === null && colIdx === matrixData.length - 1);
              return (
                <button
                  key={`${timeframe}-${col.label}`}
                  type="button"
                  onMouseEnter={() => setScrubIndex(colIdx)}
                  onFocus={() => setScrubIndex(colIdx)}
                  onClick={() => setScrubIndex(colIdx)}
                  className="flex flex-col items-center gap-1.5 cursor-pointer group focus:outline-none"
                >
                  <div className="w-full flex flex-col-reverse gap-[3px] items-center">
                    {Array.from({ length: 10 }).map((_, rowIdx) => {
                      const filled = rowIdx < col.level;
                      const opacity = filled ? 0.32 + (1 - rowIdx / 10) * 0.68 : 0.08;
                      return (
                        <motion.span
                          key={rowIdx}
                          animate={{
                            opacity: filled ? (isScrubbed ? Math.min(1, opacity + 0.2) : opacity * 0.78) : 0.07,
                            scale: isScrubbed && filled && !prefersReduced ? 1.06 : 1,
                          }}
                          transition={{ duration: 0.14 }}
                          style={{
                            backgroundColor: filled ? accentHex : '#18181B',
                          }}
                          className="w-full max-w-[34px] h-[7px] rounded-[2.5px] block"
                        />
                      );
                    })}
                  </div>
                  <span
                    className={`font-mono text-[10px] transition-colors ${
                      isScrubbed ? 'text-[#18181B] font-semibold' : 'text-[#9CA3AF]'
                    }`}
                  >
                    {col.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 KPI Cards with Border Isolation (@pankajstwt) */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: 'Series hoy', val: `${completedSets}/${totalSets}` },
            { label: 'Volumen hoy', val: `${volume.toLocaleString('es-ES')} ${unit}` },
            { label: 'Guardadas', val: `${history.length}` },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="p-3.5 rounded-[16px] border border-[#EAECEF] bg-[#FAFAFB] hover:bg-white hover:border-[#18181B] transition-all"
            >
              <span className="block font-mono text-[10px] uppercase tracking-[0.06em] text-[#71717A]">
                {kpi.label}
              </span>
              <span className="block font-display text-lg font-semibold text-[#18181B] mt-0.5 tabular-nums">
                {kpi.val}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
