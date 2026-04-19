import { useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { useCountUp } from "@/hooks/useCountUp";

type Props = {
  value: number;
  suffix?: string;
  label: string;
  className?: string;
  valueClassName?: string;
  labelClassName?: string;
};

/**
 * Count-up when scrolled into view (common kit hero / stats strip).
 */
export function AnimatedStat({ value, suffix = "", label, className, valueClassName, labelClassName }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const enabled = inView && !reduce;
  const count = useCountUp(value, reduce ? 0 : 1600, enabled);

  const display = reduce ? value : count;

  return (
    <div ref={ref} className={className}>
      <p className={valueClassName}>
        {display}
        {suffix}
      </p>
      <p className={labelClassName}>{label}</p>
    </div>
  );
}
