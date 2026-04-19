import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { pageTransition } from "@/lib/animation";

export function MainLayout() {
  const location = useLocation();
  const reduce = useReducedMotion();
  const pt = pageTransition(reduce);

  return (
    <div className="min-h-dvh flex flex-col">
      <Header />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          className="relative flex-1"
          initial={pt.initial}
          animate={pt.animate}
          exit={pt.exit}
          transition={pt.transition}
        >
          {/* Branded color wash — sits behind page content */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
            <div className="absolute -top-32 right-[-5%] h-[min(520px,55vh)] w-[min(560px,70vw)] rounded-full bg-gradient-to-bl from-looma-gold/20 via-amber-400/10 to-transparent blur-3xl" />
            <div className="absolute top-1/3 left-[-8%] h-[420px] w-[480px] rounded-full bg-indigo-500/12 blur-3xl" />
            <div className="absolute bottom-0 right-1/4 h-[320px] w-[400px] rounded-full bg-emerald-500/10 blur-3xl" />
            <div className="absolute bottom-20 left-1/3 h-[240px] w-[300px] rounded-full bg-brand-coral/8 blur-3xl" />
          </div>
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  );
}
