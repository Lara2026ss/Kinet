/**
 * ALVRYX Motion System — Calibrated Tokens
 * Source of truth: docs/DESIGN_CONTRACT.md & docs/DESIGN_TOKENS.json
 */

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
export const EASE_UI = [0.23, 1, 0.32, 1] as const;
export const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

export const DURATION = {
  instant: 0.16,
  ui: 0.255,
  editorial: 0.65,
  hairline: 0.75,
} as const;

export const SPRING_TACTILE = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.18,
} as const;
