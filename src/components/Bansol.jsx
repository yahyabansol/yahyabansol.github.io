import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { bansol } from '../data';
import { Magnetic, Reveal, SectionIndex } from './MotionPrimitives';

export default function Bansol() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="bansol" className="relative overflow-hidden bg-ink text-paper">
      <div className="arch-grid-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1440px] px-4 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-36">
        <Reveal>
          <SectionIndex
            index="03"
            label="Venture Spotlight — Bansol"
            rightMeta="End-to-End Digital Solutions"
            dark
          />
        </Reveal>

        {/* Sticky Split-Screen Venture Presentation */}
        <div className="mt-12 grid grid-cols-1 gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Pinned Venture Identity Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <h2 className="text-[clamp(3.4rem,8vw,6.8rem)] font-semibold leading-[0.92] tracking-[-0.055em] text-white">
                  {bansol.name}
                  <span className="text-mint">.</span>
                </h2>
              </Reveal>

              <Reveal delay={0.06}>
                <p className="mt-4 font-serif text-[clamp(1.6rem,2.6vw,2.35rem)] italic leading-[1.12] text-mint-soft">
                  {bansol.tagline}
                </p>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="mt-6 max-w-md text-[15.5px] leading-[1.68] text-white/68">
                  {bansol.summary}
                </p>
              </Reveal>

              <Reveal delay={0.18} className="mt-9">
                <Magnetic className="inline-block w-full sm:w-auto">
                  <a
                    href="#contact"
                    data-cursor="ENQUIRE"
                    className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-paper px-6 py-3.5 text-[13.5px] font-medium text-ink transition-colors hover:bg-mint sm:w-auto"
                  >
                    <span>Commission Bansol</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </Magnetic>
              </Reveal>
            </div>
          </div>

          {/* 5-Capability Architectural Ledger + Engineering Standards */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/12 bg-forest/75">
              {bansol.services.map((service, i) => {
                const isSelected = activeIdx === i;
                return (
                  <Reveal key={service.index} delay={0.04 * i}>
                    <div
                      onMouseEnter={() => setActiveIdx(i)}
                      onFocus={() => setActiveIdx(i)}
                      onClick={() => setActiveIdx(i)}
                      tabIndex={0}
                      role="button"
                      aria-expanded={isSelected}
                      className={`group cursor-pointer p-5 transition-colors sm:p-7 ${
                        isSelected ? 'bg-forest-2/90' : 'hover:bg-forest-2/50'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-[11px] tracking-[0.15em] text-mint">
                            {service.index}
                          </span>
                          <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-white sm:text-[22px]">
                            {service.title}
                          </h3>
                        </div>
                        <span
                          aria-hidden="true"
                          className={`mt-1.5 h-2 w-2 shrink-0 rounded-full transition-colors ${
                            isSelected ? 'bg-mint' : 'bg-white/20 group-hover:bg-mint/60'
                          }`}
                        />
                      </div>

                      <p className="mt-3 pl-0 text-[14.5px] leading-relaxed text-white/65 sm:pl-9">
                        {service.body}
                      </p>

                      <ul className="mt-4 flex flex-wrap gap-2 pl-0 sm:pl-9" aria-label={`${service.title} deliverables`}>
                        {service.deliverables.map((d) => (
                          <li
                            key={d}
                            className={`rounded-full border px-2.5 py-1 font-mono text-[10.5px] transition-colors ${
                              isSelected
                                ? 'border-mint/35 bg-mint/10 text-mint-soft'
                                : 'border-white/10 text-white/50'
                            }`}
                          >
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            {/* Engineering Standards Specification Matrix */}
            <Reveal delay={0.2} className="mt-6 rounded-2xl border border-mint/25 bg-white/[0.025] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mint">
                  Engineering Standards
                </p>
                <span className="font-mono text-[10.5px] text-white/40">Bansol Quality Gate</span>
              </div>

              <dl className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {bansol.standards.map((std) => (
                  <div key={std.label} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint/15 text-mint">
                      <Check className="h-3 w-3" strokeWidth={2.6} />
                    </span>
                    <div>
                      <dt className="text-[14px] font-semibold text-white">{std.label}</dt>
                      <dd className="mt-0.5 text-[13px] leading-snug text-white/60">{std.detail}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
