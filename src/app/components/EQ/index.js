"use client";
import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  emotionalSelfAwareness,
  selfRegulation,
  socialAwareness,
  relationshipManagement,
  adaptability,
} from "@/app/questions";
import { useRouter } from "next/navigation";

const questionsBefore = emotionalSelfAwareness.concat(
  selfRegulation,
  socialAwareness,
  relationshipManagement,
  adaptability
);

const CATEGORIES = [
  "Emotional self-awareness",
  "Self-regulation",
  "Social awareness",
  "Relationship management",
  "Adaptability",
];

const OPTIONS = [
  { score: 5, label: "Strongly Agree" },
  { score: 4, label: "Agree" },
  { score: 3, label: "Neutral" },
  { score: 2, label: "Disagree" },
  { score: 1, label: "Strongly Disagree" },
];

export default function EQ({ setContent }) {
  const questions = questionsBefore.map((question, index) => ({
    id: index + 1,
    question,
  }));

  const router = useRouter();
  const reduce = useReducedMotion();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [progress, setProgress] = useState(0);
  const direction = useRef(1);

  const handleAnswerChange = (score) => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentQuestionIndex] = score;
    setAnswers(updatedAnswers);
    handleNext();
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      direction.current = 1;
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      direction.current = -1;
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const sumAnswers = (array) => {
    return array.reduce((sum, answer) => sum + (answer || 0), 0);
  };

  const handleSubmit = () => {
    const emotional = sumAnswers(answers.slice(0, 12));
    const self = sumAnswers(answers.slice(12, 24));
    const social = sumAnswers(answers.slice(24, 36));
    const relationship = sumAnswers(answers.slice(36, 48));
    const adaptable = sumAnswers(answers.slice(48, 60));
    const totalScore = sumAnswers(answers);

    localStorage.setItem(
      "finalScoreEQ",
      JSON.stringify({
        emotional,
        self,
        social,
        relationship,
        adaptable,
        totalScore,
      })
    );
    router.push("/eq-results");
  };

  useEffect(() => {
    setProgress(((currentQuestionIndex + 1) / questions.length) * 100);
  }, [currentQuestionIndex]);

  const currentQuestion = questions[currentQuestionIndex];
  const category = Math.floor(currentQuestionIndex / 12);
  const isLast = currentQuestionIndex === questions.length - 1;

  const slide = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: (d) => ({ opacity: 0, x: d * 40, filter: "blur(6px)" }),
        animate: { opacity: 1, x: 0, filter: "blur(0px)" },
        exit: (d) => ({ opacity: 0, x: d * -40, filter: "blur(6px)" }),
      };

  return (
    <div className="mx-auto max-w-[960px] pb-10 pt-10 text-ink md:pt-14">
      {setContent && (
        <button
          onClick={() => setContent(1)}
          className="press group mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-white/70 py-2 pl-3 pr-5 text-[15px] font-semibold text-ink hover:border-ink/30"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="size-4 transition-transform duration-200 ease-out group-hover:-translate-x-1">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
          </svg>
          Back to academy
        </button>
      )}

      {/* Header + segmented progress */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="lab-label">EQ test · {CATEGORIES[category]}</p>
          <p className="mt-2 font-mono text-[40px] leading-none tracking-tight text-ink md:text-[56px]">
            <span className="tabular-nums">{String(currentQuestionIndex + 1).padStart(2, "0")}</span>
            <span className="text-muted/50">/{questions.length}</span>
          </p>
        </div>
        <p className="lab-label hidden sm:block">{Math.round(progress)}% complete</p>
      </div>
      <div className="mt-6 grid grid-cols-5 gap-1.5">
        {CATEGORIES.map((c, i) => {
          const local = Math.min(Math.max((currentQuestionIndex + 1 - i * 12) / 12, 0), 1);
          return (
            <div key={c} className="h-2 overflow-hidden rounded-full bg-paper-deep">
              <div
                className="h-full w-full origin-left rounded-full bg-mint"
                style={{
                  transform: `scaleX(${local})`,
                  transition: "transform 500ms cubic-bezier(0.23, 1, 0.32, 1)",
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Question */}
      <div className="ticks relative mt-10 overflow-hidden rounded-[28px] border border-line bg-white px-5 py-12 shadow-card md:px-14 md:py-20">
        <div className="lab-dots pointer-events-none absolute inset-0 opacity-40" />
        <AnimatePresence mode="popLayout" initial={false} custom={direction.current}>
          <motion.div
            key={currentQuestion.id}
            custom={direction.current}
            {...slide}
            transition={{ duration: 0.38, ease: [0.23, 1, 0.32, 1] }}
            className="relative text-center"
          >
            <p className="lab-label mb-5">Question {currentQuestion.id}</p>
            <p className="mx-auto max-w-[720px] text-balance text-[24px] font-semibold leading-snug tracking-tight md:text-[34px]">
              {currentQuestion.question}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="relative mt-12 grid gap-2.5 md:grid-cols-5 md:gap-3">
          {OPTIONS.map((opt, i) => {
            const selected = answers[currentQuestionIndex] === opt.score;
            return (
              <label
                key={`${currentQuestion.id}-${opt.score}`}
                className={`press group relative flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-4 text-left text-[15px] font-semibold md:flex-col md:justify-center md:gap-3 md:px-3 md:py-6 md:text-center ${
                  selected
                    ? "border-signal bg-signal-soft text-ink"
                    : "border-line bg-white text-ink/80 hover:border-ink/25 hover:bg-paper"
                } active:border-mint active:bg-mint-soft`}
              >
                <input
                  type="radio"
                  name={`question-${currentQuestion.id}`}
                  value={opt.score}
                  className="sr-only"
                  onClick={() => handleAnswerChange(opt.score)}
                />
                <span
                  className={`grid shrink-0 place-items-center rounded-full border font-mono text-[11px] transition-[transform,background-color,border-color] duration-200 ease-out group-hover:scale-110 ${
                    selected ? "border-signal bg-signal text-white" : "border-line text-muted"
                  }`}
                  style={{ width: 22 + (Math.abs(i - 2) * 6), height: 22 + (Math.abs(i - 2) * 6) }}
                >
                  {opt.score}
                </span>
                {opt.label}
              </label>
            );
          })}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        {currentQuestionIndex > 0 ? (
          <button className="press group inline-flex items-center gap-2 font-semibold text-ink" onClick={handleBack}>
            <span className="transition-transform duration-200 ease-out group-hover:-translate-x-1">{"<"}</span> Back
          </button>
        ) : (
          <span />
        )}
        {isLast && (
          <motion.button
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="press rounded-full bg-ink px-10 py-4 font-semibold text-white hover:bg-signal"
            onClick={handleSubmit}
          >
            Submit
          </motion.button>
        )}
      </div>
    </div>
  );
}
