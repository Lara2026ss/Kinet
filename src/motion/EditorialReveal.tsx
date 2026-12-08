'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { DURATION, EASE_EDITORIAL } from './tokens';

interface ClipRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Editorial mask reveal using compositor-friendly clip-path (inset) + subtle settle.
 * Starts from an already-visible state (never clips height to 0 / opacity 0) so
 * IntersectionObserver, SSR, and crawlers always see every heading cleanly.
 * Automatically bypasses motion when prefers-reduced-motion is enabled.
 */
export function ClipReveal({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: ClipRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initial = { clipPath: 'inset(0% 0% 16% 0%)', y: 10 };
  const target = { clipPath: 'inset(0% 0% 0% 0%)', y: 0 };

  return (
    <motion.div
      className={className}
      initial={initial}
      animate={immediate ? target : undefined}
      whileInView={immediate ? undefined : target}
      viewport={immediate ? undefined : { once: true, amount: 'some' }}
      transition={{
        duration: DURATION.editorial,
        delay,
        ease: EASE_EDITORIAL,
      }}
    >
      {children}
    </motion.div>
  );
}

interface HairlineDrawProps {
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Architectural 1px hairline that draws cleanly left-to-right via scaleX.
 */
export function HairlineDraw({
  className = 'h-px w-full bg-white/15',
  delay = 0,
  immediate = false,
}: HairlineDrawProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div aria-hidden="true" className={className} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      className={className}
      style={{ transformOrigin: 'left center' }}
      initial={{ scaleX: 0.15 }}
      animate={immediate ? { scaleX: 1 } : undefined}
      whileInView={immediate ? undefined : { scaleX: 1 }}
      viewport={immediate ? undefined : { once: true, amount: 'some' }}
      transition={{
        duration: DURATION.hairline,
        delay,
        ease: EASE_EDITORIAL,
      }}
    />
  );
}
