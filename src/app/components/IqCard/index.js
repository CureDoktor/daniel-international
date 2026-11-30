export default function IqCard({ imgSource, name, text, delay = 0 }) {
  return (
    <div className="float" style={{ "--d": `${delay}ms` }}>
      <div
        style={{
          backgroundImage: `url("/images/${imgSource}.svg")`,
          backgroundPosition: "bottom",
          backgroundRepeat: "no-repeat",
        }}
        className="ticks group flex h-[348px] rounded-[22px] border border-line bg-[#E6EAF4] shadow-card transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-2 hover:rotate-[-1.5deg] hover:shadow-lift md:w-[233px]"
      >
        <div className="mx-auto mb-3 mt-auto h-[44px] w-[209px] rounded-xl bg-white/90 font-semibold backdrop-blur">
          <div className="flex justify-between">
            <p className="whitespace-nowrap p-3 text-[15px] text-ink">{name}</p>
            <p className="whitespace-nowrap p-3 text-[15px] text-signal">{text}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
