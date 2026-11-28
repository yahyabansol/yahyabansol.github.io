import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { work } from '../data';
import { EASE_OUT_EXPO } from '../motionConfig';
import { LineMask, Reveal, SectionIndex } from './MotionPrimitives';

function HeritageStage() {
  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-2xl border border-ink/15 bg-ink p-5 text-paper sm:p-8">
      <div className="arch-grid-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
        <span className="flex items-center gap-2 text-mint">
          <span className="live-dot h-1.5 w-1.5 rounded-full bg-mint" />
          qissakhwaniabtd.netlify.app
        </span>
        <span className="hidden text-white/45 sm:inline">Abbottabad · Live</span>
      </div>

      <div className="relative my-auto py-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
          Culinary Heritage &amp; Digital Menu
        </p>
        <p className="mt-2 font-serif text-[clamp(2.1rem,4.5vw,3.9rem)] italic leading-[0.94] text-white transition-transform duration-500 ease-out group-hover:translate-x-1.5">
          Qissa Khwani
        </p>

        {/* Layered Menu Preview Strip */}
        <div className="mt-5 grid max-w-md grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-white/12 bg-forest/90 p-3 transition-transform duration-500 group-hover:-translate-y-0.5">
            <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-mint">01 · Menu</span>
            <p className="mt-1 text-[12.5px] font-medium text-white">Traditional Platters</p>
          </div>
          <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3 transition-transform duration-500 delay-75 group-hover:-translate-y-1">
            <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/50">02 · Experience</span>
            <p className="mt-1 text-[12.5px] font-medium text-white/90">Table &amp; Story</p>
          </div>
        </div>
      </div>

      <div className="relative flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
        <span>Mobile-First Hospitality</span>
        <span className="text-mint-soft">Launch ↗</span>
      </div>
    </div>
  );
}

function BotanicalStage() {
  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-2xl border border-ink/15 bg-mint-wash p-5 text-ink sm:p-8">
      <div className="arch-grid-light pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />

      <div className="relative flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/65">
        <span>Hospitality Concept · Abbottabad Hills</span>
        <span className="rounded-full border border-ink/20 bg-white/70 px-2.5 py-0.5 text-[9.5px] text-ink">
          Dual Flow
        </span>
      </div>

      <div className="relative my-auto py-3">
        <p className="font-serif text-[clamp(2rem,4.3vw,3.7rem)] italic leading-[0.95] text-ink transition-transform duration-500 ease-out group-hover:translate-x-1.5">
          Cladium Café &amp; Resort
        </p>

        {/* Dual Sanctuary Cards */}
        <div className="mt-5 flex flex-wrap gap-2.5">
          <div className="rounded-xl bg-ink px-4 py-2.5 text-paper transition-transform duration-500 group-hover:-translate-y-0.5">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-mint">Pathway A</p>
            <p className="mt-0.5 text-[12.5px] font-medium">Hillside Suites &amp; Stays</p>
          </div>
          <div className="rounded-xl border border-ink/15 bg-surface/90 px-4 py-2.5 text-ink transition-transform duration-500 delay-75 group-hover:translate-x-1">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-moss">Pathway B</p>
            <p className="mt-0.5 text-[12.5px] font-medium">Specialty Café Menu</p>
          </div>
        </div>
      </div>

      <div className="relative flex items-center justify-between border-t border-ink/12 pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/60">
        <span>Atmospheric UI Direction</span>
        <span>02 / Concept</span>
      </div>
    </div>
  );
}

function KineticStage() {
  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-2xl border border-ink/15 bg-surface p-5 text-ink sm:p-8">
      <div className="arch-grid-light pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />

      <div className="relative flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-moss">
        <span>High-Velocity Ordering UI</span>
        <span className="flex items-center gap-1.5 font-medium text-ink">
          <span className="h-2 w-2 rounded-full bg-mint" />
          2-Step Checkout
        </span>
      </div>

      <div className="relative my-auto py-3">
        <p className="text-[clamp(1.85rem,3.9vw,3.3rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-ink transition-transform duration-500 ease-out group-hover:translate-x-1.5">
          KFC Website
          <span className="ml-2 font-serif font-normal italic text-moss">Redesign</span>
        </p>

        {/* Ordering Architecture Wire-Cards */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {['01 · Category Rail', '02 · Instant Builder', '03 · Zero-Modal Cart'].map((step, idx) => (
            <span
              key={step}
              className={`rounded-lg border px-3 py-1.5 font-mono text-[10px] transition-transform duration-300 group-hover:-translate-y-0.5 ${
                idx === 2
                  ? 'border-ink bg-ink text-mint'
                  : 'border-line bg-paper text-ink'
              }`}
            >
              {step}
            </span>
          ))}
        </div>
      </div>

      <div className="relative flex items-center justify-between border-t border-line pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-moss">
        <span>Product-First Hierarchy</span>
        <span>03 / Exploration</span>
      </div>
    </div>
  );
}

function ProjectStage({ theme }) {
  if (theme === 'heritage') return <HeritageStage />;
  if (theme === 'botanical') return <BotanicalStage />;
  return <KineticStage />;
}

export default function Work() {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <section id="work" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-36">
        <Reveal>
          <SectionIndex
            index="04"
            label="Selected Work"
            rightMeta={`${String(work.length).padStart(2, '0')} Curated Works`}
          />
        </Reveal>

        <div className="mt-10 flex flex-col justify-between gap-6 lg:mt-14 lg:flex-row lg:items-end">
          <LineMask inView>
            <h2 className="text-[clamp(2.2rem,5vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-ink">
              Shipped platforms &amp;{' '}
              <span className="font-serif font-normal italic text-moss">design studies.</span>
            </h2>
          </LineMask>

          <Reveal delay={0.08}>
            <p className="max-w-md text-[15px] leading-relaxed text-moss">
              Every project receives its own visual architecture — built around its audience, commercial context, and device reality.
            </p>
          </Reveal>
        </div>

        {/* Asymmetric Project Showcases */}
        <div className="mt-14 divide-y divide-line border-t border-line sm:mt-20">
          {work.map((project, idx) => {
            const reversed = idx % 2 === 1;
            const isExpanded = expandedId === project.id;

            return (
              <Reveal key={project.id} className="py-12 sm:py-16 lg:py-20">
                <article className="group grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* Visual Stage Column */}
                  <div
                    className={`lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                    data-cursor={project.cursorLabel}
                  >
                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} live website`}
                        className="block transition-transform duration-500 ease-out group-hover:scale-[1.01]"
                      >
                        <ProjectStage theme={project.theme} />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : project.id)}
                        aria-expanded={isExpanded}
                        className="block w-full text-left transition-transform duration-500 ease-out group-hover:scale-[1.01]"
                      >
                        <ProjectStage theme={project.theme} />
                      </button>
                    )}
                  </div>

                  {/* Editorial Case Metadata Column */}
                  <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-moss">
                      <span>Case {project.index}</span>
                      <span className="inline-flex items-center gap-2 text-ink">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            project.url ? 'live-dot bg-mint' : 'bg-ink/35'
                          }`}
                        />
                        {project.status}
                      </span>
                    </div>

                    <h3 className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-ink">
                      {project.title}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-moss">
                      <span>{project.category}</span>
                      <span className="text-ink/25">·</span>
                      <span>{project.role}</span>
                    </div>

                    <p className="mt-5 text-[15.5px] leading-[1.65] text-ink/80">
                      {project.summary}
                    </p>

                    <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-[10.5px] text-ink/80"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    {/* Action / Inspection Controls */}
                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      {project.url ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="OPEN LIVE ↗"
                          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium text-paper transition-colors hover:bg-forest-2"
                        >
                          <span>Launch Live Website</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : project.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/20 bg-surface px-5 py-2.5 text-[13px] font-medium text-ink transition-colors hover:border-ink"
                        >
                          <span>{isExpanded ? 'Hide Architecture Note' : 'Read Architecture Note'}</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-300 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    <AnimatePresence initial={false}>
                      {(isExpanded || project.url) && (
                        <motion.div
                          initial={project.url ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                          className="overflow-hidden"
                        >
                          <div className="mt-5 rounded-xl border border-line bg-paper-2 p-4">
                            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-moss">
                              Architectural Focus
                            </p>
                            <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink/80">
                              {project.architectureNote}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
