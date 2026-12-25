import { useRef, useState } from 'react';
import yahyaHeroWebp from '../assets/yahya-hero-bw.webp';
import yahyaHeroPng from '../assets/yahya-hero-bw.png';
import { hero, profile, showcase } from '../data';
import { useDrip, useReducedMotion } from '../dripContext';
import { LiquidHeading, MagneticButton, SplitHeading } from './Primitives';

function ShowcaseCard({ item, duplicate = false }) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={duplicate ? -1 : undefined}
      aria-hidden={duplicate ? 'true' : undefined}
      className="group w-[248px] sm:w-[276px] shrink-0 rounded-2xl border border-white/14 hover:border-white/45 bg-[#0D0D10]/90 overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-[0_10px_28px_rgba(0,0,0,0.6)]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141418] border-b border-white/10">
        <img
          src={item.screenshot}
          alt={duplicate ? '' : `${item.name} live website`}
          width="800"
          height="500"
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute top-2.5 left-2.5 rounded-full bg-black/80 border border-white/20 px-2.5 py-0.5 font-mono text-[10px] text-zinc-200 backdrop-blur-xs">
          {item.tag}
        </span>
      </div>

      <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="font-semibold text-xs sm:text-sm text-white truncate">
            {item.name}
          </p>
          <p className="font-mono text-[10.5px] text-zinc-400 truncate">
            {item.domain}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/10 group-hover:bg-white group-hover:text-black text-white font-mono text-xs transition-colors"
        >
          ↗
        </span>
      </div>
    </a>
  );
}

export default function Hero() {
  const { say } = useDrip();
  const reducedMotion = useReducedMotion();
  const portraitCardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 0, sy: 0 });
  const [portraitHovered, setPortraitHovered] = useState(false);

  const handlePortraitMove = (e) => {
    if (reducedMotion || !portraitCardRef.current) return;
    const rect = portraitCardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: (-ny * 9).toFixed(2),
      ry: (nx * 11).toFixed(2),
      sx: (nx * 10).toFixed(1),
      sy: (ny * 8).toFixed(1),
    });
  };

  const resetPortraitTilt = () => {
    setPortraitHovered(false);
    setTilt({ rx: 0, ry: 0, sx: 0, sy: 0 });
  };

  return (
    <section
      id="hero"
      className="relative w-full max-w-full overflow-hidden bg-[#050505] text-white lg:min-h-[min(100svh,900px)] flex flex-col justify-between pt-18 sm:pt-22 pb-6 sm:pb-8 grain-overlay"
    >
      {/* Subtle monochrome top spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[320px] h-[260px] sm:w-[680px] sm:h-[360px] rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 70%)',
        }}
      />

      {/* Upper 1-Screen Stage: Photo (Left) + Name, Headline, 1 Short Intro Line, 1 CTA Button (Right) */}
      <div className="relative z-20 mx-auto min-w-0 w-full max-w-6xl px-4 sm:px-6 lg:my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
          {/* Left: Compact Animated B&W Portrait */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <div
              ref={portraitCardRef}
              onMouseEnter={() => {
                setPortraitHovered(true);
                say('', 'excited');
              }}
              onMouseMove={handlePortraitMove}
              onMouseLeave={resetPortraitTilt}
              style={{
                transform:
                  tilt.rx || tilt.ry
                    ? `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
                    : undefined,
              }}
              className="relative w-[176px] sm:w-[240px] lg:w-[272px] aspect-[4/4.5] rounded-3xl border border-white/16 bg-gradient-to-b from-white/[0.07] via-white/[0.02] to-[#050505] overflow-hidden shadow-[0_20px_56px_rgba(0,0,0,0.85)] transition-transform duration-200 ease-out select-none"
            >
              <div
                aria-hidden="true"
                style={{
                  transform: `translate3d(${tilt.sx}px, ${tilt.sy}px, 0)`,
                  background:
                    'radial-gradient(circle at 50% 38%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 48%, rgba(5,5,5,0) 72%)',
                }}
                className="pointer-events-none absolute inset-0 transition-transform duration-200"
              />

              <svg
                viewBox="0 0 320 320"
                aria-hidden="true"
                className="portrait-orbit-ring pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 w-[240px] h-[240px] opacity-30"
              >
                <circle
                  cx="160"
                  cy="160"
                  r="130"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1"
                  strokeDasharray="5 7"
                />
              </svg>

              <div
                aria-hidden="true"
                className="portrait-scan-beam pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-white/[0.08] to-transparent"
              />

              <div className="hero-portrait-float relative z-10 w-full h-full flex items-end justify-center pt-3">
                <picture className="w-full h-full flex items-end justify-center">
                  <source srcSet={yahyaHeroWebp} type="image/webp" />
                  <img
                    src={yahyaHeroPng}
                    alt={profile.name}
                    width="784"
                    height="960"
                    fetchPriority="high"
                    decoding="async"
                    className={`w-[90%] h-[94%] object-contain object-bottom transition-transform duration-500 ${
                      portraitHovered ? 'scale-[1.035]' : 'scale-100'
                    }`}
                  />
                </picture>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#050505] via-[#050505]/75 to-transparent"
              />
              <div className="absolute inset-x-3.5 bottom-2.5 z-30 flex items-center justify-between font-mono text-[10px] text-zinc-300">
                <span>Founder · {profile.studio}</span>
                <span>{profile.location}</span>
              </div>
            </div>
          </div>

          {/* Right: Bold Name + "Problems in. Systems out." + 1 Short Intro Line + 1 CTA */}
          <div className="lg:col-span-8 flex flex-col items-center lg:items-start text-center lg:text-left">
            <LiquidHeading
              as="p"
              className="font-display font-extrabold uppercase tracking-[-0.02em] text-[clamp(1.35rem,2.9vw,2.35rem)] leading-none text-white mb-2.5"
            >
              MUHAMMAD YAHYA
            </LiquidHeading>

            <h1
              aria-label="Problems in. Systems out."
              className="flex flex-wrap items-baseline justify-center lg:justify-start gap-x-4 gap-y-1"
            >
              <SplitHeading
                as="span"
                text={hero.lineOne}
                className="font-serif font-bold tracking-tight text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[0.98] text-white"
              />
              <SplitHeading
                as="span"
                text={hero.lineTwo}
                className="font-serif font-bold tracking-tight text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[0.98] text-white"
              />
            </h1>

            <p className="mt-3.5 text-sm sm:text-base lg:text-lg text-zinc-300 leading-relaxed max-w-xl">
              {hero.intro}
            </p>

            <div className="mt-5">
              <MagneticButton
                as="a"
                href="#index"
                onMouseEnter={() => say('', 'excited')}
                className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-zinc-200 text-black px-6 py-3 text-sm sm:text-base font-semibold shadow-sm cursor-pointer"
              >
                <span>{hero.cta}</span>
                <span aria-hidden="true">↓</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>

      {/* Lower 1-Screen Stage: REAL WORK SHOWCASE Strip (Live Screenshots + Auto-Scrolling Marquee) */}
      <div className="relative z-20 mt-5 sm:mt-7 min-w-0 w-full max-w-full overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 mb-2.5 flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
            Live Shipped Work · {showcase.length} Sites
          </span>
          <span className="font-mono text-[11px] text-zinc-500 hidden sm:inline">
            Hover to pause · Click to open live
          </span>
        </div>

        {reducedMotion ? (
          <div className="no-scrollbar mx-auto w-full max-w-6xl px-4 sm:px-6 flex gap-3.5 overflow-x-auto pb-1">
            {showcase.map((item) => (
              <ShowcaseCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="showcase-marquee-wrap relative w-full max-w-full overflow-hidden">
            {/* Subtle edge fade masks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-16 bg-gradient-to-r from-[#050505] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-16 bg-gradient-to-l from-[#050505] to-transparent"
            />

            <div className="showcase-marquee-track gap-3.5 pl-3.5">
              {showcase.map((item) => (
                <ShowcaseCard key={item.id} item={item} />
              ))}
              {showcase.map((item) => (
                <ShowcaseCard key={`${item.id}-dup`} item={item} duplicate={true} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
