import { useEffect, useRef, useState } from "react";
import { motionAllowed } from "@/lib/motion";

/**
 * Number that counts up once, the first time it scrolls into view.
 * The final value is laid out invisibly underneath, so the box never changes
 * size while counting (no layout shift). Screen readers get the final value.
 */
export function CountUp({
  to,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 1400,
  className = "",
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const animate = typeof window !== "undefined" && motionAllowed() && "IntersectionObserver" in window;
  const [value, setValue] = useState(animate ? 0 : to);
  const fmt = (n: number) => `${prefix}${n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!animate || !el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3); // power3.out
          setValue(t < 1 ? to * eased : to);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [animate, to, duration]);

  return (
    <span ref={ref} className={`inline-grid tabular-nums ${className}`}>
      <span className="invisible col-start-1 row-start-1" aria-hidden="true">
        {fmt(to)}
      </span>
      <span className="col-start-1 row-start-1" aria-hidden="true">
        {fmt(decimals ? value : Math.round(value))}
      </span>
      <span className="sr-only">{fmt(to)}</span>
    </span>
  );
}
