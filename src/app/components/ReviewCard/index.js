export default function ReviewCard({ name, text, date }) {
  return (
    <div className="ticks group mx-3 my-10 flex h-[230px] max-w-[412px] flex-col rounded-2xl border border-line bg-white p-6 shadow-card transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-lift md:mx-3">
      <div className="flex gap-1">
        {[0, 1, 2, 3, 4].map((i) => (
          <svg key={i} viewBox="0 0 20 20" className="h-[18px] w-[18px] fill-signal transition-transform duration-300 ease-out group-hover:scale-110" style={{ transitionDelay: `${i * 30}ms` }}>
            <path d="M10 1.5l2.6 5.3 5.9.9-4.25 4.1 1 5.85L10 14.9l-5.25 2.75 1-5.85L1.5 7.7l5.9-.9L10 1.5z" />
          </svg>
        ))}
      </div>
      <h2 className="pt-4 text-[20px] font-semibold text-ink">{name}</h2>
      <p className="pb-5 pt-2 text-[17px] leading-relaxed text-muted">{text}</p>
      <p className="mt-auto font-mono text-[12px] uppercase tracking-[0.1em] text-muted">{date}</p>
    </div>
  );
}
