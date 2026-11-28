import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { nav, profile } from '../data';
import { EASE_OUT_EXPO } from '../motionConfig';
import { LivePKTClock, Magnetic } from './MotionPrimitives';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 240, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const ids = nav.map((n) => n.href.replace('#', ''));
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-28% 0px -52% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          open
            ? 'border-b border-white/12 bg-ink text-paper'
            : scrolled
              ? 'border-b border-line bg-paper/88 text-ink backdrop-blur-md'
              : 'border-b border-line/60 bg-paper/70 text-ink backdrop-blur-xs'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-14">
          {/* Identity */}
          <a
            href="#top"
            onClick={() => setOpen(false)}
            aria-label={`${profile.name} — Home`}
            className="group flex min-w-0 items-center gap-2.5"
          >
            <span
              className={`truncate text-[14px] font-semibold tracking-[-0.02em] sm:text-[15px] ${
                open ? 'text-white' : 'text-ink'
              }`}
            >
              {profile.name}
            </span>
            <span
              className={`hidden rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors min-[380px]:inline-block ${
                open
                  ? 'border-mint/40 text-mint'
                  : 'border-ink/15 text-moss group-hover:border-ink/35 group-hover:text-ink'
              }`}
            >
              Bansol
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
            {nav.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`group relative flex items-center gap-2 py-1 text-[13px] transition-colors ${
                    isActive ? 'font-medium text-ink' : 'text-moss hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-dot"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="h-1.5 w-1.5 rounded-full bg-mint"
                    />
                  )}
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2.5">
            <div className="hidden lg:block">
              <Magnetic>
                <a
                  href="#contact"
                  data-cursor="ENQUIRE"
                  className="group inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[12.5px] font-medium text-paper transition-colors hover:bg-forest-2"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                </a>
              </Magnetic>
            </div>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-architectural-drawer"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.15em] transition-colors lg:hidden ${
                open
                  ? 'border-mint/50 bg-forest text-mint'
                  : 'border-ink/20 bg-surface text-ink hover:border-ink'
              }`}
            >
              <span>{open ? 'Close' : 'Menu'}</span>
              <span aria-hidden="true" className="text-[13px] leading-none">
                {open ? '×' : '+'}
              </span>
            </button>
          </div>
        </div>

        {/* Scroll progress hairline */}
        {!open && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX, transformOrigin: '0% 50%' }}
            className="h-[1.5px] w-full bg-mint"
          />
        )}
      </header>

      {/* Full-screen Dark Forest Mobile & Tablet Architectural Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-architectural-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-ink text-paper lg:hidden"
          >
            <div className="arch-grid-dark pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
            <nav
              aria-label="Mobile"
              className="relative mx-auto flex min-h-full max-w-2xl flex-col justify-between px-5 pb-8 pt-6 sm:px-8"
            >
              <div className="divide-y divide-white/10 border-b border-white/10">
                {nav.map((item, i) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.36, ease: EASE_OUT_EXPO }}
                    className="group flex items-baseline justify-between py-4 sm:py-5"
                  >
                    <span className="font-serif text-[36px] italic leading-none text-white transition-colors group-hover:text-mint-soft sm:text-[44px]">
                      {item.label}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.16em] text-mint">
                      {item.index}
                    </span>
                  </motion.a>
                ))}
              </div>

              <div className="mt-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.15em] text-white/50">
                  <span>{profile.location}</span>
                  <LivePKTClock className="text-mint" />
                </div>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-mint px-6 py-4 text-[14.5px] font-semibold text-ink transition-colors hover:bg-mint-soft"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
