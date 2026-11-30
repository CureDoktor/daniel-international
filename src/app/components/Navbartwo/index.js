"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Navbartwo() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="relative z-30 border-b border-line bg-ink text-white">
        <div className="mx-auto flex items-center justify-center gap-2 py-2.5 text-[14px] md:text-[15px]">
          <span className="live-dot relative inline-block h-1.5 w-1.5 rounded-full bg-mint" />
          <p className="text-white/80">
            <b className="text-white">Michael</b> Just Bought his IQ Score!{" "}
          </p>
          <Image src="/images/usa.svg" alt="USA" className="h-4 w-auto" width={46} height={34} />
          <p className="font-mono font-semibold text-signal">IQ 97</p>
        </div>
      </div>
      <header className="sticky top-0 z-40 px-3 pt-3 md:px-6">
        <nav
          className={`mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border px-4 transition-[background-color,border-color,box-shadow] duration-300 ease-out md:px-6 ${
            scrolled ? "border-line bg-white/75 shadow-card backdrop-blur-xl" : "border-transparent bg-transparent"
          }`}
        >
          <div className="flex items-center">
            <img alt="Academy Logo" src="/images/Logo.svg" className="hidden h-7 w-auto md:block" />
            <Image width={41} height={30} alt="Academy Logo" src="/images/logo-mobile.svg" className="block md:hidden" />
          </div>
          <div className="flex items-center gap-2 rounded-full border border-line bg-white/80 py-1 pl-1 pr-4">
            <div className="grid h-8 w-8 place-items-center rounded-full bg-signal-soft font-semibold text-signal">
              J
            </div>
            <p className="text-[14px] font-medium text-ink">james_dallas@mail.io</p>
          </div>
        </nav>
      </header>
    </>
  );
}
