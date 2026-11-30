"use client";
import { useEffect, useRef, useState } from "react";
import useInView from "./useInView";

// Counts up to `value` once visible. Ease-out so it settles gently.
export default function NumberTicker({ value, duration = 1400, delay = 0, format = (n) => n.toLocaleString("en-US"), className = "" }) {
  const [ref, inView] = useInView();
  const [display, setDisplay] = useState(0);
  const raf = useRef();

  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDisplay(value);
      return;
    }
    let start;
    const timer = setTimeout(() => {
      const tick = (t) => {
        if (start === undefined) start = t;
        const p = Math.min((t - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        setDisplay(Math.round(value * eased));
        if (p < 1) raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
    }, delay);
    // Safety net: always land on the final value (e.g. throttled background tabs).
    const settle = setTimeout(() => setDisplay(value), delay + duration + 100);
    return () => {
      clearTimeout(timer);
      clearTimeout(settle);
      cancelAnimationFrame(raf.current);
    };
  }, [inView, value, duration, delay]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {format(display)}
    </span>
  );
}
