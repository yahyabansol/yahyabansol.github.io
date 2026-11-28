import { ArrowUp } from 'lucide-react';
import { nav, profile } from '../data';
import { LivePKTClock } from './MotionPrimitives';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink text-paper">
      <div className="mx-auto max-w-[1440px] px-4 pt-14 pb-8 sm:px-8 sm:pt-20 lg:px-14">
        {/* Top Colophon Navigation & Telemetry */}
        <div className="flex flex-col justify-between gap-10 pb-12 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-mint">
              Colophon · {profile.location}
            </p>
            <p className="mt-2 max-w-sm text-[14.5px] text-white/60">
              Designed in Figma &amp; engineered in React by {profile.name}, Founder of Bansol.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3 sm:gap-x-8">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13.5px] text-white/60 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13.5px] text-mint-soft transition-colors hover:text-mint"
            >
              LinkedIn ↗
            </a>
          </nav>
        </div>

        {/* Monumental Architectural Wordmark */}
        <div className="overflow-hidden border-y border-white/10 py-6 sm:py-8">
          <p
            aria-label="Bansol by Muhammad Yahya"
            className="select-none text-center text-[clamp(1.85rem,9.8vw,8.8rem)] font-semibold uppercase leading-[0.9] tracking-[-0.055em] text-white"
          >
            BANSOL <span className="font-serif font-normal italic text-mint">×</span> YAHYA
          </p>
        </div>

        {/* Bottom Legal & Live Telemetry Strip */}
        <div className="mt-6 flex flex-col gap-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {profile.name} · Founder of Bansol</p>

          <div className="flex flex-wrap items-center gap-5">
            <LivePKTClock className="text-white/65" />
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-white/75 transition-colors hover:text-mint"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
