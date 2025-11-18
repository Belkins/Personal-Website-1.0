import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Philosophy: React.FC = () => {
  const element = useRef(null);
  const { scrollYProgress } = useScroll({
    target: element,
    offset: ['start 0.9', 'start 0.25']
  });

  const words = "Innovation is not just about technology. It's about seeing the world not as it is, but as it could be. We build to empower, to simplify, and to inspire.";
  const wordArray = words.split(" ");

  return (
    <section id="philosophy" className="py-40 w-full relative z-20 bg-[#080808]">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
           <div className="flex items-center gap-4 mb-16">
              <div className="h-[1px] w-8 bg-gray-600"></div>
              <h2 className="text-xs font-mono tracking-widest text-gray-500 uppercase">Philosophy</h2>
           </div>
           
           <div ref={element} className="flex flex-wrap gap-x-4 gap-y-2">
            {wordArray.map((word, i) => {
                const start = i / wordArray.length;
                const end = start + (1 / wordArray.length);
                // eslint-disable-next-line react-hooks/rules-of-hooks
                const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);
                
                return (
                    <motion.span 
                        key={i}
                        style={{ opacity }}
                        className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight transition-colors duration-300"
                    >
                        {word}
                    </motion.span>
                )
            })}
           </div>
        </div>
      </div>
    </section>
  );
};