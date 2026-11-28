import { useState } from 'react';
import { principles } from '../data';
import { LineMask, Reveal, SectionIndex } from './MotionPrimitives';

export default function Principles() {
  const [hovered, setHovered] = useState(0);

  return (
    <section id="principles" className="bg-paper">
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-36">
        <Reveal>
          <SectionIndex
            index="06"
            label="Operating Principles"
            rightMeta="06 Non-Negotiables"
          />
        </Reveal>

        <div className="mt-10 flex flex-col justify-between gap-6 lg:mt-14 lg:flex-row lg:items-end">
          <LineMask inView>
            <h2 className="text-[clamp(2.2rem,5vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-ink">
              The standard behind{' '}
              <span className="font-serif font-normal italic text-moss">every build.</span>
            </h2>
          </LineMask>
          <Reveal delay={0.08}>
            <p className="max-w-sm text-[15px] leading-relaxed text-moss">
              Six operating commitments that govern how Bansol scopes, designs, writes, and ships software.
            </p>
          </Reveal>
        </div>

        {/* Kinetic Typographic Index */}
        <div className="mt-14 border-t border-ink sm:mt-18">
          {principles.map((p, i) => {
            const active = hovered === i;
            return (
              <Reveal key={p.index} delay={0.03 * i}>
                <div
                  onMouseEnter={() => setHovered(i)}
                  onFocus={() => setHovered(i)}
                  tabIndex={0}
                  className={`group grid grid-cols-1 gap-4 border-b border-line px-2 py-6 transition-colors sm:px-4 sm:py-8 lg:grid-cols-12 lg:items-center ${
                    active ? 'bg-surface' : 'hover:bg-surface/60'
                  }`}
                >
                  <div className="flex items-baseline gap-4 sm:gap-6 lg:col-span-5">
                    <span
                      className={`font-mono text-[11px] tracking-[0.16em] transition-colors ${
                        active ? 'font-semibold text-ink' : 'text-moss'
                      }`}
                    >
                      {p.index}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 shrink-0 rounded-full transition-all duration-300 ${
                        active ? 'scale-100 bg-mint' : 'scale-50 bg-ink/15'
                      }`}
                    />
                    <h3
                      className={`transition-all duration-300 ${
                        active
                          ? 'translate-x-1 font-serif text-[clamp(2rem,3.6vw,3.2rem)] italic leading-none text-ink'
                          : 'text-[clamp(1.65rem,2.8vw,2.5rem)] font-semibold leading-none tracking-[-0.035em] text-ink/90'
                      }`}
                    >
                      {p.title}
                    </h3>
                  </div>

                  <p className="text-[15px] leading-relaxed text-ink/80 lg:col-span-4">
                    {p.body}
                  </p>

                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-moss lg:col-span-3 lg:text-right">
                    {p.practice}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
