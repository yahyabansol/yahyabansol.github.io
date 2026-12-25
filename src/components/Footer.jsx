import { useEffect, useRef, useState } from 'react';
import { nav, profile } from '../data';
import { useReducedMotion } from '../dripContext';
import { SproutCharacter } from './Characters';

export default function Footer() {
  const reducedMotion = useReducedMotion();
  const footerRef = useRef(null);
  const [observedGrown, setObservedGrown] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );
  const grown = reducedMotion || observedGrown;

  useEffect(() => {
    const el = footerRef.current;
    if (!el || grown) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setObservedGrown(true);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [grown]);

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#050505] text-white border-t border-white/12 py-10"
    >
      <div className="relative z-20 mx-auto max-w-5xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <SproutCharacter grown={grown} />

        <div className="flex flex-col items-center sm:items-end gap-2">
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-4 font-mono text-xs text-zinc-400">
            {nav.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="hover:text-white transition-colors">
                {item.label}
              </a>
            ))}
          </nav>
          <p className="font-mono text-xs text-zinc-500">
            {profile.name} · {profile.studio} · {profile.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
