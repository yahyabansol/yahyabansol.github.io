import { useState } from 'react';

// Monochrome Black & White Ink-and-Chalk Characters
export function DripSvg({ mood = 'happy', blinking = false, className = 'w-11 h-11' }) {
  const isSleepy = mood === 'sleepy';
  const isShocked = mood === 'shocked' || mood === 'typing';
  const isExcited = mood === 'excited';

  return (
    <svg viewBox="0 0 64 68" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 6C32 6 12 28.5 12 43C12 54.4 21 61 32 61C43 61 52 54.4 52 43C52 28.5 32 6 32 6Z"
        fill="#F4F4F5"
        stroke="#050505"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M19.5 39C19 32.5 23.2 24.5 27.5 19.8"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {isSleepy || blinking ? (
        <g stroke="#050505" strokeWidth="2.4" strokeLinecap="round">
          <path d="M22 42.5C23.8 44.6 26.8 44.6 28.5 42.5" />
          <path d="M35.5 42.5C37.2 44.6 40.2 44.6 42 42.5" />
        </g>
      ) : isShocked ? (
        <g>
          <circle cx="25" cy="41.5" r="4.4" fill="#FFFFFF" stroke="#050505" strokeWidth="2.1" />
          <circle cx="39" cy="41.5" r="4.4" fill="#FFFFFF" stroke="#050505" strokeWidth="2.1" />
          <circle cx="25.4" cy="41.5" r="1.9" fill="#050505" />
          <circle cx="39.4" cy="41.5" r="1.9" fill="#050505" />
        </g>
      ) : (
        <g>
          <ellipse cx="25.2" cy="42" rx="3.5" ry="4.2" fill="#050505" />
          <ellipse cx="38.8" cy="42" rx="3.5" ry="4.2" fill="#050505" />
          <circle cx="24" cy="40.5" r="1.3" fill="#FFFFFF" />
          <circle cx="37.6" cy="40.5" r="1.3" fill="#FFFFFF" />
        </g>
      )}

      {isSleepy ? (
        <circle cx="32" cy="49.5" r="1.8" fill="#050505" />
      ) : isShocked ? (
        <ellipse cx="32" cy="50" rx="3.2" ry="3.8" fill="#050505" />
      ) : isExcited ? (
        <path d="M27.5 47.8C28.8 52 35.2 52 36.5 47.8Z" fill="#050505" />
      ) : (
        <path d="M28.2 48.5C30 51 34 51 35.8 48.5" stroke="#050505" strokeWidth="2.2" strokeLinecap="round" />
      )}

      {isSleepy && (
        <text x="47" y="22" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
          zZ
        </text>
      )}
    </svg>
  );
}

export function SolSprite({ active = true }) {
  return (
    <span className="relative inline-flex items-center align-middle select-none" aria-hidden="true">
      <span
        className={`pointer-events-none absolute inset-0 rounded-full transition-all duration-700 ${
          active ? 'scale-150 opacity-65' : 'scale-90 opacity-20'
        }`}
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0) 70%)',
        }}
      />
      <svg
        viewBox="0 0 48 48"
        className={`relative w-8 h-8 sm:w-9 sm:h-9 transition-transform duration-500 ${
          active ? 'scale-100 rotate-6' : 'scale-90'
        }`}
      >
        <g stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round">
          <line x1="24" y1="4" x2="24" y2="9" />
          <line x1="24" y1="39" x2="24" y2="44" />
          <line x1="4" y1="24" x2="9" y2="24" />
          <line x1="39" y1="24" x2="44" y2="24" />
          <line x1="10" y1="10" x2="13.5" y2="13.5" />
          <line x1="34.5" y1="34.5" x2="38" y2="38" />
          <line x1="38" y1="10" x2="34.5" y2="13.5" />
          <line x1="13.5" y1="34.5" x2="10" y2="38" />
        </g>
        <circle cx="24" cy="24" r="11" fill="#FAFAFA" stroke="#050505" strokeWidth="2" />
        <circle cx="20.8" cy="23.5" r="1.5" fill="#050505" />
        <circle cx="27.2" cy="23.5" r="1.5" fill="#050505" />
        <path d="M21.6 27.2C22.8 28.5 25.2 28.5 26.4 27.2" stroke="#050505" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      </svg>
    </span>
  );
}

export function SproutCharacter({ grown = false }) {
  const [waved, setWaved] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setWaved((v) => !v)}
      className="group inline-flex items-center gap-3 select-none cursor-pointer focus:outline-none"
      aria-label="Wave goodbye to Sprout"
    >
      <svg
        viewBox="0 0 68 72"
        className={`w-14 h-14 transition-all duration-700 origin-bottom ${
          grown ? 'scale-y-100 opacity-100' : 'scale-y-50 opacity-50'
        } ${waved ? '-translate-y-1' : ''}`}
        aria-hidden="true"
      >
        <ellipse cx="34" cy="65" rx="18" ry="4" fill="#18181B" stroke="#71717A" strokeWidth="1.2" />
        <path d="M34 64V34" stroke="#E4E4E7" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M33 45C22 44 16 36 18 28C26 27 32 35 33 45Z" fill="#71717A" stroke="#FAFAFA" strokeWidth="1.6" />
        <g className="sprout-waving">
          <path d="M35 42C46 39 52 31 50 22C42 23 36 32 35 42Z" fill="#FAFAFA" stroke="#050505" strokeWidth="1.6" />
        </g>
        <circle cx="34" cy="30" r="9.5" fill="#FFFFFF" stroke="#050505" strokeWidth="2" />
        <circle cx="30.8" cy="29.5" r="1.5" fill="#050505" />
        <circle cx="37.2" cy="29.5" r="1.5" fill="#050505" />
        <path d="M31.6 33C32.8 34.4 35.2 34.4 36.4 33" stroke="#050505" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      </svg>
      <span className="font-mono text-xs text-zinc-400 group-hover:text-white transition-colors">
        {waved ? 'Bye!' : 'Wave goodbye'}
      </span>
    </button>
  );
}

export function FruitFriend({ kind = 'mango', visible = false }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute -top-4 right-7 z-20 transition-all duration-300 ease-out ${
        visible ? 'opacity-100 translate-y-0 scale-100 rotate-6' : 'opacity-0 translate-y-3 scale-50'
      }`}
    >
      <svg viewBox="0 0 40 40" className="w-8 h-8 drop-shadow-sm">
        {kind === 'lemon' && (
          <g>
            <ellipse cx="20" cy="22" rx="12" ry="9.5" fill="#FAFAFA" stroke="#050505" strokeWidth="2" />
            <path d="M20 12C22 8 27 7 28 10.5C25 12 22 13 20 12Z" fill="#A1A1AA" stroke="#050505" strokeWidth="1.6" />
          </g>
        )}
        {kind === 'mango' && (
          <g>
            <path d="M20 8C28 8 32 14 31 22C30 29 24 34 17 33C11 32 9 26 10 19C11 12 14 8 20 8Z" fill="#E4E4E7" stroke="#050505" strokeWidth="2" />
            <path d="M20 8C22 5 26 5 27 7.5C24.5 9 22 9 20 8Z" fill="#71717A" stroke="#050505" strokeWidth="1.6" />
          </g>
        )}
        {kind === 'berry' && (
          <g>
            <path d="M20 33C13 31 9 23 11 16C12.2 12 16 10 20 12C24 10 27.8 12 29 16C31 23 27 31 20 33Z" fill="#D4D4D8" stroke="#050505" strokeWidth="2" />
            <path d="M16 11L20 7.5L24 11L20 12.8Z" fill="#52525B" stroke="#050505" strokeWidth="1.6" />
          </g>
        )}
        <circle cx="17" cy="21.5" r="1.4" fill="#050505" />
        <circle cx="23" cy="21.5" r="1.4" fill="#050505" />
        <path d="M18.2 24.8C19.2 26 20.8 26 21.8 24.8" stroke="#050505" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      </svg>
    </span>
  );
}
