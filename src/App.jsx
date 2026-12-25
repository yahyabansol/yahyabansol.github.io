import { useCallback, useEffect, useMemo, useState } from 'react';
import Lenis from 'lenis';
import { DripContext, useReducedMotion } from './dripContext';
import {
  CursorPixelField,
  DropletLoader,
  LiquidDripCursor,
  WaterGlassProgress,
  WaterSvgDefs,
  WaveDivider,
} from './components/WaterWorld';
import Header from './components/Header';
import Hero from './components/Hero';
import ProblemIndex from './components/ProblemIndex';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

const DEFAULT_BUBBLE = 'Psst, scroll. The good stuff is deeper.';

export default function App() {
  const reducedMotion = useReducedMotion();
  const [mood, setMood] = useState('happy');
  const [bubble, setBubble] = useState(DEFAULT_BUBBLE);

  const say = useCallback((nextLine, nextMood = 'happy') => {
    setBubble(nextLine);
    setMood(nextMood);
  }, []);

  const resetDrip = useCallback(() => {
    setMood('happy');
  }, []);

  // Smooth scrolling via Lenis (disabled automatically for prefers-reduced-motion)
  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      syncTouch: false,
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion]);

  const contextValue = useMemo(
    () => ({ mood, bubble, say, resetDrip }),
    [mood, bubble, say, resetDrip]
  );

  return (
    <DripContext.Provider value={contextValue}>
      <WaterSvgDefs />
      <DropletLoader />
      <CursorPixelField />
      <LiquidDripCursor />
      <WaterGlassProgress />

      <a
        href="#index"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-sol focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-ink"
      >
        Skip to the Problem Index
      </a>

      <Header />

      <main>
        {/* 1. Hero on Black */}
        <Hero />

        {/* Monochrome Wave Divider */}
        <WaveDivider
          topBg="#050505"
          waveBack="rgba(255, 255, 255, 0.08)"
          waveMid="rgba(255, 255, 255, 0.14)"
          waveFront="#050505"
        />

        {/* 2. The Problem Index on Black */}
        <ProblemIndex />

        <WaveDivider
          topBg="#050505"
          waveBack="rgba(255, 255, 255, 0.06)"
          waveMid="rgba(255, 255, 255, 0.12)"
          waveFront="#050505"
        />

        {/* 3. About on Black */}
        <About />

        <WaveDivider
          topBg="#050505"
          waveBack="rgba(255, 255, 255, 0.07)"
          waveMid="rgba(255, 255, 255, 0.13)"
          waveFront="#050505"
        />

        {/* 4. Contact on Black */}
        <Contact />
      </main>

      <Footer />
    </DripContext.Provider>
  );
}
