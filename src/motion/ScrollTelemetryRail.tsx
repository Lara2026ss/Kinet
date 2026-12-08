'use client';

import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

/**
 * Scroll-linked architectural progress hairline docked flush to top edge.
 * Runs exclusively on transform: scaleX (compositor-only, CLS = 0).
 */
export function ScrollTelemetryRail() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-[#0070F3]"
    />
  );
}
