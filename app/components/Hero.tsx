"use client";

import { motion } from "motion/react";
import { Seed, IconPhone } from "./Marks";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section id="top" className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 px-5 sm:px-8">
      <div className="max-w-[1180px] mx-auto grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center">
        <div className="relative z-10">
          <motion.div
            className="kicker mb-6"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <Seed className="seed" />
            City of Orange, New Jersey
          </motion.div>

          <h1 className="h-hero font-display text-[color:var(--ink)]">
            {["Held.", "Since 1969."].map((line, i) => (
              <motion.span
                key={line}
                className="block"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.1 + i * 0.12, ease }}
                style={i === 1 ? { color: "var(--leaf)", fontStyle: "italic" } : undefined}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="lede mt-7 max-w-[34rem]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease }}
          >
            A child and family development organization built on a firm belief in the
            sacredness of human life. For more than fifty years Babyland has helped
            children grow ready for school, kept families whole, and built a place
            where every person belongs.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.58, ease }}
          >
            <a href="tel:+18624388045" className="btn-call">
              <IconPhone className="w-[18px] h-[18px]" />
              Call (862) 438-8045
            </a>
            <a href="#story" className="btn-ghost">Our story</a>
          </motion.div>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-2 text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-[color:var(--ink-faint)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <span>Founded 1969</span>
            <span className="w-1 h-1 rounded-full bg-[color:var(--ink-faint)]" />
            <span>A nonprofit family</span>
            <span className="w-1 h-1 rounded-full bg-[color:var(--ink-faint)]" />
            <span>City of Orange, NJ</span>
          </motion.div>
        </div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.97, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease }}
        >
          <div className="frame warm aspect-[4/5] sm:aspect-[5/6] max-w-[460px] mx-auto lg:ml-auto">
            <span className="corner tl" /><span className="corner tr" />
            <span className="corner bl" /><span className="corner br" />
            <img src="/img/hero-held.jpg" alt="A mother holding her young child close, cheek to cheek, in warm afternoon light" />
          </div>
          <div className="absolute -bottom-4 -left-2 sm:left-4 bg-[color:var(--leaf)] text-[color:var(--paper)] px-5 py-3 rounded-md shadow-lg">
            <span className="font-display italic text-[1.25rem] leading-none">Est. 1969</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
