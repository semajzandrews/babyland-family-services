import Reveal from "./Reveal";
import { Seed, IconPhone } from "./Marks";

export default function Visit() {
  return (
    <section id="visit" className="relative px-5 sm:px-8 py-20 sm:py-28 bg-[color:var(--paper-2)]">
      <div className="max-w-[1180px] mx-auto grid lg:grid-cols-2 gap-10 lg:gap-14 items-stretch">
        <div className="flex flex-col">
          <Reveal>
            <span className="kicker mb-5"><Seed className="seed" />Visit</span>
            <h2 className="h-sec font-display text-[color:var(--ink)] mb-6">
              Come talk with us.
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="lede max-w-[32rem] mb-9">
              If your family needs a hand, or you want to be part of the work, we would love
              to hear from you. The simplest way to reach Babyland is a phone call.
            </p>
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={0.1}>
              <a href="tel:+18624388045" className="group flex items-start gap-4">
                <span className="mt-1 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[color:var(--leaf-soft)] text-[color:var(--leaf)] shrink-0">
                  <IconPhone className="w-5 h-5" />
                </span>
                <span>
                  <span className="block text-[0.78rem] font-bold uppercase tracking-[0.18em] text-[color:var(--ink-faint)] mb-1">Phone</span>
                  <span className="font-display text-[1.7rem] leading-none text-[color:var(--ink)] group-hover:text-[color:var(--leaf)] transition-colors">(862) 438-8045</span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="flex items-start gap-4">
                <span className="mt-1 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[color:var(--leaf-soft)] text-[color:var(--leaf)] shrink-0">
                  <Seed className="w-6 h-6" />
                </span>
                <span>
                  <span className="block text-[0.78rem] font-bold uppercase tracking-[0.18em] text-[color:var(--ink-faint)] mb-1">Where we are</span>
                  <span className="font-display text-[1.35rem] leading-tight text-[color:var(--ink)]">City of Orange, New Jersey 07050</span>
                  <span className="block mt-1 text-[0.95rem] text-[color:var(--ink-soft)]">Serving Newark, the Oranges, and surrounding communities since 1969.</span>
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <a href="tel:+18624388045" className="btn-call mt-10 self-start">
              <IconPhone className="w-[18px] h-[18px]" />
              Call Babyland
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="min-h-[340px] lg:min-h-0">
          <div className="frame h-full min-h-[340px]">
            <span className="corner tl" /><span className="corner tr" />
            <span className="corner bl" /><span className="corner br" />
            <iframe
              title="Map to Babyland Family Services in the City of Orange, New Jersey"
              src="https://www.google.com/maps?q=Babyland+Family+Services+Inc,+City+of+Orange,+NJ+07050&output=embed"
              className="w-full h-full min-h-[320px]"
              style={{ border: 0, filter: "saturate(0.9) contrast(1.03)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
