import { motion, useReducedMotion } from "motion/react";
import { Heart, Leaf, Shield } from "lucide-react";

export function GrowBand() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-y border-emerald-500/15 bg-gradient-to-br from-grow-soft via-mist/40 to-amber-glow/40 py-24 md:py-32">
      <div className="pointer-events-none absolute -right-20 top-0 h-96 w-96 rounded-full bg-grow/10 blur-[120px]" />
      <div className="container-wide relative grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <motion.div
          initial={reduce ? false : { opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="kit-label text-grow">Ethics & planet</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-looma-ink md:text-4xl">
            GROW — Love, Peace &amp; Earth
          </h2>
          <p className="mt-6 text-base leading-relaxed text-looma-muted">
            Inspired by the world&apos;s most trusted garment houses: ethical standards across customers, associates, and
            communities — with measurable impact on energy, water, and fiber choices.
          </p>
          <ul className="mt-10 space-y-6">
            {[
              { icon: Leaf, t: "Regenerative & certified fibers across programs" },
              { icon: Shield, t: "Audit-ready documentation and traceability" },
              { icon: Heart, t: "People-first campuses with safety & training" },
            ].map(({ icon: Icon, t }) => (
              <li key={t} className="flex gap-4 text-sm font-medium text-looma-ink">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-md ring-1 ring-black/5">
                  <Icon className="h-5 w-5 text-grow" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div
          className="relative overflow-hidden rounded-3xl border border-black/5 bg-white p-10 shadow-2xl md:p-12"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="absolute right-0 top-0 h-40 w-40 rounded-bl-full bg-gradient-to-br from-grow/15 to-transparent" />
          <p className="font-display text-2xl font-semibold leading-snug text-looma-ink md:text-3xl">
            &ldquo;We don&apos;t chase volume for its own sake — we grow with partners who invest in the long arc of
            product and planet.&rdquo;
          </p>
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-looma-muted">— Sustainability &amp; CSR Office</p>
        </motion.div>
      </div>
    </section>
  );
}
