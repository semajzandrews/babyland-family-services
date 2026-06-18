import Reveal from "./Reveal";
import { Seed } from "./Marks";

export default function Origin() {
  return (
    <section id="story" className="relative px-5 sm:px-8 py-20 sm:py-28">
      <div className="max-w-[1180px] mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-center">
        <Reveal className="order-2 lg:order-1">
          <div className="frame warm aspect-[4/5] max-w-[440px]">
            <span className="corner tl" /><span className="corner tr" />
            <span className="corner bl" /><span className="corner br" />
            <img src="/img/story-1969.jpg" alt="A family walking together outdoors, parents and their child holding hands" />
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="kicker mb-5"><Seed className="seed" />Our Story</span>
            <h2 className="h-sec font-display text-[color:var(--ink)] mb-7">
              Born of 1969.
            </h2>
          </Reveal>

          <div className="space-y-5 max-w-[36rem] text-[1.02rem] leading-[1.7] text-[color:var(--ink-soft)]">
            <Reveal delay={0.05}>
              <p>
                After the summer of 1967, a coalition of Newark women refused to accept that
                working parents had nowhere safe to leave their children. Mary Palmer Smith
                and her sister Martha Palmer Chaneyfield led that effort, a group who called
                themselves Operation Housewives.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                With a one thousand dollar loan, thrift shop sales, volunteers, and one
                pediatrician, they opened Babyland Nursery in August of 1969. It became the
                first and largest nonprofit interracial infant childcare program in the
                state of New Jersey.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p>
                More than fifty years later the work has grown into a full family development
                organization. The belief that started it has never changed. Every life is
                sacred, and every family deserves to be held.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <div className="mt-9 pl-6 border-l-2 border-[color:var(--leaf)]">
              <div className="font-display italic text-[2.4rem] leading-none text-[color:var(--leaf)]">1969</div>
              <p className="mt-2 text-[0.95rem] text-[color:var(--ink-soft)] max-w-[24rem]">
                The first and largest nonprofit interracial infant childcare program in New Jersey.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
