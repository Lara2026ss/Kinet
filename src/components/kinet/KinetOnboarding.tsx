'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import { KinetLogo } from './KinetLogo';
import {
  CommunityDuotoneIcon,
  MapPinDuotoneIcon,
  PlatesDuotoneIcon,
  WorkoutDuotoneIcon,
} from './KinetIcons';
import type { WeightUnit } from './KinetOptionsMenu';
import type {
  EquipmentMode,
  ExperienceLevel,
  FitnessGoal,
} from './routineGenerator';

export type StartViewPreference = 'session' | 'explore' | 'loads' | 'community';

export interface OnboardingResult {
  name: string;
  source: string;
  goal: FitnessGoal;
  level: ExperienceLevel;
  daysPerWeek: 2 | 3 | 4 | 5;
  equipment: EquipmentMode;
  unit: WeightUnit;
  restSeconds: number;
  startView: StartViewPreference;
}

interface KinetOnboardingProps {
  accentHex: string;
  initialName: string;
  initialGoal: FitnessGoal;
  initialLevel: ExperienceLevel;
  initialDays: 2 | 3 | 4 | 5;
  initialEquipment: EquipmentMode;
  initialUnit: WeightUnit;
  initialRest: number;
  onComplete: (result: OnboardingResult) => void;
  onSkip: () => void;
}

const TOTAL_STEPS = 5;

const DISCOVERY_SOURCES = [
  { id: 'x_twitter', label: 'X / Twitter', sub: 'Publicación o hilo' },
  { id: 'friend_gym', label: 'Gimnasio o amigo', sub: 'Recomendación directa' },
  { id: 'search', label: 'Buscador web', sub: 'Google u otro buscador' },
  { id: 'alvryx', label: 'Ecosistema ALVRYX', sub: 'Comunidad o proyecto' },
];

const GOAL_OPTIONS: { id: FitnessGoal; label: string; desc: string; tag: string }[] = [
  { id: 'hypertrophy', label: 'Ganar músculo', desc: 'Volumen estructurado de 8–12 reps con progresión', tag: 'Hipertrofia' },
  { id: 'strength', label: 'Fuerza máxima', desc: 'Básicos pesados de 3–5 reps y descansos amplios', tag: 'Fuerza' },
  { id: 'endurance', label: 'Resistencia y ritmo', desc: 'Mayor densidad, descansos cortos y gasto alto', tag: 'Resistencia' },
  { id: 'health', label: 'Salud y equilibrio', desc: 'Sesiones sostenibles, movilidad y constancia', tag: 'Salud' },
];

const LEVEL_OPTIONS: { id: ExperienceLevel; label: string; desc: string }[] = [
  { id: 'beginner', label: 'Principiante', desc: '0–6 meses · Enfoque técnico' },
  { id: 'intermediate', label: 'Intermedio', desc: '6m–2 años · Progresión continua' },
  { id: 'advanced', label: 'Avanzado', desc: '+2 años · Alto volumen y precisión' },
];

const EQUIPMENT_OPTIONS: { id: EquipmentMode; label: string; desc: string }[] = [
  { id: 'full_gym', label: 'Gimnasio completo', desc: 'Barras, discos, poleas y máquinas' },
  { id: 'dumbbells', label: 'Mancuernas / Casa', desc: 'Mancuernas ajustables y banco' },
  { id: 'bodyweight', label: 'Peso corporal', desc: 'Calistenia, fondos y barra fija' },
];

const START_VIEW_OPTIONS: {
  id: StartViewPreference;
  label: string;
  desc: string;
  Icon: React.ComponentType<{ size?: number; className?: string }>;
}[] = [
  { id: 'session', label: 'Sesión de hoy', desc: 'Ir directo a mi rutina personalizada', Icon: WorkoutDuotoneIcon },
  { id: 'loads', label: 'Discos y cargas', desc: 'Calcular discos por lado y 1RM', Icon: PlatesDuotoneIcon },
  { id: 'explore', label: 'Explorar gimnasios', desc: 'Ver gimnasios cercanos en el mapa', Icon: MapPinDuotoneIcon },
  { id: 'community', label: 'Comunidad', desc: 'Grupos, mensajes y archivos locales', Icon: CommunityDuotoneIcon },
];

const GOAL_SHORT: Record<FitnessGoal, string> = {
  hypertrophy: 'Hipertrofia',
  strength: 'Fuerza',
  endurance: 'Resistencia',
  health: 'Salud',
};

const EQUIP_SHORT: Record<EquipmentMode, string> = {
  full_gym: 'Gimnasio',
  dumbbells: 'Mancuernas',
  bodyweight: 'Peso corporal',
};

export function KinetOnboarding({
  accentHex,
  initialName,
  initialGoal,
  initialLevel,
  initialDays,
  initialEquipment,
  initialUnit,
  initialRest,
  onComplete,
  onSkip,
}: KinetOnboardingProps) {
  const prefersReduced = useReducedMotion();

  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);

  const [name, setName] = useState(initialName === 'Atleta Kinet' ? '' : initialName);
  const [source, setSource] = useState('x_twitter');
  const [goal, setGoal] = useState<FitnessGoal>(initialGoal);
  const [level, setLevel] = useState<ExperienceLevel>(initialLevel);
  const [daysPerWeek, setDaysPerWeek] = useState<2 | 3 | 4 | 5>(initialDays);
  const [equipment, setEquipment] = useState<EquipmentMode>(initialEquipment);
  const [startView, setStartView] = useState<StartViewPreference>('session');
  const [unit, setUnit] = useState<WeightUnit>(initialUnit);
  const [restSeconds, setRestSeconds] = useState<number>(initialRest);

  const goToStep = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
  };

  const handleSelectGoal = (g: FitnessGoal) => {
    setGoal(g);
    if (g === 'strength') setRestSeconds(150);
    else if (g === 'endurance') setRestSeconds(60);
    else setRestSeconds(90);
  };

  const finish = () => {
    onComplete({
      name: name.trim() || 'Atleta Kinet',
      source,
      goal,
      level,
      daysPerWeek,
      equipment,
      unit,
      restSeconds,
      startView,
    });
  };

  const slideVariants = {
    enter: (dir: number) =>
      prefersReduced ? { opacity: 0 } : { opacity: 0, x: dir * 28, filter: 'blur(3px)' },
    center: { opacity: 1, x: 0, filter: 'blur(0px)' },
    exit: (dir: number) =>
      prefersReduced ? { opacity: 0 } : { opacity: 0, x: dir * -28, filter: 'blur(3px)' },
  };

  const displayName = name.trim() || 'Atleta';

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Bienvenida y configuración inicial de Kinet"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-50 bg-white/95 backdrop-blur-md flex flex-col items-center justify-center px-5 py-6 overflow-y-auto"
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 14, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className="w-full max-w-[470px] space-y-6 my-auto"
      >
        {/* Top bar: Logo + Step pills + Skip */}
        <div className="flex items-center justify-between">
          <KinetLogo size={28} showWordmark accentColor={accentHex} />
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] text-[#71717A] tabular-nums">
              Paso {step + 1} / {TOTAL_STEPS}
            </span>
            <button
              type="button"
              onClick={onSkip}
              className="inline-flex items-center gap-1 text-xs text-[#71717A] hover:text-[#18181B] transition-colors cursor-pointer"
            >
              <span>Omitir</span>
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Continuous animated progress bar */}
        <div className="h-[3px] w-full bg-[#F1F3F5] rounded-full overflow-hidden">
          <motion.div
            animate={{ scaleX: (step + 1) / TOTAL_STEPS }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            style={{ transformOrigin: 'left center', backgroundColor: accentHex }}
            className="h-full w-full"
          />
        </div>

        {/* Animated Step Body */}
        <div className="min-h-[340px]">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            {step === 0 && (
              <motion.div
                key="step-0"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <div className="space-y-1.5">
                  <h1 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[#18181B]">
                    Bienvenido a Kinet
                  </h1>
                  <p className="text-sm text-[#71717A]">
                    Responde rápido para adaptar tu inicio, rutina y herramientas desde el primer día.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="onb-name" className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
                    ¿Cómo te llamas? (opcional)
                  </label>
                  <input
                    id="onb-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Mauricio, Alex..."
                    className="w-full min-h-[44px] px-3.5 rounded-[14px] border border-[#EAECEF] bg-[#FAFAFB] text-sm text-[#18181B] placeholder:text-[#A1A1AA] focus:bg-white focus:border-[#18181B] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
                    ¿Cómo nos conociste?
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {DISCOVERY_SOURCES.map((opt, idx) => {
                      const selected = source === opt.id;
                      return (
                        <motion.button
                          key={opt.id}
                          type="button"
                          initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.035, duration: 0.18 }}
                          onClick={() => setSource(opt.id)}
                          className={`p-3.5 rounded-[15px] border text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${
                            selected
                              ? 'bg-white border-[#18181B] shadow-[0_4px_14px_rgba(15,23,42,0.06)]'
                              : 'bg-[#FAFAFB] border-[#EAECEF] hover:bg-white hover:border-[#D4D4D8]'
                          }`}
                        >
                          <div className="min-w-0">
                            <span className="block text-[13px] font-medium text-[#18181B] truncate">
                              {opt.label}
                            </span>
                            <span className="block text-[11px] text-[#71717A] truncate">{opt.sub}</span>
                          </div>
                          <span
                            style={
                              selected
                                ? { backgroundColor: accentHex, borderColor: accentHex }
                                : undefined
                            }
                            className={`w-4.5 h-4.5 w-[18px] h-[18px] rounded-full border flex items-center justify-center shrink-0 ${
                              selected ? 'text-white' : 'border-[#D4D4D8] text-transparent'
                            }`}
                          >
                            <Check size={10} strokeWidth={2.6} />
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step-1"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <div className="space-y-1.5">
                  <h1 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[#18181B]">
                    ¿Cuál es tu objetivo principal?
                  </h1>
                  <p className="text-sm text-[#71717A]">
                    Ajustaremos tus repeticiones, descansos y accesos rápidos arriba de tu tabla.
                  </p>
                </div>

                <div className="space-y-2">
                  {GOAL_OPTIONS.map((opt, idx) => {
                    const selected = goal === opt.id;
                    return (
                      <motion.button
                        key={opt.id}
                        type="button"
                        initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.035, duration: 0.18 }}
                        onClick={() => handleSelectGoal(opt.id)}
                        className={`w-full p-3.5 rounded-[16px] border text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${
                          selected
                            ? 'bg-white border-[#18181B] shadow-[0_4px_16px_rgba(15,23,42,0.06)]'
                            : 'bg-[#FAFAFB] border-[#EAECEF] hover:bg-white hover:border-[#D4D4D8]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[14px] font-medium text-[#18181B]">
                              {opt.label}
                            </span>
                            <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#F4F4F5] text-[#52525B]">
                              {opt.tag}
                            </span>
                          </div>
                          <span className="block text-xs text-[#71717A] mt-0.5">{opt.desc}</span>
                        </div>
                        <span
                          style={
                            selected
                              ? { backgroundColor: accentHex, borderColor: accentHex }
                              : undefined
                          }
                          className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                            selected ? 'text-white' : 'border-[#D4D4D8] text-transparent'
                          }`}
                        >
                          <Check size={11} strokeWidth={2.5} />
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step-2"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <div className="space-y-1.5">
                  <h1 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[#18181B]">
                    Nivel y frecuencia semanal
                  </h1>
                  <p className="text-sm text-[#71717A]">
                    Generaremos los días exactos de tu rutina según tu ritmo.
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
                    Experiencia entrenando
                  </span>
                  {LEVEL_OPTIONS.map((opt) => {
                    const selected = level === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setLevel(opt.id)}
                        className={`w-full p-3.5 rounded-[15px] border text-left flex items-center justify-between transition-all cursor-pointer ${
                          selected
                            ? 'bg-white border-[#18181B] shadow-[0_4px_14px_rgba(15,23,42,0.06)]'
                            : 'bg-[#FAFAFB] border-[#EAECEF] hover:bg-white hover:border-[#D4D4D8]'
                        }`}
                      >
                        <div>
                          <span className="block text-[13.5px] font-medium text-[#18181B]">
                            {opt.label}
                          </span>
                          <span className="block text-xs text-[#71717A]">{opt.desc}</span>
                        </div>
                        <span
                          style={
                            selected
                              ? { backgroundColor: accentHex, borderColor: accentHex }
                              : undefined
                          }
                          className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                            selected ? 'text-white' : 'border-[#D4D4D8] text-transparent'
                          }`}
                        >
                          <Check size={11} strokeWidth={2.5} />
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
                      Días por semana
                    </span>
                    <span className="font-mono text-xs text-[#18181B] font-medium">
                      {daysPerWeek} días
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {([2, 3, 4, 5] as const).map((d) => {
                      const active = daysPerWeek === d;
                      return (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setDaysPerWeek(d)}
                          style={
                            active
                              ? { backgroundColor: accentHex, borderColor: accentHex, color: '#FFFFFF' }
                              : undefined
                          }
                          className={`py-2.5 rounded-xl border font-mono text-xs font-medium transition-all cursor-pointer ${
                            active
                              ? ''
                              : 'bg-[#FAFAFB] border-[#EAECEF] text-[#52525B] hover:bg-white hover:border-[#D4D4D8]'
                          }`}
                        >
                          {d} d/sem
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step-3"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <div className="space-y-1.5">
                  <h1 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[#18181B]">
                    Equipo y pantalla de inicio
                  </h1>
                  <p className="text-sm text-[#71717A]">
                    Elegimos los ejercicios adecuados y abrimos la vista que más te sirva hoy.
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
                    ¿Con qué entrenas?
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {EQUIPMENT_OPTIONS.map((opt) => {
                      const selected = equipment === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setEquipment(opt.id)}
                          className={`p-3 rounded-[14px] border text-left transition-all cursor-pointer ${
                            selected
                              ? 'bg-white border-[#18181B] shadow-[0_3px_12px_rgba(15,23,42,0.06)]'
                              : 'bg-[#FAFAFB] border-[#EAECEF] hover:bg-white'
                          }`}
                        >
                          <span className="block text-[13px] font-medium text-[#18181B]">
                            {opt.label}
                          </span>
                          <span className="block text-[11px] text-[#71717A] mt-0.5 leading-snug">
                            {opt.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
                    ¿Dónde quieres iniciar hoy?
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {START_VIEW_OPTIONS.map(({ id, label, desc, Icon }) => {
                      const selected = startView === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setStartView(id)}
                          className={`p-3 rounded-[14px] border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                            selected
                              ? 'bg-white border-[#18181B] shadow-[0_3px_12px_rgba(15,23,42,0.06)]'
                              : 'bg-[#FAFAFB] border-[#EAECEF] hover:bg-white'
                          }`}
                        >
                          <span
                            style={{ color: selected ? accentHex : '#71717A' }}
                            className="mt-0.5 shrink-0"
                          >
                            <Icon size={18} />
                          </span>
                          <div className="min-w-0">
                            <span className="block text-[12.5px] font-medium text-[#18181B] truncate">
                              {label}
                            </span>
                            <span className="block text-[10.5px] text-[#71717A] leading-tight mt-0.5">
                              {desc}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step-4"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <div className="space-y-1.5">
                  <h1 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[#18181B]">
                    Último toque, {displayName}
                  </h1>
                  <p className="text-sm text-[#71717A]">
                    Confirma tus unidades y descanso; podrás cambiar todo después.
                  </p>
                </div>

                <div className="p-4 rounded-[18px] border border-[#EAECEF] bg-[#FAFAFB] space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[#18181B]">Unidad de peso</span>
                    <div className="inline-flex p-1 rounded-full bg-white border border-[#EAECEF]">
                      {(['kg', 'lb'] as WeightUnit[]).map((u) => (
                        <button
                          key={u}
                          type="button"
                          onClick={() => setUnit(u)}
                          className={`px-3.5 py-1 rounded-full text-xs font-mono uppercase transition-colors cursor-pointer ${
                            unit === u ? 'bg-[#18181B] text-white' : 'text-[#71717A]'
                          }`}
                        >
                          {u}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="h-px bg-[#EAECEF]" />

                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-[#18181B]">Descanso sugerido</span>
                      <span className="font-mono text-xs text-[#52525B]">{restSeconds}s</span>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {[60, 90, 120, 150].map((sec) => (
                        <button
                          key={sec}
                          type="button"
                          onClick={() => setRestSeconds(sec)}
                          style={
                            restSeconds === sec
                              ? { backgroundColor: accentHex, borderColor: accentHex, color: '#FFFFFF' }
                              : undefined
                          }
                          className={`py-2 rounded-xl border text-xs font-mono transition-colors cursor-pointer ${
                            restSeconds === sec
                              ? ''
                              : 'bg-white border-[#EAECEF] text-[#52525B] hover:border-[#D4D4D8]'
                          }`}
                        >
                          {sec % 60 === 0 ? `${sec / 60} min` : `${sec}s`}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Live Adaptive Summary Preview */}
                <div className="p-3.5 rounded-[16px] border border-[#EAECEF] bg-white flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
                      Tu inicio dinámico
                    </span>
                    <span className="block text-[13px] font-medium text-[#18181B] truncate mt-0.5">
                      {GOAL_SHORT[goal]} · {daysPerWeek} días · {EQUIP_SHORT[equipment]} · {unit.toUpperCase()}
                    </span>
                  </div>
                  <span
                    style={{ backgroundColor: `${accentHex}18`, color: accentHex }}
                    className="px-2.5 py-1 rounded-full font-mono text-[10.5px] font-medium shrink-0"
                  >
                    Listo
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Navigation */}
        <div className="flex items-center justify-between pt-2">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => goToStep(step - 1)}
              className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-full text-xs font-medium text-[#71717A] hover:text-[#18181B] transition-colors cursor-pointer"
            >
              <ArrowLeft size={14} />
              <span>Atrás</span>
            </button>
          ) : (
            <span />
          )}

          {step < TOTAL_STEPS - 1 ? (
            <button
              type="button"
              onClick={() => goToStep(step + 1)}
              style={{ backgroundColor: accentHex }}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full text-white text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Continuar</span>
              <ArrowRight size={15} />
            </button>
          ) : (
            <button
              type="button"
              onClick={finish}
              style={{ backgroundColor: accentHex }}
              className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full text-white text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Crear mi inicio</span>
              <ArrowRight size={15} />
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
