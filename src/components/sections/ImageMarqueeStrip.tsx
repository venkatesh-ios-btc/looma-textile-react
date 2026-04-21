import type { RemoteImage } from "@/lib/images";
import { SmartImage } from "@/components/media/SmartImage";

export type ImageMarqueeSlide = {
  image: RemoteImage;
  label: string;
};

type Props = {
  slides: readonly ImageMarqueeSlide[];
};

/**
 * Full-bleed horizontal image ticker (tall rounded tiles) — below the cert text marquee.
 */
export function ImageMarqueeStrip({ slides }: Props) {
  const doubled = [...slides, ...slides];

  return (
    <section className="relative overflow-hidden border-b border-looma-gold/15 bg-looma-band py-8 md:py-10" aria-label="Process and facility imagery">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-looma-band to-transparent md:w-24" aria-hidden />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-looma-band to-transparent md:w-24" aria-hidden />
      <div className="kit-marquee-track-images">
        {doubled.map((slide, i) => (
          <figure
            key={`${slide.image.src}-${i}`}
            className="relative h-[min(42vh,380px)] w-[200px] shrink-0 overflow-hidden rounded-2xl shadow-[0_12px_40px_-20px_rgba(15,20,25,0.2)] ring-1 ring-looma-ink/[0.08] sm:h-[min(46vh,440px)] sm:w-[240px] md:w-[260px]"
          >
            <SmartImage image={slide.image} alt={slide.label} showSkeleton={false} className="object-cover" />
          </figure>
        ))}
      </div>
    </section>
  );
}
