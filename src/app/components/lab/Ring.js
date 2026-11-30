"use client";
import useInView from "./useInView";

// Progress ring that sweeps in once visible.
export default function Ring({ value, max, size = 132, stroke = 8, children, color = "#FF6A1F" }) {
  const [ref, inView] = useInView();
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.min(value / max, 1);
  return (
    <div ref={ref} className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#E3E6F0" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={inView ? c * (1 - pct) : c}
          style={{ transition: "stroke-dashoffset 1600ms cubic-bezier(0.23, 1, 0.32, 1) 200ms" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {children}
      </div>
    </div>
  );
}
