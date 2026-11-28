import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import portraitJpg from '../assets/yahya-editorial.jpg';
import portraitWebp from '../assets/yahya-editorial.webp';
import { profile, work } from '../data';
import { EASE_OUT_EXPO } from '../motionConfig';
import { LineMask, LivePKTClock, Magnetic } from './MotionPrimitives';

export default function Hero() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, 36]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], prefersReduced ? [1, 1] : [1, 1.045]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-line bg-paper pt-20 pb-12 sm:pt-22 sm:pb-16 lg:pt-22 lg:pb-16"
    >
      {/* Exposed Architectural Grid Rails (Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1440px] px-14 lg:block"
      >
        <div className="grid h-full grid-cols-12">
          <div className="col-span-4 border-l border-line/70" />
          <div className="col-span-4 border-l border-line/70" />
          <div className="col-span-4 border-x border-line/70" />
        </div>
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        {/* Top Architectural Telemetry Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-moss sm:text-[11px]"
        >
          <div className="flex items-center gap-2.5">
            <span className="font-medium text-ink">01</span>
            <span className="h-px w-5 bg-ink/25" />
            <span className="hidden sm:inline">{profile.positioning}</span>
            <span className="sm:hidden">{profile.role} · {profile.title}</span>
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <span>{profile.location}</span>
            <span className="text-ink/25">/</span>
            <span className="hidden xl:inline">{profile.coords}</span>
            <span className="hidden xl:inline text-ink/25">/</span>
            <LivePKTClock className="font-medium text-ink" />
          </div>
        </motion.div>

        {/* Main Asymmetric Composition */}
        <div className="mt-7 grid grid-cols-1 items-center gap-9 sm:mt-10 lg:mt-9 lg:grid-cols-12 lg:gap-8">
          {/* Monumental Split-Axis Typography */}
          <div className="lg:col-span-8">
            <h1 className="sr-only">
              {profile.name} — {profile.positioning}
            </h1>

            <div aria-hidden="true" className="select-none">
              <LineMask delay={0.08}>
                <span className="block text-[clamp(2.15rem,10.2vw,7.4rem)] font-semibold uppercase leading-[0.91] tracking-[-0.055em] text-ink">
                  {profile.firstName}
                </span>
              </LineMask>

              <LineMask delay={0.16}>
                <span className="mt-1 block font-serif text-[clamp(1.75rem,6.4vw,4.9rem)] italic leading-[0.98] tracking-[-0.015em] text-moss sm:mt-2">
                  architecting digital
                </span>
              </LineMask>

              <div className="mt-1 flex items-baseline gap-4 lg:pl-[18%] xl:pl-[24%]">
                <LineMask delay={0.24}>
                  <span className="block text-[clamp(2.15rem,10.2vw,7.4rem)] font-semibold uppercase leading-[0.91] tracking-[-0.055em] text-ink">
                    {profile.lastName}
                    <span className="text-mint">.</span>
                  </span>
                </LineMask>
              </div>
            </div>

            {/* Role pill strip on mobile/tablet for immediate scanning */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: EASE_OUT_EXPO }}
              className="mt-6 flex flex-wrap items-center gap-2 lg:mt-8"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-surface px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink">
                <span className="live-dot h-1.5 w-1.5 rounded-full bg-mint" />
                Available for select projects
              </span>
              <span className="rounded-full border border-line px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-moss">
                {profile.architectTitle}
              </span>
            </motion.div>
          </div>

          {/* Asymmetric Architectural Portrait Monolith */}
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(12% 0% 12% 0% round 20px)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 20px)' }}
            transition={{ duration: 0.9, delay: 0.18, ease: EASE_OUT_EXPO }}
            style={{ y: portraitY }}
            className="lg:col-span-4"
          >
            <figure className="relative mx-auto w-full max-w-[420px] overflow-hidden rounded-[20px] border border-ink/15 bg-ink text-paper shadow-[0_28px_72px_-32px_rgba(7,26,18,0.52)] lg:max-w-none">
              {/* Monolith Header */}
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] sm:px-5">
                <span className="text-white/55">Fig. 01 — Founder</span>
                <span className="flex items-center gap-1.5 text-mint">
                  <span className="live-dot h-1.5 w-1.5 rounded-full bg-mint" />
                  Bansol
                </span>
              </div>

              {/* Clean Studio Portrait Crop */}
              <div className="relative aspect-[760/820] w-full overflow-hidden bg-[#0D1118] lg:aspect-[760/740]">
                <motion.picture style={{ scale: portraitScale }} className="block h-full w-full">
                  <source srcSet={portraitWebp} type="image/webp" />
                  <img
                    src={portraitJpg}
                    alt="Muhammad Yahya — Founder of Bansol and Software Engineer"
                    width="760"
                    height="880"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </motion.picture>
                {/* Subtle bottom gradient anchor so caption rule reads cleanly */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/80 to-transparent"
                />
              </div>

              {/* Monolith Telemetry Footer */}
              <figcaption className="grid grid-cols-2 border-t border-white/10 bg-forest font-mono text-[10px] uppercase tracking-[0.12em]">
                <div className="border-r border-white/10 px-3.5 py-3 sm:px-5">
                  <p className="text-white/40">Location</p>
                  <p className="mt-0.5 text-white/90">
                    <span className="hidden min-[440px]:inline lg:hidden xl:inline">{profile.location}</span>
                    <span className="min-[440px]:hidden lg:inline xl:hidden">Abbottabad, PK</span>
                  </p>
                </div>
                <div className="px-3.5 py-3 sm:px-5">
                  <p className="text-white/40">Venture</p>
                  <p className="mt-0.5 text-mint">Bansol Studio</p>
                </div>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Bottom Architectural Ledger */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34, ease: EASE_OUT_EXPO }}
          className="mt-8 flex flex-col justify-between gap-6 border-t border-line pt-6 sm:mt-10 sm:pt-7 lg:flex-row lg:items-end"
        >
          <p className="max-w-xl text-[15.5px] leading-[1.6] text-ink/80 sm:text-[17px]">
            {profile.heroStatement}
          </p>

          <div className="flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center">
            <Magnetic>
              <a
                href="#contact"
                data-cursor="ENQUIRE"
                className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[13.5px] font-medium text-paper transition-colors hover:bg-forest-2 min-[420px]:w-auto"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>

            <a
              href="#work"
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-ink/20 bg-surface px-6 py-3.5 text-[13.5px] font-medium text-ink transition-colors hover:border-ink hover:bg-paper-2 min-[420px]:w-auto"
            >
              <span>Selected Work ({String(work.length).padStart(2, '0')})</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
