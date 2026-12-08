'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Flag } from 'lucide-react';

interface FinishSessionBarProps {
  completedSets: number;
  totalSets: number;
  volume: number;
  onFinish: () => void;
}

type PillPhase = 'idle' | 'saving' | 'done';

/**
 * Floating Finish-Session Pill inspired by @uixamjad:
 * Outer pure-white capsule remains rock-steady while the action button morphs:
 * Label -> Soft Blur Out -> Inline Progress Fill -> Compact Solid Accent Check Circle -> Clean Reset.
 */
export function FinishSessionBar({
  completedSets,
  totalSets,
  volume,
  onFinish,
}: FinishSessionBarProps) {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<PillPhase>('idle');

  const handleClick = () => {
    if (phase !== 'idle') return;
    if (prefersReduced) {
      setPhase('done');
      window.setTimeout(() => {
        onFinish();
        setPhase('idle');
      }, 650);
      return;
    }

    setPhase('saving');
    window.setTimeout(() => {
      setPhase('done');
    }, 680);
    window.setTimeout(() => {
      onFinish();
      setPhase('idle');
    }, 1550);
  };

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="w-full p-2 pl-2.5 rounded-full bg-white border border-[#EAECEF] shadow-[0_8px_30px_rgba(15,23,42,0.06),0_1px_3px_rgba(15,23,42,0.03)] flex items-center justify-between gap-3"
    >
      <div className="flex items-center gap-3 min-w-0">
        <span className="w-9 h-9 rounded-full bg-[#F4F4F5] text-[#18181B] flex items-center justify-center shrink-0">
          <Flag size={15} strokeWidth={2} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-[13px] font-medium text-[#18181B] truncate leading-tight">
            {phase === 'done'
              ? 'Sesión guardada'
              : `${completedSets}/${totalSets} series listas`}
          </p>
          <p className="text-[11px] font-mono text-[#71717A] leading-tight mt-0.5">
            {volume.toLocaleString('es-ES')} kg acumulados
          </p>
        </div>
      </div>

      <motion.button
        type="button"
        onClick={handleClick}
        disabled={phase !== 'idle'}
        aria-label="Guardar y terminar sesión"
        animate={{
          width: phase === 'done' ? 40 : 140,
          backgroundColor:
            phase === 'done' ? 'var(--kinet-accent, #FF4D1C)' : '#F3F4F6',
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
        className="relative h-[40px] rounded-full flex items-center justify-center overflow-hidden shrink-0 cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
      >
        <AnimatePresence mode="wait" initial={false}>
          {phase === 'idle' && (
            <motion.span
              key="label"
              initial={{ opacity: 0, filter: 'blur(4px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(4px)' }}
              transition={{ duration: 0.16 }}
              className="text-[13px] font-medium text-[#18181B] whitespace-nowrap px-4"
            >
              Guardar sesión
            </motion.span>
          )}

          {phase === 'saving' && (
            <motion.span
              key="progress"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              className="w-[88px] h-[8px] rounded-full border border-[#18181B]/25 bg-white p-[1.5px] overflow-hidden flex items-center"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transformOrigin: 'left center',
                  backgroundColor: 'var(--kinet-accent, #FF4D1C)',
                }}
                className="w-full h-full rounded-full block"
              />
            </motion.span>
          )}

          {phase === 'done' && (
            <motion.span
              key="check"
              initial={{ opacity: 0, scale: 0.55 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 26 }}
              className="text-white flex items-center justify-center"
            >
              <Check size={18} strokeWidth={2.6} aria-hidden="true" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.div>
  );
}
