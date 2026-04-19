import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Factory, Globe2, Leaf, Sparkles } from "lucide-react";

const items = [
  {
    to: "/services",
    icon: Sparkles,
    title: "From idea to execution",
    body: "Trend-led design through precision manufacturing — end-to-end for brands that need speed without sacrificing craft.",
    accent: "from-looma-gold/25 to-transparent",
  },
  {
    to: "/services",
    icon: Leaf,
    title: "Sustainability built in",
    body: "Cleaner energy, smarter systems, and circular thinking woven into how we plan capacity and choose materials.",
    accent: "from-grow/20 to-transparent",
  },
  {
    to: "/about",
    icon: Globe2,
    title: "Experience that delivers",
    body: "Decades of export programs, global compliance rhythms, and partnerships that outlast seasonal trends.",
    accent: "from-blue-500/15 to-transparent",
  },
  {
    to: "/contact",
    icon: Factory,
    title: "Scale with precision",
    body: "Vertically integrated campuses engineered for throughput — lines, labs, and logistics under accountable leadership.",
    accent: "from-looma-gold/20 to-transparent",
  },
] as const;

export function BentoPillars() {
  const reduce = useReducedMotion();

  return (
    <section className="mesh-soft relative overflow-hidden border-y border-looma-gold/15 py-24 md:py-32">
      <div className="pointer-events-none absolute -right-24 top-1/4 h-80 w-80 rounded-full bg-violet-400/15 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -left-16 bottom-0 h-72 w-72 rounded-full bg-looma-gold/12 blur-3xl" aria-hidden />
      <div className="container-wide relative z-10">
        <motion.div
          className="max-w-3xl"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="kit-label">Where precision meets purpose</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-looma-ink md:text-5xl">
            Global design intelligence.{" "}
            <span className="text-looma-muted">Manufacturing rooted in responsibility.</span>
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={reduce ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ delay: reduce ? 0 : i * 0.08, duration: 0.55 }}
            >
              <Link
                to={item.to}
                className="group relative flex h-full min-h-[240px] flex-col overflow-hidden rounded-3xl border border-looma-gold/10 bg-white/95 p-8 shadow-[0_24px_80px_-40px_rgba(15,20,25,0.25)] ring-1 ring-white/80 transition hover:-translate-y-1 hover:border-looma-gold/25 hover:shadow-[0_40px_100px_-40px_rgba(212,175,55,0.28)] md:min-h-[280px] md:p-10"
              >
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.accent} opacity-80`} />
                <div className="relative flex h-full flex-col">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 text-looma-ink shadow-sm ring-1 ring-black/5 backdrop-blur-sm transition group-hover:bg-looma-gold/15 group-hover:text-looma-ink">
                    <item.icon className="h-6 w-6" strokeWidth={1.25} />
                  </div>
                  <h3 className="mt-8 font-display text-xl font-semibold text-looma-ink md:text-2xl">{item.title}</h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-looma-muted">{item.body}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-looma-gold">
                    Learn more
                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
