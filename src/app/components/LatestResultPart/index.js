import Image from "next/image";

export default function LatestResultPart({ image, name, iq, mobileColored }) {
  return (
    <div
      className={`group flex w-full items-center justify-between rounded-2xl p-5 transition-colors duration-200 hover:bg-white ${
        mobileColored == true ? "bg-paper md:bg-transparent" : ""
      } `}
    >
      <div className="flex items-center">
        <Image src={`/images/states/${image}.svg`} alt={image} width={70} height={50} className="transition-transform duration-300 ease-out group-hover:scale-105" />
        <div>
          <p className="pl-4 text-[20px] font-semibold text-ink">{name}</p>
          <p className="flex items-center gap-1.5 pl-4 text-left font-mono text-[12px] text-muted">
            <span className="live-dot relative h-1.5 w-1.5 rounded-full bg-mint" />a min ago
          </p>
        </div>
      </div>
      <div className="text-right">
        <p className="lab-label">IQ</p>
        <p className="font-mono text-[22px] font-semibold text-ink">{iq}</p>
      </div>
    </div>
  );
}
