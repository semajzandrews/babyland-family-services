import Reveal from "./Reveal";
import { Seed } from "./Marks";

export default function Mission() {
  return (
    <section className="relative px-5 sm:px-8 py-24 sm:py-32 bg-[color:var(--leaf-deep)] text-[color:var(--paper)] overflow-hidden">
      <div className="absolute -top-10 -right-8 opacity-[0.08] pointer-events-none">
        <Seed className="w-72 h-72 text-[color:var(--paper)]" />
      </div>
      <div className="max-w-[900px] mx-auto relative">
        <Reveal>
          <span className="kicker mb-7" style={{ color: "var(--paper)" }}>
            <Seed className="seed" />Our Belief
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="font-display text-[clamp(1.9rem,5.2vw,3.4rem)] leading-[1.12] tracking-[-0.015em]">
            A firm belief in the
            {" "}
            <span className="italic text-[color:var(--leaf-bright)]">sacredness of human life.</span>
          </p>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-8 text-[1.05rem] sm:text-[1.18rem] leading-[1.7] text-[rgba(244,239,227,0.86)] max-w-[42rem]">
            Babyland is a model child and family development organization. We provide school
            readiness and permanency for children, strengthen family life, create a safe and
            nurturing community, and help each person live a full and productive life.
          </p>
        </Reveal>
        <Reveal delay={0.18}>
          <div className="mt-10 h-px w-24 bg-[rgba(244,239,227,0.4)]" />
          <p className="mt-5 text-[0.82rem] font-semibold uppercase tracking-[0.2em] text-[rgba(244,239,227,0.6)]">
            Babyland Family Services · Since 1969
          </p>
        </Reveal>
      </div>
    </section>
  );
}
