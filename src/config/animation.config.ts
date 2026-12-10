import type { Transition, Variants } from "framer-motion";

/**
 * Centralized Animation Configuration
 * All Framer Motion transitions, durations, easings, and variants live here.
 * Components must import presets from this file instead of hardcoding values.
 */

export const animationDurations = {
  fast: 0.2,
  normal: 0.4,
  slow: 0.65,
} as const;

export const animationEasings = {
  standard: [0.22, 1, 0.36, 1] as const,
  gentle: [0.25, 0.1, 0.25, 1] as const,
};

export const defaultTransition: Transition = {
  duration: animationDurations.normal,
  ease: animationEasings.standard,
};

export const slowTransition: Transition = {
  duration: animationDurations.slow,
  ease: animationEasings.standard,
};

export const viewportConfig = {
  once: true,
  amount: 0.15,
} as const;

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: defaultTransition,
  },
};

export const fadeInUpVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: defaultTransition,
  },
};

export const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: defaultTransition,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: defaultTransition,
  },
};
