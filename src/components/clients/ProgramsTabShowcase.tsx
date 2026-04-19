import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import type { RemoteImage } from "@/lib/images";
import { SmartImage } from "@/components/media/SmartImage";

export type ProgramItem = {
  title: string;
  subtitle: string;
  body: string;
  bullets: string[];
  img: RemoteImage;
};

type Props = { items: ProgramItem[] };

export function ProgramsTabShowcase({ items }: Props) {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState(0);
  const active = items[tab] ?? items[0];

  return (
    <div className="mt-12">
      <LayoutGroup id="programs-tabs">
        <div className="scrollbar-hide -mx-1 flex gap-2 overflow-x-auto px-1 pb-4 md:flex-wrap md:justify-center md:gap-3 md:overflow-visible">
          {items.map((item, i) => {
            const on = tab === i;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => setTab(i)}
                className={`relative shrink-0 rounded-2xl px-5 py-3 text-left transition-colors md:min-w-0 md:px-6 ${
                  on ? "text-looma-ink" : "text-looma-muted hover:text-looma-ink"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="programTabBg"
                    className="absolute inset-0 rounded-2xl bg-white shadow-[0_16px_50px_-28px_rgba(15,20,25,0.35)] ring-1 ring-looma-gold/30"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
                <span className="relative z-10 block font-display text-sm font-semibold md:text-base">{item.title}</span>
                <span className="relative z-10 mt-0.5 block text-[0.65rem] font-medium uppercase tracking-[0.14em] text-looma-muted">
                  {item.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      <div className="relative overflow-hidden rounded-[2rem] border border-black/5 bg-gradient-to-br from-looma-band via-white to-looma-cream shadow-[0_40px_100px_-50px_rgba(15,20,25,0.35)] ring-1 ring-black/[0.03]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-looma-gold/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-looma-ink/[0.04] blur-3xl" />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.title}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: reduce ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid lg:grid-cols-[1.05fr_0.95fr]"
          >
            <div className="relative min-h-[280px] overflow-hidden lg:min-h-[460px]">
              <motion.div
                className="absolute inset-0"
                initial={reduce ? false : { scale: 1.04 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <SmartImage image={active.img} alt={active.title} priority />
              </motion.div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-black/5 lg:to-black/25" />
              <div className="absolute bottom-6 left-6 right-6 lg:bottom-10 lg:left-10 lg:right-auto">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.28em] text-looma-gold">{active.subtitle}</p>
                <p className="mt-2 font-display text-2xl font-semibold text-white drop-shadow-sm md:text-3xl">{active.title}</p>
              </div>
            </div>

            <div className="flex flex-col justify-center p-8 md:p-12 lg:p-14">
              <motion.p
                className="text-base leading-relaxed text-looma-muted md:text-lg"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: reduce ? 0 : 0.06 }}
              >
                {active.body}
              </motion.p>
              <ul className="mt-8 space-y-3 border-t border-black/5 pt-8">
                {active.bullets.map((b, j) => (
                  <motion.li
                    key={b}
                    initial={reduce ? false : { opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: reduce ? 0 : 0.08 + j * 0.05 }}
                    className="flex gap-3 text-sm font-medium text-looma-ink/90"
                  >
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-looma-gold" aria-hidden />
                    {b}
                  </motion.li>
                ))}
              </ul>
              <motion.div
                className="mt-10"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: reduce ? 0 : 0.15 }}
              >
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-looma-ink px-8 py-3.5 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-white shadow-lg transition hover:bg-looma-gold hover:text-looma-ink"
                >
                  Align this program
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
