"use client";
import CourseCard from "../CourseCard";
import VideoCourse from "../VideoCourse";
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import EQ from "../EQ";
import NeuralField from "../lab/NeuralField";
import NumberTicker from "../lab/NumberTicker";
import Ring from "../lab/Ring";
import { MaskHeading } from "../lab/Reveal";

const STATS = [
  "Over 3492 tests taken today",
  "Avg. IQ score: 103",
  "Video course · 5 weeks",
  "EQ test · 60 questions",
  "Increase IQ by up to 37% in 4 weeks",
  "30-day money-back guarantee",
];

export default function Academy() {
  const [content, setContent] = useState(1);
  const reduce = useReducedMotion();

  var number = 10036;
  var max = 20000;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }, [content, reduce]);

  const AcademyOptions = [
    {
      imgPath: "/images/videoCourse.svg",
      header: "Video course",
      text: "Sharpen IQ with quick, interactive lessons on critical thinking and problem-solving",
      available: true,
      content: 2,
      imgWidth: 96,
      imgHeight: 80,
    },
    {
      imgPath: "/images/book.svg",
      header: "IQ training",
      text: "Sharpen IQ with quick, interactive lessons on critical thinking and problem-solving",
      available: true,
      content: 3,
      imgWidth: 86,
      imgHeight: 80,
    },
    {
      imgPath: "/images/EqTest.svg",
      header: "EQ test",
      text: "Sharpen IQ with quick, interactive lessons on critical thinking and problem-solving",
      available: true,
      content: 4,
      imgWidth: 74,
      imgHeight: 80,
    },
    {
      imgPath: "/images/advancedIQ.svg",
      header: "Advanced IQ test ",
      text: "Sharpen IQ with quick, interactive lessons on critical thinking and problem-solving",
      available: false,
      content: 5,
      imgWidth: 80,
      imgHeight: 80,
    },
    {
      imgPath: "/images/SuperAdvancedIQ.svg",
      header: "Super Advanced IQ test",
      text: "Sharpen IQ with quick, interactive lessons on critical thinking and problem-solving",
      available: false,
      content: 6,
      imgWidth: 98,
      imgHeight: 80,
    },
  ];

  const view = content == 1 ? "home" : content == 4 ? "eq" : "course";
  const viewMotion = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: 16, filter: "blur(6px)" },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        exit: { opacity: 0, y: -12, filter: "blur(4px)" },
      };

  return (
    <main>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={view}
          {...viewMotion}
          transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
        >
          {content == 4 && <EQ setContent={setContent} />}
          {content != 1 && content != 4 && (
            <div>
              <VideoCourse setContent={setContent} />
            </div>
          )}
          {content == 1 && (
            <div>
              {/* ---------- Hero ---------- */}
              <section className="relative grid gap-10 pb-12 pt-12 md:grid-cols-[1.15fr_1fr] md:pb-16 md:pt-20">
                <div className="relative z-10">
                  <p className="lab-label mb-5 flex items-center gap-2">
                    <span className="inline-block h-px w-8 bg-ink/40" />
                    [00] Cognitive lab · Dashboard
                  </p>
                  <MaskHeading
                    lines={["Academy"]}
                    className="text-[64px] font-semibold leading-[0.95] tracking-[-0.035em] text-ink md:text-[112px]"
                  />
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                    className="mt-6 max-w-md text-[18px] leading-relaxed text-muted"
                  >
                    Sharpen IQ with quick, interactive lessons on critical thinking and problem-solving
                  </motion.p>

                  {/* XP panel */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
                    className="ticks mt-10 flex max-w-[480px] items-center gap-6 rounded-2xl border border-line bg-white/80 p-5 shadow-card backdrop-blur"
                  >
                    <Ring value={number} max={max} size={112} stroke={7}>
                      <span className="lab-label !text-[10px]">Level</span>
                      <span className="text-[30px] font-semibold leading-none tracking-tight text-ink">
                        <NumberTicker value={30} duration={1200} delay={300} />
                      </span>
                    </Ring>
                    <div className="flex-1">
                      <div className="flex items-baseline justify-between">
                        <p className="font-mono text-[13px] text-muted">
                          <NumberTicker value={number} delay={300} format={(n) => String(n)} /> / {max}
                        </p>
                        <p className="text-[18px] font-semibold text-ink">30 level</p>
                      </div>
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-signal-soft">
                        <motion.div
                          className="h-full w-full origin-left rounded-full bg-signal"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 0.5 }}
                          transition={{ delay: 0.7, duration: 1.4, ease: [0.23, 1, 0.32, 1] }}
                        />
                      </div>
                      <p className="lab-label mt-3">XP to next level</p>
                    </div>
                    <Image
                      src="/images/star.svg"
                      alt="Star"
                      height={130}
                      width={80}
                      className="float hidden h-auto w-14 sm:block"
                    />
                  </motion.div>
                </div>

                <div className="relative hidden md:block">
                  <div className="absolute -inset-6 rounded-[32px] border border-dashed border-line" />
                  <NeuralField className="relative h-full w-full" />
                  <div className="lab-label absolute bottom-2 right-2">fig. 01 — neural activity</div>
                </div>
              </section>

              {/* ---------- Stats ticker ---------- */}
              <div className="marquee -mx-4 mb-12 overflow-hidden border-y border-line bg-white/60 py-3 md:-mx-6">
                <div className="marquee-track">
                  {[...STATS, ...STATS].map((s, i) => (
                    <span key={i} className="lab-label flex items-center gap-6 pr-6 !text-ink/70">
                      {s}
                      <span className="text-signal">✦</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* ---------- Bento grid ---------- */}
              <div className="mb-6 flex items-end justify-between">
                <h2 className="text-[28px] font-semibold tracking-tight text-ink md:text-[36px]">
                  Your programs
                </h2>
                <p className="lab-label hidden md:block">05 modules · 03 available</p>
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {AcademyOptions.map((element, i) => {
                  return (
                    <CourseCard
                      key={element.imgPath}
                      index={i}
                      featured={i === 0}
                      imgSource={element.imgPath}
                      imgWidth={element.imgWidth}
                      imgHeight={element.imgHeight}
                      header={element.header}
                      text={element.text}
                      available={element.available}
                      setContent={setContent}
                      content={element.content}
                    />
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
