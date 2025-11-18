import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Twitter, Github, ArrowUpRight } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 pb-12 w-full relative z-10 border-t border-white/5 bg-[#030303] overflow-hidden">
      <div className="container mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
            <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-8">Contact</h3>
                <a href="mailto:hello@vladyslav.com" className="text-2xl md:text-3xl font-light hover:text-gray-400 transition-colors block mb-8">
                    hello@vladyslav.com
                </a>
                <div className="flex gap-4">
                     {[Linkedin, Twitter, Github].map((Icon, i) => (
                         <a key={i} href="#" className="p-3 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all duration-300 group">
                            <Icon size={20} />
                         </a>
                     ))}
                </div>
            </div>
            
            <div className="flex flex-col justify-between text-gray-400 font-light">
                <p className="max-w-md">
                    Currently accepting new ventures and advisory roles for Q3 2024. 
                    Based in San Francisco, operating globally.
                </p>
            </div>
        </div>

        <motion.div 
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative border-t border-white/10 pt-12"
        >
            <h2 className="text-[12vw] leading-[0.8] font-bold tracking-tighter text-white mix-blend-overlay whitespace-nowrap">
                GET IN TOUCH
            </h2>
            <div className="absolute top-20 right-0 md:right-20 p-4 md:p-8 rounded-full bg-white text-black hover:scale-110 transition-transform cursor-pointer">
                <ArrowUpRight size={32} />
            </div>
        </motion.div>

      </div>
    </section>
  );
};