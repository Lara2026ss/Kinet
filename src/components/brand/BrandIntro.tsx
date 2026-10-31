'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

interface BrandIntroProps {
  onComplete?: () => void;
}

/**
 * Signature Brand Intro for NEXORA v3.1.
 * Orchestrates geometric assembly of the N×A monolith, keystone lock, wordmark reveal,
 * and a cinematic dissolution into the homepage hero.
 *
 * Performance & UX guarantees:
 * - Session-guarded (plays once per browser session via sessionStorage).
 * - Instant bypass on prefers-reduced-motion.
 * - Non-blocking: user can click or press Escape / Space to skip immediately.
 * - Total duration: ~1.85s.
 * - Zero hydration discrepancies (SSR-safe mount detection).
 */
export function BrandIntro({ onComplete }: BrandIntroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [shouldRender, setShouldRender] = useState(false);
  const [phase, setPhase] = useState<'build' | 'lock' | 'dissolve' | 'done'>('build');

  useEffect(() => {
    // Check if intro has already run in this session or if reduced motion is requested
    const alreadyPlayed = sessionStorage.getItem('nexora_intro_v31');
    if (alreadyPlayed || prefersReducedMotion) {
      setPhase('done');
      onComplete?.();
      return;
    }

    setShouldRender(true);

    // Timeline sequencing
    const tLock = setTimeout(() => setPhase('lock'), 600);
    const tDissolve = setTimeout(() => setPhase('dissolve'), 1300);
    const tDone = setTimeout(() => {
      setPhase('done');
      sessionStorage.setItem('nexora_intro_v31', 'true');
      onComplete?.();
    }, 1850);

    const handleSkip = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        clearTimeout(tLock);
        clearTimeout(tDissolve);
        clearTimeout(tDone);
        setPhase('done');
        sessionStorage.setItem('nexora_intro_v31', 'true');
        onComplete?.();
      }
    };

    window.addEventListener('keydown', handleSkip);

    return () => {
      clearTimeout(tLock);
      clearTimeout(tDissolve);
      clearTimeout(tDone);
      window.removeEventListener('keydown', handleSkip);
    };
  }, [prefersReducedMotion, onComplete]);

  const handleManualSkip = () => {
    setPhase('done');
    sessionStorage.setItem('nexora_intro_v31', 'true');
    onComplete?.();
  };

  if (!shouldRender || phase === 'done') {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        key="brand-intro-overlay"
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === 'dissolve' ? 0 : 1, scale: phase === 'dissolve' ? 1.03 : 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        onClick={handleManualSkip}
        className="fixed inset-0 z-50 bg-[#050608] flex flex-col items-center justify-center select-none cursor-pointer overflow-hidden"
        style={{ willChange: 'opacity, transform' }}
      >
          {/* Subtle Precision Grid Backdrop */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(244, 242, 237, 0.08) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(244, 242, 237, 0.08) 1px, transparent 1px)
              `,
              backgroundSize: '48px 48px',
            }}
          />

          {/* Central Monolith & Keystone Assembly Stage */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 mb-6">
              <svg
                viewBox="0 0 64 64"
                className="w-full h-full overflow-visible"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Left Ascending Monolith Column */}
                <motion.path
                  d="M 8 54 L 8 16 L 16 8 L 44 8 L 38 18 L 18 18 L 18 48 L 8 54 Z"
                  fill="#F4F2ED"
                  initial={{ opacity: 0, y: -24, x: -16 }}
                  animate={{
                    opacity: 1,
                    y: phase === 'lock' ? -1 : 0,
                    x: phase === 'lock' ? -0.8 : 0,
                  }}
                  transition={{ type: 'spring', stiffness: 380, damping: 28, mass: 0.8 }}
                />

                {/* Right Descending Monolith Column (Counter-phase) */}
                <motion.path
                  d="M 56 10 L 56 48 L 48 56 L 20 56 L 26 46 L 46 46 L 46 16 L 56 10 Z"
                  fill="#F4F2ED"
                  initial={{ opacity: 0, y: 24, x: 16 }}
                  animate={{
                    opacity: 1,
                    y: phase === 'lock' ? 1 : 0,
                    x: phase === 'lock' ? 0.8 : 0,
                  }}
                  transition={{ type: 'spring', stiffness: 380, damping: 28, mass: 0.8 }}
                />

                {/* Central Keystone Prism with Copper Specular Tension */}
                <motion.polygon
                  points="25,23 37,20 40,41 28,44"
                  fill="#C86D51"
                  initial={{ opacity: 0, scale: 0.4, rotate: -25 }}
                  animate={{
                    opacity: phase !== 'build' ? 1 : 0,
                    scale: phase !== 'build' ? 1 : 0.4,
                    rotate: phase === 'lock' ? -4 : 0,
                  }}
                  transition={{ type: 'spring', stiffness: 440, damping: 30, mass: 0.6 }}
                />
              </svg>

              {/* Sub-surface Specular Radial Glow during Lock phase */}
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{
                  opacity: phase === 'lock' ? 0.35 : 0,
                  scale: phase === 'lock' ? 1.25 : 0.6,
                }}
                transition={{ duration: 0.45 }}
                className="absolute inset-0 rounded-full bg-[#C86D51] blur-2xl -z-10 pointer-events-none"
              />
            </div>

            {/* Wordmark Reveal with Monumental Tracking */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{
                opacity: phase !== 'build' ? 1 : 0,
                y: phase !== 'build' ? 0 : 12,
              }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-[0.28em] text-[#F4F2ED] uppercase">
                NEXORA
              </h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: phase === 'lock' || phase === 'dissolve' ? 0.8 : 0 }}
                transition={{ duration: 0.35 }}
                className="font-mono text-[10px] sm:text-xs text-[#9BA2B0] tracking-[0.32em] uppercase mt-1"
              >
                Your Digital Ecosystem // by Alvryx
              </motion.p>
            </motion.div>
          </div>

          {/* Micro Telemetry Footer Indicator */}
          <div className="absolute bottom-8 flex items-center gap-3 font-mono text-[10px] text-[#666E7E] tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>INITIALIZING SOVEREIGN KERNEL</span>
            <span className="text-[#3B404C]">•</span>
            <span className="text-[#9BA2B0]">ESC PARA SALTAR</span>
          </div>
        </motion.div>
    </AnimatePresence>
  );
}
