import { useState } from "react";
import { Play } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { HERO_VIDEO_CHAIN, IMG } from "@/lib/images";

export function ShowreelSection() {
  const reduce = useReducedMotion();
  const [videoDead, setVideoDead] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [chainIdx, setChainIdx] = useState(0);

  return (
    <section id="showreel" className="mesh-void relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(212,175,55,0.18),transparent_60%)]" aria-hidden />
      <div className="container-wide relative z-10">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="kit-label">Showreel</p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-white md:text-4xl">
            Crafting the future of fashion — on the floor and on film.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/55 md:text-base">
            Facility loop streams from a public sample reel; poster and controls stay usable if playback is blocked.
          </p>
        </motion.div>

        <motion.div
          className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-3xl border border-looma-gold/25 bg-black shadow-[0_40px_80px_-40px_rgba(212,175,55,0.2)] ring-2 ring-indigo-500/20"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: reduce ? 0 : 0.08 }}
        >
          <div className="relative aspect-video">
            <img
              src={IMG.heroMain.src}
              alt=""
              referrerPolicy="no-referrer"
              className="absolute inset-0 z-0 h-full w-full object-cover"
              width={1920}
              height={1080}
              loading="lazy"
              decoding="async"
            />
            {!videoDead && (
              <video
                key={chainIdx}
                className={`absolute inset-0 z-[1] h-full w-full object-cover transition-opacity duration-500 ${videoReady ? "opacity-100" : "opacity-0"}`}
                controls
                playsInline
                poster={IMG.heroMain.src}
                preload="metadata"
                onCanPlay={() => setVideoReady(true)}
                onError={() => {
                  setVideoReady(false);
                  setChainIdx((i) => {
                    if (i + 1 >= HERO_VIDEO_CHAIN.length) {
                      setVideoDead(true);
                      return i;
                    }
                    return i + 1;
                  });
                }}
              >
                <source src={HERO_VIDEO_CHAIN[chainIdx].src} type={HERO_VIDEO_CHAIN[chainIdx].type} />
              </video>
            )}
            <div className="pointer-events-none absolute left-6 top-6 z-[2] flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-md">
              <Play className="h-3.5 w-3.5 text-looma-gold" aria-hidden />
              Facility &amp; craft
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
