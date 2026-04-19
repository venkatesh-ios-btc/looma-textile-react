import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-gradient-to-b from-[#0a0d14] via-looma-footer to-black text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-looma-gold/45 to-transparent" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 50% at 20% 0%, rgba(212, 175, 55, 0.12), transparent), radial-gradient(ellipse 60% 40% at 90% 100%, rgba(99, 102, 241, 0.1), transparent)",
        }}
      />
      <div className="container-wide relative z-10 grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        <div>
          <p className="font-display text-lg font-semibold">Looma</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            Textiles beyond the surface — woven with precision and patience for brands worldwide.
          </p>
        </div>
        <div>
          <p className="font-display text-sm font-semibold">Quick Links</p>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            <li>
              <Link to="/about" className="hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-white">
                Services
              </Link>
            </li>
            <li>
              <Link to="/clients" className="hover:text-white">
                Clients
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-display text-sm font-semibold">Services</p>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            <li>Textile Development</li>
            <li>Custom Weaving</li>
            <li>Fabric Dyeing</li>
            <li>Garment Production</li>
          </ul>
        </div>
        <div>
          <p className="font-display text-sm font-semibold">Contact Us</p>
          <p className="mt-5 text-sm leading-relaxed text-white/70">
            Ground Floor, No.07, Seegehalli Gate, Opp to Rashi Residency, Magadi Main road, Bangalore - 562130,
            
          </p>
          <a href="mailto:Apavangowda03@gmail.com" className="mt-4 inline-block text-sm text-looma-gold hover:text-white">
            Apavangowda03@gmail.com
          </a>
          <p className="mt-8 font-display text-sm font-semibold">Newsletter</p>
          <p className="mt-2 text-xs text-white/50">Subscribe for mill updates and fabric stories.</p>
          <p className="mt-3 text-xs text-white/40">(Form placeholder — connect your API)</p>
        </div>
      </div>
      <div className="relative z-10 border-t border-white/10">
        <div className="container-wide flex flex-col gap-2 py-6 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Looma. All rights reserved.</p>
          <p className="uppercase tracking-widest">Crafted with care</p>
        </div>
      </div>
    </footer>
  );
}
