'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { AlvryxDivisionIcon, type DivisionIconName } from '@/components/brand/AlvryxDivisionIcons';

export interface SplitAccordionItem {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: DivisionIconName;
}

interface CardSplittingAccordionProps {
  items: SplitAccordionItem[];
  defaultOpenId?: string | null;
}

const SPRING_SPLIT = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 30,
  mass: 0.85,
};

/**
 * Clean Card-Splitting Accordion (@nitishkmrk):
 * - Pure #FAFAFB / #FFFFFF surface, crisp 1px #EAECEF border, whisper-soft shadow.
 * - Zero internal divider lines between collapsed rows.
 * - Smooth spring-animated marginTop + corner radius splitting (no FLIP border distortion).
 * - Expanded description left-aligned flush with the leading icon.
 */
export function CardSplittingAccordion({
  items,
  defaultOpenId = null,
}: CardSplittingAccordionProps) {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(defaultOpenId);

  const activeIndex = activeId ? items.findIndex((item) => item.id === activeId) : -1;
  const transition = prefersReduced ? { duration: 0.01 } : SPRING_SPLIT;

  return (
    <div className="w-full" role="region" aria-label="Ecosistema ALVRYX">
      {items.map((item, idx) => {
        const isOpen = idx === activeIndex;
        const isGroupStart = idx === 0 || isOpen || idx === activeIndex + 1;
        const isGroupEnd = idx === items.length - 1 || isOpen || idx === activeIndex - 1;
        const hasSplitAbove = idx > 0 && (isOpen || idx === activeIndex + 1);

        const topRadius = isGroupStart ? 18 : 0;
        const bottomRadius = isGroupEnd ? 18 : 0;

        return (
          <motion.div
            key={item.id}
            initial={false}
            animate={{
              marginTop: hasSplitAbove ? 12 : 0,
              borderTopLeftRadius: topRadius,
              borderTopRightRadius: topRadius,
              borderBottomLeftRadius: bottomRadius,
              borderBottomRightRadius: bottomRadius,
              backgroundColor: isOpen ? '#FFFFFF' : '#FAFAFB',
              borderColor: isOpen ? '#E2E6EC' : '#EAECEF',
              boxShadow: isOpen
                ? '0 6px 20px rgba(15, 23, 42, 0.05), 0 1px 3px rgba(15, 23, 42, 0.03)'
                : isGroupEnd
                ? '0 2px 8px rgba(15, 23, 42, 0.03)'
                : '0 0 0 rgba(0, 0, 0, 0)',
            }}
            transition={transition}
            style={{
              borderTopWidth: isGroupStart ? 1 : 0,
              borderBottomWidth: isGroupEnd ? 1 : 0,
              borderLeftWidth: 1,
              borderRightWidth: 1,
              borderStyle: 'solid',
            }}
            className="overflow-hidden"
          >
            <button
              type="button"
              id={`split-trigger-${item.id}`}
              aria-expanded={isOpen}
              aria-controls={`split-panel-${item.id}`}
              onClick={() => setActiveId(isOpen ? null : item.id)}
              className={`w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0070F3] ${
                isOpen ? 'hover:bg-[#FAFAFB]' : 'hover:bg-[#F3F4F6]'
              }`}
            >
              <span className="flex items-center gap-3.5 min-w-0">
                <span
                  className={`flex items-center justify-center shrink-0 transition-colors ${
                    isOpen ? 'text-[#0070F3]' : 'text-[#71717A]'
                  }`}
                >
                  <AlvryxDivisionIcon name={item.icon} size={19} />
                </span>
                <span className="font-sans text-[15px] font-medium tracking-[-0.015em] text-[#18181B] truncate">
                  {item.title}
                </span>
              </span>

              <motion.span
                aria-hidden="true"
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={transition}
                className="text-[#9CA3AF] flex items-center justify-center shrink-0"
              >
                <ChevronDown size={17} strokeWidth={1.7} />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`split-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`split-trigger-${item.id}`}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={transition}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 pt-0.5 space-y-3">
                    <p className="text-[14px] leading-[1.55] text-[#6B7280]">
                      {item.description}
                    </p>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 text-[13px] font-medium text-[#0070F3] hover:text-[#0055D4] transition-colors"
                    >
                      <span>Abrir {item.title}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
