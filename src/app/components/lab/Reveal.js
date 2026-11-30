"use client";
import useInView from "./useInView";

// Scroll-reveal: fade + rise + de-blur, staggered via `delay` (ms).
export default function Reveal({ as: Tag = "div", delay = 0, className = "", style, children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      data-in={inView ? "true" : "false"}
      className={`reveal ${className}`}
      style={{ "--d": `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Headline where each line slides up from behind a mask.
export function MaskHeading({ as: Tag = "h1", lines, className = "", delay = 0, step = 90 }) {
  const [ref, inView] = useInView();
  return (
    <Tag ref={ref} data-in={inView ? "true" : "false"} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="mask-line">
          <span style={{ "--d": `${delay + i * step}ms` }}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
