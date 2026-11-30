import Image from "next/image";
import Reveal from "../lab/Reveal";
import Spotlight from "../lab/Spotlight";

export default function ImproveCard({ imgSource, header, text, delay = 0 }) {
  return (
    <Reveal delay={delay} className="mt-4 md:mt-0 md:w-1/3">
      <Spotlight className="ticks group h-full rounded-2xl border border-line bg-white p-6 shadow-card transition-[transform,box-shadow] duration-300 ease-out md:hover:-translate-y-1 md:hover:shadow-lift">
        <div className="grid h-[54px] w-[54px] place-items-center rounded-xl bg-paper transition-transform duration-300 ease-out group-hover:rotate-6 group-hover:scale-110">
          <Image width={32} height={32} alt="" src={`/images/${imgSource}.svg`} />
        </div>
        <h3 className="pb-1 pt-5 text-[24px] font-semibold tracking-tight text-ink">{header}</h3>
        <p className="text-[16px] font-[400] leading-[26px] text-muted">{text}</p>
      </Spotlight>
    </Reveal>
  );
}
