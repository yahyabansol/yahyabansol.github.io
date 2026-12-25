import { useEffect, useRef, useState } from 'react';
import { nav, profile } from '../data';
import { DripSvg } from './Characters';

export default function Header() {
  const [activeId, setActiveId] = useState('hero');
  const [submerged, setSubmerged] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [meltX, setMeltX] = useState(null);
  const barRef = useRef(null);

  useEffect(() => {
    const updateOnScroll = () => {
      setSubmerged(window.scrollY > 360);
      const probeY = window.innerHeight * 0.36;
      for (let i = nav.length - 1; i >= 0; i--) {
        const sec = document.getElementById(nav[i].id);
        if (sec) {
          const rect = sec.getBoundingClientRect();
          if (rect.top <= probeY) {
            setActiveId(nav[i].id);
            break;
          }
        }
      }
    };
    updateOnScroll();
    window.addEventListener('scroll', updateOnScroll, { passive: true });
    window.addEventListener('resize', updateOnScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateOnScroll);
      window.removeEventListener('resize', updateOnScroll);
    };
  }, []);

  const handleBarMove = (e) => {
    if (!barRef.current) return;
    const rect = barRef.current.getBoundingClientRect();
    setMeltX(Math.max(36, Math.min(rect.width - 36, e.clientX - rect.left)));
  };

  const meltColor = '#141417';

  return (
    <>
      <header className="fixed top-3.5 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
        <div
          ref={barRef}
          onMouseMove={handleBarMove}
          onMouseLeave={() => setMeltX(null)}
          className="nav-floating pointer-events-auto relative mx-auto max-w-5xl"
        >
          {/* Gooey Melting Liquid Layer underneath the navbar */}
          <div
            aria-hidden="true"
            style={{ filter: 'url(#nav-melt-goo)' }}
            className="pointer-events-none absolute inset-0 overflow-visible"
          >
            {/* Base liquid body that fuses with the oozing droplets */}
            <div
              style={{ backgroundColor: meltColor }}
              className="w-full h-full rounded-full transition-colors duration-300"
            />

            {/* Autonomous slow-oozing melting droplets along the bottom rim */}
            <span
              style={{ backgroundColor: meltColor }}
              className="nav-melt-drop-1 absolute -bottom-1.5 left-[16%] w-7 h-5 rounded-full transition-colors duration-300"
            />
            <span
              style={{ backgroundColor: meltColor }}
              className="nav-melt-drop-2 absolute -bottom-2 left-[42%] w-9 h-6 rounded-full transition-colors duration-300"
            />
            <span
              style={{ backgroundColor: meltColor }}
              className="nav-melt-drop-3 absolute -bottom-1.5 left-[68%] w-6 h-5 rounded-full transition-colors duration-300"
            />
            <span
              style={{ backgroundColor: meltColor }}
              className="nav-melt-drop-4 hidden sm:block absolute -bottom-2 left-[86%] w-8 h-5 rounded-full transition-colors duration-300"
            />

            {/* Interactive cursor-following melt droplet when moving across the navbar */}
            {meltX !== null && (
              <span
                style={{
                  backgroundColor: '#FFFFFF',
                  transform: `translate3d(${meltX - 18}px, 11px, 0)`,
                }}
                className="absolute bottom-0 left-0 w-9 h-6 rounded-full opacity-80 transition-transform duration-150 ease-out"
              />
            )}
          </div>

          {/* Crisp Foreground Monochrome Glass Bar Content */}
          <div
            className={`relative z-10 flex items-center justify-between gap-3 rounded-full px-4 sm:px-5 py-2.5 border transition-colors duration-300 shadow-[0_12px_34px_rgba(0,0,0,0.75)] backdrop-blur-md ${
              submerged
                ? 'bg-[#121215]/88 text-white border-white/20'
                : 'bg-[#141417]/88 text-white border-white/15'
            }`}
          >
            <a
              href="#hero"
              className="inline-flex items-center gap-2 font-display font-bold text-sm tracking-wide uppercase text-white group"
            >
              <DripSvg mood="happy" className="w-6 h-6 transition-transform duration-300 group-hover:scale-115 group-hover:rotate-6" />
              <span>{profile.name}</span>
            </a>

            <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
              {nav.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setActiveId(item.id)}
                    className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                      isActive
                        ? 'bg-white text-black scale-105 shadow-xs font-semibold'
                        : 'text-zinc-300 hover:text-white hover:scale-105'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-water-nav"
              className="md:hidden rounded-full px-3 py-1 font-mono text-xs border border-foam/25 text-cream transition-colors cursor-pointer"
            >
              {drawerOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          id="mobile-water-nav"
          className="fixed inset-0 z-70 md:hidden bg-emerald-abyss/97 text-cream flex flex-col justify-center px-6"
        >
          <nav aria-label="Mobile Primary" className="flex flex-col gap-3">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => {
                  setActiveId(item.id);
                  setDrawerOpen(false);
                }}
                className="rounded-2xl border border-foam/15 bg-emerald-deep/70 px-5 py-4 text-2xl font-serif hover:border-sol transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
