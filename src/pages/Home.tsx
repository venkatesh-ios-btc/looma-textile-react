import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { IMG } from "@/lib/images";
import { Reveal } from "@/components/motion/Reveal";
import { AnimatedStat } from "@/components/motion/AnimatedStat";
import { HeroGlassVideoCard } from "@/components/media/HeroGlassVideoCard";
import { HeroVideoLayer } from "@/components/media/HeroVideoLayer";
import { SmartImage } from "@/components/media/SmartImage";
import { FilmGrain } from "@/components/effects/FilmGrain";
import { BentoPillars } from "@/components/sections/BentoPillars";
import { ImageMarqueeStrip } from "@/components/sections/ImageMarqueeStrip";
import { MegaStats } from "@/components/sections/MegaStats";
import { GrowBand } from "@/components/sections/GrowBand";
import { FootprintStrip } from "@/components/sections/FootprintStrip";
import { HowWeDeliver } from "@/components/sections/HowWeDeliver";
import { ShowreelSection } from "@/components/sections/ShowreelSection";
import { TestimonialCarousel } from "@/components/sections/TestimonialCarousel";

const portfolio = [
  { title: "Heritage Weave Collection", year: "2022", image: IMG.portfolio[0] },
  { title: "Atelier X Maison Verre", year: "2023", image: IMG.portfolio[1] },
  { title: "The Conscious Thread", year: "2023", image: IMG.portfolio[2] },
  { title: "Looma x Armon Studio", year: "2024", image: IMG.portfolio[3] },
];

const marquee = ["GOTS", "OEKO-TEX", "SEDEX", "WRAP", "GRS", "BCI", "ISO 9001", "Cradle to Cradle"];

const processMarqueeSlides = [
  { image: IMG.cardProcess, label: "Design and sampling" },
  { image: IMG.servicesHero, label: "Manufacturing floor" },
  { image: IMG.portfolio[1], label: "Atelier fabrics" },
  { image: IMG.portfolio[2], label: "Garment programs" },
  { image: IMG.heroSplit, label: "Facility and craft" },
  { image: IMG.ctaSpools, label: "Materials and yarn" },
] as const;

const heroStats = [
  { value: 12, suffix: "M+", label: "Garments / yr" },
  { value: 180, suffix: "+", label: "Partners" },
  { value: 42, suffix: "", label: "Countries" },
  { value: 30, suffix: "+", label: "Years" },
];

export function Home() {
  const reduce = useReducedMotion();

  return (
    <>
      {/* Hero — SAPL / Texport–inspired: bold promise + proof strip */}
      <section className="relative flex min-h-screen flex-col overflow-hidden">
        <div className="absolute inset-0 z-0">
          <HeroVideoLayer posterSrc={IMG.heroHome.src} videoOpacity={0} />
          <motion.div
            className="absolute inset-0 will-change-transform"
            animate={reduce ? { scale: 1 } : { scale: [1, 1.04, 1] }}
            transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
            style={{ zIndex: 0 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/50 via-white/10 to-white/45" />
          </motion.div>
        </div>
        <FilmGrain />
        <div className="absolute inset-0 z-[2] bg-gradient-to-b from-white/35 via-transparent to-white/40" />

        <div className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-center px-4 pb-6 pt-28 text-center">
          <motion.div
            className="w-full max-w-5xl"
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.p
              className="mb-6 text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-looma-gold/90"
              initial={reduce ? false : { opacity: 0, letterSpacing: "0.5em" }}
              animate={{ opacity: 1, letterSpacing: "0.28em" }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Looma Textile Atelier
            </motion.p>
            <h1 className="font-display text-[clamp(2.5rem,10vw,7rem)] font-semibold leading-[1.02] tracking-tight text-looma-ink drop-shadow-[0_2px_32px_rgba(255,255,255,0.85)] md:text-[clamp(3.5rem,14vw,10rem)] md:leading-[0.95]">
              <motion.span
                className="mx-auto block max-w-5xl"
                initial={reduce ? false : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                Crafting the future of fashion
              </motion.span>
            </h1>
            <motion.p
              className="mx-auto mt-8 max-w-lg text-sm leading-relaxed text-looma-ink/75 md:text-base"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.6 }}
            >
              Precision, purpose, and scale — from concept and sampling to bulk and compliance-ready shipment.
            </motion.p>
            <motion.div
              className="mt-10 flex flex-wrap justify-center gap-4"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/services"
                  className="btn-shimmer inline-flex items-center gap-2 rounded-full px-10 py-4 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-looma-ink shadow-lg"
                >
                  Explore capabilities
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <a
                  href="#hero-video"
                  className="inline-flex items-center gap-2 rounded-full border border-looma-ink/20 bg-looma-ink/[0.06] px-8 py-4 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-looma-ink backdrop-blur-sm transition hover:bg-looma-ink/10"
                >
                  <Play className="h-4 w-4" /> Watch story
                </a>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-transparent px-6 py-4 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-looma-ink/85 underline-offset-4 transition hover:text-looma-ink hover:underline"
                >
                  Book an appointment
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.p
            className="mt-10 flex w-full max-w-5xl items-center gap-2 self-start px-2 text-left text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-looma-ink/85 md:mt-12 md:px-0"
            initial={reduce ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-looma-gold" aria-hidden />
            Every fiber tells a story
          </motion.p>
        </div>

        {/* Glass showreel — bottom-right of hero, above stats strip */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[5rem] z-20 flex items-end justify-end p-4 pb-44 sm:pb-40 md:p-8 md:pb-36">
          <div className="pointer-events-auto w-full max-w-[min(320px,calc(100vw-2rem))]">
            <HeroGlassVideoCard posterSrc={IMG.heroHome.src} />
          </div>
        </div>

        <motion.div
          className="relative z-10 w-full shrink-0 border-t border-looma-gold/25 bg-gradient-to-t from-white/80 via-white/60 to-white/70 backdrop-blur-md"
          initial={reduce ? false : { y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <div className="container-wide grid grid-cols-2 gap-6 py-8 sm:grid-cols-4">
            {heroStats.map((s) => (
              <AnimatedStat
                key={s.label}
                value={s.value}
                suffix={s.suffix}
                label={s.label}
                valueClassName="font-display text-3xl font-semibold text-looma-ink md:text-4xl"
                labelClassName="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-looma-ink/50"
              />
            ))}
          </div>
        </motion.div>
      </section>

      {/* Cert strip */}
      <div className="relative overflow-hidden border-y border-looma-gold/25 bg-gradient-to-r from-[#050608] via-looma-ink to-[#0c1018] py-7">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_100%_at_50%_0%,rgba(212,175,55,0.12),transparent_55%)]" aria-hidden />
        <div className="kit-marquee-track">
          {[...marquee, ...marquee].map((name, i) => {
            const hues = [
              "text-looma-gold/55",
              "text-sky-400/50",
              "text-emerald-400/45",
              "text-violet-400/45",
              "text-amber-400/50",
              "text-blue-400/45",
              "text-teal-400/40",
              "text-looma-gold/45",
            ];
            return (
              <span
                key={`${name}-${i}`}
                className={`shrink-0 font-display text-lg font-semibold md:text-xl ${hues[i % hues.length]}`}
              >
                {name}
              </span>
            );
          })}
        </div>
      </div>

      <ImageMarqueeStrip slides={processMarqueeSlides} />

      <BentoPillars />
      <ShowreelSection />
      <MegaStats />
      <HowWeDeliver />
      <GrowBand />
      <FootprintStrip />

      {/* Portfolio */}
      <section className="mesh-canvas relative border-y border-looma-gold/10 py-24 md:py-32">
        <div className="pointer-events-none absolute inset-0 opacity-[0.55]" aria-hidden>
          <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-looma-gold/20 blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-indigo-400/15 blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[90px]" />
        </div>
        <Reveal className="container-wide text-center">
          <p className="kit-label">Collections</p>
          <h2 className="mt-4 font-display text-3xl font-semibold md:text-5xl">Selected work</h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm text-looma-muted md:text-base">
            A glimpse of capsules, collaborations, and fabric programs — each with a clear story and a measurable outcome.
          </p>
        </Reveal>
        <div className="container-wide mt-16 grid gap-x-12 gap-y-16 md:grid-cols-2">
          {portfolio.map((p, i) => (
            <motion.article
              key={p.title}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ delay: reduce ? 0 : i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-[1.35rem] shadow-[0_20px_60px_-25px_rgba(0,0,0,0.35)] ring-1 ring-looma-gold/15 ring-offset-2 ring-offset-transparent transition-shadow duration-500 group-hover:shadow-[0_32px_80px_-30px_rgba(197,160,89,0.35)] group-hover:ring-looma-gold/35">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[1.35rem]">
                  <motion.div className="h-full w-full" whileHover={reduce ? undefined : { scale: 1.06 }} transition={{ duration: 0.65 }}>
                    <SmartImage image={p.image} alt={p.title} priority={i === 0} />
                  </motion.div>
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
              <div className="mt-6 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-lg font-semibold text-looma-ink transition-colors group-hover:text-looma-gold md:text-xl">
                  {p.title}
                </h3>
                <span className="font-display text-lg font-semibold tabular-nums text-looma-muted">{p.year}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <TestimonialCarousel />

      {/* CTA */}
      <section className="relative min-h-[480px] overflow-hidden md:min-h-[540px]">
        <HeroVideoLayer posterSrc={IMG.ctaSpools.src} videoOpacity={0.3} />
        <FilmGrain />
        <div className="absolute inset-0 z-[2] bg-gradient-to-r from-black/75 via-indigo-950/40 to-emerald-950/30" />
        <motion.div
          className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_top_right,_rgba(197,160,89,0.2),_transparent_55%)]"
          aria-hidden
        />
        <div className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_bottom_left,_rgba(52,211,153,0.08),_transparent_50%)]" aria-hidden />
        <div className="relative z-10 flex min-h-[480px] items-center md:min-h-[540px]">
          <div className="container-wide ml-auto flex w-full max-w-xl flex-col items-start py-20 md:py-28 lg:pl-[40%]">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
            >
              <p className="kit-label">
                <span className="text-looma-gold">||</span> Get In Touch
              </p>
              <h2 className="mt-5 font-display text-3xl font-semibold text-white md:text-4xl lg:text-[2.75rem]">
                Let&apos;s weave something new
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-white/80 md:text-base">
                Partner with Looma to transform ideas into textiles — crafted with precision, compliance, and purpose.
              </p>
              <motion.div className="mt-10" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/contact"
                  className="btn-shimmer inline-flex items-center gap-2 rounded-full px-10 py-4 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-looma-ink shadow-lg"
                >
                  Start your project
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
