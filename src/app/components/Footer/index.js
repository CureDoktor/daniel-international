import Reveal from "../lab/Reveal";

const navigation = [
  { name: "Home", href: "#", current: true },
  { name: "FAQ", href: "#", current: false },
  { name: "IQ Report", href: "#", current: false },
  { name: "About Us", href: "#", current: false },
];

export default function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-line bg-white">
      <div className="lab-dots pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-6">
        <Reveal className="flex flex-col items-center justify-between gap-8 py-12 md:flex-row md:py-14">
          <img alt="Academy Logo" src="/images/Logo.svg" className="h-8 w-auto" />
          <ul className="flex flex-col items-center gap-1 md:flex-row md:gap-2">
            {navigation.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  aria-current={item.current ? "page" : undefined}
                  className="group relative block px-3 py-2 text-[16px] font-semibold text-ink"
                >
                  {item.name}
                  <span className="absolute inset-x-3 bottom-1 h-px origin-left scale-x-0 bg-signal transition-transform duration-300 ease-out group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <div className="h-px w-full bg-line" />
        <div className="flex flex-col items-center justify-between gap-3 py-6 text-muted md:flex-row-reverse md:py-8">
          <a href="/privacy" className="transition-colors duration-200 hover:text-signal">
            Privacy Policy
          </a>
          <p className="font-mono text-[12px] uppercase tracking-[0.12em]">
            Copyright © 2024 IQ International
          </p>
        </div>
      </div>
    </footer>
  );
}
