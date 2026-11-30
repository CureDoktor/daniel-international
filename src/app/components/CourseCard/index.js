import Image from "next/image";
import Reveal from "../lab/Reveal";
import Spotlight from "../lab/Spotlight";

export default function CourseCard({
  imgSource,
  imgHeight,
  imgWidth,
  header,
  text,
  available,
  setContent,
  content,
  index = 0,
  featured = false,
}) {
  return (
    <Reveal delay={index * 70} className={featured ? "md:col-span-2" : ""}>
      <Spotlight
        className={`ticks group flex h-full flex-col rounded-2xl border border-line p-6 transition-[box-shadow,transform] duration-300 ease-out ${
          available ? "bg-white shadow-card md:hover:-translate-y-1 md:hover:shadow-lift" : "bg-white/50"
        } ${featured ? "md:flex-row md:items-center md:gap-10 md:p-10" : ""}`}
      >
        <div className={`flex items-start justify-between ${featured ? "md:order-2 md:flex-1 md:justify-center" : ""}`}>
          <div className="relative">
            <div className={`absolute inset-0 -z-10 rounded-full blur-2xl transition-opacity duration-500 ${available ? "bg-signal/20 opacity-0 group-hover:opacity-100" : ""}`} />
            <Image
              src={`${imgSource}`}
              alt="Source"
              width={imgWidth}
              height={imgHeight}
              quality={100}
              className={`transition-transform duration-500 ease-out ${available ? "group-hover:-rotate-3 group-hover:scale-105" : "opacity-50 grayscale"} ${featured ? "md:scale-150" : ""}`}
            />
          </div>
          <div
            className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] ${featured ? "md:hidden" : ""} ${
              available == true ? "bg-mint-soft text-[#15894c]" : "bg-[#DD3A161A] text-[#DD3A16]"
            }`}
          >
            <span className={`relative h-1.5 w-1.5 rounded-full ${available ? "live-dot bg-mint" : "bg-[#DD3A16]"}`} />
            {available == true ? "Available" : "Locked"}
          </div>
        </div>
        <div className={featured ? "md:flex-1" : ""}>
          <div className="mt-8 flex items-center gap-3">
            <span className="lab-label">[0{index + 1}]</span>
            {featured && (
              <span className="hidden items-center gap-1.5 rounded-full bg-mint-soft px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#15894c] md:flex">
                <span className="live-dot relative h-1.5 w-1.5 rounded-full bg-mint" />
                Available
              </span>
            )}
          </div>
          <h2 className={`pt-2 font-semibold tracking-tight text-ink ${featured ? "text-[28px] md:text-[44px] md:leading-[1.05]" : "text-[26px]"} ${available ? "" : "text-ink/60"}`}>
            {header}
          </h2>
          <p className="pb-8 pt-2 text-[16px] leading-relaxed text-muted">{text}</p>
          <button
            className={`press mt-auto inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-semibold ${
              available
                ? "bg-ink text-white hover:bg-signal"
                : "cursor-not-allowed border border-line text-muted"
            }`}
            disabled={!available}
            onClick={() => {
              setContent(content);
            }}
          >
            Learn More{" "}
            {!available ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            )}
          </button>
        </div>
      </Spotlight>
    </Reveal>
  );
}
