'use client';

import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRightLeft, Check } from 'lucide-react';
import { PlatesDuotoneIcon } from './KinetIcons';
import type { WeightUnit } from './KinetOptionsMenu';

export interface CalculatorExerciseRef {
  id: string;
  name: string;
  topWeight: string;
}

interface KinetCalculatorsProps {
  unit: WeightUnit;
  accentHex: string;
  exercises: CalculatorExerciseRef[];
  onApplyWeightToExercise: (exerciseId: string, weight: string) => void;
}

const PLATES_KG = [25, 20, 15, 10, 5, 2.5, 1.25];
const PLATES_LB = [45, 35, 25, 10, 5, 2.5];

interface PlateStyle {
  bg: string;
  border: string;
  text: string;
  height: number;
  width: number;
}

function getSoftPlateStyle(plate: number, unit: WeightUnit, accentHex: string): PlateStyle {
  if (unit === 'kg') {
    if (plate >= 25) return { bg: `${accentHex}1F`, border: accentHex, text: accentHex, height: 74, width: 22 };
    if (plate >= 20) return { bg: 'rgba(37, 99, 235, 0.13)', border: '#2563EB', text: '#1D4ED8', height: 70, width: 20 };
    if (plate >= 15) return { bg: 'rgba(217, 119, 6, 0.14)', border: '#D97706', text: '#B45309', height: 62, width: 19 };
    if (plate >= 10) return { bg: 'rgba(5, 150, 105, 0.14)', border: '#059669', text: '#047857', height: 54, width: 18 };
    if (plate >= 5) return { bg: 'rgba(24, 24, 27, 0.08)', border: '#3F3F46', text: '#18181B', height: 44, width: 17 };
    if (plate >= 2.5) return { bg: 'rgba(113, 113, 122, 0.12)', border: '#71717A', text: '#3F3F46', height: 36, width: 16 };
    return { bg: 'rgba(161, 161, 170, 0.16)', border: '#A1A1AA', text: '#52525B', height: 30, width: 15 };
  }
  if (plate >= 45) return { bg: `${accentHex}1F`, border: accentHex, text: accentHex, height: 74, width: 22 };
  if (plate >= 35) return { bg: 'rgba(37, 99, 235, 0.13)', border: '#2563EB', text: '#1D4ED8', height: 66, width: 20 };
  if (plate >= 25) return { bg: 'rgba(5, 150, 105, 0.14)', border: '#059669', text: '#047857', height: 58, width: 19 };
  if (plate >= 10) return { bg: 'rgba(24, 24, 27, 0.08)', border: '#3F3F46', text: '#18181B', height: 46, width: 17 };
  if (plate >= 5) return { bg: 'rgba(113, 113, 122, 0.12)', border: '#71717A', text: '#3F3F46', height: 38, width: 16 };
  return { bg: 'rgba(161, 161, 170, 0.16)', border: '#A1A1AA', text: '#52525B', height: 30, width: 15 };
}

export function KinetCalculators({
  unit,
  accentHex,
  exercises,
  onApplyWeightToExercise,
}: KinetCalculatorsProps) {
  const prefersReduced = useReducedMotion();

  const [selectedExId, setSelectedExId] = useState<string>(exercises[0]?.id ?? '');
  const [appliedFlag, setAppliedFlag] = useState(false);

  const defaultBar = unit === 'kg' ? 20 : 45;
  const [targetWeight, setTargetWeight] = useState(
    exercises[0]?.topWeight && parseFloat(exercises[0].topWeight) > 0
      ? exercises[0].topWeight
      : unit === 'kg'
      ? '100'
      : '225'
  );
  const [barWeight, setBarWeight] = useState<number>(defaultBar);

  // 1RM Epley calculator
  const [liftWeight, setLiftWeight] = useState(
    exercises[0]?.topWeight && parseFloat(exercises[0].topWeight) > 0
      ? exercises[0].topWeight
      : unit === 'kg'
      ? '80'
      : '185'
  );
  const [liftReps, setLiftReps] = useState('6');

  // Instant kg <-> lb converter
  const [convInput, setConvInput] = useState(unit === 'kg' ? '100' : '225');

  const effectiveBar =
    unit === 'kg'
      ? barWeight === 15 || barWeight === 10
        ? barWeight
        : 20
      : barWeight === 35 || barWeight === 25
      ? barWeight
      : 45;
  const selectedEx = exercises.find((e) => e.id === selectedExId) ?? exercises[0] ?? null;

  const handleSelectExercise = (id: string) => {
    setSelectedExId(id);
    const found = exercises.find((e) => e.id === id);
    if (found && parseFloat(found.topWeight) > 0) {
      setTargetWeight(found.topWeight);
      setLiftWeight(found.topWeight);
    }
  };

  const stepTarget = (delta: number) => {
    const curr = parseFloat(targetWeight) || 0;
    const next = Math.max(effectiveBar, Math.round((curr + delta) * 2) / 2);
    setTargetWeight(String(next));
  };

  const handleApplyToSession = () => {
    if (!selectedEx) return;
    onApplyWeightToExercise(selectedEx.id, targetWeight);
    setAppliedFlag(true);
    window.setTimeout(() => setAppliedFlag(false), 1800);
  };

  const oneRm = useMemo(() => {
    const w = parseFloat(liftWeight) || 0;
    const r = Math.min(Math.max(parseInt(liftReps, 10) || 0, 0), 30);
    if (w <= 0 || r <= 0) return 0;
    if (r === 1) return Math.round(w);
    return Math.round(w * (1 + r / 30));
  }, [liftWeight, liftReps]);

  const platesPerSide = useMemo(() => {
    const target = parseFloat(targetWeight) || 0;
    const perSide = (target - effectiveBar) / 2;
    if (perSide <= 0) return { plates: [] as number[], remainder: 0 };

    const catalog = unit === 'kg' ? PLATES_KG : PLATES_LB;
    const result: number[] = [];
    let rem = perSide;

    for (const plate of catalog) {
      while (rem >= plate - 0.001 && result.length < 10) {
        result.push(plate);
        rem = Number((rem - plate).toFixed(2));
      }
    }
    return { plates: result, remainder: Math.max(0, Number(rem.toFixed(2))) };
  }, [targetWeight, effectiveBar, unit]);

  const warmupSteps = useMemo(() => {
    const target = parseFloat(targetWeight) || 0;
    if (target <= effectiveBar) return [];
    const roundStep = (val: number) => Math.max(effectiveBar, Math.round(val / 2.5) * 2.5);
    return [
      { pct: 'Barra', weight: effectiveBar, reps: '10 reps' },
      { pct: '50%', weight: roundStep(target * 0.5), reps: '6 reps' },
      { pct: '70%', weight: roundStep(target * 0.7), reps: '4 reps' },
      { pct: '85%', weight: roundStep(target * 0.85), reps: '2 reps' },
    ];
  }, [targetWeight, effectiveBar]);

  const convertedValue = useMemo(() => {
    const n = parseFloat(convInput) || 0;
    if (n <= 0) return '0';
    const res = unit === 'kg' ? n * 2.20462 : n / 2.20462;
    return (Math.round(res * 10) / 10).toString();
  }, [convInput, unit]);

  const plateBreakdown = useMemo(() => {
    const counts = new Map<number, number>();
    for (const p of platesPerSide.plates) {
      counts.set(p, (counts.get(p) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([weight, count]) => ({ weight, count }));
  }, [platesPerSide.plates]);

  const perSideTotal = useMemo(() => {
    const sum = platesPerSide.plates.reduce((acc, p) => acc + p, 0);
    return Math.round(sum * 100) / 100;
  }, [platesPerSide.plates]);

  return (
    <div className="space-y-4">
      {/* Routine Sync Strip */}
      {exercises.length > 0 && (
        <div className="p-3.5 rounded-[18px] border border-[#EAECEF] bg-[#FAFAFB] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#71717A] shrink-0">
              Sincronizar con
            </span>
            <select
              aria-label="Seleccionar ejercicio de la sesión actual"
              value={selectedEx?.id ?? ''}
              onChange={(e) => handleSelectExercise(e.target.value)}
              className="min-w-0 flex-1 sm:flex-none max-w-[240px] min-h-[34px] px-2.5 rounded-xl border border-[#EAECEF] bg-white text-xs font-medium text-[#18181B] focus:border-[#18181B] focus:outline-none cursor-pointer"
            >
              {exercises.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  {ex.name} ({ex.topWeight || 0} {unit})
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleApplyToSession}
            style={{ backgroundColor: appliedFlag ? '#18181B' : accentHex }}
            className="inline-flex items-center justify-center gap-1.5 min-h-[34px] px-3.5 rounded-full text-white text-xs font-medium hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer shrink-0"
          >
            {appliedFlag && <Check size={13} />}
            <span>{appliedFlag ? 'Aplicado a la sesión' : `Aplicar ${targetWeight} ${unit}`}</span>
          </button>
        </div>
      )}

      {/* 1. Barbell Plate Loader + Warmup Ramp */}
      <section className="p-5 rounded-[20px] border border-[#EAECEF] bg-[#FAFAFB] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              style={{ backgroundColor: `${accentHex}14`, color: accentHex }}
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
            >
              <PlatesDuotoneIcon size={20} />
            </span>
            <div>
              <h2 className="font-display text-[16px] font-semibold tracking-[-0.02em] text-[#18181B]">
                Discos por lado
              </h2>
              <p className="text-xs text-[#71717A]">
                Visual simétrica de barra, discos por extremo y aproximaciones.
              </p>
            </div>
          </div>
          <div className="inline-flex p-0.5 rounded-full bg-white border border-[#EAECEF] text-[11px] font-mono">
            {(unit === 'kg' ? [20, 15, 10] : [45, 35, 25]).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBarWeight(b)}
                className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                  effectiveBar === b
                    ? 'bg-[#18181B] text-white'
                    : 'text-[#71717A] hover:text-[#18181B]'
                }`}
              >
                {b} {unit}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => stepTarget(unit === 'kg' ? -2.5 : -5)}
            className="min-h-[40px] px-3 rounded-xl border border-[#EAECEF] bg-white font-mono text-xs text-[#52525B] hover:text-[#18181B] hover:border-[#D4D4D8] transition-colors cursor-pointer"
          >
            −{unit === 'kg' ? '2.5' : '5'}
          </button>
          <input
            id="target-bar-weight"
            aria-label={`Peso total en ${unit}`}
            type="text"
            inputMode="decimal"
            value={targetWeight}
            onChange={(e) => setTargetWeight(e.target.value.replace(/[^0-9.]/g, ''))}
            className="w-24 min-h-[40px] px-3 rounded-xl border border-[#EAECEF] bg-white text-center font-mono text-[16px] sm:text-sm font-semibold text-[#18181B] focus:border-[#18181B] focus:outline-none tabular-nums"
          />
          <button
            type="button"
            onClick={() => stepTarget(unit === 'kg' ? 2.5 : 5)}
            className="min-h-[40px] px-3 rounded-xl border border-[#EAECEF] bg-white font-mono text-xs text-[#52525B] hover:text-[#18181B] hover:border-[#D4D4D8] transition-colors cursor-pointer"
          >
            +{unit === 'kg' ? '2.5' : '5'}
          </button>
          <span className="text-xs font-mono text-[#71717A] ml-auto tabular-nums">
            {perSideTotal > 0
              ? `+${perSideTotal} ${unit} por lado`
              : `Solo barra (${effectiveBar} ${unit})`}
          </span>
        </div>

        {/* Soft-Duotone Symmetrical Barbell Diagram */}
        <div className="p-4 sm:p-5 rounded-[18px] bg-white border border-[#EAECEF] space-y-4">
          <div className="flex items-center justify-center min-h-[92px] overflow-x-auto py-1">
            <div className="flex items-center">
              {/* Left Sleeve End */}
              <span className="w-4 sm:w-6 h-2.5 rounded-l-full bg-[#F4F4F5] border-y border-l border-[#D4D4D8]" />

              {/* Left Side Plates (outer to inner) */}
              <div className="flex items-center gap-[3px]">
                {[...platesPerSide.plates].reverse().map((plate, i) => {
                  const st = getSoftPlateStyle(plate, unit, accentHex);
                  return (
                    <motion.span
                      key={`L-${plate}-${i}`}
                      initial={prefersReduced ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.18, delay: prefersReduced ? 0 : i * 0.025 }}
                      style={{
                        height: st.height,
                        minWidth: st.width,
                        backgroundColor: st.bg,
                        borderColor: st.border,
                        color: st.text,
                      }}
                      className="px-1 rounded-[7px] border-[1.7px] font-mono text-[9.5px] font-semibold flex items-center justify-center select-none tabular-nums"
                    >
                      {plate}
                    </motion.span>
                  );
                })}
              </div>

              {/* Left Collar */}
              <span className="w-2.5 h-7 rounded-[4px] bg-[#E4E4E7] border border-[#A1A1AA] mx-[2px]" />

              {/* Center Knurled Shaft */}
              <div className="relative w-20 sm:w-32 h-2.5 bg-[#F4F4F5] border-y border-[#D4D4D8] flex items-center justify-center">
                <span className="w-10 sm:w-16 h-[3px] rounded-full bg-[#D4D4D8]/80" />
              </div>

              {/* Right Collar */}
              <span className="w-2.5 h-7 rounded-[4px] bg-[#E4E4E7] border border-[#A1A1AA] mx-[2px]" />

              {/* Right Side Plates (inner to outer) */}
              <div className="flex items-center gap-[3px]">
                {platesPerSide.plates.map((plate, i) => {
                  const st = getSoftPlateStyle(plate, unit, accentHex);
                  return (
                    <motion.span
                      key={`R-${plate}-${i}`}
                      initial={prefersReduced ? false : { opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.18, delay: prefersReduced ? 0 : i * 0.025 }}
                      style={{
                        height: st.height,
                        minWidth: st.width,
                        backgroundColor: st.bg,
                        borderColor: st.border,
                        color: st.text,
                      }}
                      className="px-1 rounded-[7px] border-[1.7px] font-mono text-[9.5px] font-semibold flex items-center justify-center select-none tabular-nums"
                    >
                      {plate}
                    </motion.span>
                  );
                })}
              </div>

              {/* Right Sleeve End */}
              <span className="w-4 sm:w-6 h-2.5 rounded-r-full bg-[#F4F4F5] border-y border-r border-[#D4D4D8]" />
            </div>
          </div>

          {/* Interactive Calibrated Plate Rack (Figma-matched SVG discs — tap to load/unload pair) */}
          <div className="pt-3 border-t border-[#F1F3F5] space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
                Toca un disco para cargar (+1 por lado)
              </span>
              <button
                type="button"
                onClick={() => setTargetWeight(String(effectiveBar))}
                className="font-mono text-[10.5px] text-[#71717A] hover:text-[#18181B] cursor-pointer"
              >
                Vaciar barra
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2">
              {(unit === 'kg' ? PLATES_KG : PLATES_LB).map((plate) => {
                const st = getSoftPlateStyle(plate, unit, accentHex);
                const diameter = Math.max(44, Math.round(st.height * 0.72));
                return (
                  <motion.button
                    key={`rack-${plate}`}
                    type="button"
                    whileHover={prefersReduced ? undefined : { y: -3, scale: 1.05 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.92 }}
                    onClick={() => stepTarget(plate * 2)}
                    title={`Añadir par de ${plate} ${unit} (+${plate * 2} ${unit})`}
                    className="flex flex-col items-center gap-1 cursor-pointer focus:outline-none"
                  >
                    <svg
                      width={diameter}
                      height={diameter}
                      viewBox="0 0 64 64"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle cx="32" cy="32" r="29" fill={st.bg} stroke={st.border} strokeWidth="2.6" />
                      <circle cx="32" cy="32" r="21" fill="#FFFFFF" fillOpacity="0.55" stroke={st.border} strokeOpacity="0.45" strokeWidth="1.4" />
                      <circle cx="32" cy="32" r="8.5" fill="#F4F4F5" stroke={st.border} strokeWidth="1.8" />
                      <text
                        x="32"
                        y="17.5"
                        textAnchor="middle"
                        fill={st.text}
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="ui-monospace, monospace"
                      >
                        {plate}
                      </text>
                    </svg>
                    <span className="font-mono text-[9.5px] text-[#71717A]">+{plate * 2}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* Segmented Pill-Tick Load Intensity Meter (@pankajstwt) */}
            {(() => {
              const target = parseFloat(targetWeight) || effectiveBar;
              const maxRef = unit === 'kg' ? 220 : 485;
              const filledTicks = Math.max(
                1,
                Math.min(20, Math.round(((target - effectiveBar) / (maxRef - effectiveBar)) * 20))
              );
              return (
                <div className="pt-2 space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#71717A]">
                    <span>Carga en barra</span>
                    <span className="text-[#18181B] font-semibold tabular-nums">
                      {target} {unit}
                    </span>
                  </div>
                  <div className="grid grid-cols-20 gap-1" style={{ gridTemplateColumns: 'repeat(20, minmax(0, 1fr))' }}>
                    {Array.from({ length: 20 }).map((_, idx) => {
                      const active = idx < filledTicks;
                      const color =
                        idx >= 15 ? accentHex : idx >= 9 ? '#D97706' : '#059669';
                      return (
                        <motion.span
                          key={idx}
                          animate={{
                            opacity: active ? 1 : 0.16,
                            scaleY: active ? 1 : 0.72,
                          }}
                          transition={{ duration: 0.15 }}
                          style={{ backgroundColor: active ? color : '#A1A1AA' }}
                          className="h-3 rounded-full block"
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Soft-Duotone Per-Side Plate Breakdown Pills */}
          <div className="pt-3 border-t border-[#F1F3F5] flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
              En cada lado
            </span>
            {plateBreakdown.length === 0 ? (
              <span className="font-mono text-xs text-[#9CA3AF]">
                Sin discos — solo barra de {effectiveBar} {unit}
              </span>
            ) : (
              <div className="flex flex-wrap items-center gap-1.5">
                {plateBreakdown.map(({ weight, count }) => {
                  const st = getSoftPlateStyle(weight, unit, accentHex);
                  return (
                    <span
                      key={weight}
                      style={{
                        backgroundColor: st.bg,
                        borderColor: `${st.border}55`,
                        color: st.text,
                      }}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[11px] font-medium tabular-nums"
                    >
                      <span
                        style={{ borderColor: st.border }}
                        className="w-3 h-3 rounded-full border-[1.6px] flex items-center justify-center"
                      >
                        <span
                          style={{ backgroundColor: st.border }}
                          className="w-1 h-1 rounded-full"
                        />
                      </span>
                      <span>
                        {count}× {weight} {unit}
                      </span>
                    </span>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {platesPerSide.remainder > 0 && (
          <p className="text-[11px] font-mono text-[#71717A]">
            Diferencia por lado sin disco estándar: {platesPerSide.remainder} {unit}
          </p>
        )}

        {warmupSteps.length > 0 && (
          <div className="pt-2 border-t border-[#EAECEF] space-y-2">
            <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#71717A]">
              Calentamiento progresivo
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {warmupSteps.map((step) => (
                <div key={step.pct} className="p-2.5 rounded-xl bg-white border border-[#EAECEF]">
                  <span className="block font-mono text-[10px] text-[#71717A]">{step.pct}</span>
                  <span className="block font-mono text-xs font-semibold text-[#18181B] mt-0.5">
                    {step.weight} {unit}
                  </span>
                  <span className="block text-[10.5px] text-[#9CA3AF]">{step.reps}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 2. 1RM Estimator & Rep Zones */}
      <section className="p-5 rounded-[20px] border border-[#EAECEF] bg-[#FAFAFB] space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-[16px] font-semibold tracking-[-0.02em] text-[#18181B]">
              Fuerza máxima (1RM)
            </h2>
            <p className="text-xs text-[#71717A]">
              Estimación Epley y cargas por rango de repeticiones.
            </p>
          </div>
          <div className="text-right">
            <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#71717A]">
              1RM estimado
            </span>
            <span
              className="font-display text-2xl font-semibold tracking-[-0.03em]"
              style={{ color: accentHex }}
            >
              {oneRm} {unit}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label htmlFor="rm-weight" className="block font-mono text-[10px] uppercase text-[#71717A]">
              Peso levantado ({unit})
            </label>
            <input
              id="rm-weight"
              type="text"
              inputMode="decimal"
              value={liftWeight}
              onChange={(e) => setLiftWeight(e.target.value.replace(/[^0-9.]/g, ''))}
              className="w-full min-h-[40px] px-3 rounded-xl border border-[#EAECEF] bg-white font-mono text-[16px] sm:text-sm text-[#18181B] focus:border-[#18181B] focus:outline-none"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="rm-reps" className="block font-mono text-[10px] uppercase text-[#71717A]">
              Repeticiones
            </label>
            <input
              id="rm-reps"
              type="text"
              inputMode="numeric"
              value={liftReps}
              onChange={(e) => setLiftReps(e.target.value.replace(/[^0-9]/g, ''))}
              className="w-full min-h-[40px] px-3 rounded-xl border border-[#EAECEF] bg-white font-mono text-[16px] sm:text-sm text-[#18181B] focus:border-[#18181B] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {[
            { label: '3 reps', pct: 93 },
            { label: '5 reps', pct: 87 },
            { label: '8 reps', pct: 80 },
            { label: '10 reps', pct: 75 },
            { label: '12 reps', pct: 70 },
          ].map((z) => (
            <div key={z.label} className="p-2.5 rounded-xl bg-white border border-[#EAECEF] text-center">
              <span className="block font-mono text-[10px] text-[#71717A]">{z.label}</span>
              <span className="block font-mono text-xs font-semibold text-[#18181B] mt-0.5">
                {Math.round((oneRm * z.pct) / 100)}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Instant kg <-> lb Converter */}
      <section className="p-4 rounded-[18px] border border-[#EAECEF] bg-[#FAFAFB] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-medium text-[#18181B]">
          <ArrowRightLeft size={14} style={{ color: accentHex }} />
          <span>Conversor rápido</span>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            inputMode="decimal"
            aria-label={`Convertir desde ${unit}`}
            value={convInput}
            onChange={(e) => setConvInput(e.target.value.replace(/[^0-9.]/g, ''))}
            className="w-20 min-h-[34px] px-2.5 rounded-xl border border-[#EAECEF] bg-white text-center font-mono text-xs text-[#18181B] focus:border-[#18181B] focus:outline-none"
          />
          <span className="font-mono text-xs text-[#71717A]">{unit} =</span>
          <span className="font-mono text-sm font-semibold text-[#18181B]">
            {convertedValue} {unit === 'kg' ? 'lb' : 'kg'}
          </span>
        </div>
      </section>
    </div>
  );
}
