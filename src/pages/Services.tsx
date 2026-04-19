import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, LayoutGroup, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  Palette,
  Ruler,
  Scissors,
  Shirt,
  Sparkles,
  Droplets,
  Factory,
} from "lucide-react";
import type { RemoteImage } from "@/lib/images";
import { IMG } from "@/lib/images";
import { HeroVideoLayer } from "@/components/media/HeroVideoLayer";
import { SmartImage } from "@/components/media/SmartImage";
import { FilmGrain } from "@/components/effects/FilmGrain";

const tabs = [
  "Textile Development",
  "Custom Weaving",
  "Fabric Dyeing",
  "Garment Production",
  "Design Consultation",
] as const;

type Tab = (typeof tabs)[number];

const tabMeta: Record<
  Tab,
  {
    image: RemoteImage;
    icon: typeof Scissors;
    headline: string;
    intro: string;
    deliverables: string[];
    outcomes: string[];
    idealFor: string;
  }
> = {
  "Textile Development": {
    image: IMG.portfolio[0],
    icon: Layers,
    headline: "Fabrics engineered for your brand guardrails",
    intro:
      "We translate hand-feel, drape, and performance targets into repeatable bulk — from yarn selection and lab dips to shade continuity and lot-level documentation.",
    deliverables: [
      "Yarn & fiber matrices aligned to price and sustainability goals",
      "Lab dip cycles with clear approval gates and digital records",
      "Bulk consistency plans: tolerance bands, testing cadence, roll mapping",
    ],
    outcomes: [
      "Fewer bulk surprises at garment stage",
      "Certification paths (e.g. GOTS, OEKO-TEX) planned up front — not patched later",
    ],
    idealFor: "Brands launching new fabric platforms, capsules with strict hand-feel, or programs that must survive retail audits.",
  },
  "Custom Weaving": {
    image: IMG.portfolio[1],
    icon: Ruler,
    headline: "Structures that read premium on the rack",
    intro:
      "Stripes, dobby, jacquard, and engineered constructions — developed with realistic loom timelines and sampling budgets so creativity doesn’t collide with launch dates.",
    deliverables: [
      "Feasibility reviews: repeat size, loom constraints, cost drivers",
      "Strike-off and bulk greige-to-finish alignment",
      "Shrinkage and skew modeling for pattern teams",
    ],
    outcomes: [
      "Buildable specs your designers can sketch to — not fantasy swatches",
      "Predictable re-order windows for woven programs",
    ],
    idealFor: "Shirting, bottoms, outerwear, and specialty labels where weave identity is the product.",
  },
  "Fabric Dyeing": {
    image: IMG.portfolio[2],
    icon: Droplets,
    headline: "Color chemistry you can defend in a buyer meeting",
    intro:
      "Low-liquor dye routes, certified chemistries, and shade houses that understand retail lighting — so your bulk matches the standard you signed, batch after batch.",
    deliverables: [
      "Recipe lock process and retained standards per colorway",
      "Restricted substance management aligned to your RSL",
      "Water & energy metrics for ESG reporting where required",
    ],
    outcomes: [
      "Reduced re-dye and re-cut downstream in garment",
      "Audit-friendly documentation tied to production lots",
    ],
    idealFor: "Programs with aggressive color breadth, kidswear sensitivity, or sustainability scorecards.",
  },
  "Garment Production": {
    image: IMG.cardProcess,
    icon: Shirt,
    headline: "Cells built for your pack — not a generic line chart",
    intro:
      "Lean sewing layouts, inline QC, and finishing disciplines matched to your SKU mix — basics, fashion, or complex construction — with packing rules that match how you fulfill.",
    deliverables: [
      "Line balancing for size curves and SMV targets",
      "Inline checkpoints + AQL sampling plans you can share with retailers",
      "Finishing, pressing, folding, and carton mapping to your DC rules",
    ],
    outcomes: [
      "Launch dates protected with visible bottleneck reporting",
      "Fewer chargebacks from pack/label errors",
    ],
    idealFor: "Retail programs, e-commerce replenishment, and multi-door launches that punish inconsistency.",
  },
  "Design Consultation": {
    image: IMG.portfolio[3],
    icon: Palette,
    headline: "From moodboard to measurable spec",
    intro:
      "Our studio bridges creative direction and factory reality — translating concepts into construction details, trim matrices, and risk-flagged prototypes before bulk commits.",
    deliverables: [
      "Tech pack hygiene: measurements, tolerances, seam classes",
      "Trim sourcing strategy and alternates for lead-time risk",
      "Proto → fit → SMS gates with shared sign-off owners",
    ],
    outcomes: [
      "Less sampling churn and fewer ‘surprise’ costs at SMS",
      "A single narrative your merchants and factories both understand",
    ],
    idealFor: "Founder-led brands, collaborations, and premium lines where nuance is the margin.",
  },
};

const engagementModels = [
  {
    title: "Development-first",
    text: "Start with fabric and fit — lock construction before you scale POs. Best when innovation risk sits upstream.",
  },
  {
    title: "Full package",
    text: "End-to-end from yarn to carton — one commercial owner, one thread of accountability.",
  },
  {
    title: "Capacity partnership",
    text: "Reserved lines and surge buffers for partners with predictable replenishment or seasonal spikes.",
  },
];

const faqStyle = [
  {
    q: "How do you price programs?",
    a: "We align to your calendar and risk: development retainers, SMS milestones, and bulk pricing tied to volume bands — disclosed before you commit yarn.",
  },
  {
    q: "Can we use our own trims and labels?",
    a: "Yes — we coordinate BOMs, lead times, and QC checks so your brand standards stay intact.",
  },
  {
    q: "What does documentation look like?",
    a: "Lot-level traceability, test reports, and audit dossiers structured for how EU, UK, and US retailers evaluate partners.",
  },
];

export function Services() {
  const [active, setActive] = useState<Tab>("Textile Development");
  const reduce = useReducedMotion();
  const meta = tabMeta[active];
  const TabIcon = meta.icon;

  return (
    <div>
      <section className="relative min-h-[460px] overflow-hidden md:min-h-[520px]">
        <HeroVideoLayer posterSrc={IMG.servicesHero.src} videoOpacity={0.28} />
        <FilmGrain />
        <div className="absolute inset-0 z-[2] bg-gradient-to-b from-black/50 via-indigo-950/35 to-black/70" />
        <div className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_70%_50%_at_70%_15%,rgba(212,175,55,0.18),transparent_55%)]" aria-hidden />
        <div className="relative z-10 flex min-h-[460px] flex-col justify-center px-0 pt-24 pb-16 md:min-h-[520px] md:pt-28">
          <div className="container-wide">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl"
            >
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-looma-gold/95">Capabilities</p>
              <h1 className="mt-4 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.05] text-white">
                Services
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/78 md:text-lg">
                From fiber development to finished goods — one team accountable for how your product reads in stores and
                in compliance reviews.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/55">
                Pick a capability below to see what we deliver, what you get out of it, and who it fits best.
              </p>
            </motion.div>
            <motion.p
              className="mt-10 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-white/60"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Link to="/" className="transition hover:text-white">
                Home
              </Link>
              <span className="mx-2 text-looma-gold">×</span>
              <span className="text-white/90">Services</span>
            </motion.p>
          </div>
        </div>
      </section>

      {/* Intro band */}
      <section className="mesh-soft border-b border-looma-gold/10 py-14 md:py-20">
        <div className="container-wide grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="kit-label">
              <span className="text-looma-gold">||</span> Full-package spine
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-looma-ink md:text-4xl">From fiber to form — on purpose.</h2>
            <p className="mt-6 text-base leading-relaxed text-looma-muted md:text-lg">
              Looma offers textile and apparel services as a connected system: development, bulk, QC, and documentation
              — not disconnected quotes from separate vendors.
            </p>
          </div>
          <ul className="space-y-4 rounded-2xl border border-looma-gold/15 bg-gradient-to-br from-white to-mist/50 p-8 shadow-sm ring-1 ring-indigo-500/10">
            {["Single commercial owner per program", "Shared calendars & gate reviews", "Retail-audit ready packs"].map((line) => (
              <li key={line} className="flex gap-3 text-sm font-medium text-looma-ink/90">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-grow" />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tabbed services */}
      <section className="border-b border-looma-gold/5 bg-gradient-to-b from-amber-glow/30 via-white to-mist/25 py-16 md:py-24">
        <div className="container-wide">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="kit-label">Explore by capability</p>
              <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">What we do — in depth</h2>
            </div>
            <Link to="/contact" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-looma-gold">
              Request a scope call
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <LayoutGroup id="services-tabs">
            <div className="scrollbar-hide mt-10 flex gap-2 overflow-x-auto pb-2 md:flex-wrap">
              {tabs.map((t) => {
                const on = active === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setActive(t)}
                    className={`relative shrink-0 rounded-full px-5 py-3 text-left text-xs font-semibold transition md:px-6 ${
                      on ? "text-white" : "text-looma-ink/75 hover:text-looma-ink"
                    }`}
                  >
                    {on && (
                      <motion.span
                        layoutId="servicesTabPill"
                        className="absolute inset-0 rounded-full bg-looma-ink shadow-lg ring-1 ring-looma-gold/25"
                        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className="relative z-10 whitespace-nowrap">{t}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: reduce ? 0 : 0.35 }}
              className="mt-10"
            >
              <div className="overflow-hidden rounded-[2rem] border border-black/5 bg-gradient-to-br from-looma-band to-white shadow-[0_32px_90px_-50px_rgba(15,20,25,0.25)] ring-1 ring-black/[0.04]">
                <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
                  <div className="relative min-h-[280px] overflow-hidden lg:min-h-[420px]">
                    <motion.div
                      className="absolute inset-0"
                      initial={reduce ? false : { scale: 1.03 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <SmartImage image={meta.image} alt={active} priority />
                    </motion.div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/35" />
                    <div className="absolute bottom-6 left-6 right-6 lg:bottom-10 lg:left-10 lg:right-auto">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-4 py-2 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white/90 backdrop-blur-md">
                        <Factory className="h-3.5 w-3.5 text-looma-gold" aria-hidden />
                        {active}
                      </span>
                      <p className="mt-4 max-w-md font-display text-2xl font-semibold text-white drop-shadow md:text-3xl">{meta.headline}</p>
                    </div>
                  </div>

                  <div className="flex flex-col justify-center p-8 md:p-12 lg:p-14">
                    <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-looma-ink text-looma-gold shadow-inner">
                      <TabIcon className="h-7 w-7" strokeWidth={1.25} />
                    </div>
                    <p className="text-base leading-relaxed text-looma-muted md:text-lg">{meta.intro}</p>

                    <div className="mt-8 border-t border-black/5 pt-8">
                      <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-looma-gold">Deliverables</p>
                      <ul className="mt-4 space-y-3">
                        {meta.deliverables.map((d) => (
                          <li key={d} className="flex gap-3 text-sm leading-relaxed text-looma-ink/90">
                            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-looma-gold" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 border-t border-black/5 pt-8">
                      <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-looma-gold">Outcomes</p>
                      <ul className="mt-4 space-y-2">
                        {meta.outcomes.map((o) => (
                          <li key={o} className="flex gap-2 text-sm text-looma-muted">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-grow" />
                            {o}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="mt-8 rounded-xl bg-looma-cream/80 p-4 text-sm italic leading-relaxed text-looma-ink/85">
                      <span className="font-semibold not-italic text-looma-ink">Ideal for: </span>
                      {meta.idealFor}
                    </p>

                    <Link
                      to="/contact"
                      className="btn-shimmer mt-10 inline-flex w-fit items-center gap-2 rounded-full px-8 py-3.5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-looma-ink"
                    >
                      Talk about {active.toLowerCase()}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Engagement models */}
      <section className="mesh-soft border-t border-emerald-500/10 py-20 md:py-28">
        <div className="container-wide">
          <p className="kit-label">Ways to work together</p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold text-looma-ink md:text-4xl">Engagement models</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-looma-muted md:text-base">
            Not every brand needs the same contract shape. Here are three common starting points — we’ll refine after we
            understand your calendar and risk profile.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {engagementModels.map((m, i) => (
              <motion.div
                key={m.title}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: reduce ? 0 : i * 0.06 }}
                className="rounded-2xl border border-black/5 bg-white p-8 shadow-[0_20px_60px_-45px_rgba(15,20,25,0.2)]"
              >
                <h3 className="font-display text-lg font-semibold text-looma-ink">{m.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-looma-muted">{m.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ-style */}
      <section className="border-t border-looma-gold/5 bg-gradient-to-b from-white to-blush/30 py-20 md:py-28">
        <div className="container-wide max-w-3xl">
          <p className="kit-label">Straight answers</p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-looma-ink">What partners ask first</h2>
          <div className="mt-10 space-y-6">
            {faqStyle.map((item, i) => (
              <motion.div
                key={item.q}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: reduce ? 0 : i * 0.05 }}
                className="rounded-2xl border border-black/5 bg-looma-band p-6 md:p-8"
              >
                <p className="font-display text-base font-semibold text-looma-ink">{item.q}</p>
                <p className="mt-3 text-sm leading-relaxed text-looma-muted">{item.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mesh-void border-t border-white/5 py-20 md:py-28">
        <div className="container-wide flex flex-col items-center text-center">
          <h2 className="max-w-2xl font-display text-2xl font-semibold text-white md:text-4xl">
            Send tech packs, targets, and timelines — we&apos;ll reply with clarity.
          </h2>
          <p className="mt-5 max-w-xl text-sm text-white/55 md:text-base">
            Whether you need one capability or full package, we&apos;ll propose gates, owners, and documentation that match
            how you sell.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="btn-shimmer inline-flex items-center gap-2 rounded-full px-10 py-4 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-looma-ink shadow-lg"
            >
              Start a project
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/clients"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition hover:bg-white/10"
            >
              View client programs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
