// Tokens et variants d animation partages pour tout le site i-tech
import type { Variants } from "motion/react";

// Durees standard (en secondes)
export const MOTION_DURATIONS = {
  fast: 0.3,
  base: 0.6,
  slow: 1.0,
  menuOpen: 0.7,
  menuClose: 0.48,
  pageWipe: 0.65,
} as const;

// Courbe signature (deceleration fluide)
export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

// Delais de cascade (stagger)
export const MOTION_STAGGER = {
  fast: 0.05,
  base: 0.08,
  slow: 0.12,
  mobile: 0.11,
} as const;

// Options par defaut pour l apparition au scroll
export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.2,
} as const;

// Variant standard : fondu + translation verticale 24px
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATIONS.base,
      ease: MOTION_EASE,
    },
  },
};

// Variantes mobiles : entree verticale plus marquee, sans debordement lateral.
export const mobileRevealVariants: Variants = {
  hidden: { opacity: 0, y: 38, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.72,
      ease: MOTION_EASE,
    },
  },
};

// Variant reduit (accessibilite prefers-reduced-motion)
export const reducedFadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: MOTION_DURATIONS.fast },
  },
};

// Conteneur Stagger
export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: MOTION_STAGGER.base,
    },
  },
};

// Enfant de Stagger
export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATIONS.base,
      ease: MOTION_EASE,
    },
  },
};

export const mobileStaggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.62,
      ease: MOTION_EASE,
    },
  },
};
