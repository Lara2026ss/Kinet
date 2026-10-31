'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

export type CursorContextType =
  | 'default'
  | 'interactive'
  | 'text'
  | 'drag'
  | 'disabled'
  | 'busy'
  | 'navigation'
  | 'media';

export function DualCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [context, setContext] = useState<CursorContextType>('default');
  const [label, setLabel] = useState<string>('');
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Critically damped 2nd-order spring (zeta ~ 0.98)
  const ringX = useSpring(rawX, { stiffness: 320, damping: 35, mass: 1.0, restDelta: 0.001 });
  const ringY = useSpring(rawY, { stiffness: 320, damping: 35, mass: 1.0, restDelta: 0.001 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches || prefersReducedMotion) {
      setEnabled(false);
      return;
    }

    setEnabled(true);
    const controller = new AbortController();
    const { signal } = controller;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        setVisible(false);
        return;
      }
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const customEl = target.closest('[data-cursor]') as HTMLElement | null;
      const customLabel = customEl?.getAttribute('data-cursor-label') || '';

      if (target.closest('[disabled], [aria-disabled="true"], [data-cursor="disabled"]')) {
        setContext('disabled');
        setLabel('LOCKED');
      } else if (target.closest('[aria-busy="true"], [data-cursor="busy"]')) {
        setContext('busy');
        setLabel('WAIT');
      } else if (target.closest('input, textarea, select, [contenteditable="true"], [data-cursor="text"]')) {
        setContext('text');
        setLabel('');
      } else if (target.closest('[data-cursor="drag"], [data-cursor="grab"]')) {
        setContext('drag');
        setLabel(customLabel || 'DRAG');
      } else if (target.closest('[data-cursor="media"], [data-cursor="inspect"]')) {
        setContext('media');
        setLabel(customLabel || 'INSPECT');
      } else if (target.closest('nav a, [data-cursor="navigation"]')) {
        setContext('navigation');
        setLabel('');
      } else if (target.closest('a, button, [role="button"], [data-cursor="interactive"]')) {
        setContext('interactive');
        setLabel(customLabel);
      } else {
        setContext('default');
        setLabel('');
      }
    };

    const handleMouseLeaveWindow = () => setVisible(false);
    const handleMouseEnterWindow = () => setVisible(true);

    window.addEventListener('pointermove', handlePointerMove, { passive: true, signal });
    window.addEventListener('mouseover', handleMouseOver, { passive: true, signal });
    document.addEventListener('mouseleave', handleMouseLeaveWindow, { signal });
    document.addEventListener('mouseenter', handleMouseEnterWindow, { signal });

    return () => controller.abort();
  }, [rawX, rawY, visible, prefersReducedMotion]);

  if (!enabled) return null;

  // Dimensions & styling per context
  const ringStyles: Record<
    CursorContextType,
    { width: number; height: number; borderRadius: string; borderColor: string; bg: string; scaleDot: number }
  > = {
    default: {
      width: 28,
      height: 28,
      borderRadius: '9999px',
      borderColor: 'rgba(244, 243, 239, 0.28)',
      bg: 'rgba(200, 109, 81, 0)',
      scaleDot: 1,
    },
    interactive: {
      width: 44,
      height: 44,
      borderRadius: '9999px',
      borderColor: 'rgba(200, 109, 81, 0.75)',
      bg: 'rgba(200, 109, 81, 0.08)',
      scaleDot: 1.25,
    },
    navigation: {
      width: 36,
      height: 36,
      borderRadius: '6px',
      borderColor: 'rgba(200, 109, 81, 0.65)',
      bg: 'rgba(200, 109, 81, 0.06)',
      scaleDot: 0.85,
    },
    text: {
      width: 3,
      height: 22,
      borderRadius: '1px',
      borderColor: 'rgba(244, 243, 239, 0.8)',
      bg: 'rgba(244, 243, 239, 0.8)',
      scaleDot: 0,
    },
    drag: {
      width: 54,
      height: 54,
      borderRadius: '9999px',
      borderColor: 'rgba(200, 109, 81, 0.85)',
      bg: 'rgba(14, 16, 20, 0.72)',
      scaleDot: 0.7,
    },
    media: {
      width: 68,
      height: 68,
      borderRadius: '9999px',
      borderColor: 'rgba(244, 243, 239, 0.85)',
      bg: 'rgba(14, 16, 20, 0.82)',
      scaleDot: 0,
    },
    disabled: {
      width: 24,
      height: 24,
      borderRadius: '9999px',
      borderColor: 'rgba(239, 68, 68, 0.6)',
      bg: 'rgba(239, 68, 68, 0.08)',
      scaleDot: 0.5,
    },
    busy: {
      width: 34,
      height: 34,
      borderRadius: '9999px',
      borderColor: 'rgba(245, 158, 11, 0.75)',
      bg: 'rgba(245, 158, 11, 0.08)',
      scaleDot: 0.8,
    },
  };

  const activeStyle = ringStyles[context];

  return (
    <div
      data-testid="nexora-dual-cursor"
      data-context={context}
      className="nexora-custom-cursor pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
      aria-hidden="true"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 150ms ease' }}
    >
      {/* 1. Core Dot — Immediate Zero-Latency Position */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-accent pointer-events-none"
        style={{
          x: rawX,
          y: rawY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: activeStyle.scaleDot,
        }}
        transition={{ duration: 0.12 }}
      />

      {/* 2. Trailing Ring — Critically Damped Spring Physics */}
      <motion.div
        className="fixed top-0 left-0 flex items-center justify-center border pointer-events-none"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: activeStyle.width,
          height: activeStyle.height,
          borderRadius: activeStyle.borderRadius,
          borderColor: activeStyle.borderColor,
          backgroundColor: activeStyle.bg,
          rotate: context === 'navigation' ? 45 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 380,
          damping: 32,
          mass: 0.8,
        }}
      >
        {label && (context === 'media' || context === 'drag') && (
          <span className="font-mono text-[8px] font-semibold tracking-[0.14em] text-text-primary uppercase select-none">
            {label}
          </span>
        )}
        {context === 'disabled' && (
          <span className="w-3.5 h-[1.5px] bg-red-400/80 rotate-45 block" />
        )}
      </motion.div>
    </div>
  );
}
