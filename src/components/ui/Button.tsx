'use client';

import React, { forwardRef, useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils/cn';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent' | 'dark' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  magnetic?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'secondary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      disabled,
      magnetic = true,
      children,
      onPointerMove,
      onPointerLeave,
      ...props
    },
    forwardedRef
  ) => {
    const localRef = useRef<HTMLButtonElement | null>(null);
    const prefersReducedMotion = useReducedMotion();

    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: 360, damping: 28, mass: 0.6 });
    const springY = useSpring(y, { stiffness: 360, damping: 28, mass: 0.6 });

    const setRefs = (node: HTMLButtonElement | null) => {
      localRef.current = node;
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        (forwardedRef as React.MutableRefObject<HTMLButtonElement | null>).current = node;
      }
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
      onPointerMove?.(e);
      if (
        !magnetic ||
        disabled ||
        isLoading ||
        prefersReducedMotion ||
        e.pointerType === 'touch' ||
        !localRef.current
      ) {
        return;
      }
      const rect = localRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const dist = Math.hypot(dx, dy);
      const radius = 96;

      if (dist < radius) {
        const pull = 1 - dist / radius;
        x.set(Math.max(-7, Math.min(7, dx * 0.24 * pull)));
        y.set(Math.max(-5, Math.min(5, dy * 0.24 * pull)));
      } else {
        x.set(0);
        y.set(0);
      }
    };

    const handlePointerLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
      onPointerLeave?.(e);
      x.set(0);
      y.set(0);
    };

    const baseStyles =
      'relative inline-flex items-center justify-center font-medium transition-all duration-150 select-none focus:outline-none focus-visible:ring-1 focus-visible:ring-accent active:scale-[0.985] disabled:opacity-40 disabled:pointer-events-none cursor-pointer text-center';

    const variants = {
      primary:
        'bg-[#F4F1EA] text-[#050608] hover:bg-white border border-white/80 font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.25)]',
      dark:
        'bg-[#090B0F] text-[#F4F1EA] hover:bg-[#141923] border border-[#090B0F] font-semibold shadow-[0_4px_14px_rgba(9,11,15,0.18)]',
      secondary:
        'bg-surface-elevated text-text-primary border border-border hover:bg-surface-secondary hover:border-border-bright shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]',
      outline:
        'bg-transparent text-text-primary border border-border hover:bg-surface-elevated/60 hover:border-border-bright',
      ghost:
        'bg-transparent text-text-secondary hover:text-text-primary hover:bg-surface-elevated',
      accent:
        'bg-accent text-[#050608] hover:bg-accent-hover border border-accent font-semibold shadow-[0_1px_0_rgba(255,255,255,0.22)_inset]',
      danger:
        'bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20',
    };

    const sizes = {
      sm: 'text-xs px-3 py-1.5 gap-1.5 rounded-md min-h-[32px]',
      md: 'text-xs px-4 py-2.5 gap-2 rounded-md font-medium min-h-[38px]',
      lg: 'text-sm px-6 py-3 gap-2.5 rounded-md font-medium min-h-[44px]',
      icon: 'p-2.5 rounded-md text-xs min-h-[38px] min-w-[38px]',
    };

    return (
      <button
        ref={setRefs}
        data-cursor={disabled ? 'disabled' : 'interactive'}
        disabled={disabled || isLoading}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        <motion.span
          style={{ x: springX, y: springY }}
          className="inline-flex items-center justify-center gap-2 pointer-events-none"
        >
          {isLoading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
          ) : (
            leftIcon && <span className="shrink-0">{leftIcon}</span>
          )}
          <span>{children}</span>
          {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
        </motion.span>
      </button>
    );
  }
);

Button.displayName = 'Button';
