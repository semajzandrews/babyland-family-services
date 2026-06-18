import { Seed } from "./Marks";

export default function Footer() {
  return (
    <footer className="relative px-5 sm:px-8 pt-16 pb-10 bg-[color:var(--ink)] text-[color:var(--paper)]">
      <div className="max-w-[1180px] mx-auto">
        <div className="grid sm:grid-cols-[1.2fr_1fr] gap-10 pb-12 border-b border-[rgba(244,239,227,0.16)]">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="text-[color:var(--leaf-bright)]"><Seed className="w-7 h-7" /></span>
              <span className="leading-none">
                <span className="font-display block text-[1.6rem]">Babyland</span>
                <span className="block text-[9px] font-bold tracking-[0.28em] uppercase text-[rgba(244,239,227,0.6)]">Family Services</span>
              </span>
            </div>
            <p className="max-w-[30rem] text-[1.05rem] leading-[1.6] text-[rgba(244,239,227,0.78)]">
              Held. Since 1969. A child and family development organization built on a firm
              belief in the sacredness of human life.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-3">
            <a href="tel:+18624388045" className="font-display text-[1.9rem] leading-none hover:text-[color:var(--leaf-bright)] transition-colors">
              (862) 438-8045
            </a>
            <p className="text-[0.95rem] text-[rgba(244,239,227,0.7)] sm:text-right">
              City of Orange, New Jersey 07050
            </p>
            <nav className="flex flex-wrap gap-x-5 gap-y-1 mt-2 sm:justify-end">
              {[["Our Story", "#story"], ["What We Do", "#work"], ["Held Since 1969", "#quilt"], ["Visit", "#visit"]].map(([l, h]) => (
                <a key={h} href={h} className="text-[0.9rem] text-[rgba(244,239,227,0.7)] hover:text-[color:var(--paper)]">{l}</a>
              ))}
            </nav>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-[0.82rem] text-[rgba(244,239,227,0.55)]">
          <span>© {new Date().getFullYear()} Babyland Family Services, Inc. A nonprofit organization.</span>
          <span>Serving families for more than fifty years. · <a href="https://bysemaj.com" target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline transition-opacity hover:opacity-80">Built · bysemaj.com</a></span>
        </div>
      </div>
    </footer>
  );
}
