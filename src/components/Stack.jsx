import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Plus } from 'lucide-react';
import { stack } from '../data';
import { EASE_OUT_EXPO } from '../motionConfig';
import { LineMask, Reveal, SectionIndex } from './MotionPrimitives';

export default function Stack() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="stack" className="border-b border-line bg-paper-2">
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-36">
        <Reveal>
          <SectionIndex
            index="05"
            label="Engineering Capabilities"
            rightMeta="Systems · Interface · Delivery"
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12">
          {/* Left Sticky Thesis */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <LineMask inView>
                <h2 className="text-[clamp(2.1rem,4.2vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink">
                  Architecture over{' '}
                  <span className="font-serif font-normal italic text-moss">logo walls.</span>
                </h2>
              </LineMask>
              <Reveal delay={0.08}>
                <p className="mt-5 max-w-sm text-[15px] leading-[1.65] text-moss">
                  Tools change; engineering principles hold. Select any discipline to inspect how interfaces, data, and deployment pipelines are structured.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Right Interactive Blueprint Ledger */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
              {stack.map((item, i) => {
                const isOpen = openIndex === i;
                return (
                  <div key={item.index} className="transition-colors">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      className="group flex w-full items-center justify-between gap-4 px-5 py-6 text-left transition-colors hover:bg-paper/60 sm:px-8 sm:py-7"
                    >
                      <div className="flex min-w-0 items-baseline gap-4 sm:gap-6">
                        <span
                          className={`font-mono text-[11px] tracking-[0.16em] transition-colors ${
                            isOpen ? 'font-medium text-ink' : 'text-moss'
                          }`}
                        >
                          {item.index}
                        </span>
                        <h3 className="truncate text-[19px] font-semibold tracking-[-0.025em] text-ink sm:text-[24px]">
                          {item.area}
                        </h3>
                      </div>

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? 'rotate-45 border-ink bg-ink text-mint'
                            : 'border-line text-ink group-hover:border-ink'
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-line/70 bg-paper/45 px-5 pb-7 pt-5 sm:px-8 sm:pb-8">
                            <p className="max-w-2xl text-[15px] leading-[1.65] text-ink/80">
                              {item.summary}
                            </p>

                            {/* Architectural Flow Pipeline */}
                            <div className="mt-6">
                              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-moss">
                                System Pipeline
                              </p>
                              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                                {item.pipeline.map((stage, sIdx) => (
                                  <div key={stage} className="flex items-center gap-2">
                                    <span className="rounded-lg border border-ink/15 bg-surface px-3 py-1.5 font-mono text-[11px] text-ink">
                                      {stage}
                                    </span>
                                    {sIdx < item.pipeline.length - 1 && (
                                      <ArrowRight className="h-3.5 w-3.5 text-moss" aria-hidden="true" />
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Engineering Concerns & Tools */}
                            <div className="mt-6 grid grid-cols-1 gap-6 border-t border-line pt-5 sm:grid-cols-2">
                              <div>
                                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-moss">
                                  Engineering Focus
                                </p>
                                <ul className="mt-2.5 space-y-1.5">
                                  {item.concerns.map((c) => (
                                    <li key={c} className="flex items-center gap-2 text-[13.5px] text-ink/80">
                                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                                      <span>{c}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div>
                                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-moss">
                                  Core Stack
                                </p>
                                <ul className="mt-2.5 flex flex-wrap gap-1.5">
                                  {item.tools.map((tool) => (
                                    <li
                                      key={tool}
                                      className="rounded-full bg-ink px-3 py-1 font-mono text-[10.5px] text-paper"
                                    >
                                      {tool}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
