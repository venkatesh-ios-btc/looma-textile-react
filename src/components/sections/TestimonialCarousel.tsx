import useEmblaCarousel from "embla-carousel-react";
import { useCallback } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const slides = [
  {
    quote:
      "The Looma team operates like an extension of our studio — sampling cadence, QC discipline, and zero drama on launch dates.",
    name: "Elena Vasquez",
    role: "VP Production — Northwind Apparel",
  },
  {
    quote:
      "From lab dip to carton seal, documentation is retail-audit ready. That matters more than any headline capacity number.",
    name: "James Okonkwo",
    role: "Head of Supply Chain — Kite & Co.",
  },
  {
    quote:
      "They understood our sustainability roadmap and didn’t treat it as a checkbox — it showed up in fiber choices and energy data.",
    name: "Sofia Lindström",
    role: "Founder — For:Human™",
  },
  {
    quote: "Scale when we need it, craft when we don’t. Rare combination in a manufacturing partner.",
    name: "Marcus Chen",
    role: "COO — aiaiaiai™",
  },
];

export function TestimonialCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const reduce = useReducedMotion();

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="relative overflow-hidden border-y border-looma-gold/10 bg-gradient-to-br from-blush/70 via-mist/50 to-amber-glow/60 py-24 md:py-32">
      <div className="pointer-events-none absolute left-0 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-violet-400/10 blur-3xl" aria-hidden />
      <div className="container-wide relative z-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="kit-label">From floor to fashion</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-looma-ink md:text-4xl">
              Partners who ship with confidence.
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={scrollPrev}
              className="rounded-full border border-black/10 bg-white p-3 text-looma-ink shadow-sm transition hover:border-looma-gold/40 hover:text-looma-gold"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              className="rounded-full border border-black/10 bg-white p-3 text-looma-ink shadow-sm transition hover:border-looma-gold/40 hover:text-looma-gold"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-14 overflow-hidden" ref={emblaRef}>
          <div className="flex touch-pan-y -ml-4">
            {slides.map((s, i) => (
              <div
                className="min-w-0 shrink-0 grow-0 basis-full pl-4 sm:basis-1/2 lg:basis-1/3"
                key={s.name}
              >
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: reduce ? 0 : i * 0.05 }}
                  className="flex h-full min-h-[280px] flex-col rounded-3xl border border-looma-gold/15 bg-white/95 p-8 shadow-[0_20px_60px_-35px_rgba(15,20,25,0.15)] ring-1 ring-white/80 md:min-h-[300px] md:p-10"
                >
                  <Quote className="h-9 w-9 text-looma-gold/70" />
                  <blockquote className="mt-6 flex-1 font-display text-lg font-medium leading-relaxed text-looma-ink md:text-xl">
                    {s.quote}
                  </blockquote>
                  <div className="mt-8 border-t border-black/5 pt-6">
                    <p className="font-semibold text-looma-ink">{s.name}</p>
                    <p className="mt-1 text-xs uppercase tracking-widest text-looma-muted">{s.role}</p>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
