import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const About: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="about" ref={containerRef} className="min-h-screen w-full flex items-center py-24 relative z-10">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* Visual Column */}
        <div className="relative h-[70vh] w-full overflow-hidden rounded-sm order-2 lg:order-1">
            <motion.div style={{ y: imgY }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
                <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                    alt="Vladyslav Podoliako" 
                    className="w-full h-full object-cover grayscale opacity-80"
                />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-tr from-[#030303] via-transparent to-transparent opacity-80" />
            
            <div className="absolute bottom-8 left-8 border-l border-white/50 pl-4">
                <p className="text-xs font-mono uppercase tracking-widest text-white/70">Kyiv HQ</p>
                <p className="text-xs font-mono uppercase tracking-widest text-white/70">Est. 2015</p>
            </div>
        </div>

        {/* Text Column */}
        <motion.div style={{ y }} className="space-y-12 order-1 lg:order-2">
          <div>
             <h2 className="text-xs font-mono tracking-widest text-gray-500 uppercase mb-4">About</h2>
             <h3 className="text-4xl md:text-6xl font-bold leading-tight">
                Architecture of <br/><span className="text-gray-500">Digital Influence</span>.
             </h3>
          </div>
          
          <div className="space-y-8 text-lg md:text-xl text-gray-400 leading-relaxed font-light">
            <p>
              I operate at the intersection of technical feasibility and visionary design. My work is not just about writing code; it's about architecting systems that scale, businesses that thrive, and experiences that resonate.
            </p>
            <p>
              With over a decade in the trenches of high-growth startups, I've learned that true innovation is silent. It works so well, you forget it's there.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
            <div>
              <span className="block text-3xl font-bold text-white mb-1">15+</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest">Ventures Launched</span>
            </div>
            <div>
              <span className="block text-3xl font-bold text-white mb-1">$50M+</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest">Total Valuation</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};