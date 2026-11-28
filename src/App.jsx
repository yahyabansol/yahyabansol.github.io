import { MotionConfig } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import { PageCurtain } from './components/MotionPrimitives';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Bansol from './components/Bansol';
import Work from './components/Work';
import Stack from './components/Stack';
import Principles from './components/Principles';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PageCurtain />
      <CustomCursor />
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[95] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-mint"
      >
        Skip to selected work
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <Bansol />
        <Work />
        <Stack />
        <Principles />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
