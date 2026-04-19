import type { Transition, Variants } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

export function fadeUpTransition(reduceMotion: boolean | null, duration = 0.55): Transition {
  if (reduceMotion) return { duration: 0 };
  return { duration, ease };
}

export const fadeUpVariants = (reduceMotion: boolean | null): Variants => {
  if (reduceMotion) {
    return { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } };
  }
  return {
    hidden: { opacity: 0, y: 36 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease },
    },
  };
};

export const staggerContainer = (reduceMotion: boolean | null, stagger = 0.09): Variants => {
  if (reduceMotion) {
    return {
      hidden: { opacity: 1 },
      visible: { opacity: 1, transition: { staggerChildren: 0 } },
    };
  }
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: stagger, delayChildren: 0.12 },
    },
  };
};

export const staggerItem = (reduceMotion: boolean | null): Variants => {
  if (reduceMotion) {
    return { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } };
  }
  return {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease },
    },
  };
};

export const pageTransition = (reduceMotion: boolean | null) => ({
  initial: reduceMotion ? false : { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 },
  transition: reduceMotion ? { duration: 0 } : { duration: 0.4, ease },
});
