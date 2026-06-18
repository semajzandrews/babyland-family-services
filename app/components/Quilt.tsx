"use client";

import { motion } from "motion/react";
import { Seed } from "./Marks";

const PATCHES = [
  { img: "/img/quilt-1.jpg", word: "Family", alt: "A family portrait, parents and their child outdoors", delay: 0 },
  { img: "/img/quilt-2.jpg", word: "Held", alt: "A mother holding her child close in the sunlight", delay: 1.2 },
  { img: "/img/quilt-3.jpg", word: "Curious", alt: "A toddler studying a small twig with wonder", delay: 2.4 },
  { img: "/img/quilt-4.jpg", word: "Beginning", alt: "An infant looking up while crawling", delay: 3.6 },
  { img: "/img/quilt-5.jpg", word: "Together", alt: "A family walking and laughing together across the grass", delay: 4.8 },
  { img: "/img/quilt-6.jpg", word: "Belonging", alt: "A young child in a sunhat with a bright, easy smile", delay: 6.0 },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Quilt() {
  return (
    <section id="quilt" className="relative px-5 sm:px-8 py-20 sm:py-28">
      <div className="max-w-[1180px] mx-auto">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-14 items-center">
          <div>
            <motion.span
              className="kicker mb-5"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Seed className="seed" />Held Since 1969
            </motion.span>
            <motion.h2
              className="h-sec font-display text-[color:var(--ink)] mb-6"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease }}
            >
              The quilt of <span className="italic text-[color:var(--leaf)]">held</span> lives.
            </motion.h2>
            <motion.p
              className="lede max-w-[30rem]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1, ease }}
            >
              Every child Babyland has ever held is a patch in something larger. More than
              fifty years of small hands, stitched into one community that still belongs to
              each other.
            </motion.p>
            <motion.p
              className="mt-7 font-display italic text-[1.6rem] leading-snug text-[color:var(--ink)]"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 }}
            >
              Some of the children we held in 1969 bring us their grandchildren now.
            </motion.p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5 p-2.5 sm:p-3 bg-[color:var(--leaf)] rounded-xl warm">
            {PATCHES.map((p, i) => (
              <motion.div
                key={p.img}
                className="quilt-patch aspect-square"
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.09, ease }}
              >
                <img src={p.img} alt={p.alt} style={{ animationDelay: `${p.delay}s` }} />
                <span className="quilt-cap">
                  <span className="font-display italic text-[color:var(--paper)] text-[1.35rem] leading-none">{p.word}</span>
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
