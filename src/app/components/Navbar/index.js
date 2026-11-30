"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

const navigation = [
  { name: "Home", href: "#", current: true },
  { name: "FAQ", href: "#", current: false },
  { name: "IQ Report", href: "#", current: false },
  { name: "About Us", href: "#", current: false },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 md:px-6">
      <nav
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border px-4 transition-[background-color,border-color,box-shadow] duration-300 ease-out md:px-6 ${
          scrolled
            ? "border-line bg-white/75 shadow-card backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <a href="#" className="press flex items-center">
          <img alt="Academy Logo" src="/images/Logo.svg" className="h-7 w-auto" />
        </a>

        <ul
          className="hidden items-center gap-1 sm:flex"
          onMouseLeave={() => setHovered(null)}
        >
          {navigation.map((item) => (
            <li key={item.name} className="relative">
              <a
                href={item.href}
                aria-current={item.current ? "page" : undefined}
                onMouseEnter={() => setHovered(item.name)}
                className="relative z-10 block px-4 py-2 text-[15px] font-semibold text-ink"
              >
                {item.name}
              </a>
              {hovered === item.name && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-ink/[0.06]"
                  transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.35, bounce: 0.15 }}
                />
              )}
              {item.current && (
                <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-signal" />
              )}
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 sm:flex">
          <span className="lab-label flex items-center gap-2">
            <span className="live-dot relative inline-block h-1.5 w-1.5 rounded-full bg-mint" />
            Lab online
          </span>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="press relative grid h-10 w-10 place-items-center rounded-xl text-ink sm:hidden"
          aria-expanded={open}
        >
          <span className="sr-only">Open main menu</span>
          <span
            className={`absolute h-[1.5px] w-5 bg-current transition-transform duration-300 ease-out ${
              open ? "rotate-45" : "-translate-y-[4px]"
            }`}
          />
          <span
            className={`absolute h-[1.5px] w-5 bg-current transition-transform duration-300 ease-out ${
              open ? "-rotate-45" : "translate-y-[4px]"
            }`}
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            style={{ transformOrigin: "top right" }}
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-line bg-white/90 p-2 shadow-lift backdrop-blur-xl sm:hidden"
          >
            {navigation.map((item, i) => (
              <motion.a
                key={item.name}
                href={item.href}
                aria-current={item.current ? "page" : undefined}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i, duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold text-ink active:bg-paper"
              >
                {item.name}
                <span className="lab-label">0{i + 1}</span>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
