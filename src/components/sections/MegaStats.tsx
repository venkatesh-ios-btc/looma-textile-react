import { motion, useReducedMotion } from "motion/react";
import { AnimatedStat } from "@/components/motion/AnimatedStat";

const stats = [
  { value: 30, suffix: "+", label: "Years of excellence" },
  { value: 5000, suffix: "+", label: "Machines under management" },
  { value: 7, suffix: "", label: "Manufacturing hubs" },
  { value: 12, suffix: "M+", label: "Annual units capacity" },
];

export function MegaStats() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="mesh-void absolute inset-0" />
      <div className="container-wide relative z-10">
        <motion.p
          className="kit-label text-looma-gold"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Proof in numbers
        </motion.p>
        <motion.h2
          className="mt-4 max-w-2xl font-display text-3xl font-semibold text-white md:text-4xl"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Infrastructure that scales with your roadmap.
        </motion.h2>
        <div className="mt-16 grid grid-cols-2 gap-10 border-t border-white/10 pt-16 lg:grid-cols-4 lg:gap-10">
          {stats.map((s) => (
            <AnimatedStat
              key={s.label}
              value={s.value}
              suffix={s.suffix}
              label={s.label}
              valueClassName="font-display text-4xl font-bold tabular-nums text-white md:text-5xl lg:text-6xl"
              labelClassName="mt-3 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-white/45"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
