import React, { useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';
import { Scene } from './components/Scene';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Ventures } from './components/Ventures';
import { Philosophy } from './components/Philosophy';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';

const App: React.FC = () => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.8,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-[#030303] text-white selection:bg-white selection:text-black">
      <div className="noise-overlay" />
      <CustomCursor />
      
      {/* Fixed Background Layer for 3D */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Scene />
      </div>

      {/* Content Layer */}
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <About />
          <Ventures />
          <Philosophy />
          <Contact />
        </main>
        
        <footer className="py-8 text-center text-white/10 text-xs uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} Vladyslav Podoliako.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;