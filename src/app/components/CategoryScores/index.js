import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { testResults } from "@/app/questions";
import Ring from "../lab/Ring";
import NumberTicker from "../lab/NumberTicker";
import Reveal from "../lab/Reveal";

const STEPS = [
  "Reading your answers",
  "Mapping emotional patterns",
  "Comparing with population",
  "Composing your report",
];

function hasContent(el) {
  return Boolean(el && el.props && el.props.children);
}

export default function CategoryScores({
  emotionalResult,
  selfResult,
  socialResult,
  relationshipResult,
  adaptableResult,
  totalResult,
}) {
  const [loading, setLoading] = useState(true);
  const [fullEQ, setFullEQ] = useState(false);
  const [step, setStep] = useState(0);
  const reduce = useReducedMotion();

  const finalResult = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    const stepper = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 750);

    return () => {
      clearTimeout(timer);
      clearInterval(stepper);
    };
  }, []);

  const scrollToSection = () => {
    setFullEQ(true);

    setTimeout(() => {
      if (finalResult.current) {
        finalResult.current.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      }
    }, 100);
  };

  const cure = testResults(
    Number(emotionalResult),
    Number(selfResult),
    Number(socialResult),
    Number(relationshipResult),
    Number(adaptableResult),
    Number(totalResult)
  );

  const bars = [
    ["Emotional self-awareness", emotionalResult],
    ["Self-regulation", selfResult],
    ["Social awareness", socialResult],
    ["Relationship management", relationshipResult],
    ["Adaptability & resilience", adaptableResult],
  ];

  const sections = [
    cure.emotionalReturn,
    cure.selfReturn,
    cure.socialReturn,
    cure.relationshipReturn,
    cure.adaptableReturn,
  ].filter(hasContent);

  return (
    <div>
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loading"
            exit={{ opacity: 0, scale: 0.98, filter: "blur(6px)" }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="mx-auto flex max-w-sm flex-col items-center py-16"
            role="status"
          >
            <div className="relative h-40 w-40 overflow-hidden rounded-[28px] border border-line bg-white shadow-card">
              <div className="lab-grid absolute inset-0" />
              <svg viewBox="0 0 100 100" className="absolute inset-0 m-auto h-24 w-24 text-ink/80" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="50" cy="50" r="30" strokeDasharray="4 6" />
                <circle cx="50" cy="50" r="18" />
                <circle cx="50" cy="50" r="4" fill="#FF6A1F" stroke="none" />
              </svg>
              <div className="scan-bar absolute inset-x-0 top-0 h-full">
                <div className="h-1/2 bg-gradient-to-b from-transparent to-signal/25" />
                <div className="h-[2px] bg-signal shadow-[0_0_16px_#FF6A1F]" />
              </div>
            </div>
            <div className="mt-8 h-6 overflow-hidden text-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={step}
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                  className="lab-label !text-ink"
                >
                  {STEPS[step]}…
                </motion.p>
              </AnimatePresence>
            </div>
            <span className="sr-only">Loading...</span>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          >
            {/* Summary */}
            <div className="ticks grid gap-8 rounded-[28px] border border-line bg-white p-6 shadow-card md:grid-cols-[auto_1fr] md:items-center md:p-10">
              <div className="flex flex-col items-center">
                <Ring value={Number(totalResult) || 0} max={300} size={176} stroke={10} color="#2FBF71">
                  <span className="lab-label">Total EQ</span>
                  <span className="text-[44px] font-semibold leading-none tracking-tight">
                    <NumberTicker value={Number(totalResult) || 0} />
                  </span>
                  <span className="font-mono text-[11px] text-muted">/ 300</span>
                </Ring>
              </div>
              <div className="space-y-4">
                {bars.map(([label, v], i) => {
                  const val = Number(v) || 0;
                  return (
                    <div key={label}>
                      <div className="mb-1.5 flex items-baseline justify-between">
                        <span className="text-[15px] font-semibold text-ink">{label}</span>
                        <span className="font-mono text-[12px] text-muted">
                          <NumberTicker value={val} delay={i * 90} /> / 60
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-paper-deep">
                        <motion.div
                          className="h-full w-full origin-left rounded-full bg-signal"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: Math.min(val / 60, 1) }}
                          transition={{ delay: 0.2 + i * 0.09, duration: 1.1, ease: [0.23, 1, 0.32, 1] }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Category write-ups */}
            <div className="eq-result mt-10 grid gap-4">
              {sections.map((el, i) => (
                <Reveal key={i} delay={i * 60} className="rounded-2xl border border-line bg-white p-6 shadow-card md:p-8">
                  <p className="lab-label mb-1">[0{i + 1}] Category</p>
                  {el}
                </Reveal>
              ))}
            </div>
            <div className="mt-10 text-center">
              <button
                onClick={scrollToSection}
                className="press group inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 font-semibold text-white hover:bg-signal"
              >
                See Full EQ information
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-4 transition-transform duration-200 ease-out group-hover:translate-y-0.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3" />
                </svg>
              </button>
            </div>
            {fullEQ && (
              <motion.div
                ref={finalResult}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                className="eq-result mt-10 rounded-[28px] border border-line bg-white p-6 shadow-card md:p-10"
              >
                {cure.totalReturn}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
