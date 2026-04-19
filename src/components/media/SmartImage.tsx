import { useMemo, useState } from "react";
import { motion } from "motion/react";
import type { RemoteImage } from "@/lib/images";

type BaseProps = {
  alt: string;
  className?: string;
  showSkeleton?: boolean;
  /** Above-the-fold: eager load + high fetch priority (fixes invisible hero tiles in some browsers). */
  priority?: boolean;
};

type Props = BaseProps &
  (
    | { src: string; fallbacks?: readonly string[] }
    | { image: RemoteImage }
  );

function isRemote(p: Props): p is BaseProps & { image: RemoteImage } {
  return "image" in p && p.image !== undefined;
}

type FrameProps = {
  url: string;
  alt: string;
  className: string;
  showSkeleton: boolean;
  priority: boolean;
  onFailedUrl: () => void;
};

/** One URL attempt — remounts when `url` changes so load state stays correct. */
function ImageFrame({ url, alt, className, showSkeleton, priority, onFailedUrl }: FrameProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {showSkeleton && !loaded && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-looma-ink/30 via-looma-gold/15 to-looma-ink/40"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        />
      )}
      <img
        src={url}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"} ${className}`}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        {...(priority ? { fetchPriority: "high" as const } : {})}
        onLoad={() => setLoaded(true)}
        onError={onFailedUrl}
      />
    </>
  );
}

/**
 * Images fade in after load. Optional **fallback URLs** try the next CDN if a request errors.
 */
function SmartImageInner(props: Props) {
  const { alt, className = "", showSkeleton = true, priority = false } = props;
  const src = isRemote(props) ? props.image.src : props.src;
  const extra = isRemote(props) ? props.image.fallbacks : props.fallbacks;
  const chain = useMemo(() => [src, ...(extra ?? [])], [src, extra]);

  const [idx, setIdx] = useState(0);
  const [dead, setDead] = useState(false);

  const current = chain[Math.min(idx, chain.length - 1)] ?? src;

  return (
    <div className="relative h-full min-h-[12rem] w-full overflow-hidden bg-looma-ink/[0.04]">
      {!dead ? (
        <ImageFrame
          key={current}
          url={current}
          alt={alt}
          className={className}
          showSkeleton={showSkeleton}
          priority={priority}
          onFailedUrl={() => {
            setIdx((i) => {
              if (i + 1 >= chain.length) {
                setDead(true);
                return i;
              }
              return i + 1;
            });
          }}
        />
      ) : (
        <div className="flex h-full min-h-[12rem] w-full items-center justify-center bg-gradient-to-br from-looma-ink/20 to-looma-ink/40 text-center text-xs text-looma-muted">
          Unable to load image
        </div>
      )}
    </div>
  );
}

export function SmartImage(props: Props) {
  const k = isRemote(props) ? props.image.src : props.src;
  return <SmartImageInner key={k} {...props} />;
}
