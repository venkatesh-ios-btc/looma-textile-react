const items = ["GOTS", "OEKO-TEX", "SEDEX", "WRAP", "GRS", "BCI"];

/**
 * Infinite horizontal scroll — typical Elementor partner/cert strip.
 */
export function LogoMarquee() {
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-black/5 bg-looma-band py-8">
      <div className="kit-marquee-track">
        {doubled.map((name, i) => (
          <span
            key={`${name}-${i}`}
            className="shrink-0 font-display text-lg font-medium text-looma-ink/40 md:text-xl"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
