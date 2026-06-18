import Reveal from "./Reveal";
import { Seed, IconLearn, IconFamily, IconHome, IconHealth } from "./Marks";
import type { ComponentType } from "react";

type Pillar = {
  title: string;
  copy: string;
  img: string;
  alt: string;
  Icon: ComponentType<{ className?: string }>;
};

const PILLARS: Pillar[] = [
  {
    title: "Early Childhood Education",
    copy: "School readiness for young children, with the steady attention that helps a three or four year old grow curious, confident, and ready for the classroom.",
    img: "/img/svc-learn.jpg",
    alt: "A family reading a picture book together, parents and a child turning the pages",
    Icon: IconLearn,
  },
  {
    title: "Strengthening Family Life",
    copy: "Parent education, family literacy, and encouragement that helps mothers and fathers raise their children with confidence and joy.",
    img: "/img/svc-family.jpg",
    alt: "Parents smiling with their young child riding on a father's shoulders outdoors",
    Icon: IconFamily,
  },
  {
    title: "A Safe, Nurturing Home",
    copy: "Emergency placement and a protected place to land for families in crisis, so no parent and no child ever has to face a hard night alone.",
    img: "/img/svc-care.jpg",
    alt: "A family reading together under a soft blanket in warm lamplight at home",
    Icon: IconHome,
  },
  {
    title: "Care That Stays",
    copy: "Prenatal and health services, foster care, and permanency for children. The steady support that helps a family stay whole over the long run.",
    img: "/img/svc-home.jpg",
    alt: "A family sitting together on a couch at home, relaxed and close",
    Icon: IconHealth,
  },
];

const TAGS = ["Parent Education", "Family Literacy", "Domestic Violence Advocacy", "Foster Care & Permanency"];

export default function Services() {
  return (
    <section id="work" className="relative px-5 sm:px-8 py-20 sm:py-28 bg-[color:var(--paper-2)]">
      <div className="max-w-[1180px] mx-auto">
        <div className="max-w-[44rem] mb-12 sm:mb-16">
          <Reveal>
            <span className="kicker mb-5"><Seed className="seed" />What We Do</span>
            <h2 className="h-sec font-display text-[color:var(--ink)]">
              Four ways a family is held.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {TAGS.map((t) => (
                <span key={t} className="text-[0.78rem] font-semibold tracking-[0.04em] px-3.5 py-1.5 rounded-full border border-[color:var(--line)] text-[color:var(--ink-soft)]">
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.08}>
              <article className="group h-full bg-[color:var(--paper)] rounded-lg overflow-hidden border border-[color:var(--line-soft)] shadow-[0_24px_50px_-36px_rgba(34,31,26,0.5)]">
                <div className="warm overflow-hidden aspect-[16/10]">
                  <img
                    src={p.img}
                    alt={p.alt}
                    className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[color:var(--leaf-soft)] text-[color:var(--leaf)] mb-4">
                    <p.Icon className="w-7 h-7" />
                  </span>
                  <h3 className="font-display text-[1.5rem] leading-tight text-[color:var(--ink)] mb-2.5">{p.title}</h3>
                  <p className="text-[0.97rem] leading-[1.65] text-[color:var(--ink-soft)]">{p.copy}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
