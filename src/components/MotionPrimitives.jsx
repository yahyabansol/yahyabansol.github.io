import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { EASE_CURTAIN, EASE_OUT_EXPO } from '../motionConfig';

/**
 * Architectural opening curtain — swift, non-blocking, skipped on reduced-motion.
 */
export function PageCurtain() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReduced) return undefined;
    const timer = window.setTimeout(() => setVisible(false), 520);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  const showCurtain = visible && !prefersReduced;

  return (
    <AnimatePresence>
      {showCurtain && (
        <motion.div
          key="page-curtain"
          initial={{ scaleY: 1 }}
          exit={{ scaleY: 0 }}
          transition={{ duration: 0.68, ease: EASE_CURTAIN }}
          style={{ transformOrigin: 'top' }}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-between bg-ink px-6 text-paper sm:px-12"
        >
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/60"
          >
            Muhammad Yahya
          </motion.span>
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
            style={{ transformOrigin: 'left' }}
            className="mx-6 hidden h-px flex-1 bg-white/15 sm:block"
          />
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-mint"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-mint" />
            Bansol
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Masked line reveal for display typography.
 */
export function LineMask({ children, delay = 0, className = '', as = 'div', inView = false }) {
  const Tag = motion[as] || motion.div;
  const motionProps = inView
    ? {
        initial: { y: '105%', opacity: 0 },
        whileInView: { y: '0%', opacity: 1 },
        viewport: { once: true, margin: '-60px' },
      }
    : {
        initial: { y: '105%', opacity: 0 },
        animate: { y: '0%', opacity: 1 },
      };

  return (
    <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
      <Tag
        {...motionProps}
        transition={{ duration: 0.78, delay, ease: EASE_OUT_EXPO }}
        className={className}
      >
        {children}
      </Tag>
    </span>
  );
}

/**
 * Scroll-triggered architectural reveal.
 */
export function Reveal({ children, delay = 0, y = 20, className = '', as = 'div' }) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.62, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </Tag>
  );
}

/**
 * Subtle magnetic wrapper for desktop fine pointers; inert on touch or reduced-motion.
 */
export function Magnetic({ children, strength = 0.22, className = '' }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 280, damping: 22, mass: 0.4 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  if (prefersReduced || !finePointer) {
    return <div className={className}>{children}</div>;
  }

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-8, Math.min(8, dx * strength)));
    y.set(Math.max(-8, Math.min(8, dy * strength)));
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Standardized architectural section index rail.
 */
export function SectionIndex({ index, label, rightMeta, dark = false }) {
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-4 border-b pb-4 font-mono text-[11px] uppercase tracking-[0.18em] ${
        dark ? 'border-white/12 text-white/50' : 'border-line text-moss'
      }`}
    >
      <div className="flex items-center gap-3">
        <span className={dark ? 'text-mint' : ' font-medium text-ink'}>{index}</span>
        <span className={`h-px w-6 ${dark ? 'bg-white/25' : 'bg-ink/25'}`} />
        <span>{label}</span>
      </div>
      {rightMeta && (
        <span className={dark ? 'text-white/35' : 'text-moss/75'}>{rightMeta}</span>
      )}
    </div>
  );
}

/**
 * Live Abbottabad (Asia/Karachi) telemetry clock.
 */
export function LivePKTClock({ className = '' }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const format = () => {
      try {
        const now = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Karachi',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setTime(`${now} PKT`);
      } catch {
        setTime('UTC+5 PKT');
      }
    };
    format();
    const id = window.setInterval(format, 1000);
    return () => window.clearInterval(id);
  }, []);

  return <span className={className}>{time || 'PKT UTC+5'}</span>;
}
