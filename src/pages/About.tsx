import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Compass, Leaf, Sparkles, Target, Users } from "lucide-react";
import { IMG } from "@/lib/images";
import { SmartImage } from "@/components/media/SmartImage";
import { AnimatedStat } from "@/components/motion/AnimatedStat";

const milestones = [
  { year: "1994", title: "Founding", text: "Looma begins as a knit development studio serving export houses in South India." },
  { year: "2006", title: "Vertical integration", text: "Dyeing, cutting, and sewing come under one roof — fewer handoffs, clearer ownership." },
  { year: "2016", title: "Global programs", text: "Retail and premium partners scale with us across EU, UK, US, and Middle East doors." },
  { year: "Today", title: "Purpose-led ops", text: "Energy, water, and fiber programs are budgeted like capacity — not bolted on as marketing." },
];

const values = [
  {
    icon: Target,
    title: "Clarity over noise",
    body: "We write decisions down: who owns sampling, who signs bulk, and what “done” means for your QA team.",
  },
  {
    icon: Users,
    title: "People you can name",
    body: "Account leads stay with programs — not rotated quarterly — so context survives busy seasons.",
  },
  {
    icon: Leaf,
    title: "Stewardship",
    body: "Renewable power, water recovery, and safer chemistry aren’t side projects; they’re how we keep talent and trust.",
  },
  {
    icon: Compass,
    title: "Long arc thinking",
    body: "We optimize for relationships that outlast a single collection — because that’s when quality compounds.",
  },
];

const stats = [
  { value: 30, suffix: "+", label: "Years operating" },
  { value: 7, suffix: "", label: "Manufacturing hubs" },
  { value: 12, suffix: "M+", label: "Units / year capacity" },
  { value: 180, suffix: "+", label: "Partner programs" },
];

export function About() {
  const reduce = useReducedMotion();

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="mesh-soft border-b border-looma-gold/10 pb-16 md:pb-24">
        <div className="container-wide pt-8 md:pt-12">
        <div className="grid items-end gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="kit-label">About Looma</p>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-looma-ink md:text-6xl">
              Quiet luxury, woven with intent.
            </h1>
            <p className="mt-8 text-lg leading-relaxed text-looma-muted md:text-xl">
              We are a textile and garment manufacturing partner for brands that care how product feels on the body —
              and how decisions feel in the boardroom.
            </p>
            <p className="mt-6 text-base leading-relaxed text-looma-muted">
              Looma exists where design ambition meets industrial discipline: sampling rooms that respect creativity, lines
              that respect calendars, and documentation that respects auditors.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/services"
                className="btn-shimmer inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-looma-ink shadow-md"
              >
                Explore services
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/clients"
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-looma-band px-8 py-3.5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-looma-ink transition hover:border-looma-gold/40"
              >
                See client work
              </Link>
            </div>
          </motion.div>
          <motion.div
            className="relative overflow-hidden rounded-[1.75rem] shadow-[0_40px_100px_-50px_rgba(15,20,25,0.35)] ring-2 ring-looma-gold/20"
            initial={reduce ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <div className="aspect-[4/5] max-h-[520px] md:aspect-[3/4]">
              <SmartImage image={IMG.portfolio[2]} alt="Looma textile craft" priority />
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-8 text-white">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.28em] text-looma-gold">Tirupur campus</p>
              <p className="mt-2 font-display text-xl font-semibold">Knitting to carton — one accountable chain.</p>
            </div>
          </motion.div>
        </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-looma-gold/10 bg-gradient-to-r from-mist/70 via-amber-glow/50 to-blush/40 py-14 md:py-20">
        <div className="container-wide grid grid-cols-2 gap-10 md:grid-cols-4">
          {stats.map((s) => (
            <AnimatedStat
              key={s.label}
              value={s.value}
              suffix={s.suffix}
              label={s.label}
              valueClassName="font-display text-3xl font-semibold text-looma-ink md:text-4xl"
              labelClassName="mt-2 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-looma-muted"
            />
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="container-wide border-b border-indigo-500/5 py-20 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="kit-label">Our story</p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-looma-ink md:text-4xl">Built for brands that outgrow “vendor lists.”</h2>
          <p className="mt-6 text-base leading-relaxed text-looma-muted md:text-lg">
            Early on, we saw how fragmented apparel supply chains burned time: chasing approvals across knitting, dyeing,
            and sewing vendors who never shared a calendar. Looma was structured to remove that friction — not with
            slogans, but with org design.
          </p>
        </div>
        <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6 text-base leading-relaxed text-looma-muted">
            <p>
              Today our Tirupur campus knits, dyes, cuts, sews, and finishes under connected systems — so lab dips, bulk
              rolls, and packing lists reference the same lot numbers your compliance team expects.
            </p>
            <p>
              We invest where repeatability lives: training floors, safety protocols, energy recovery, and water treatment
              — because predictable operations are what let craftspeople focus on craft instead of fire drills.
            </p>
            <p>
              Whether you are a founder-led label or a multi-door retailer, you get direct access to decision-makers who
              can say “yes,” “no,” or “here’s the trade-off” without routing through three time zones.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-indigo-500/10 shadow-xl ring-1 ring-looma-gold/10">
            <div className="aspect-[4/3]">
              <SmartImage image={IMG.cardProcess} alt="Making process at Looma" />
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mesh-soft border-y border-looma-gold/10 py-20 md:py-28">
        <div className="container-wide">
          <p className="kit-label">Heritage</p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold text-looma-ink md:text-4xl">Milestones — not vanity dates.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-looma-muted md:text-base">
            A short arc of how we grew capacity without diluting accountability.
          </p>
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {milestones.map((m, i) => (
              <motion.article
                key={m.year}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ delay: reduce ? 0 : i * 0.06 }}
                className="relative rounded-2xl border border-looma-gold/15 bg-white/95 p-8 shadow-[0_24px_80px_-50px_rgba(15,20,25,0.2)]"
              >
                <span className="font-display text-3xl font-semibold text-looma-gold/90">{m.year}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-looma-ink">{m.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-looma-muted">{m.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container-wide border-b border-emerald-500/5 py-20 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="kit-label">How we decide</p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-looma-ink md:text-4xl">Values that show up in POs and QC sheets</h2>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: reduce ? 0 : i * 0.05 }}
              className="group rounded-2xl border border-looma-gold/10 bg-white/90 p-8 shadow-sm transition hover:border-looma-gold/30 hover:shadow-lg"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-looma-gold/15 to-amber-400/10 shadow-sm ring-1 ring-looma-gold/20 transition group-hover:from-looma-gold/25">
                <v.icon className="h-6 w-6 text-looma-ink" strokeWidth={1.25} />
              </div>
              <h3 className="mt-6 font-display text-lg font-semibold text-looma-ink">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-looma-muted">{v.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quote band */}
      <section className="mesh-void border-y border-looma-gold/20 py-16 md:py-24">
        <div className="container-wide max-w-4xl text-center">
          <Sparkles className="mx-auto h-10 w-10 text-looma-gold/80" aria-hidden />
          <blockquote className="mt-8 font-display text-2xl font-medium leading-snug text-white md:text-3xl">
            &ldquo;We don&apos;t chase volume for its own sake. We grow with partners who invest in the long arc of product
            — and treat manufacturing as creative infrastructure, not a commodity bid.&rdquo;
          </blockquote>
          <p className="mt-8 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-white/45">— Leadership note</p>
        </div>
      </section>

      {/* CTA */}
      <section className="container-wide py-20 md:py-28">
        <div className="flex flex-col items-start justify-between gap-10 rounded-[2rem] border border-looma-gold/20 bg-gradient-to-br from-mist/60 via-white to-amber-glow/50 p-10 shadow-[0_24px_80px_-40px_rgba(212,175,55,0.15)] md:flex-row md:items-center md:p-14 lg:p-16">
          <div className="max-w-xl">
            <p className="kit-label">
              <span className="text-looma-gold">||</span> Next step
            </p>
            <h2 className="mt-4 font-display text-2xl font-semibold text-looma-ink md:text-3xl">Tell us what you&apos;re building next season.</h2>
            <p className="mt-4 text-sm leading-relaxed text-looma-muted md:text-base">
              Share calendars, sustainability goals, and the level of documentation your team needs — we&apos;ll respond
              with a clear path to sampling and bulk.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="btn-shimmer inline-flex items-center gap-2 rounded-full px-10 py-4 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-looma-ink shadow-lg"
            >
              Start a conversation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-black/10 px-8 py-4 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-looma-ink transition hover:border-looma-gold/40"
            >
              Browse capabilities
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
