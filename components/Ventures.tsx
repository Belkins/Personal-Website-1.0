import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { Venture } from '../types';
import { ArrowUpRight } from 'lucide-react';

const ventures: Venture[] = [
  {
    id: 1,
    name: "Nexus AI",
    role: "Co-Founder & CTO",
    description: "Generative AI for enterprise automation.",
    year: "2023",
    image: "https://picsum.photos/seed/nexus/800/600",
    link: "#"
  },
  {
    id: 2,
    name: "Orbital Finance",
    role: "Board Member",
    description: "DeFi Liquidity Protocol on Layer 2.",
    year: "2022",
    image: "https://picsum.photos/seed/orbital/800/600",
    link: "#"
  },
  {
    id: 3,
    name: "Velox Systems",
    role: "CEO",
    description: "HFT Infrastructure.",
    year: "2020",
    image: "https://picsum.photos/seed/velox/800/600",
    link: "#"
  },
  {
    id: 4,
    name: "Aether Labs",
    role: "Founder",
    description: "Experimental AR Studio.",
    year: "2018",
    image: "https://picsum.photos/seed/aether/800/600",
    link: "#"
  }
];

export const Ventures: React.FC = () => {
  const [hoveredVenture, setHoveredVenture] = useState<Venture | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Mouse tracking for image reveal
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 300 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    // Calculate relative to the container or viewport, here we use client coordinates for fixed positioning essentially
    // But to make it follow cursor relative to list items:
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  return (
    <section id="ventures" className="py-32 w-full relative z-20" ref={containerRef} onMouseMove={handleMouseMove}>
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 flex flex-col md:flex-row justify-between items-end"
        >
          <div>
            <h2 className="text-xs font-mono tracking-widest text-gray-500 uppercase mb-4">Selected Works</h2>
            <h3 className="text-5xl md:text-7xl font-bold tracking-tighter">Ventures</h3>
          </div>
          <p className="text-gray-500 max-w-xs mt-8 md:mt-0">
            A curated selection of companies and products built to redefine their industries.
          </p>
        </motion.div>

        <div className="flex flex-col">
          {ventures.map((venture) => (
            <motion.div 
              key={venture.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="group relative border-t border-white/10 py-12 md:py-16 flex flex-col md:flex-row md:items-center justify-between cursor-none transition-all duration-500 hover:bg-white/5 px-4"
              onMouseEnter={() => setHoveredVenture(venture)}
              onMouseLeave={() => setHoveredVenture(null)}
            >
              <div className="relative z-10 flex flex-col md:flex-row gap-4 md:items-baseline w-full md:w-1/2">
                 <span className="text-xs font-mono text-gray-600 group-hover:text-white transition-colors">0{venture.id}</span>
                 <h4 className="text-3xl md:text-5xl font-bold group-hover:translate-x-4 transition-transform duration-500 text-gray-300 group-hover:text-white">{venture.name}</h4>
              </div>

              <div className="relative z-10 mt-4 md:mt-0 flex items-center justify-between md:w-1/2">
                <span className="text-gray-500 text-sm font-mono">{venture.role}</span>
                <span className="text-gray-600 hidden md:block text-sm">{venture.description}</span>
                <div className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                    <ArrowUpRight size={24} />
                </div>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-white/10" />
        </div>
      </div>

      {/* Floating Image Preview */}
      <AnimatePresence>
        {hoveredVenture && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.2 }}
            style={{ 
              position: 'fixed', 
              left: 0, 
              top: 0, 
              x, 
              y,
              pointerEvents: 'none',
              zIndex: 50 
            }}
            className="fixed top-0 left-0 pointer-events-none hidden md:block"
          >
             <div className="relative -translate-x-1/2 -translate-y-1/2 w-[400px] h-[250px] overflow-hidden rounded-sm">
                <img 
                    src={hoveredVenture.image} 
                    alt={hoveredVenture.name}
                    className="w-full h-full object-cover grayscale contrast-125"
                />
                <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay" />
             </div>
             <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 bg-black/80 backdrop-blur px-4 py-2 text-xs uppercase tracking-widest border border-white/10 rounded-full">
                View Case Study
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};