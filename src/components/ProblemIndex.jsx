import { useState } from 'react';
import { index, projects, statusMeta } from '../data';
import { useDrip } from '../dripContext';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { FruitFriend, SolSprite } from './Characters';
import { LiquidHeading, SplitHeading } from './Primitives';
import { BubbleField } from './WaterWorld';

export default function ProblemIndex() {
  const { say } = useDrip();
  const [openId, setOpenId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);

  const toggleProject = (project) => {
    const next = openId === project.id ? null : project.id;
    setOpenId(next);
    say('', next ? 'excited' : 'happy');
  };

  return (
    <section
      id="index"
      className="relative bg-[#050505] text-white py-16 sm:py-22 overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 caustic-shimmer" />
      <BubbleField />

      <div className="relative z-20 mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex items-center gap-3 mb-8 sm:mb-10">
          <SplitHeading
            as="h2"
            text={index.title}
            className="font-serif font-semibold tracking-tight text-[clamp(2rem,5vw,3.4rem)] leading-[1.02] text-white"
          />
          <SolSprite active={true} />
        </div>

        <div className="flex flex-col gap-3.5">
          {projects.map((proj) => {
            const isOpen = openId === proj.id;
            const isHovered = hoveredId === proj.id;
            const status = statusMeta[proj.status] || statusMeta.progress;

            return (
              <article
                key={proj.id}
                onMouseEnter={() => setHoveredId(proj.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`relative rounded-3xl border transition-all duration-300 ${
                  isOpen
                    ? 'bg-[#101013]/95 border-white/40 shadow-2xl'
                    : 'bg-[#0B0B0E]/88 hover:bg-[#121216]/95 border-white/14 hover:border-white/30'
                }`}
              >
                {proj.fruit?.[0] && (
                  <FruitFriend kind={proj.fruit[0]} visible={isHovered && !isOpen} />
                )}

                <div className="px-5 sm:px-6 py-4 sm:py-5">
                  {/* Top row: index + name + honest status + live link button + diagram toggle */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-zinc-400">{proj.no}</span>
                      <span className="font-mono text-xs font-semibold text-white">{proj.name}</span>
                      <span className={`rounded-full px-2.5 py-0.5 font-mono text-[10.5px] ${status.className}`}>
                        {status.label}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {proj.link && (
                        <a
                          href={proj.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-white hover:bg-zinc-200 text-black px-3 py-1 font-mono text-[11px] font-semibold transition-colors"
                        >
                          <span>Live site</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => toggleProject(proj)}
                        aria-expanded={isOpen}
                        aria-controls={`panel-${proj.id}`}
                        aria-label={`${isOpen ? 'Hide' : 'Show'} architecture diagram for ${proj.name}`}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                          isOpen
                            ? 'bg-white text-black border-white font-semibold'
                            : 'border-white/22 text-zinc-200 hover:border-white/50'
                        }`}
                      >
                        <span>System</span>
                        <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Problem in 1 line + Solution in 1 line + Tech chips */}
                  <button
                    type="button"
                    onClick={() => toggleProject(proj)}
                    className="w-full text-left cursor-pointer"
                  >
                    <LiquidHeading
                      as="h3"
                      className="font-serif text-lg sm:text-xl font-semibold leading-snug text-white"
                    >
                      {proj.problem}
                    </LiquidHeading>
                    <p className="mt-1 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      → {proj.solution}
                    </p>
                  </button>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {proj.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-white/[0.05] border border-white/12 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Expandable Self-Drawing Architecture Diagram + Real Screenshot (when available) */}
                {isOpen && (
                  <div
                    id={`panel-${proj.id}`}
                    className="px-5 sm:px-6 pb-5 pt-3 border-t border-white/10 space-y-4"
                  >
                    <div className={proj.screenshot ? 'grid grid-cols-1 lg:grid-cols-12 gap-4 items-center' : ''}>
                      <div className={proj.screenshot ? 'lg:col-span-8' : ''}>
                        <ArchitectureDiagram diagram={proj.diagram} />
                      </div>

                      {proj.screenshot && (
                        <a
                          href={proj.link?.href || '#index'}
                          target={proj.link ? '_blank' : undefined}
                          rel={proj.link ? 'noopener noreferrer' : undefined}
                          className="lg:col-span-4 block overflow-hidden rounded-2xl border border-white/16 bg-[#08080A] group"
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden">
                            <img
                              src={proj.screenshot}
                              alt={`${proj.name} live preview`}
                              width="800"
                              height="500"
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          </div>
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
