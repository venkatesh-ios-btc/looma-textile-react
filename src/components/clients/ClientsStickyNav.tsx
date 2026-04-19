import { useCallback, useEffect, useState } from "react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { CLIENT_SECTIONS } from "@/components/clients/clientsNavConfig";

function scrollToSection(id: string) {
  if (id === "clients-intro") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function ClientsStickyNav() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<string>("clients-intro");

  useEffect(() => {
    const ids = CLIENT_SECTIONS.map((s) => s.id);
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0));
        if (visible[0]?.target?.id) {
          setActive(visible[0].target.id);
        }
      },
      { root: null, rootMargin: "-38% 0px -38% 0px", threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < 96) setActive("clients-intro");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onTab = useCallback((id: string) => {
    setActive(id);
    scrollToSection(id);
  }, []);

  return (
    <div className="sticky top-[5rem] z-40 border-b border-black/[0.06] bg-white/80 shadow-[0_8px_30px_-18px_rgba(15,20,25,0.25)] backdrop-blur-xl supports-[backdrop-filter]:bg-white/70">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-looma-gold/35 to-transparent" />
      <div className="container-wide flex items-center gap-3 py-3">
        <span className="hidden shrink-0 text-[0.58rem] font-bold uppercase tracking-[0.22em] text-looma-muted md:inline">
          Navigate
        </span>
        <LayoutGroup id="clients-nav">
          <nav
            className="scrollbar-hide flex flex-1 gap-1 overflow-x-auto pb-0.5 md:flex-wrap md:justify-center md:overflow-visible"
            aria-label="Clients page sections"
          >
            {CLIENT_SECTIONS.map(({ id, label }) => {
              const isOn = active === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onTab(id)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em] transition-colors md:px-5 ${
                    isOn ? "text-white" : "text-looma-ink/70 hover:text-looma-ink"
                  }`}
                >
                  {isOn && (
                    <motion.span
                      layoutId="clientsTabPill"
                      className="absolute inset-0 rounded-full bg-gradient-to-br from-looma-ink via-looma-ink to-[#1a1f26] shadow-[0_4px_20px_-6px_rgba(212,175,55,0.45)] ring-1 ring-looma-gold/25"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </nav>
        </LayoutGroup>
      </div>
    </div>
  );
}
