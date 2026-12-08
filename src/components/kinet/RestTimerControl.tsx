'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { TimerDuotoneIcon } from './KinetIcons';

interface RestTimerControlProps {
  restPreset: number;
  restLeft: number;
  isPaused: boolean;
  autoStart: boolean;
  accentHex: string;
  onStart: (seconds?: number) => void;
  onTogglePause: () => void;
  onReset: () => void;
  onAddSeconds: (delta: number) => void;
  onSetPreset: (seconds: number) => void;
  onToggleAutoStart: () => void;
}

const PRESETS = [45, 60, 90, 120, 180];

function formatTime(total: number): string {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

/**
 * Fully customizable Rest Timer Control with clean popover:
 * - Click main pill to start/pause or open customizer
 * - Supports custom minutes + seconds input, presets (45s..180s), +15s/-15s, pause/resume, and auto-start toggle.
 */
export function RestTimerControl({
  restPreset,
  restLeft,
  isPaused,
  autoStart,
  accentHex,
  onStart,
  onTogglePause,
  onReset,
  onAddSeconds,
  onSetPreset,
  onToggleAutoStart,
}: RestTimerControlProps) {
  const [open, setOpen] = useState(false);
  const [customMin, setCustomMin] = useState(String(Math.floor(restPreset / 60)));
  const [customSec, setCustomSec] = useState(String(restPreset % 60).padStart(2, '0'));
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCustomMin(String(Math.floor(restPreset / 60)));
    setCustomSec(String(restPreset % 60).padStart(2, '0'));
  }, [restPreset]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const running = restLeft > 0;
  const progress = running && restPreset > 0 ? Math.min(1, restLeft / Math.max(restPreset, restLeft)) : 0;

  const applyCustomTime = (e: React.FormEvent) => {
    e.preventDefault();
    const m = Math.min(Math.max(parseInt(customMin, 10) || 0, 0), 30);
    const s = Math.min(Math.max(parseInt(customSec, 10) || 0, 0), 59);
    const total = Math.max(10, m * 60 + s);
    onSetPreset(total);
    onStart(total);
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative flex items-center gap-1.5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={running ? `Temporizador en ${formatTime(restLeft)}` : `Configurar temporizador (${formatTime(restPreset)})`}
        style={
          running
            ? { backgroundColor: accentHex, borderColor: accentHex, color: '#FFFFFF' }
            : undefined
        }
        className={`relative overflow-hidden inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-full border text-xs font-mono transition-colors cursor-pointer ${
          running
            ? 'shadow-[0_4px_14px_rgba(15,23,42,0.12)]'
            : 'bg-[#FAFAFB] text-[#18181B] border-[#EAECEF] hover:bg-[#F3F4F6]'
        }`}
      >
        {running && (
          <span
            aria-hidden="true"
            style={{ transform: `scaleX(${progress})`, transformOrigin: 'left center' }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-white/55 transition-transform duration-700 linear"
          />
        )}
        <TimerDuotoneIcon size={17} />
        <span>{running ? formatTime(restLeft) : formatTime(restPreset)}</span>
      </button>

      {running && (
        <button
          type="button"
          onClick={() => onAddSeconds(15)}
          title="Sumar 15 segundos"
          className="inline-flex items-center justify-center min-h-[38px] px-2.5 rounded-full border border-[#EAECEF] bg-[#FAFAFB] text-[11px] font-mono text-[#52525B] hover:text-[#18181B] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
        >
          +15s
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-[calc(100%+8px)] z-50 w-[268px] p-4 rounded-[20px] border border-[#EAECEF] bg-white shadow-[0_18px_48px_rgba(15,23,42,0.10),0_2px_6px_rgba(15,23,42,0.04)] space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-semibold text-[#18181B]">
                Descanso
              </span>
              <div className="flex items-center gap-1">
                {running ? (
                  <>
                    <button
                      type="button"
                      onClick={onTogglePause}
                      aria-label={isPaused ? 'Reanudar descanso' : 'Pausar descanso'}
                      className="w-8 h-8 rounded-lg border border-[#EAECEF] bg-[#FAFAFB] text-[#18181B] hover:bg-[#F3F4F6] flex items-center justify-center cursor-pointer"
                    >
                      {isPaused ? <Play size={13} /> : <Pause size={13} />}
                    </button>
                    <button
                      type="button"
                      onClick={onReset}
                      aria-label="Reiniciar temporizador"
                      className="w-8 h-8 rounded-lg border border-[#EAECEF] bg-[#FAFAFB] text-[#71717A] hover:text-[#18181B] flex items-center justify-center cursor-pointer"
                    >
                      <RotateCcw size={13} />
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      onStart(restPreset);
                      setOpen(false);
                    }}
                    style={{ backgroundColor: accentHex }}
                    className="inline-flex items-center gap-1 h-8 px-3 rounded-lg text-white text-xs font-medium hover:opacity-90 cursor-pointer"
                  >
                    <Play size={12} />
                    <span>Iniciar</span>
                  </button>
                )}
              </div>
            </div>

            {/* Quick Presets */}
            <div className="grid grid-cols-5 gap-1.5">
              {PRESETS.map((sec) => {
                const selected = restPreset === sec;
                return (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => {
                      onSetPreset(sec);
                      if (running) onStart(sec);
                    }}
                    style={
                      selected
                        ? { backgroundColor: accentHex, borderColor: accentHex, color: '#FFFFFF' }
                        : undefined
                    }
                    className={`py-1.5 rounded-lg border text-[11px] font-mono transition-colors cursor-pointer ${
                      selected
                        ? ''
                        : 'bg-[#FAFAFB] border-[#EAECEF] text-[#52525B] hover:border-[#D4D4D8]'
                    }`}
                  >
                    {sec < 60 ? `${sec}s` : sec % 60 === 0 ? `${sec / 60}m` : `${sec}s`}
                  </button>
                );
              })}
            </div>

            {/* Custom exact min : sec input */}
            <form onSubmit={applyCustomTime} className="space-y-2 pt-2 border-t border-[#F1F3F5]">
              <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#71717A]">
                Tiempo personalizado
              </span>
              <div className="flex items-center gap-2">
                <div className="flex-1 flex items-center gap-1.5">
                  <input
                    type="text"
                    inputMode="numeric"
                    aria-label="Minutos de descanso"
                    value={customMin}
                    onChange={(e) => setCustomMin(e.target.value.replace(/[^0-9]/g, '').slice(0, 2))}
                    className="w-full min-h-[36px] px-2.5 rounded-xl border border-[#EAECEF] bg-[#FAFAFB] text-center font-mono text-sm text-[#18181B] focus:bg-white focus:border-[#18181B] focus:outline-none"
                  />
                  <span className="font-mono text-xs text-[#9CA3AF]">m</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    aria-label="Segundos de descanso"
                    value={customSec}
                    onChange={(e) => setCustomSec(e.target.value.replace(/[^0-9]/g, '').slice(0, 2))}
                    className="w-full min-h-[36px] px-2.5 rounded-xl border border-[#EAECEF] bg-[#FAFAFB] text-center font-mono text-sm text-[#18181B] focus:bg-white focus:border-[#18181B] focus:outline-none"
                  />
                  <span className="font-mono text-xs text-[#9CA3AF]">s</span>
                </div>
                <button
                  type="submit"
                  className="min-h-[36px] px-3 rounded-xl bg-[#18181B] text-white text-xs font-medium hover:opacity-90 cursor-pointer"
                >
                  Usar
                </button>
              </div>
            </form>

            {/* Auto-start toggle */}
            <button
              type="button"
              role="switch"
              aria-checked={autoStart}
              onClick={onToggleAutoStart}
              className="w-full pt-2 border-t border-[#F1F3F5] flex items-center justify-between text-xs text-[#52525B] hover:text-[#18181B] cursor-pointer"
            >
              <span>Iniciar solo al marcar serie</span>
              <span
                style={{ backgroundColor: autoStart ? accentHex : '#E4E4E7' }}
                className="w-7 h-4 rounded-full p-0.5 flex items-center transition-colors"
              >
                <span
                  className={`w-3 h-3 rounded-full bg-white shadow-sm transition-transform ${
                    autoStart ? 'translate-x-3' : 'translate-x-0'
                  }`}
                />
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
