import { motion, useReducedMotion } from "motion/react";
import { Building2, MapPin } from "lucide-react";

const hubs = [
  { city: "Mumbai", role: "Commercial & design liaison" },
  { city: "Bengaluru", role: "Corporate & innovation" },
  { city: "Tirupur", role: "Knit & garment manufacturing" },
  { city: "Salem", role: "Sourcing & yarn programs" },
  { city: "Hyderabad", role: "Woven & fabric development" },
];

export function FootprintStrip() {
  const reduce = useReducedMotion();

  return (
    <section className="mesh-soft relative overflow-hidden border-y border-emerald-500/15 py-16 md:py-20">
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-48 w-48 rounded-full bg-emerald-400/10 blur-2xl" aria-hidden />
      <div className="container-wide relative z-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="kit-label">Pan-India footprint</p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-looma-ink md:text-3xl">
              Offices &amp; manufacturing aligned to your supply chain.
            </h2>
          </div>
          <p className="max-w-md text-sm text-looma-muted">
            Like leading export houses, we orchestrate sampling, bulk, and compliance across multiple states — with one
            commercial team.
          </p>
        </div>
        <div className="mt-12 flex flex-wrap gap-4">
          {hubs.map((h, i) => (
            <motion.div
              key={h.city}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: reduce ? 0 : i * 0.05 }}
              className="flex min-w-[200px] flex-1 flex-col rounded-2xl border border-emerald-500/10 bg-white/90 px-6 py-5 shadow-sm transition hover:border-looma-gold/35 hover:shadow-md"
            >
              <span className="flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-looma-gold">
                <MapPin className="h-3.5 w-3.5" />
                {h.city}
              </span>
              <span className="mt-2 flex items-start gap-2 text-sm text-looma-muted">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-looma-ink/40" />
                {h.role}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
