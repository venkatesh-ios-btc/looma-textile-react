import { useEffect, useState } from "react";

/**
 * Animates from 0 to `target` over `durationMs` when `enabled` is true.
 * When disabled, returns 0 without syncing that to state (avoids effect setState on disable).
 */
export function useCountUp(target: number, durationMs: number, enabled: boolean): number {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    const start = performance.now();
    const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = easeOutCubic(t);
      setVal(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs, enabled]);

  return enabled ? val : 0;
}
