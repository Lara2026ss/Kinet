import React from 'react';
import { cn } from '@/lib/utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'cyan' | 'emerald' | 'amber' | 'purple' | 'neutral' | 'danger' | 'success' | 'warning' | 'info';
  size?: 'sm' | 'md';
  dot?: boolean;
}

export function Badge({
  className,
  variant = 'neutral',
  size = 'md',
  dot = false,
  children,
  ...props
}: BadgeProps) {
  const baseStyles = 'inline-flex items-center font-mono rounded-md font-medium select-none tracking-tight';

  const normalizedVariant =
    variant === 'success'
      ? 'emerald'
      : variant === 'warning'
      ? 'amber'
      : variant === 'info'
      ? 'cyan'
      : variant;

  const variants = {
    cyan: 'bg-accent/10 text-accent border border-accent/25',
    emerald: 'bg-emerald-950/40 text-emerald-400 border border-emerald-800/30',
    amber: 'bg-amber-950/40 text-amber-300 border border-amber-800/30',
    purple: 'bg-purple-950/30 text-purple-300 border border-purple-800/30',
    neutral: 'bg-surface-elevated text-text-secondary border border-border',
    danger: 'bg-red-950/40 text-red-400 border border-red-800/30',
  };

  const dots = {
    cyan: 'bg-accent',
    emerald: 'bg-emerald-400',
    amber: 'bg-amber-400',
    purple: 'bg-purple-400',
    neutral: 'bg-text-secondary',
    danger: 'bg-red-400',
  };

  const sizes = {
    sm: 'text-[10px] px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-0.5 gap-1.5',
  };

  return (
    <span
      className={cn(baseStyles, variants[normalizedVariant], sizes[size], className)}
      {...props}
    >
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', dots[normalizedVariant])} />}
      <span>{children}</span>
    </span>
  );
}
