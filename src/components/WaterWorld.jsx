import { useEffect, useRef, useState } from 'react';
import { useDrip, useFinePointer, useReducedMotion } from '../dripContext';
import { DripSvg } from './Characters';

const SESSION_KEY = 'yahya_water_loader_seen_v1';

// Crisp Monochrome Black & White pixel palette (white, silver, slate, and framed obsidian black squares)
const PIXEL_COLORS = [
  '#FFFFFF', // Pure white pixel
  '#111113', // Deep black pixel (rendered with subtle light rim so black pixels show on black canvas)
  '#D4D4D8', // Crisp silver pixel
  '#1C1C20', // Obsidian charcoal pixel
  '#A1A1AA', // Mid ash pixel
  '#FAFAFA', // Chalk white pixel
];

function cellHash(col, row) {
  let h = Math.imul(col, 374761393) ^ Math.imul(row, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

export function WaterSvgDefs() {
  return (
    <svg aria-hidden="true" className="pointer-events-none fixed w-0 h-0 overflow-hidden">
      <defs>
        <filter id="gooey-drip">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 21 -9"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>

        {/* Gooey melting filter for the floating liquid navbar */}
        <filter id="nav-melt-goo" x="-10%" y="-30%" width="120%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5.5" result="navblur" />
          <feColorMatrix
            in="navblur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
          />
        </filter>

        <filter id="water-ripple-soft" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.024 0.04"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="14"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}

// Interactive green & orange small-pixel background field (~1.5 inches / 144px radius around cursor)
export function CursorPixelField() {
  const isFinePointer = useFinePointer();
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!isFinePointer || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const STEP = 10; // 10px grid pitch
    const PIXEL = 7; // 7x7px crisp small pixel squares
    const RADIUS = 144; // ~1.5 inches (at 96 CSS px/inch) around the cursor

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Sparse map of active pixel cells: key -> { col, row, energy, color }
    const activeCells = new Map();
    const pointer = { x: -9999, y: -9999, moving: false };
    let rafId = 0;
    let moveDecayTimer = 0;

    const spawnAroundCursor = (mx, my, boost = 1) => {
      const minCol = Math.floor((mx - RADIUS) / STEP);
      const maxCol = Math.ceil((mx + RADIUS) / STEP);
      const minRow = Math.floor((my - RADIUS) / STEP);
      const maxRow = Math.ceil((my + RADIUS) / STEP);

      for (let r = minRow; r <= maxRow; r++) {
        const cy = r * STEP + STEP * 0.5;
        const dy = cy - my;
        for (let c = minCol; c <= maxCol; c++) {
          const cx = c * STEP + STEP * 0.5;
          const dx = cx - mx;
          const dist = Math.hypot(dx, dy);
          if (dist > RADIUS) continue;

          const falloff = 1 - dist / RADIUS;
          const rnd = cellHash(c, r);

          // Organic pixelated dither: denser near cursor, sparser toward 1.5–2" edge
          if (rnd > falloff * 1.15) continue;

          const key = `${c},${r}`;
          const colorIdx = ((Math.imul(c, 73856093) ^ Math.imul(r, 19349663)) >>> 0) % PIXEL_COLORS.length;
          const targetEnergy = Math.min(1, falloff * 0.95 * boost + 0.12);
          const existing = activeCells.get(key);
          if (existing) {
            if (targetEnergy > existing.energy) existing.energy = targetEnergy;
          } else {
            activeCells.set(key, {
              col: c,
              row: r,
              energy: targetEnergy,
              color: PIXEL_COLORS[colorIdx],
            });
          }
        }
      }
    };

    const renderFrame = () => {
      rafId = 0;
      ctx.clearRect(0, 0, width, height);

      if (pointer.moving) {
        spawnAroundCursor(pointer.x, pointer.y, 1);
      }

      activeCells.forEach((cell, key) => {
        // Draw crisp small Black & White pixel square
        const px = cell.col * STEP + 1;
        const py = cell.row * STEP + 1;
        ctx.globalAlpha = Math.min(0.82, cell.energy * 0.82);
        ctx.fillStyle = cell.color;
        ctx.fillRect(px, py, PIXEL, PIXEL);
        // Subtle 1px hairline around dark black pixels so both black AND white squares read clearly on #050505
        if (cell.color === '#111113' || cell.color === '#1C1C20') {
          ctx.strokeStyle = 'rgba(255,255,255,0.28)';
          ctx.lineWidth = 0.8;
          ctx.strokeRect(px + 0.5, py + 0.5, PIXEL - 1, PIXEL - 1);
        }

        cell.energy *= pointer.moving ? 0.91 : 0.88;
        if (cell.energy < 0.03) {
          activeCells.delete(key);
        }
      });

      ctx.globalAlpha = 1;

      if (activeCells.size > 0 || pointer.moving) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const startLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const onPointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.moving = true;
      spawnAroundCursor(e.clientX, e.clientY, 1);
      startLoop();

      clearTimeout(moveDecayTimer);
      moveDecayTimer = window.setTimeout(() => {
        pointer.moving = false;
      }, 90);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      clearTimeout(moveDecayTimer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isFinePointer, reducedMotion]);

  if (!isFinePointer || reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="desktop-cursor-layer pointer-events-none fixed inset-0 z-[12]"
    />
  );
}

export function DropletLoader() {
  const reducedMotion = useReducedMotion();
  const [shouldShow, setShouldShow] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });
  const [pct, setPct] = useState(0);
  const [ripplingOut, setRipplingOut] = useState(false);
  const visible = shouldShow && !reducedMotion;

  useEffect(() => {
    if (!visible) return;

    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage restrictions
    }

    const duration = 1350;
    const start = performance.now();
    let rafId = 0;
    let closeTimer = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 2.4);
      setPct(Math.round(eased * 100));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setRipplingOut(true);
        closeTimer = window.setTimeout(() => {
          setShouldShow(false);
        }, 460);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(closeTimer);
    };
  }, [visible]);

  if (!visible) return null;

  const waterY = 88 - (pct / 100) * 74;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${pct}%`}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] transition-all duration-500 ${
        ripplingOut ? 'opacity-0 scale-110 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {ripplingOut && (
        <span className="pointer-events-none absolute w-56 h-56 rounded-full border-4 border-white/70 animate-ping" />
      )}

      <div className="relative flex flex-col items-center gap-4">
        <svg viewBox="0 0 96 104" className="w-24 h-26 drop-shadow-xl" aria-hidden="true">
          <defs>
            <clipPath id="loader-droplet-clip">
              <path d="M48 8C48 8 16 42 16 64.5C16 82.2 30.3 92 48 92C65.7 92 80 82.2 80 64.5C80 42 48 8 48 8Z" />
            </clipPath>
          </defs>

          <path
            d="M48 8C48 8 16 42 16 64.5C16 82.2 30.3 92 48 92C65.7 92 80 82.2 80 64.5C80 42 48 8 48 8Z"
            fill="#141417"
          />

          <g clipPath="url(#loader-droplet-clip)">
            <path
              d={`M -20 ${waterY} Q 14 ${waterY - 6} 48 ${waterY} T 116 ${waterY} L 116 104 L -20 104 Z`}
              fill="#FFFFFF"
            />
            <path
              d={`M -20 ${waterY + 4} Q 24 ${waterY + 10} 64 ${waterY + 3} T 116 ${waterY + 4} L 116 104 L -20 104 Z`}
              fill="#A1A1AA"
              opacity="0.65"
            />
          </g>

          <path
            d="M48 8C48 8 16 42 16 64.5C16 82.2 30.3 92 48 92C65.7 92 80 82.2 80 64.5C80 42 48 8 48 8Z"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.2"
          />
          <circle cx="39" cy="64" r="3.6" fill="#71717A" />
          <circle cx="57" cy="64" r="3.6" fill="#71717A" />
          <path d="M43 72.5C45.5 75 50.5 75 53 72.5" stroke="#71717A" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        </svg>

        <p className="font-mono text-lg font-medium text-cream tabular-nums">
          {pct}%
        </p>
      </div>
    </div>
  );
}

// Liquid Drip Cursor — pure visual mascot + gooey trail + click ripples (ZERO floating text)
export function LiquidDripCursor() {
  const { mood } = useDrip();
  const reducedMotion = useReducedMotion();
  const isFinePointer = useFinePointer();
  const [blinking, setBlinking] = useState(false);
  const [idleSleep, setIdleSleep] = useState(false);
  const [ripples, setRipples] = useState([]);
  const [hasMovedPointer, setHasMovedPointer] = useState(false);

  const dripRef = useRef(null);
  const trailRefs = useRef([]);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 150);
    }, 3800);
    return () => clearInterval(id);
  }, [reducedMotion]);

  useEffect(() => {
    let idleTimer = window.setTimeout(() => setIdleSleep(true), 10000);
    const wake = () => {
      setIdleSleep(false);
      clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => setIdleSleep(true), 10000);
    };
    window.addEventListener('pointermove', wake, { passive: true });
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('keydown', wake, { passive: true });
    return () => {
      clearTimeout(idleTimer);
      window.removeEventListener('pointermove', wake);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('keydown', wake);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const onPointerDown = (e) => {
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 760);
    };
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [reducedMotion]);

  useEffect(() => {
    if (!isFinePointer || reducedMotion) return;

    const target = { x: window.innerWidth * 0.7, y: 200 };
    const pos = { x: target.x, y: target.y };
    const trails = Array.from({ length: 4 }, () => ({ x: target.x, y: target.y }));

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setHasMovedPointer(true);
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let rafId = 0;
    const animate = () => {
      trails.forEach((t, idx) => {
        const leader = idx === 0 ? target : trails[idx - 1];
        const speed = 0.34 - idx * 0.05;
        t.x += (leader.x - t.x) * speed;
        t.y += (leader.y - t.y) * speed;
        const el = trailRefs.current[idx];
        if (el) {
          el.style.transform = `translate3d(${t.x - 7}px, ${t.y - 7}px, 0)`;
        }
      });

      const dx = target.x + 20 - pos.x;
      const dy = target.y + 18 - pos.y;
      pos.x += dx * 0.13;
      pos.y += dy * 0.13;

      const speed = Math.min(18, Math.hypot(dx, dy));
      const stretchX = 1 + speed * 0.01;
      const stretchY = 1 - speed * 0.008;
      const tilt = Math.max(-14, Math.min(14, dx * 0.25));

      if (dripRef.current) {
        dripRef.current.style.transform = `translate3d(${pos.x + 6}px, ${pos.y + 6}px, 0) rotate(${tilt}deg) scale(${stretchX.toFixed(3)}, ${stretchY.toFixed(3)})`;
      }

      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
    };
  }, [isFinePointer, reducedMotion]);

  const effectiveMood = idleSleep ? 'sleepy' : mood;

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-[80] overflow-hidden" aria-hidden="true">
        {ripples.map((r) => (
          <span
            key={r.id}
            style={{ left: r.x, top: r.y }}
            className="water-click-ripple absolute w-14 h-14 rounded-full border-2 border-white/75 shadow-[0_0_0_6px_rgba(255,255,255,0.12)]"
          />
        ))}
      </div>

      {isFinePointer && !reducedMotion && (
        <div
          className={`desktop-cursor-layer pointer-events-none fixed inset-0 z-[75] overflow-hidden transition-opacity duration-300 ${
            hasMovedPointer ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        >
          <div style={{ filter: 'url(#gooey-drip)' }} className="absolute inset-0">
            {[0, 1, 2, 3].map((idx) => (
              <span
                key={idx}
                ref={(el) => {
                  trailRefs.current[idx] = el;
                }}
                style={{
                  width: `${14 - idx * 2}px`,
                  height: `${14 - idx * 2}px`,
                  opacity: 0.72 - idx * 0.14,
                }}
                className="fixed top-0 left-0 rounded-full bg-white will-change-transform"
              />
            ))}
          </div>

          <div ref={dripRef} className="fixed top-0 left-0 will-change-transform">
            <div className={effectiveMood === 'excited' ? 'animate-bounce' : ''}>
              <DripSvg mood={effectiveMood} blinking={blinking} className="w-10 h-10 drop-shadow-md" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function WaterGlassProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      setPct(Math.round(ratio * 100));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 inset-x-0 z-[60] h-[2.5px] bg-white/8"
    >
      <div
        style={{ width: `${pct}%` }}
        className="h-full bg-white transition-[width] duration-100 ease-out"
      />
    </div>
  );
}

export function WaveDivider({
  topBg = '#F7F3EB',
  waveBack = 'rgba(20, 122, 86, 0.35)',
  waveMid = 'rgba(14, 75, 56, 0.65)',
  waveFront = '#0E4B38',
}) {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden leading-none select-none -mb-px"
      style={{ backgroundColor: topBg }}
    >
      <div className="relative h-14 sm:h-20 md:h-24 w-full">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="wave-track-slow absolute inset-y-0 left-0 h-full"
        >
          <path
            d="M0,48 C180,96 360,8 540,48 C720,88 900,12 1080,52 C1260,92 1350,28 1440,48 L1440,120 L0,120 Z"
            fill={waveBack}
          />
        </svg>
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="wave-track-mid absolute inset-y-0 left-0 h-full"
        >
          <path
            d="M0,64 C200,20 400,104 600,60 C800,16 1000,100 1200,58 C1320,34 1390,74 1440,64 L1440,120 L0,120 Z"
            fill={waveMid}
          />
        </svg>
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="wave-track-fast absolute inset-y-0 left-0 h-full"
        >
          <path
            d="M0,76 C240,112 480,38 720,76 C960,114 1200,40 1440,76 L1440,120 L0,120 Z"
            fill={waveFront}
          />
        </svg>
      </div>
    </div>
  );
}

const BUBBLE_SPECS = [
  { id: 1, left: '7%', top: '18%', size: 18, dur: '6.5s', delay: '0s', speed: -0.06 },
  { id: 2, left: '88%', top: '14%', size: 24, dur: '8.2s', delay: '0.8s', speed: -0.09 },
  { id: 3, left: '16%', top: '52%', size: 14, dur: '7.1s', delay: '1.4s', speed: -0.05 },
  { id: 4, left: '92%', top: '48%', size: 20, dur: '9.0s', delay: '0.4s', speed: -0.08 },
  { id: 5, left: '6%', top: '82%', size: 22, dur: '7.8s', delay: '1.9s', speed: -0.07 },
  { id: 6, left: '84%', top: '78%', size: 15, dur: '6.8s', delay: '1.1s', speed: -0.05 },
];

export function BubbleField() {
  const { say } = useDrip();
  const [popped, setPopped] = useState({});
  const [scrollY, setScrollY] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reducedMotion]);

  const handlePop = (id) => {
    if (popped[id]) return;
    setPopped((prev) => ({ ...prev, [id]: 'popping' }));
    say('', 'excited');
    window.setTimeout(() => {
      setPopped((prev) => ({ ...prev, [id]: 'gone' }));
    }, 320);
    window.setTimeout(() => {
      setPopped((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }, 6000);
  };

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-15" aria-hidden="true">
      {BUBBLE_SPECS.map((b, idx) => {
        const state = popped[b.id];
        if (state === 'gone') return null;
        const parallaxY = reducedMotion ? 0 : Math.max(-90, Math.min(90, (scrollY % 1200) * b.speed));

        return (
          <div
            key={b.id}
            style={{
              left: b.left,
              top: b.top,
              transform: `translate3d(0, ${parallaxY}px, 0)`,
            }}
            className={`absolute ${idx > 3 ? 'hidden sm:block' : ''}`}
          >
            <button
              type="button"
              tabIndex={-1}
              onMouseEnter={() => handlePop(b.id)}
              onClick={() => handlePop(b.id)}
              style={{
                width: `${b.size}px`,
                height: `${b.size}px`,
                '--b-dur': b.dur,
                '--b-delay': b.delay,
              }}
              className={`pointer-events-auto water-bubble rounded-full border border-foam/45 bg-foam/12 shadow-[inset_2px_2px_4px_rgba(247,243,235,0.45)] cursor-pointer ${
                state === 'popping' ? 'bubble-popping border-sol bg-sol/30' : ''
              }`}
              aria-label="Pop water bubble"
            />
          </div>
        );
      })}
    </div>
  );
}
