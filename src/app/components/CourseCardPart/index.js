export default function CourseCardPart({ header, time, available, setHeader, active = false }) {
  return (
    <div
      onClick={() => {
        setHeader(header);
      }}
      className={`press group relative flex cursor-pointer items-center gap-4 border-b border-line/70 bg-white px-5 py-4 last:border-b-0 ${
        available ? "hover:bg-paper" : "cursor-default"
      } ${active ? "bg-signal-soft/40" : ""}`}
    >
      <span
        className={`absolute left-0 top-0 h-full w-[3px] origin-top bg-signal transition-transform duration-300 ease-out ${
          active ? "scale-y-100" : "scale-y-0"
        }`}
      />
      <span
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-transform duration-300 ease-out ${
          available ? "bg-signal text-white group-hover:scale-110" : "bg-paper-deep text-muted"
        }`}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="ml-0.5 h-4 w-4">
          <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.04-6.86a1 1 0 0 0 0-1.72L9.5 4.28A1 1 0 0 0 8 5.14Z" />
        </svg>
      </span>
      <div className="min-w-0">
        <h4 className={`text-[15px] font-semibold ${available ? "text-ink" : "text-ink/50"}`}>{header}</h4>
        <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[12px] text-muted">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
          </svg>
          {time}
        </p>
      </div>
      {available != true && (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="ml-auto size-5 text-muted">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
        </svg>
      )}
    </div>
  );
}
