import { type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { fadeUpVariants } from "@/lib/animation";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Larger = starts animating earlier before fully in view */
  margin?: string;
};

/**
 * Scroll-triggered fade-up (Elementor-style “on scroll” entrance).
 */
export function Reveal({ children, className, delay = 0, margin = "-12% 0px -8% 0px" }: Props) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15, margin }}
      variants={fadeUpVariants(reduce)}
      transition={{ delay: reduce ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}
