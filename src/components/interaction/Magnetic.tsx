'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

interface MagneticProps {
  children: React.ReactNode;
  radius?: number;
  strength?: number;
  className?: string;
  disabled?: boolean;
}

/**
 * Genuine magnetic wrapper using MotionValues (zero React re-renders during pointer move).
 * Preserves the outer hit-testing box while displacing the inner surface with a critically damped spring.
 */
export function Magnetic({
  children,
  radius = 84,
  strength = 0.28,
  className = '',
  disabled = false,
}: MagneticProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.7 });
  const springY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.7 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || prefersReducedMotion || e.pointerType === 'touch' || !containerRef.current) {
      return;
    }
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;
    const distance = Math.hypot(dx, dy);

    if (distance < radius) {
      const pull = 1 - distance / radius;
      // Clamp maximum displacement to 10px to guarantee hit area stability
      const targetX = Math.max(-10, Math.min(10, dx * strength * pull));
      const targetY = Math.max(-10, Math.min(10, dy * strength * pull));
      x.set(targetX);
      y.set(targetY);
    } else {
      x.set(0);
      y.set(0);
    }
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`inline-flex ${className}`}
    >
      <motion.div style={{ x: springX, y: springY }} className="inline-flex w-full">
        {children}
      </motion.div>
    </div>
  );
}
