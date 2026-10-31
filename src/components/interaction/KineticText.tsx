'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface KineticHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  accentWords?: string[];
  delay?: number;
}

/**
 * Interactive & masked word-level editorial typography.
 * Works cleanly with animation disabled and preserves native text selection and screen-reader semantics.
 */
export function KineticHeading({
  text,
  as: Tag = 'h1',
  className = '',
  accentWords = [],
  delay = 0,
}: KineticHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, idx) => {
        const cleanWord = word.replace(/[.,:;—]/g, '');
        const isAccent = accentWords.includes(cleanWord) || accentWords.includes(word);

        return (
          <React.Fragment key={`${word}-${idx}`}>
            <span className="inline-block align-baseline mr-[0.26em] last:mr-0">
              <motion.span
                className={`inline-block will-change-transform transition-colors duration-200 ${
                  isAccent
                    ? 'text-accent hover:text-accent-hover'
                    : 'hover:text-white'
                }`}
                initial={prefersReducedMotion ? false : { y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.36,
                  delay: prefersReducedMotion ? 0 : delay + idx * 0.022,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {word}
              </motion.span>
            </span>
            {idx < words.length - 1 ? ' ' : null}
          </React.Fragment>
        );
      })}
    </Tag>
  );
}
