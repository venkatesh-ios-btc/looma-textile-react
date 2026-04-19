import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Clock, Mail, MapPin, MessageSquare, Phone, Send, Sparkles } from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/animation";
import { IMG } from "@/lib/images";
import { HeroVideoLayer } from "@/components/media/HeroVideoLayer";
import { SmartImage } from "@/components/media/SmartImage";
import { FilmGrain } from "@/components/effects/FilmGrain";
import { AnimatedOrbs } from "@/components/effects/AnimatedOrbs";

const contactChannels = [
  {
    icon: Mail,
    label: "Email",
    value: "Apavangowda03@gmail.com",
    href: "mailto:Apavangowda03@gmail.com",
    tint: "from-looma-gold/25 to-amber-500/10",
    iconBg: "bg-looma-gold/15 text-looma-ink",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 421 220 0000",
    href: "tel:+914212200000",
    tint: "from-blue-500/15 to-indigo-500/10",
    iconBg: "bg-blue-500/10 text-blue-800",
  },
  {
    icon: MapPin,
    label: "Studio",
    value: "Ground Floor, No.07, Seegehalli Gate, Opp to Rashi Residency, Magadi Main road, Bangalore - 562130 — Tirupur, TN 641604",
    href: "https://maps.google.com/?q=Tirupur+India",
    tint: "from-grow/20 to-emerald-500/10",
    iconBg: "bg-grow/12 text-grow",
  },
] as const;

const hours = [
  { day: "Mon – Fri", time: "9:00 — 18:30 IST" },
  { day: "Sat", time: "10:00 — 14:00 IST" },
  { day: "Sun", time: "Closed" },
];

export function Contact() {
  const [sent, setSent] = useState(false);
  const reduce = useReducedMotion();

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    (e.target as HTMLFormElement).reset();
    window.setTimeout(() => setSent(false), 5000);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[min(52vh,520px)] overflow-hidden md:min-h-[480px]">
        <HeroVideoLayer posterSrc={IMG.contactHero.src} videoOpacity={0.32} />
        <AnimatedOrbs />
        <FilmGrain />
        <div className="absolute inset-0 z-[2] bg-gradient-to-br from-black/60 via-black/45 to-[#0f1419]/85" />
        <div className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_80%_60%_at_70%_20%,rgba(212,175,55,0.15),transparent_55%)]" />
        <div className="relative z-10 flex min-h-[min(52vh,520px)] flex-col justify-end px-0 pb-12 pt-28 md:min-h-[480px] md:justify-center md:pb-16 md:pt-32">
          <div className="container-wide">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl"
            >
              <p className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-looma-gold/95">
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                Looma Atelier
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.5rem,7vw,4.5rem)] font-semibold leading-[1.02] tracking-tight text-white drop-shadow-sm">
                Let&apos;s weave what&apos;s next.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/78 md:text-lg">
                Share programs, calendars, and sustainability goals — we&apos;ll reply with capacity, sampling windows, and a
                clear path to bulk.
              </p>
              <div className="mt-8 h-px w-24 bg-gradient-to-r from-looma-gold via-looma-gold/50 to-transparent" />
            </motion.div>
            <motion.p
              className="mt-10 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-white/55"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Link to="/" className="transition hover:text-white">
                Home
              </Link>
              <span className="mx-2 text-looma-gold">×</span>
              <span className="text-white/90">Contact</span>
            </motion.p>
          </div>
        </div>
      </section>

      {/* Main */}
      <section className="mesh-soft border-y border-black/[0.04] py-16 md:py-28">
        <div className="container-wide grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 xl:gap-20">
          {/* Left column */}
          <div className="flex flex-col gap-10">
            <motion.div
              initial={reduce ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-1 rounded-[1.75rem] bg-gradient-to-br from-looma-gold/35 via-white/40 to-blue-500/20 opacity-90 blur-sm" />
              <div className="relative overflow-hidden rounded-[1.65rem] shadow-[0_32px_80px_-40px_rgba(15,20,25,0.45)] ring-1 ring-black/5">
                <div className="aspect-[4/5] w-full min-h-[300px] md:min-h-[440px]">
                  <SmartImage image={IMG.contactTailor} alt="Looma atelier" priority />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-6 md:p-8">
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.22em] text-looma-gold">Visit by appointment</p>
                  <p className="mt-2 font-display text-lg font-semibold text-white">Tirupur campus &amp; sampling rooms</p>
                </div>
              </div>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-1">
              {contactChannels.map((ch, i) => (
                <motion.a
                  key={ch.label}
                  href={ch.href}
                  target={ch.href.startsWith("http") ? "_blank" : undefined}
                  rel={ch.href.startsWith("http") ? "noreferrer" : undefined}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: reduce ? 0 : i * 0.06 }}
                  className={`group flex gap-4 rounded-2xl border border-black/5 bg-gradient-to-br ${ch.tint} p-5 shadow-sm ring-1 ring-white/60 transition hover:-translate-y-0.5 hover:shadow-md`}
                >
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${ch.iconBg}`}>
                    <ch.icon className="h-5 w-5" strokeWidth={1.35} />
                  </span>
                  <div>
                    <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-looma-muted">{ch.label}</p>
                    <p className="mt-1 text-sm font-semibold text-looma-ink group-hover:text-looma-gold-dim">{ch.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-black/5 bg-white/70 p-6 shadow-sm backdrop-blur-sm md:p-7"
            >
              <p className="flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-looma-muted">
                <Clock className="h-4 w-4 text-looma-gold" />
                Response &amp; hours
              </p>
              <p className="mt-3 text-sm leading-relaxed text-looma-muted">
                We aim to respond within <span className="font-semibold text-looma-ink">one business day</span> for new
                inquiries. Complex RFQs may take a little longer — we&apos;ll tell you upfront.
              </p>
              <ul className="mt-5 space-y-2 border-t border-black/5 pt-5 text-sm">
                {hours.map((h) => (
                  <li key={h.day} className="flex justify-between gap-4 text-looma-ink/90">
                    <span className="text-looma-muted">{h.day}</span>
                    <span className="font-medium tabular-nums">{h.time}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Form */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-looma-gold/35 via-white to-blue-500/25 p-px shadow-[0_40px_100px_-50px_rgba(212,175,55,0.35)]">
              <div className="h-full w-full rounded-[calc(2rem-1px)] bg-white/95 backdrop-blur-md" />
            </div>
            <div className="relative rounded-[2rem] p-8 md:p-10 lg:p-12">
              <div className="flex items-start gap-3">
                <span className="mt-1 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-looma-gold/25 to-looma-gold/5 text-looma-ink shadow-inner ring-1 ring-looma-gold/20">
                  <MessageSquare className="h-5 w-5" strokeWidth={1.35} />
                </span>
                <div>
                  <p className="kit-label">Write to us</p>
                  <h2 className="mt-3 font-display text-2xl font-semibold text-looma-ink md:text-3xl">
                    Start the conversation
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-looma-muted md:text-base">
                    Tell us what you&apos;re building — fabric, garment, or full package — and what success looks like on
                    your side.
                  </p>
                </div>
              </div>

              <motion.form
                onSubmit={onSubmit}
                className="mt-10 space-y-6"
                variants={staggerContainer(reduce, 0.05)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <motion.div variants={staggerItem(reduce)}>
                  <label className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-looma-muted">
                    Inquiry type *
                  </label>
                  <select
                    name="inquiry"
                    required
                    defaultValue=""
                    className="mt-2 w-full cursor-pointer rounded-xl border border-black/10 bg-amber-glow/30 px-4 py-3 text-sm text-looma-ink outline-none transition focus:border-looma-gold focus:bg-white focus:ring-2 focus:ring-looma-gold/25"
                  >
                    <option value="" disabled>
                      Select…
                    </option>
                    <option>New program / RFQ</option>
                    <option>Sampling &amp; development</option>
                    <option>Bulk / capacity</option>
                    <option>Sustainability &amp; compliance</option>
                    <option>Facility visit</option>
                    <option>Other</option>
                  </select>
                </motion.div>

                {[
                  { label: "Full name", name: "name", req: true },
                  { label: "Company / brand", name: "company", req: false },
                  { label: "Phone", name: "phone", req: true },
                  { label: "Email", name: "email", type: "email", req: true },
                ].map((f) => (
                  <motion.div key={f.name} variants={staggerItem(reduce)}>
                    <label className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-looma-muted">
                      {f.label}
                      {f.req ? " *" : ""}
                    </label>
                    <input
                      name={f.name}
                      type={f.type ?? "text"}
                      required={f.req}
                      className="mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-looma-muted/50 focus:border-looma-gold focus:ring-2 focus:ring-looma-gold/20"
                      placeholder={f.name === "company" ? "Optional" : undefined}
                    />
                  </motion.div>
                ))}

                <motion.div variants={staggerItem(reduce)}>
                  <label className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-looma-muted">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    className="mt-2 w-full resize-none rounded-xl border border-black/10 bg-mist/40 px-4 py-3 text-sm outline-none transition focus:border-looma-gold focus:bg-white focus:ring-2 focus:ring-looma-gold/20"
                    placeholder="Season, categories, volumes, markets, certifications…"
                  />
                </motion.div>

                <motion.div variants={staggerItem(reduce)} className="flex flex-wrap items-center gap-4 pt-2">
                  <motion.button
                    type="submit"
                    whileHover={reduce ? undefined : { scale: 1.02 }}
                    whileTap={reduce ? undefined : { scale: 0.98 }}
                    className="btn-shimmer inline-flex items-center gap-2 rounded-full px-10 py-4 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-looma-ink shadow-lg"
                  >
                    Send message
                    <Send className="h-4 w-4" />
                  </motion.button>
                  <p className="text-xs text-looma-muted">
                    By sending, you agree we may store your details to respond — no spam.
                  </p>
                </motion.div>

                <AnimatePresence>
                  {sent && (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="rounded-xl border border-grow/25 bg-grow-soft px-4 py-3 text-sm font-medium text-grow"
                    >
                      Thank you — we&apos;ll reply shortly.
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.form>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
