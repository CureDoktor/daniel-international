"use client";
import { useEffect } from "react";

// Observes every `.reveal` element in the document that has no own observer
// (marked with data-auto) and flips data-in when it scrolls into view.
export default function useRevealAll() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".reveal[data-auto]"));
    if (typeof IntersectionObserver === "undefined") {
      els.forEach((el) => el.setAttribute("data-in", "true"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute("data-in", "true");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
