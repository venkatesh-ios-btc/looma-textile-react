import { useCallback, useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { HERO_LOCAL_SHOWREEL, HERO_VIDEO_CHAIN } from "@/lib/images";

type Props = {
  posterSrc: string;
};

type SourceKind = "mov" | "mp4" | "remote";

/**
 * Compact glass video tile (reference: frosted panel + preview + play + “watch full” link).
 * Local file: `public/videos/hero-showreel.mov` or `hero-showreel.mp4` — then remote chain on error.
 */
export function HeroGlassVideoCard({ posterSrc }: Props) {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(reduce);
  const [dead, setDead] = useState(false);
  const [sourceKind, setSourceKind] = useState<SourceKind>("mov");
  const [remoteIdx, setRemoteIdx] = useState(0);

  const tryPlay = useCallback(() => {
    const el = videoRef.current;
    if (!el || reduce) return;
    void el.play().catch(() => setPaused(true));
  }, [reduce]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || reduce) return;
    void el.play().catch(() => setPaused(true));
  }, [sourceKind, remoteIdx, reduce]);

  const advanceSource = () => {
    if (dead) return;
    if (sourceKind === "mov") {
      setSourceKind("mp4");
      return;
    }
    if (sourceKind === "mp4") {
      setSourceKind("remote");
      setRemoteIdx(0);
      return;
    }
    setRemoteIdx((i) => {
      if (i + 1 >= HERO_VIDEO_CHAIN.length) {
        setDead(true);
        return i;
      }
      return i + 1;
    });
  };

  const toggle = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
    } else {
      el.pause();
    }
  };

  const currentSrc =
    sourceKind === "mov"
      ? HERO_LOCAL_SHOWREEL.mov
      : sourceKind === "mp4"
        ? HERO_LOCAL_SHOWREEL.mp4
        : HERO_VIDEO_CHAIN[remoteIdx]?.src;
  const currentType =
    sourceKind === "remote" ? HERO_VIDEO_CHAIN[remoteIdx]?.type : sourceKind === "mov" ? "video/quicktime" : "video/mp4";

  if (dead || !currentSrc || !currentType) {
    return (
      <motion.div
        id="hero-video"
        className="w-full max-w-[320px] rounded-[1.75rem] border border-white/55 bg-gradient-to-b from-white/35 to-white/15 p-3 shadow-[0_28px_70px_-24px_rgba(15,20,25,0.35)] backdrop-blur-2xl ring-1 ring-looma-ink/[0.06]"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: reduce ? 0 : 0.75, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative aspect-video overflow-hidden rounded-2xl ring-1 ring-white/50">
          <img src={posterSrc} alt="" className="h-full w-full object-cover" width={640} height={360} />
          <a
            href="#showreel"
            className="absolute inset-0 flex items-center justify-center bg-black/20 transition hover:bg-black/30"
            aria-label="Open full showreel"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-lg ring-2 ring-white/80">
              <Play className="ml-1 h-7 w-7 text-looma-ink" fill="currentColor" strokeWidth={0} aria-hidden />
            </span>
          </a>
        </div>
        <a
          href="#showreel"
          className="mt-1 block py-3 text-center text-[0.68rem] font-bold uppercase tracking-[0.22em] text-looma-ink/90 transition hover:text-looma-ink"
        >
          Watch full video
        </a>
      </motion.div>
    );
  }

  return (
    <motion.div
      id="hero-video"
      className="w-full max-w-[320px] rounded-[1.75rem] border border-white/55 bg-gradient-to-b from-white/35 to-white/15 p-3 shadow-[0_28px_70px_-24px_rgba(15,20,25,0.35)] backdrop-blur-2xl ring-1 ring-looma-ink/[0.06]"
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: reduce ? 0 : 0.75, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="group relative aspect-video overflow-hidden rounded-2xl ring-1 ring-white/50">
        <video
          key={`${sourceKind}-${remoteIdx}`}
          ref={videoRef}
          className="absolute inset-0 z-0 h-full w-full object-cover"
          poster={posterSrc}
          muted
          loop
          playsInline
          preload="metadata"
          autoPlay={!reduce}
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
          onError={advanceSource}
          onLoadedData={() => {
            if (!reduce) tryPlay();
          }}
        >
          <source src={currentSrc} type={currentType} />
        </video>
        <button
          type="button"
          onClick={toggle}
          className={`absolute inset-0 z-10 flex cursor-pointer items-center justify-center transition-opacity duration-300 ${
            paused ? "bg-black/25 opacity-100" : "bg-transparent opacity-0 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none"
          }`}
          aria-label={paused ? "Play video" : "Pause video"}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-lg ring-2 ring-white/80">
            <Play className="ml-1 h-7 w-7 text-looma-ink" fill="currentColor" strokeWidth={0} aria-hidden />
          </span>
        </button>
      </div>
      <a
        href="#showreel"
        className="mt-1 block py-3 text-center text-[0.68rem] font-bold uppercase tracking-[0.22em] text-looma-ink/90 transition hover:text-looma-ink"
      >
        Watch full video
      </a>
    </motion.div>
  );
}
