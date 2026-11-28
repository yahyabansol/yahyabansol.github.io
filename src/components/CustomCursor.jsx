import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Context-sensitive desktop pointer follower.
 * Reads `[data-cursor="LABEL"]` on hovered elements to expand into an editorial pill.
 * Completely disabled on touch devices and when prefers-reduced-motion is active.
 */
export default function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState('');
  const [interactive, setInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const x = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.35 });
  const y = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setEnabled(mq.matches && !prefersReduced);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target instanceof Element ? e.target : null;
      const cursorHost = target?.closest('[data-cursor]');
      if (cursorHost) {
        setLabel(cursorHost.getAttribute('data-cursor') || '');
        setInteractive(true);
        return;
      }
      setLabel('');
      setInteractive(Boolean(target?.closest('a, button, summary, input, textarea, [role="button"]')));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, mouseX, mouseY, visible]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className={`pointer-events-none fixed left-0 top-0 z-[80] hidden md:block transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <AnimatePresence mode="wait">
        {label ? (
          <motion.div
            key="pill"
            initial={{ scale: 0.75, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.75, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="-translate-x-1/2 -translate-y-1/2 flex items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-ink px-3.5 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-mint shadow-lg"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-mint" />
            <span>{label}</span>
          </motion.div>
        ) : (
          <motion.div
            key="ring"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{
              scale: interactive ? 1.65 : 1,
              opacity: interactive ? 0.55 : 0.85,
            }}
            exit={{ scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.16 }}
            className={`-translate-x-1/2 -translate-y-1/2 rounded-full border ${
              interactive
                ? 'h-7 w-7 border-mint bg-mint/15'
                : 'h-3 w-3 border-ink/60 bg-mint'
            }`}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
