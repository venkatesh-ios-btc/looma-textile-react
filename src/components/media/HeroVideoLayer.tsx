import { useEffect, useRef, useState } from "react";
import { HERO_VIDEO_CHAIN } from "@/lib/images";

type Props = {
  /** Shown under video or when video missing */
  posterSrc: string;
  className?: string;
  /** 0–1 blend of video over poster */
  videoOpacity?: number;
};

/**
 * Remote hero video with poster; tries each URL in order on `error` (multiple `<source>` MP4s do not
 * fall back on network failure). Poster always paints first; video fades in on `canPlay`.
 */
function HeroVideoInner({ posterSrc, className = "", videoOpacity = 0.45 }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [hasVideo, setHasVideo] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const [chainIdx, setChainIdx] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onErr = () => {
      setVideoReady(false);
      setChainIdx((i) => {
        if (i + 1 >= HERO_VIDEO_CHAIN.length) {
          setHasVideo(false);
          return i;
        }
        return i + 1;
      });
    };
    el.addEventListener("error", onErr);
    return () => el.removeEventListener("error", onErr);
  }, [chainIdx]);

  return (
    <div
      className={`absolute inset-0 z-0 ${className}`}
      style={{
        backgroundImage: `url(${posterSrc})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <img
        src={posterSrc}
        alt=""
        referrerPolicy="no-referrer"
        className="absolute inset-0 z-0 h-full w-full object-cover"
        width={1920}
        height={1080}
        fetchPriority="high"
        decoding="async"
      />
      {hasVideo && (
        <video
          key={chainIdx}
          ref={ref}
          className="absolute inset-0 z-[1] h-full w-full object-cover transition-opacity duration-700"
          style={{ opacity: videoReady ? videoOpacity : 0 }}
          autoPlay
          muted
          loop
          playsInline
          poster={posterSrc}
          preload="metadata"
          aria-hidden
          onCanPlay={() => setVideoReady(true)}
        >
          <source src={HERO_VIDEO_CHAIN[chainIdx].src} type={HERO_VIDEO_CHAIN[chainIdx].type} />
        </video>
      )}
    </div>
  );
}

export function HeroVideoLayer(props: Props) {
  return <HeroVideoInner key={props.posterSrc} {...props} />;
}
