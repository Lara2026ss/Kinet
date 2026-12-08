'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, MapPin, Sparkles, TrendingUp } from 'lucide-react';
import { KinetLogo } from '@/components/kinet/KinetLogo';
import { MapPinDuotoneIcon, PlatesDuotoneIcon, WorkoutDuotoneIcon } from '@/components/kinet/KinetIcons';

type HeroSceneId = 'strength' | 'hypertrophy' | 'gyms';

interface HeroScene {
  id: HeroSceneId;
  label: string;
  tag: string;
  headline: string;
  metric: string;
  metricLabel: string;
  sub: string;
  accent: string;
  bars: number[];
}

const HERO_SCENES: HeroScene[] = [
  {
    id: 'strength',
    label: 'Fuerza',
    tag: 'Discos calibrados · 1RM',
    headline: 'Calcula cada disco al instante.',
    metric: '140 kg',
    metricLabel: 'Barra 20 kg · 25 + 20 + 10 + 5 / lado',
    sub: 'Barra simétrica interactiva, calentamiento progresivo y progresión en básicos.',
    accent: '#FF4D1C',
    bars: [38, 52, 64, 78, 86, 94, 100],
  },
  {
    id: 'hypertrophy',
    label: 'Hipertrofia',
    tag: 'Sesión viva · Progreso',
    headline: 'Cada serie medida sin ruido.',
    metric: '12,480 kg',
    metricLabel: 'Volumen semanal · RPE 4/5',
    sub: 'Planes dinámicos según tu nivel, descanso personalizable y mapa visual de hitos.',
    accent: '#2563EB',
    bars: [55, 68, 72, 66, 84, 90, 96],
  },
  {
    id: 'gyms',
    label: 'Gimnasios',
    tag: 'Google Maps · Ir en grupo',
    headline: 'Encuentra dónde entrenar hoy.',
    metric: '8 cerca',
    metricLabel: 'Check-in local · Invitación grupal',
    sub: 'Mapa integrado con ubicación real, favoritos locales y coordinación con amigos.',
    accent: '#059669',
    bars: [42, 60, 74, 62, 80, 88, 92],
  },
];

export default function KinetWelcomePage() {
  const prefersReduced = useReducedMotion();
  const [shutterOpen, setShutterOpen] = useState(false);
  const [sceneId, setSceneId] = useState<HeroSceneId>('strength');

  useEffect(() => {
    const id = window.setTimeout(() => setShutterOpen(true), prefersReduced ? 10 : 380);
    return () => window.clearTimeout(id);
  }, [prefersReduced]);

  const activeScene = HERO_SCENES.find((s) => s.id === sceneId) ?? HERO_SCENES[0];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#18181B] relative overflow-x-hidden flex flex-col">
        {/* Fast Horizontal Hairline Shutter Preloader (@koppkev) */}
        <AnimatePresence>
          {!shutterOpen && !prefersReduced && (
            <motion.div
              key="kinet-shutter"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-50 bg-[#18181B] flex items-center justify-center pointer-events-none"
            >
              <motion.div
                initial={{ scaleX: 0.08, scaleY: 1 }}
                animate={{ scaleX: 1, scaleY: 1 }}
                exit={{ scaleY: 85, opacity: 0 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-[2px] bg-[#FF4D1C]"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Minimal Floating Header */}
        <header className="w-full max-w-[1140px] mx-auto px-5 sm:px-8 h-[76px] flex items-center justify-between gap-4">
          <KinetLogo size={30} showWordmark accentColor="#FF4D1C" />

          <nav className="flex items-center gap-4 sm:gap-6 text-xs sm:text-[13px] font-medium text-[#52525B]">
            <Link href="/features" className="hidden md:inline hover:text-[#18181B] transition-colors">
              Funciones
            </Link>
            <Link href="/gyms" className="hidden md:inline hover:text-[#18181B] transition-colors">
              Gimnasios
            </Link>
            <Link href="/community" className="hidden md:inline hover:text-[#18181B] transition-colors">
              Comunidad
            </Link>
            <Link href="/download" className="hidden sm:inline hover:text-[#18181B] transition-colors">
              Celular y PC
            </Link>
            <Link
              href="/"
              className="kinet-tactile-btn inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-full bg-[#FF4D1C] text-white text-xs sm:text-[13px] font-medium"
            >
              <span>Entrar a la app</span>
              <ArrowRight size={14} />
            </Link>
          </nav>
        </header>

        {/* Main Hero Canvas */}
        <main className="flex-1 w-full max-w-[1120px] mx-auto px-5 sm:px-8 py-8 sm:py-14 flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy with Masked Upward Text Reveal (@koppkev) */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#EAECEF] bg-[#FAFAFB] text-[11px] font-mono text-[#52525B]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D1C]" />
                <span>KINETIC · ENTRENAMIENTO, PROGRESO Y COMUNIDAD</span>
              </div>

              <div className="space-y-1 overflow-hidden">
                <motion.h1
                  initial={prefersReduced ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-4xl sm:text-[54px] font-semibold tracking-[-0.04em] leading-[1.03] text-[#18181B]"
                >
                  Entrena con intención.
                </motion.h1>
                <motion.p
                  initial={prefersReduced ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.45, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="kinet-gradient-greeting font-display text-4xl sm:text-[54px] font-semibold tracking-[-0.04em] leading-[1.05]"
                >
                  Cada serie cuenta.
                </motion.p>
              </div>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.32 }}
                className="text-[15px] sm:text-base text-[#52525B] leading-relaxed max-w-[460px]"
              >
                Rutinas personalizadas, discos por lado interactivos, mapa de gimnasios cercanos, comunidad local y mapa visual de progreso — todo instantáneo y sin cuentas obligatorias.
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.38 }}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <Link
                  href="/"
                  className="kinet-tactile-btn inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full bg-[#FF4D1C] text-white text-sm font-medium"
                >
                  <span>Empezar a entrenar</span>
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="/api/auth/google"
                  className="inline-flex items-center gap-2 min-h-[48px] px-5 rounded-full border border-[#EAECEF] bg-white hover:bg-[#FAFAFB] text-sm font-medium text-[#18181B] transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62Z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z" />
                  </svg>
                  <span>Conectar con Google</span>
                </a>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#71717A] px-2">
                  <Check size={13} className="text-[#059669]" />
                  <span>Grupos reales · 0 lag</span>
                </span>
              </motion.div>
            </div>

            {/* Right Interactive Scene Stage + 3-Thumbnail Media Switcher (@koppkev) */}
            <div className="lg:col-span-6 space-y-3">
              <div className="p-6 sm:p-7 rounded-[26px] border border-[#EAECEF] bg-[#FAFAFB] shadow-[0_20px_60px_rgba(15,23,42,0.06)] space-y-6">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeScene.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{ backgroundColor: `${activeScene.accent}15`, color: activeScene.accent }}
                        className="px-3 py-1 rounded-full font-mono text-[10.5px] font-medium"
                      >
                        {activeScene.tag}
                      </span>
                      <Sparkles size={15} style={{ color: activeScene.accent }} />
                    </div>

                    <div>
                      <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[#18181B]">
                        {activeScene.headline}
                      </h2>
                      <p className="text-xs sm:text-[13px] text-[#71717A] mt-1 leading-relaxed">
                        {activeScene.sub}
                      </p>
                    </div>

                    {/* Interactive Live Preview Visual */}
                    <div className="p-4 rounded-[18px] bg-white border border-[#EAECEF] space-y-3">
                      <div className="flex items-end justify-between">
                        <div>
                          <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
                            Vista previa en vivo
                          </span>
                          <span
                            style={{ color: activeScene.accent }}
                            className="font-display text-3xl font-semibold tracking-[-0.03em] tabular-nums"
                          >
                            {activeScene.metric}
                          </span>
                        </div>
                        <span className="font-mono text-[10.5px] text-[#71717A] text-right">
                          {activeScene.metricLabel}
                        </span>
                      </div>

                      <div className="grid grid-cols-7 gap-2 items-end h-[76px] pt-2">
                        {activeScene.bars.map((h, i) => (
                          <motion.div
                            key={`${activeScene.id}-${i}`}
                            initial={prefersReduced ? false : { scaleY: 0.2, opacity: 0.4 }}
                            animate={{ scaleY: 1, opacity: 1 }}
                            transition={{
                              type: 'spring',
                              stiffness: 380,
                              damping: 26,
                              delay: i * 0.03,
                            }}
                            style={{
                              height: `${h}%`,
                              transformOrigin: 'bottom center',
                              backgroundColor: i === activeScene.bars.length - 1 ? activeScene.accent : `${activeScene.accent}2A`,
                            }}
                            className="rounded-lg"
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* 3-Thumbnail Media Switcher (@koppkev) */}
                <div className="grid grid-cols-3 gap-2">
                  {HERO_SCENES.map((scene) => {
                    const active = scene.id === activeScene.id;
                    return (
                      <button
                        key={scene.id}
                        type="button"
                        onClick={() => setSceneId(scene.id)}
                        onMouseEnter={() => setSceneId(scene.id)}
                        className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-2 ${
                          active
                            ? 'bg-white border-[#18181B] shadow-sm'
                            : 'bg-white/60 border-[#EAECEF] text-[#71717A] hover:bg-white'
                        }`}
                      >
                        <span style={{ color: active ? scene.accent : '#9CA3AF' }}>
                          {scene.id === 'strength' ? (
                            <PlatesDuotoneIcon size={17} />
                          ) : scene.id === 'hypertrophy' ? (
                            <WorkoutDuotoneIcon size={17} />
                          ) : (
                            <MapPinDuotoneIcon size={17} />
                          )}
                        </span>
                        <span className="text-xs font-medium text-[#18181B] truncate">
                          {scene.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* 3 Quiet Capability Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-12 pt-8 border-t border-[#F1F3F5]">
            <div className="p-4 rounded-[18px] bg-[#FAFAFB] border border-[#EAECEF] flex items-start gap-3">
              <span className="w-8 h-8 rounded-xl bg-white border border-[#EAECEF] flex items-center justify-center text-[#FF4D1C] shrink-0">
                <PlatesDuotoneIcon size={17} />
              </span>
              <div>
                <p className="text-xs font-semibold text-[#18181B]">Discos interactivos</p>
                <p className="text-[11.5px] text-[#71717A] mt-0.5">
                  Toca o carga discos calibrados por lado con barra simétrica y 1RM.
                </p>
              </div>
            </div>
            <div className="p-4 rounded-[18px] bg-[#FAFAFB] border border-[#EAECEF] flex items-start gap-3">
              <span className="w-8 h-8 rounded-xl bg-white border border-[#EAECEF] flex items-center justify-center text-[#2563EB] shrink-0">
                <TrendingUp size={16} />
              </span>
              <div>
                <p className="text-xs font-semibold text-[#18181B]">Mapa de progreso</p>
                <p className="text-[11.5px] text-[#71717A] mt-0.5">
                  Grafo interactivo de ejercicios, volumen semanal y hitos de sesión.
                </p>
              </div>
            </div>
            <div className="p-4 rounded-[18px] bg-[#FAFAFB] border border-[#EAECEF] flex items-start gap-3">
              <span className="w-8 h-8 rounded-xl bg-white border border-[#EAECEF] flex items-center justify-center text-[#059669] shrink-0">
                <MapPin size={16} />
              </span>
              <div>
                <p className="text-xs font-semibold text-[#18181B]">Gimnasios + Comunidad</p>
                <p className="text-[11.5px] text-[#71717A] mt-0.5">
                  Explora en Google Maps, haz check-in y organiza entrenos en grupo.
                </p>
              </div>
            </div>
          </div>
        </main>

        <footer className="w-full max-w-[1140px] mx-auto px-5 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-[#9CA3AF]">
          <div className="flex items-center gap-4">
            <span>Kinetic</span>
            <Link href="/features" className="hover:text-[#18181B]">Funciones</Link>
            <Link href="/gyms" className="hover:text-[#18181B]">Gimnasios</Link>
            <Link href="/community" className="hover:text-[#18181B]">Comunidad</Link>
            <Link href="/download" className="hover:text-[#18181B]">Celular y PC</Link>
          </div>
          <span>by ALVRYX</span>
        </footer>
      </div>
    </MotionConfig>
  );
}
