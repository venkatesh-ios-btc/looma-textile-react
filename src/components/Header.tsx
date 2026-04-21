import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";

export function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /** Routes with a full-bleed dark hero at the top (home uses a light fabric hero — ink nav at scroll 0). */
  const transparentTopRoutes = ["/", "/services", "/contact", "/clients"];
  const onDarkHero =
    transparentTopRoutes.includes(pathname) && !scrolled && pathname !== "/";

  const linkBase = "text-[0.8rem] font-medium tracking-wide transition-colors";
  const navLink = onDarkHero
    ? `${linkBase} text-white/90 hover:text-white`
    : `${linkBase} text-looma-ink/80 hover:text-looma-ink`;

  const navActive = (isActive: boolean) =>
    isActive ? (onDarkHero ? "!text-white" : "!text-looma-gold") : "";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        onDarkHero
          ? "border-b border-white/10 bg-gradient-to-b from-black/20 to-transparent shadow-[0_12px_40px_-20px_rgba(212,175,55,0.15)] backdrop-blur-[2px]"
          : "border-b border-looma-gold/15 bg-gradient-to-r from-white/95 via-amber-glow/40 to-mist/30 shadow-[0_8px_32px_-16px_rgba(212,175,55,0.18)] backdrop-blur-xl"
      }`}
    >
      <div className="container-wide flex h-[5rem] items-center justify-between gap-4">
        <Logo variant={onDarkHero ? "light" : "dark"} />

        <nav className="hidden items-center gap-7 xl:gap-9 lg:flex">
          <NavLink to="/" end className={({ isActive }) => `${navLink} ${navActive(isActive)}`}>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `${navLink} ${navActive(isActive)}`}>
            About
          </NavLink>
          <NavLink to="/services" className={({ isActive }) => `${navLink} ${navActive(isActive)}`}>
            Services
          </NavLink>
          <NavLink to="/clients" className={({ isActive }) => `${navLink} ${navActive(isActive)}`}>
            Clients
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `${navLink} ${navActive(isActive)}`}>
            Contact
          </NavLink>
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/contact"
            className="inline-flex items-center rounded-md bg-gradient-to-br from-looma-gold via-looma-gold to-looma-gold-hover px-6 py-2.5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-looma-ink shadow-sm ring-1 ring-looma-gold/40 transition hover:brightness-105"
          >
            Book An Appointment
          </Link>
        </div>

        <button
          type="button"
          className={`rounded-md p-2 lg:hidden ${onDarkHero ? "text-white" : "text-looma-ink"}`}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className={`border-t lg:hidden ${onDarkHero ? "border-white/10 bg-neutral-950/95" : "border-black/5 bg-white"}`}>
          <nav className="container-wide flex flex-col gap-1 py-5">
            {[
              ["/", "Home"],
              ["/about", "About"],
              ["/services", "Services"],
              ["/clients", "Clients"],
              ["/contact", "Contact"],
            ].map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-2 py-3 text-base font-medium ${onDarkHero ? "text-white/90" : "text-looma-ink"} ${isActive ? "text-looma-gold" : ""}`
                }
              >
                {label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center rounded-md bg-looma-gold px-6 py-3 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-looma-ink"
            >
              Book An Appointment
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
