import { motion, useReducedMotion } from "motion/react";
import { Cpu, Layers, Package, Recycle, Ruler, Users } from "lucide-react";
import { HOW_WE_DELIVER_YOUTUBE_IDS, IMG } from "@/lib/images";

const items = [
  { icon: Layers, title: "End-to-end ownership", desc: "Design, development, bulk, and logistics — one accountable chain." },
  { icon: Cpu, title: "Global design intelligence", desc: "Trend rooms and tech packs tuned to your retail calendars." },
  { icon: Package, title: "Scalable manufacturing", desc: "Cells, shifts, and QA protocols that flex with your peaks." },
  { icon: Recycle, title: "Sustainable infrastructure", desc: "Energy, water, and fiber programs with published targets." },
  { icon: Ruler, title: "Category versatility", desc: "Knits, wovens, blends, and craft techniques under one roof." },
  { icon: Users, title: "People-first systems", desc: "Training, safety, and leadership pipelines that reduce churn." },
] as const;

/** Still posters when `prefers-reduced-motion` (matches card order). */
const cardPosters = [
  IMG.portfolio[3].src,
  IMG.portfolio[2].src,
  IMG.servicesHero.src,
  IMG.portfolio[1].src,
  IMG.portfolio[0].src,
  IMG.cardProcess.src,
] as const;

function youtubeCardEmbedSrc(videoId: string, autoplay: boolean) {
  const q = new URLSearchParams({
    autoplay: autoplay ? "1" : "0",
    mute: "1",
    loop: "1",
    playlist: videoId,
    controls: "0",
    modestbranding: "1",
    playsinline: "1",
    rel: "0",
  });
  return `https://www.youtube-nocookie.com/embed/${videoId}?${q}`;
}

function CardYoutubeBackdrop({ videoId, posterSrc, label }: { videoId: string; posterSrc: string; label: string }) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <img
        src={posterSrc}
        alt=""
        className="absolute inset-0 z-0 h-full w-full object-cover"
        width={800}
        height={600}
      />
    );
  }

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-looma-ink">
      <iframe
        title={label}
        src={youtubeCardEmbedSrc(videoId, true)}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        loading="lazy"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[135%] w-[135%] min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 border-0 sm:h-[130%] sm:w-[150%]"
      />
    </div>
  );
}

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
          {items.map((item, i) => {
            const videoId = HOW_WE_DELIVER_YOUTUBE_IDS[i];
            const posterSrc = cardPosters[i];
            return (
              <motion.div
                key={item.title}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5% 0px" }}
                transition={{ delay: reduce ? 0 : i * 0.06 }}
                className="group relative min-h-[240px] overflow-hidden rounded-2xl border border-white/10 shadow-[0_24px_60px_-28px_rgba(15,20,25,0.45)] transition hover:border-looma-gold/40 hover:shadow-lg sm:min-h-[260px]"
              >
                <CardYoutubeBackdrop videoId={videoId} posterSrc={posterSrc} label={item.title} />
                <div
                  className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-looma-ink via-looma-ink/78 to-looma-ink/45"
                  aria-hidden
                />
                <div className="relative z-10 flex h-full min-h-[240px] flex-col p-8 sm:min-h-[260px]">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 text-white shadow-sm ring-1 ring-white/35 backdrop-blur-sm transition">
                    <item.icon className="h-5 w-5" strokeWidth={1.25} />
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold text-white drop-shadow-sm">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/85 drop-shadow-sm">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
