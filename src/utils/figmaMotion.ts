import type { Transition } from 'motion/react';

/**
 * Figma Smart Animate ("Gentle" & "Quick") spring presets
 * tuned for tactile 60fps UI choreography.
 */
export const FIGMA_GENTLE: Transition = {
  type: 'spring',
  stiffness: 240,
  damping: 26,
  mass: 0.9,
};

export const FIGMA_QUICK: Transition = {
  type: 'spring',
  stiffness: 380,
  damping: 30,
};

export const FIGMA_BOUNCY: Transition = {
  type: 'spring',
  stiffness: 340,
  damping: 22,
};

export const FIGMA_VIEWPORT = {
  once: true,
  amount: 0.12 as const,
};
