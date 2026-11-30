"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const AccordionCheckout = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <div className="w-full">
      <div className="border-b border-line">
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          className="group flex w-full items-center justify-between gap-6 py-6 text-left focus:outline-none"
        >
          <span className={`text-[20px] font-semibold tracking-tight transition-colors duration-200 ${isOpen ? "text-signal" : "text-ink group-hover:text-ink/70"}`}>
            {title}
          </span>
          <span
            className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-[transform,border-color,color,background-color] duration-300 ease-out ${
              isOpen ? "rotate-45 border-signal bg-signal text-white" : "border-line text-ink"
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
              <p className="pb-6 text-[16px] font-[400] leading-relaxed text-muted md:text-[18px]">{content}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AccordionCheckout;
