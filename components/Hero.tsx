import React from 'react';
import { motion, useScroll, useTransform, Variants } from 'framer-motion';
import { Github, Linkedin, Twitter } from 'lucide-react';

const letterVariants: Variants = {
  initial: { y: 100, opacity: 0 },
  animate: { 
    y: 0, 
    opacity: 1,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } 
  }
};

const containerVariants: Variants = {
  animate: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.2,
    }
  }
};

const socialContainerVariants: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 2.2,
    }
  }
};

const socialItemVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

const SplitText = ({ text, className }: { text: string, className?: string }) => {
  return (
    <motion.div 
      className={`flex overflow-hidden ${className}`} 
      variants={containerVariants} 
      initial="initial" 
      animate="animate"
    >
      {text.split('').map((char, i) => (
        <motion.span key={i} variants={letterVariants} className="inline-block">
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </motion.div>
  );
};

export const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="h-screen w-full flex flex-col justify-center px-6 relative overflow-hidden">
      <div className="container mx-auto relative z-10">
        <motion.div style={{ y, opacity }}>
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="h-[1px] w-12 bg-white/30"></div>
            <span className="text-sm font-mono uppercase tracking-widest text-white/50">Founder & CEO</span>
          </motion.div>

          <div className="flex flex-col leading-[0.85]">
            <SplitText 
              text="VLADYSLAV" 
              className="text-[12vw] md:text-[10vw] font-bold tracking-tighter text-white mix-blend-overlay" 
            />
            <SplitText 
              text="PODOLIAKO" 
              className="text-[12vw] md:text-[10vw] font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white/80 to-white/10 ml-[5vw]" 
            />
          </div>

          <div className="flex flex-col items-end mr-10 md:mr-32 mt-12">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="max-w-md text-white/40 text-lg font-light leading-relaxed text-right"
            >
              Constructing digital realities. <br />
              Advancing the interface between <br />
              human intention and machine execution.
            </motion.p>

            <motion.div 
              variants={socialContainerVariants}
              initial="initial"
              animate="animate"
              className="flex gap-6 mt-8"
            >
              <motion.a 
                href="#" 
                variants={socialItemVariants}
                className="text-white/30 hover:text-white transition-colors duration-300"
                whileHover={{ scale: 1.1, color: "#fff" }}
              >
                <Linkedin size={22} strokeWidth={1.5} />
              </motion.a>
              <motion.a 
                href="#" 
                variants={socialItemVariants}
                className="text-white/30 hover:text-white transition-colors duration-300"
                whileHover={{ scale: 1.1, color: "#fff" }}
              >
                <Twitter size={22} strokeWidth={1.5} />
              </motion.a>
              <motion.a 
                href="#" 
                variants={socialItemVariants}
                className="text-white/30 hover:text-white transition-colors duration-300"
                whileHover={{ scale: 1.1, color: "#fff" }}
              >
                <Github size={22} strokeWidth={1.5} />
              </motion.a>
            </motion.div>
          </div>

        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-6 md:left-12 flex items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-widest text-white/30 rotate-[-90deg] origin-left translate-y-4">Scroll</span>
        <div className="w-[1px] h-24 bg-gradient-to-b from-white/30 to-transparent"></div>
      </motion.div>
    </section>
  );
};