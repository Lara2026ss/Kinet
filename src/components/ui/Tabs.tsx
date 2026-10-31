'use client';

import React, { useRef, useId } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils/cn';

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
}

export interface TabsProps {
  tabs: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
  size?: 'sm' | 'md';
}

export function Tabs({ tabs, activeId, onChange, className, size = 'md' }: TabsProps) {
  const layoutGroupId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const nextIndex = (index + 1) % tabs.length;
      onChange(tabs[nextIndex].id);
      focusTab(nextIndex);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prevIndex = (index - 1 + tabs.length) % tabs.length;
      onChange(tabs[prevIndex].id);
      focusTab(prevIndex);
    }
  };

  const focusTab = (index: number) => {
    if (listRef.current) {
      const buttons = listRef.current.querySelectorAll<HTMLButtonElement>('[role="tab"]');
      if (buttons[index]) buttons[index].focus();
    }
  };

  const sizes = {
    sm: 'text-xs py-1.5 px-3 gap-1.5 min-h-[32px]',
    md: 'text-xs sm:text-sm py-2 px-4 gap-2 min-h-[38px]',
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-orientation="horizontal"
      className={cn(
        'inline-flex flex-wrap items-center p-1 bg-surface border border-border rounded-lg select-none shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]',
        className
      )}
    >
      {tabs.map((tab, idx) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={isActive}
            aria-controls={`tabpanel-${tab.id}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={cn(
              'relative inline-flex items-center justify-center font-medium rounded-md transition-colors duration-150 focus:outline-none focus-visible:ring-1 focus-visible:ring-accent z-10 cursor-pointer',
              sizes[size],
              isActive
                ? 'text-[#050608] font-semibold'
                : 'text-text-secondary hover:text-text-primary'
            )}
          >
            {isActive && (
              <motion.div
                layoutId={shouldReduceMotion ? undefined : `active-pill-${layoutGroupId}`}
                transition={{
                  type: 'spring',
                  stiffness: 460,
                  damping: 35,
                  mass: 0.75,
                }}
                className="absolute inset-0 bg-surface-ivory rounded-md shadow-sm -z-10"
              />
            )}
            {tab.icon && <span className="shrink-0">{tab.icon}</span>}
            <span>{tab.label}</span>
            {tab.badge !== undefined && (
              <span
                className={cn(
                  'ml-1.5 px-1.5 py-0.5 rounded text-[10px] font-mono leading-none',
                  isActive
                    ? 'bg-[#050608]/15 text-[#050608] font-bold'
                    : 'bg-background border border-border text-text-tertiary'
                )}
              >
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
