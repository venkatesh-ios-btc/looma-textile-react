import { motion, useReducedMotion } from "motion/react";
import { Cpu, Layers, Package, Recycle, Ruler, Users } from "lucide-react";

const items = [
  { icon: Layers, title: "End-to-end ownership", desc: "Design, development, bulk, and logistics — one accountable chain." },
  { icon: Cpu, title: "Global design intelligence", desc: "Trend rooms and tech packs tuned to your retail calendars." },
  { icon: Package, title: "Scalable manufacturing", desc: "Cells, shifts, and QA protocols that flex with your peaks." },
  { icon: Recycle, title: "Sustainable infrastructure", desc: "Energy, water, and fiber programs with published targets." },
  { icon: Ruler, title: "Category versatility", desc: "Knits, wovens, blends, and craft techniques under one roof." },
  { icon: Users, title: "People-first systems", desc: "Training, safety, and leadership pipelines that reduce churn." },
];

const iconTints = [
  "bg-amber-400/15 text-amber-950 ring-amber-400/30",
  "bg-indigo-500/12 text-indigo-900 ring-indigo-400/25",
  "bg-sky-400/12 text-sky-950 ring-sky-400/25",
  "bg-emerald-500/12 text-emerald-900 ring-emerald-400/25",
  "bg-violet-400/12 text-violet-950 ring-violet-400/25",
  "bg-rose-400/12 text-rose-950 ring-rose-400/25",
];

export function HowWeDeliver() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-y border-indigo-500/10 bg-gradient-to-b from-white via-mist/50 to-amber-glow/50 py-24 md:py-32">
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-looma-gold/10 blur-3xl" aria-hidden />
      <div className="container-wide relative z-10">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="kit-label">How we think, build, and deliver</p>
          <h2 className="mt-4 font-display text-3xl font-semibold md:text-4xl">Six disciplines. One operating system.</h2>
        </motion.div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5% 0px" }}
              transition={{ delay: reduce ? 0 : i * 0.06 }}
              className="group rounded-2xl border border-black/5 bg-white/90 p-8 shadow-sm transition hover:border-looma-gold/30 hover:shadow-lg"
            >
              <div
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl shadow-sm ring-1 transition ${iconTints[i % iconTints.length]}`}
              >
                <item.icon className="h-5 w-5" strokeWidth={1.25} />
              </div>
              <h3 className="mt-6 font-display text-lg font-semibold text-looma-ink">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-looma-muted">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
