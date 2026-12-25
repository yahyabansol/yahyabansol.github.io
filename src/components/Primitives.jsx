import { useEffect, useRef, useState } from 'react';
import { useDrip, useReducedMotion } from '../dripContext';

// Inline bolded word/phrase: scales bigger & activates ONLY a localized animated blurred pill behind itself
export function FocusBold({
  children,
  size = 'body',
  className = '',
}) {
  const { say } = useDrip();
  const [hovered, setHovered] = useState(false);

  const scaleClass =
    size === 'display'
      ? hovered
        ? 'scale-[1.08]'
        : 'scale-100'
      : hovered
        ? 'scale-[1.13]'
        : 'scale-100';

  return (
    <strong
      onMouseEnter={() => {
        setHovered(true);
        say('', 'excited');
      }}
      onMouseLeave={() => setHovered(false)}
      className={`relative inline-block font-bold text-white underline decoration-white/30 underline-offset-4 origin-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-default ${scaleClass} ${className}`}
    >
      {/* Localized animated monochrome blurred background ONLY behind this bold text */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-x-2.5 -inset-y-1 -z-10 heading-blur-aura backdrop-blur-md border border-white/20 transition-all duration-300 ${
          hovered
            ? 'opacity-100 scale-105 shadow-[0_6px_24px_rgba(255,255,255,0.12)]'
            : 'opacity-0 scale-90'
        }`}
      />
      <span className="relative z-10">{children}</span>
    </strong>
  );
}

// Parses `*italic*` segments, guarantees <1.4s visibility, AND gives every bold section heading
// a localized animated blurred background + smooth scale-up on hover!
export function SplitHeading({ as: Tag = 'h2', text = '', align = 'left', className = '' }) {
  const { say } = useDrip();
  const reducedMotion = useReducedMotion();
  const ref = useRef(null);
  const [observedReady, setObservedReady] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );
  const [hovered, setHovered] = useState(false);
  const ready = reducedMotion || observedReady;

  const plainText = text.replace(/\*/g, '');

  useEffect(() => {
    if (ready) return;

    const safetyTimer = window.setTimeout(() => {
      setObservedReady(true);
    }, 1350);

    const el = ref.current;
    if (!el) {
      return () => clearTimeout(safetyTimer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setObservedReady(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);

    return () => {
      clearTimeout(safetyTimer);
      observer.disconnect();
    };
  }, [ready]);

  const segments = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  const words = [];
  segments.forEach((seg) => {
    const isItalic = seg.startsWith('*') && seg.endsWith('*');
    const clean = isItalic ? seg.slice(1, -1) : seg;
    clean.split(/\s+/).filter(Boolean).forEach((word) => {
      words.push({ word, isItalic });
    });
  });

  const originClass = align === 'center' ? 'origin-center' : 'origin-left';

  return (
    <Tag
      ref={ref}
      aria-label={plainText}
      onMouseEnter={() => {
        setHovered(true);
        say('', 'excited');
      }}
      onMouseLeave={() => setHovered(false)}
      className={`relative inline-block ${originClass} transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-default ${
        hovered ? 'scale-[1.045]' : 'scale-100'
      } ${className} ${ready ? 'split-heading-ready' : ''}`}
    >
      {/* Localized animated monochrome blurred background ONLY behind this heading */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-x-4 -inset-y-2.5 -z-10 heading-blur-aura backdrop-blur-md border border-white/22 transition-all duration-300 ${
          hovered
            ? 'opacity-100 scale-100 shadow-[0_10px_32px_rgba(255,255,255,0.1)]'
            : 'opacity-0 scale-95'
        }`}
      />
      {words.map((item, idx) => (
        <span key={`${item.word}-${idx}`} className="relative z-10 inline-block overflow-visible">
          <span
            style={{ '--word-delay': `${Math.min(idx * 55, 420)}ms` }}
            className={`split-word-inner ${item.isItalic ? 'italic text-zinc-400 font-normal' : ''}`}
          >
            {item.word}
            {idx < words.length - 1 ? '\u00A0' : ''}
          </span>
          {idx < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </Tag>
  );
}

// Reusable wrapper for card/item bold headings (e.g. Problem Index <h3> rows)
export function LiquidHeading({ as: Tag = 'h3', children, className = '' }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Tag
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative inline-block origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        hovered ? 'scale-[1.035]' : 'scale-100'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-x-3.5 -inset-y-1.5 -z-10 heading-blur-aura backdrop-blur-md border border-sol/25 transition-all duration-300 ${
          hovered
            ? 'opacity-100 scale-100 shadow-[0_8px_24px_rgba(5,30,22,0.35)]'
            : 'opacity-0 scale-95'
        }`}
      />
      <span className="relative z-10">{children}</span>
    </Tag>
  );
}

export function MagneticButton({
  as: Tag = 'button',
  children,
  className = '',
  strength = 0.22,
  onMouseEnter,
  onMouseLeave,
  ...rest
}) {
  const reducedMotion = useReducedMotion();
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    if (reducedMotion || !ref.current) return;
    if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x: Math.max(-10, Math.min(10, dx)), y: Math.max(-8, Math.min(8, dy)) });
  };

  const handleLeave = (e) => {
    setOffset({ x: 0, y: 0 });
    if (onMouseLeave) onMouseLeave(e);
  };

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={onMouseEnter}
      onMouseLeave={handleLeave}
      style={{
        transform:
          offset.x || offset.y
            ? `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`
            : undefined,
      }}
      className={`transition-transform duration-200 ease-out active:scale-[0.97] ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
