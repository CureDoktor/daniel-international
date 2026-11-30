"use client";
import Accordion from "../Accordion";
import CourseCardPart from "../CourseCardPart";
import VideoComponent from "../VideoComponent";
import { useState } from "react";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { motion } from "motion/react";

const lockedLessons = [
  { header: "IQ boosting triad", time: "01:20:12" },
  { header: "Memory training", time: "02:12:09" },
  { header: "Brain leverage exercises", time: "01:22:34" },
];

const weeks = [
  {
    title: "Week 1: Get started",
    available: true,
    lessons: [
      { header: "Introduction to course", time: "01:15:24" },
      { header: "What is IQ and how it is measured", time: "02:31:16" },
      { header: "How IQ score can be increased", time: "01:05:10" },
    ],
  },
  { title: "Week 2: Increasing IQ", available: false, lessons: lockedLessons },
  { title: "Week 3: The high IQ societies", available: false, lessons: lockedLessons },
  { title: "Week 4: Brain-booster drugs", available: false, lessons: lockedLessons },
  { title: "Week 5: Conclusions", available: false, lessons: lockedLessons },
];

function LessonInfo() {
  return (
    <div className="p-6">
      <p className="lab-label">Now playing · Module 01</p>
      <h2 className="mt-2 text-[28px] font-semibold tracking-tight text-ink">Introduction to course</h2>
      <p className="py-3 text-[15px] leading-relaxed text-muted">
        Begin your journey with the Introduction to IQ course. This module
        covers the essentials of cognitive skills, problem-solving, and
        critical thinking. Build a solid foundation that will prepare you
        for more advanced IQ challenges, helping you to enhance your
        mental agility and analytical abilities.
      </p>
      <h4 className="pt-2 text-[16px] font-semibold text-ink">Key topics covered:</h4>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {[
          "Understanding IQ and Its Importance;",
          "Basic problem-solving techniques;",
          "Foundations of critical thinking;",
          "Cognitive skills development.",
        ].map((t, i) => (
          <motion.li
            key={t}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 + i * 0.06, duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="flex items-start gap-2 rounded-xl bg-paper px-3 py-2.5 text-[14px] text-ink/80"
          >
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
            {t}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

export default function VideoCourse({ setContent }) {
  const [source, setSource] = useState(
    "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
  );
  const [open, setOpen] = useState(false);
  const [header, setHeader] = useState("");

  const renderLessons = (week) =>
    week.lessons.map((l) => (
      <CourseCardPart
        key={l.header}
        setHeader={setHeader}
        available={week.available}
        active={week.available && header === l.header}
        header={l.header}
        time={l.time}
      />
    ));

  return (
    <div className="pt-10 md:pt-14">
      <button
        onClick={() => {
          setContent(1);
        }}
        className="press group mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-white/70 py-2 pl-3 pr-5 text-[15px] font-semibold text-ink hover:border-ink/30"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="size-4 transition-transform duration-200 ease-out group-hover:-translate-x-1">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
        </svg>
        Back to academy
      </button>

      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="lab-label">[01] Program</p>
          <h1 className="mt-2 text-[44px] font-semibold leading-none tracking-[-0.03em] text-ink md:text-[64px]">
            Video course
          </h1>
        </div>
        <p className="lab-label">05 weeks · 15 lessons</p>
      </div>

      <div className="grid gap-8 md:grid-cols-[minmax(0,420px)_1fr]">
        <div className="space-y-3">
          {weeks.map((week, i) => (
            <motion.div
              key={week.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * i, duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            >
              <Accordion
                index={i}
                defaultOpen={i === 0}
                title={week.title}
                content={
                  i === 0 ? (
                    <div>
                      <div className="hidden md:block">{renderLessons(week)}</div>
                      <div
                        className="block md:hidden"
                        onClick={() => {
                          setOpen(true);
                        }}
                      >
                        {renderLessons(week)}
                      </div>
                    </div>
                  ) : (
                    <div>{renderLessons(week)}</div>
                  )
                }
              />
            </motion.div>
          ))}
        </div>

        <div className="hidden md:block">
          <div className="sticky top-24">
            <p className="mb-4 h-6 text-[18px] font-semibold text-ink">
              {header}
            </p>
            <VideoComponent source={source} />
            <div className="mt-4 rounded-2xl border border-line bg-white shadow-card">
              <LessonInfo />
            </div>
          </div>
        </div>
      </div>

      <Dialog open={open} onClose={setOpen} className="relative z-50">
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-ink/50 backdrop-blur-sm transition-opacity duration-300 ease-out data-[closed]:opacity-0"
        />
        <div className="fixed inset-0 z-50 w-screen overflow-y-auto">
          <div className="flex min-h-full items-end justify-center">
            <DialogPanel
              transition
              className="relative w-full transform overflow-hidden rounded-t-[28px] bg-white text-left shadow-xl transition-[transform,opacity] duration-500 ease-drawer data-[closed]:translate-y-full data-[closed]:opacity-60"
            >
              <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-line" />
              <div className="p-4">
                <DialogTitle as="div" className="flex items-center justify-between pb-3">
                  <p className="text-[18px] font-semibold text-ink">{header}</p>
                  <button onClick={() => setOpen(false)} className="press grid h-9 w-9 place-items-center rounded-full bg-paper">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                  </button>
                </DialogTitle>
                <VideoComponent source={source} />
                <LessonInfo />
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
