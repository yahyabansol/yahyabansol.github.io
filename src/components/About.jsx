import { about, services, stats } from '../data';
import { SolSprite } from './Characters';
import { LiquidHeading, SplitHeading } from './Primitives';

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-[#050505] text-white py-16 sm:py-22 overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 caustic-shimmer" />

      <div className="relative z-20 mx-auto max-w-5xl px-4 sm:px-6 space-y-10">
        {/* Concise 2-line bio (photo removed completely — photo appears only in Hero) */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <SplitHeading
              as="h2"
              text={about.title}
              className="font-serif font-semibold tracking-tight text-[clamp(2rem,5vw,3.4rem)] leading-[1.04] text-white"
            />
            <SolSprite active={true} />
          </div>

          <div className="space-y-2 text-sm sm:text-base text-zinc-300 leading-relaxed">
            {about.lines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {stats.map((stat) => (
            <div
              key={stat}
              className="rounded-2xl bg-[#0C0C0F] border border-white/15 px-4 py-3.5 font-mono text-xs sm:text-sm font-medium text-white flex items-center gap-2.5"
            >
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
              <span>{stat}</span>
            </div>
          ))}
        </div>

        {/* "What I build" Services Row */}
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-3.5">
            What I build
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {services.map((svc, idx) => (
              <div
                key={svc.title}
                className="rounded-3xl bg-[#0B0B0E] border border-white/14 hover:border-white/35 p-5 transition-colors"
              >
                <span className="font-mono text-[11px] text-zinc-500 block mb-1.5">
                  0{idx + 1}
                </span>
                <LiquidHeading
                  as="h3"
                  className="font-serif text-lg sm:text-xl font-semibold text-white mb-1.5"
                >
                  {svc.title}
                </LiquidHeading>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {svc.line}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
