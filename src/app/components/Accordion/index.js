"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const Accordion = ({ title, content, defaultOpen = false, index }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const reduce = useReducedMotion();

  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-2xl border border-line bg-white/70">
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          className={`press flex w-full items-center justify-between gap-4 p-5 text-left transition-colors duration-200 focus:outline-none ${
            isOpen ? "bg-signal-soft/60" : "hover:bg-paper"
          }`}
        >
          <span className="flex items-center gap-3">
            {index !== undefined && (
              <span
                className={`grid h-7 w-7 place-items-center rounded-full font-mono text-[11px] transition-colors duration-200 ${
                  isOpen ? "bg-signal text-white" : "bg-paper-deep text-muted"
                }`}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
            )}
            <span className={`font-semibold transition-colors duration-200 ${isOpen ? "text-ink" : "text-ink/70"}`}>
              {title}
            </span>
          </span>
          <span
            className={`grid h-7 w-7 place-items-center rounded-full border transition-[transform,border-color,color] duration-300 ease-out ${
              isOpen ? "rotate-45 border-signal text-signal" : "border-line text-muted"
            }`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-3.5 w-3.5">
              <path strokeLinecap="round" d="M12 5v14M5 12h14" />
            </svg>
          </span>
        </button>
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
              className="overflow-hidden"
            >
              <div className="border-t border-line">{content}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Accordion;
