"use client";

import { useEffect, useState } from "react";
import { Seed, IconPhone } from "./Marks";

const LINKS = [
  { label: "Our Story", href: "#story" },
  { label: "What We Do", href: "#work" },
  { label: "Held Since 1969", href: "#quilt" },
  { label: "Visit", href: "#visit" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(244,239,227,0.86)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? "1px solid var(--line-soft)" : "1px solid transparent",
      }}
    >
      <nav className="max-w-[1180px] mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 shrink-0" aria-label="Babyland Family Services home">
          <span className="text-[color:var(--leaf)]"><Seed className="w-6 h-6" /></span>
          <span className="leading-none">
            <span className="font-display block text-[1.35rem] text-[color:var(--ink)] tracking-tight">Babyland</span>
            <span className="block text-[9px] font-bold tracking-[0.28em] uppercase text-[color:var(--ink-faint)]">Family Services</span>
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-[0.92rem] font-medium text-[color:var(--ink-soft)] hover:text-[color:var(--ink)] link-underline">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a href="tel:+18624388045" className="btn-call hidden sm:inline-flex">
            <IconPhone className="w-[18px] h-[18px]" />
            <span>(862) 438-8045</span>
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden w-11 h-11 flex flex-col items-center justify-center gap-1.5"
            aria-label="Menu"
            aria-expanded={open}
          >
            <span className="block w-6 h-[2px] bg-[color:var(--ink)] transition-transform" style={{ transform: open ? "translateY(7px) rotate(45deg)" : "none" }} />
            <span className="block w-6 h-[2px] bg-[color:var(--ink)] transition-opacity" style={{ opacity: open ? 0 : 1 }} />
            <span className="block w-6 h-[2px] bg-[color:var(--ink)] transition-transform" style={{ transform: open ? "translateY(-7px) rotate(-45deg)" : "none" }} />
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden bg-[color:var(--paper)] border-t border-[color:var(--line-soft)] px-5 py-4">
          <div className="flex flex-col">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-[1.05rem] font-medium text-[color:var(--ink)] border-b border-[color:var(--line-soft)] last:border-0"
              >
                {l.label}
              </a>
            ))}
            <a href="tel:+18624388045" className="btn-call mt-4 justify-center">
              <IconPhone className="w-[18px] h-[18px]" />
              <span>Call (862) 438-8045</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
