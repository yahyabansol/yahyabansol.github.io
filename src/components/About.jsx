import { about } from '../data';
import { LineMask, Reveal, SectionIndex } from './MotionPrimitives';

export default function About() {
  return (
    <section id="about" className="border-b border-line bg-paper-2">
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-36">
        <Reveal>
          <SectionIndex
            index="02"
            label={about.kicker}
            rightMeta="Engineering × Product × Business"
          />
        </Reveal>

        {/* Asymmetric 4 / 8 Editorial Spread */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-28">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-moss">
                Executive Perspective
              </p>
              <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-ink/75">
                Software engineering, visual direction, and business logic unified under one roof.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <LineMask inView>
              <h2 className="font-serif text-[clamp(2rem,4.4vw,3.85rem)] italic leading-[1.08] tracking-[-0.015em] text-ink">
                “{about.headline}”
              </h2>
            </LineMask>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
              {about.paragraphs.map((para, idx) => (
                <Reveal key={idx} delay={0.08 * (idx + 1)}>
                  <p className="text-[15.5px] leading-[1.68] text-moss">{para}</p>
                </Reveal>
              ))}
            </div>

            {/* 3 Architectural Pillars */}
            <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
              {about.pillars.map((pillar, i) => (
                <Reveal
                  key={pillar.index}
                  delay={0.06 * i}
                  className="group flex flex-col justify-between bg-surface p-6 transition-colors hover:bg-paper sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] text-moss">
                      <span>{pillar.index}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-ink/15 transition-colors group-hover:bg-mint" />
                    </div>
                    <h3 className="mt-6 text-[18px] font-semibold tracking-[-0.02em] text-ink">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-moss">{pillar.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
