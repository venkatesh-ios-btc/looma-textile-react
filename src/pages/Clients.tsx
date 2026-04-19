import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Award, CheckCircle2, Globe2, Layers, Palette, Play, Shield, Truck } from "lucide-react";
import { ClientsStickyNav } from "@/components/clients/ClientsStickyNav";
import { ProgramsTabShowcase } from "@/components/clients/ProgramsTabShowcase";
import { HERO_VIDEO_CHAIN, IMG } from "@/lib/images";
import { HeroVideoLayer } from "@/components/media/HeroVideoLayer";
import { SmartImage } from "@/components/media/SmartImage";
import { FilmGrain } from "@/components/effects/FilmGrain";
import { AnimatedOrbs } from "@/components/effects/AnimatedOrbs";
import { AnimatedStat } from "@/components/motion/AnimatedStat";
import { useState } from "react";

/**
 * Partner rows — styled like logo strips on premium mill sites (parallel to SAPL clients naming density).
 * Replace with real marks when you have brand approval.
 */
const partnerRows: { name: string; tag: string; abbr: string }[] = [
  { abbr: "AE", name: "American Edge Retail", tag: "Contemporary" },
  { abbr: "JØ", name: "Jørn Denim Yard", tag: "Denim" },
  { abbr: "ON", name: "ONS Supply Co.", tag: "Basics" },
  { abbr: "PR", name: "Primrose Lane", tag: "Mass retail" },
  { abbr: "SF", name: "Sfera Studio", tag: "EU specialty" },
  { abbr: "KC", name: "Kids Collective", tag: "Kidswear" },
  { abbr: "FP", name: "Freeform Project", tag: "Lifestyle" },
  { abbr: "NW", name: "Northwind Apparel", tag: "Outerwear" },
];

const showcase = [
  {
    title: "Retail programs",
    subtitle: "From sketches to storefronts",
    body: "Seasonal capsules, replenishment, and launch windows orchestrated with your merchandising calendar — sampling through bulk with one thread of accountability.",
    bullets: ["Line planning & capacity holds", "Size curves & grading sync", "Carton-level traceability"],
    img: IMG.portfolio[0],
  },
  {
    title: "Premium & specialty",
    subtitle: "Quiet luxury, industrial rhythm",
    body: "Atelier-grade development inside vertically integrated cells — lab dips, strike-offs, and construction details documented for retail audits.",
    bullets: ["White-glove sampling rooms", "Compliance packs per door", "Heritage craft + modern QA"],
    img: IMG.portfolio[1],
  },
  {
    title: "Fast retail",
    subtitle: "Velocity without chaos",
    body: "When calendars compress, we flex shifts, lines, and logistics — without trading away inspection gates or sustainability targets.",
    bullets: ["Surge capacity & buffer stock", "Inline QC + AQL discipline", "Air / sea options by lane"],
    img: IMG.portfolio[2],
  },
  {
    title: "Sustainable lines",
    subtitle: "Fiber to footprint",
    body: "Certified fibers, water & energy programs, and supplier scorecards your CSR team can publish with confidence.",
    bullets: ["Preferred fiber matrices", "Water & chemistry tracking", "Worker welfare programs"],
    img: IMG.portfolio[3],
  },
  {
    title: "Private label",
    subtitle: "Your label, our floor",
    body: "End-to-end ownership from tech packs to hang-tags — built for retailers who need a manufacturing partner, not a vendor list.",
    bullets: ["PD & costing transparency", "Packaging & trims sourcing", "Launch readiness reviews"],
    img: IMG.cardProcess,
  },
  {
    title: "Export programs",
    subtitle: "Global compliance",
    body: "Documentation and social audits aligned to how you sell — EU, UK, US, and APAC retail requirements in one operating system.",
    bullets: ["Audit-ready dossiers", "Restricted substance programs", "Duty & origin support"],
    img: IMG.heroSplit,
  },
];

const processSteps = [
  {
    step: "01",
    title: "Design intelligence",
    body: "Trend rooms, tech packs, and fabric libraries aligned to your brand guardrails — before a single yard is cut.",
    icon: Palette,
  },
  {
    step: "02",
    title: "Development",
    body: "Sampling cadence with visible gates: lab dip, fit, wash, and bulk risk reviews with sign-off owners on both sides.",
    icon: Layers,
  },
  {
    step: "03",
    title: "Manufacturing",
    body: "Knit, woven, and garment cells with inline QC, AQL discipline, and rework lanes that protect your launch date.",
    icon: Shield,
  },
  {
    step: "04",
    title: "Shipment",
    body: "Carton mapping, compliance labels, and logistics partners coordinated so product lands retail-ready.",
    icon: Truck,
  },
];

const proofStats = [
  { value: 180, suffix: "+", label: "Active partner programs" },
  { value: 42, suffix: "", label: "Destination markets" },
  { value: 12, suffix: "M+", label: "Units / year capacity" },
  { value: 30, suffix: "+", label: "Years on the floor" },
];

const editorialColumns = [
  {
    title: "Markets",
    lines: ["North America", "United Kingdom & EU", "Middle East", "India & APAC", "Australia"],
  },
  {
    title: "Categories",
    lines: ["Denim & bottoms", "Knit & jersey", "Wovens & shirting", "Outerwear", "Kidswear & basics"],
  },
  {
    title: "How we work",
    lines: ["Single P&L owner per program", "Weekly war-room visibility", "Sustainability scorecards", "Retail-audit readiness"],
  },
];

const testimonials = [
  {
    quote:
      "They speak retail — not just sewing. Our buyers get packs they can defend in a compliance review without us rewriting them.",
    role: "VP Sourcing — lifestyle brand",
  },
  {
    quote: "The difference is documentation. We finally have one thread from lab dip to carton that matches how we sell.",
    role: "Head of Production — EU retailer",
  },
  {
    quote: "When a launch moved up six weeks, Looma didn’t improvise — they showed us the trade-offs and executed.",
    role: "COO — contemporary label",
  },
];

const complianceItems = [
  "Restricted substance & RSL alignment per region",
  "Social & security audits with corrective action tracking",
  "Traceability from yarn lot to finished garment",
  "Energy & water metrics for ESG reporting",
];

const certMarquee = ["GOTS", "OEKO-TEX", "SEDEX", "WRAP", "GRS", "BCI", "ISO 9001", "Higg FEM", "SLCP"] as const;

function ShowcaseFilmBlock() {
  const [dead, setDead] = useState(false);
  const [ready, setReady] = useState(false);
  const [chainIdx, setChainIdx] = useState(0);

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_minmax(280px,340px)] lg:gap-12 lg:items-start">
      <div className="relative aspect-[21/9] min-h-[220px] overflow-hidden rounded-[2rem] border border-white/10 bg-void md:min-h-[280px]">
        <img
          src={IMG.heroSplit.src}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute inset-0 z-0 h-full w-full object-cover"
          width={1920}
          height={900}
          loading="lazy"
          decoding="async"
        />
        {!dead && (
          <video
            key={chainIdx}
            className={`absolute inset-0 z-[1] h-full w-full object-cover transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
            autoPlay
            muted
            loop
            playsInline
            poster={IMG.heroSplit.src}
            preload="metadata"
            onCanPlay={() => setReady(true)}
            onError={() => {
              setReady(false);
              setChainIdx((i) => {
                if (i + 1 >= HERO_VIDEO_CHAIN.length) {
                  setDead(true);
                  return i;
                }
                return i + 1;
              });
            }}
          >
            <source src={HERO_VIDEO_CHAIN[chainIdx].src} type={HERO_VIDEO_CHAIN[chainIdx].type} />
          </video>
        )}
        <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
        <div className="pointer-events-none absolute bottom-6 left-6 right-6 z-[3] md:bottom-10 md:left-10">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-looma-gold">Where craft meets display</p>
          <p className="mt-2 max-w-xl font-display text-xl font-semibold text-white md:text-2xl">
            Facility walk-through, finishing lines, and QC — the same reel can power hero, clients, and trade booths.
          </p>
        </div>
        <div className="absolute right-6 top-6 z-[3] flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md md:right-10 md:top-10">
          <Play className="h-6 w-6 text-white" aria-hidden />
        </div>
      </div>

      <aside className="flex flex-col justify-center rounded-3xl border border-black/5 bg-looma-band p-8 md:p-10">
        <p className="kit-label">On the floor</p>
        <h3 className="mt-4 font-display text-xl font-semibold text-looma-ink">Details buyers actually ask for</h3>
        <ul className="mt-6 space-y-4 text-sm leading-relaxed text-looma-muted">
          <li className="flex gap-3">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-grow" />
            Line-by-line capacity and bottleneck visibility before you commit POs.
          </li>
          <li className="flex gap-3">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-grow" />
            Photo and video documentation of critical processes — not generic stock footage.
          </li>
          <li className="flex gap-3">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-grow" />
            Sustainability and labor data structured for how your CSR team reports.
          </li>
        </ul>
        <Link
          to="/contact"
          className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-looma-gold"
        >
          Book a facility narrative call
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </aside>
    </div>
  );
}

export function Clients() {
  const reduce = useReducedMotion();

  return (
    <div>
      {/* Hero — aligned to SAPL headline + dense subcopy */}
      <section id="clients-intro" className="relative min-h-[78vh] overflow-hidden">
        <HeroVideoLayer posterSrc={IMG.heroMain.src} videoOpacity={0.36} />
        <AnimatedOrbs />
        <FilmGrain />
        <div className="absolute inset-0 z-[2] bg-gradient-to-b from-black/55 via-black/38 to-black/75" />
        <div className="relative z-10 flex min-h-[78vh] flex-col justify-end pb-16 pt-36 md:justify-center md:pb-28 md:pt-40">
          <div className="container-wide">
            <motion.div
              className="max-w-4xl"
              initial={reduce ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-looma-gold/95">Our clients</p>
              <h1 className="mt-5 font-display text-[clamp(2.1rem,5.5vw,4.25rem)] font-semibold leading-[1.06] tracking-tight text-white">
                Trusted by the best in the business
              </h1>
              <p className="mt-4 text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-white/55">
                Endorsed by visionary innovators
              </p>
              <p className="mt-8 max-w-2xl text-base leading-[1.75] text-white/82 md:text-lg">
                From fast retail to premium labels, we support brands across markets, categories, and continents — with
                programs sized for your doors, your calendars, and your sustainability story.
              </p>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/65 md:text-base">
                Every engagement gets a single commercial owner, a documented development path, and manufacturing cells
                that flex without breaking inspection gates.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="btn-shimmer inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-looma-ink shadow-lg"
                >
                  Start a program
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#clients-programs"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-8 py-3.5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  Explore what we&apos;ve made
                </a>
              </div>
            </motion.div>

            <motion.div
              className="mt-14 grid max-w-4xl grid-cols-2 gap-4 border-t border-white/15 pt-10 sm:grid-cols-4"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
            >
              {proofStats.map((s) => (
                <AnimatedStat
                  key={s.label}
                  value={s.value}
                  suffix={s.suffix}
                  label={s.label}
                  valueClassName="font-display text-2xl font-semibold text-white md:text-3xl"
                  labelClassName="mt-2 text-[0.58rem] font-semibold uppercase leading-snug tracking-[0.16em] text-white/45"
                />
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <ClientsStickyNav />

      {/* Editorial band — three columns of concrete detail */}
      <section id="clients-story" className="scroll-mt-32 border-y border-black/5 bg-looma-cream py-20 md:py-28">
        <div className="container-wide">
          <div className="grid gap-14 lg:grid-cols-[1.1fr_minmax(0,1fr)] lg:gap-20">
            <div>
              <p className="kit-label">Depth you can brief your board on</p>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-looma-ink md:text-4xl">
                One spine from concept to carton — with the granularity enterprise teams expect.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-looma-muted md:text-lg">
                Whether you ship twelve stores or twelve countries, we align sampling, bulk, compliance, and logistics to
                how you actually go to market — not how a generic vendor deck says you should.
              </p>
              <p className="mt-5 text-sm leading-relaxed text-looma-muted md:text-base">
                Looma operates as an extension of your studio and supply chain: shared calendars, shared risk reviews, and
                documentation structured for retail audits — so your teams spend less time chasing updates and more time
                selling product.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1 lg:gap-8">
              {editorialColumns.map((col) => (
                <div
                  key={col.title}
                  className="rounded-2xl border border-black/5 bg-white p-6 shadow-[0_20px_60px_-40px_rgba(15,20,25,0.2)]"
                >
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-looma-gold">{col.title}</p>
                  <ul className="mt-4 space-y-2.5 text-sm font-medium text-looma-ink/90">
                    {col.lines.map((line) => (
                      <li key={line} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-looma-gold/80" aria-hidden />
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partner logo grid — SAPL-style density */}
      <section id="clients-partners" className="scroll-mt-32 border-y border-black/5 bg-looma-ink py-12 md:py-16">
        <div className="container-wide text-center">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-white/45">Brands &amp; retail partners</p>
          <p className="mt-3 text-sm text-white/55 md:text-base">
            A representative slice of categories — replace with approved marks when your legal team is ready.
          </p>
        </div>
        <div className="mt-10 overflow-hidden md:overflow-visible">
          <div className="kit-marquee-track gap-12 md:hidden">
            {[...partnerRows, ...partnerRows].map((p, i) => (
              <div
                key={`${p.abbr}-${i}`}
                className="flex min-w-[200px] shrink-0 flex-col rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5 text-left"
              >
                <span className="font-display text-2xl font-semibold text-white">{p.abbr}</span>
                <span className="mt-2 text-sm font-medium text-white/90">{p.name}</span>
                <span className="mt-1 text-[0.65rem] uppercase tracking-[0.18em] text-white/40">{p.tag}</span>
              </div>
            ))}
          </div>
          <div className="hidden flex-wrap justify-center gap-4 px-4 md:flex">
            {partnerRows.map((p) => (
              <div
                key={p.abbr}
                className="flex min-w-[200px] max-w-[240px] flex-1 flex-col rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5 text-left transition hover:border-looma-gold/25 hover:bg-white/[0.07]"
              >
                <span className="font-display text-2xl font-semibold text-white">{p.abbr}</span>
                <span className="mt-2 text-sm font-medium text-white/90">{p.name}</span>
                <span className="mt-1 text-[0.65rem] uppercase tracking-[0.18em] text-white/40">{p.tag}</span>
              </div>
            ))}
          </div>
        </div>

        {/* SAPL-style name rhythm — minimal typographic strip */}
        <div className="container-wide mt-12 border-t border-white/10 pt-10">
          <p className="text-center text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-white/35">
            Also trusted alongside programs like
          </p>
          <motion.p
            className="mt-5 text-center font-display text-[clamp(0.85rem,2.5vw,1.15rem)] font-medium leading-relaxed tracking-[0.12em] text-white/55"
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Pacific Row · Marque Studio · Urban Thread · Kids Collective · Essential Co. · Freeform · Northwind
          </motion.p>
        </div>
      </section>

      {/* What we've made — tabbed “screens” + SAPL parallel copy */}
      <section id="clients-programs" className="container-wide scroll-mt-32 py-24 md:py-36">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="kit-label">What we&apos;ve made</p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-looma-ink md:text-5xl md:leading-tight">
            From sketches to storefronts
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-looma-muted">
            Across brands and seasons, we&apos;ve helped bring thousands of designs to life. This showcase highlights the
            range, versatility, and real-world impact of our manufacturing partnerships.
          </p>
          <p className="mt-5 text-sm leading-relaxed text-looma-muted md:text-base">
            Use these program archetypes as a starting point — in practice, most partners blend capabilities: premium
            construction with fast retail velocity, or sustainable fibers with export-grade documentation.
          </p>
        </motion.div>

        <ProgramsTabShowcase items={showcase} />
      </section>

      {/* Proof strip */}
      <section id="clients-proof" className="scroll-mt-32">
        <div className="container-wide py-12 md:py-16">
          <motion.div
            className="overflow-hidden rounded-[2rem] border border-black/5 bg-looma-ink"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid gap-10 px-8 py-12 md:grid-cols-2 md:items-center md:gap-16 md:px-14 md:py-16 lg:grid-cols-[1fr_1.2fr]">
              <div>
                <p className="kit-label text-looma-gold">Proof in practice</p>
                <h3 className="mt-4 font-display text-2xl font-semibold text-white md:text-3xl">
                  Numbers are only useful when they match how you operate.
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/55">
                  We publish capacity, lead times, and sustainability metrics in the same language your merchants and CSR
                  leads use — so approvals move faster at the desk and on the floor.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8 md:border-t-0 md:border-l md:pl-12 md:pt-0">
                {proofStats.map((s) => (
                  <AnimatedStat
                    key={`strip-${s.label}`}
                    value={s.value}
                    suffix={s.suffix}
                    label={s.label}
                    valueClassName="font-display text-2xl font-semibold text-white md:text-3xl"
                    labelClassName="mt-2 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-white/45"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process wave */}
      <section id="clients-process" className="scroll-mt-32 border-y border-black/5 bg-white py-24 md:py-32">
        <div className="container-wide">
          <div className="mx-auto max-w-2xl text-center">
            <p className="kit-label">How engagements run</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-looma-ink md:text-4xl">From first sketch to final shipment</h2>
            <p className="mt-5 text-sm leading-relaxed text-looma-muted md:text-base">
              Four gates every partner sees — whether you&apos;re launching a capsule or standing up a multi-year program.
            </p>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: reduce ? 0 : i * 0.06 }}
                className="relative rounded-3xl border border-black/5 bg-looma-band p-8 transition hover:border-looma-gold/20 hover:bg-white hover:shadow-xl"
              >
                <span className="font-display text-4xl font-semibold text-looma-gold/25">{step.step}</span>
                <div className="mt-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-black/5">
                  <step.icon className="h-5 w-5 text-looma-ink" strokeWidth={1.25} />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-looma-ink">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-looma-muted">{step.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance split */}
      <section id="clients-compliance" className="scroll-mt-32 bg-looma-cream py-24 md:py-32">
        <div className="container-wide grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div
            className="relative overflow-hidden rounded-[2rem] border border-black/5 shadow-2xl"
            initial={reduce ? false : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="aspect-[4/5] max-h-[560px] md:aspect-[3/4]">
              <SmartImage image={IMG.contactTailor} alt="Quality and compliance" priority={false} />
            </div>
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-black/55 p-5 backdrop-blur-md">
              <p className="flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-looma-gold">
                <Award className="h-4 w-4" />
                Audit-ready by design
              </p>
              <p className="mt-2 text-sm text-white/80">
                Data and photos your compliance team can drop into retailer templates — not screenshots from chat threads.
              </p>
            </div>
          </motion.div>
          <div>
            <p className="kit-label">Compliance &amp; responsibility</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-looma-ink md:text-4xl">
              The documentation layer global retail expects
            </h2>
            <p className="mt-6 text-base leading-relaxed text-looma-muted">
              Programs that ship across borders need more than a certificate on a wall. We structure evidence the way
              auditors and buyers actually read it — traceable, dated, and tied to production lots.
            </p>
            <ul className="mt-8 space-y-4">
              {complianceItems.map((line) => (
                <li key={line} className="flex gap-3 text-sm leading-relaxed text-looma-ink/90">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-grow" />
                  {line}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Globe2 className="h-8 w-8 text-looma-gold/70" aria-hidden />
              <p className="max-w-md text-sm text-looma-muted">
                Aligned to how EU, UK, and US retailers evaluate partners — with room to extend for your house rules.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="clients-voices" className="container-wide scroll-mt-32 py-24 md:py-32">
        <p className="text-center text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-looma-muted">Voices from the floor</p>
        <h2 className="mt-4 text-center font-display text-3xl font-semibold text-looma-ink md:text-4xl">What partners say</h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <motion.blockquote
              key={t.role}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col rounded-3xl border border-black/5 bg-looma-band p-8 shadow-[0_20px_60px_-45px_rgba(15,20,25,0.25)]"
            >
              <p className="flex-1 text-sm font-medium leading-relaxed text-looma-ink md:text-base">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-6 border-t border-black/5 pt-5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-looma-muted">
                {t.role}
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      {/* Where craft meets display — film + sidebar */}
      <section id="clients-film" className="scroll-mt-32 border-t border-black/5 bg-white py-24 md:py-32">
        <div className="container-wide">
          <div className="mx-auto max-w-3xl text-center">
            <p className="kit-label">Facility film</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-looma-ink md:text-4xl">Where craft meets display</h2>
            <p className="mt-5 text-sm leading-relaxed text-looma-muted md:text-base">
              The same reel can anchor your client page, trade show loop, and onboarding deck — swap in a dedicated file
              under <span className="text-looma-ink/80">public/videos</span> whenever your team is ready.
            </p>
          </div>
          <div className="mt-14">
            <ShowcaseFilmBlock />
          </div>
        </div>
      </section>

      {/* Cert strip */}
      <div className="border-y border-black/5 bg-looma-ink py-8">
        <div className="kit-marquee-track">
          {[...certMarquee, ...certMarquee].map((name, i) => (
            <span key={`${name}-${i}`} className="shrink-0 font-display text-base font-medium text-white/35 md:text-lg">
              {name}
            </span>
          ))}
        </div>
      </div>

      {/* Final CTA */}
      <section id="clients-contact" className="mesh-void scroll-mt-32 py-24 md:py-32">
        <div className="container-wide flex flex-col items-center text-center">
          <h2 className="max-w-2xl font-display text-2xl font-semibold text-white md:text-4xl">
            Bring your next season — with the detail your teams already expect
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/55 md:text-base">
            Share tech packs, door counts, sustainability targets, and launch dates. We&apos;ll return with capacity,
            timelines, and a clear manufacturing path — the same depth you see on this page, in your inbox.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="btn-shimmer inline-flex items-center gap-2 rounded-full px-10 py-4 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-looma-ink shadow-lg"
            >
              Schedule a conversation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition hover:bg-white/10"
            >
              View capabilities
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
