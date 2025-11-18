import React from 'react';
import { motion } from 'framer-motion';

export const Header: React.FC = () => {
  const links = [
    { name: 'About', href: '#about' },
    { name: 'Ventures', href: '#ventures' },
    { name: 'Vision', href: '#philosophy' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full p-6 z-40 flex justify-between items-center mix-blend-difference">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-2xl font-bold tracking-tighter uppercase"
      >
        VP.
      </motion.div>

      <nav className="hidden md:flex space-x-8">
        {links.map((link, index) => (
          <motion.a
            key={link.name}
            href={link.href}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
            className="text-sm font-medium uppercase tracking-widest hover:text-gray-400 transition-colors relative group"
          >
            {link.name}
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
          </motion.a>
        ))}
      </nav>

      {/* Mobile Menu Placeholder - In a full app, this would be a toggle */}
      <div className="md:hidden text-sm uppercase">Menu</div>
    </header>
  );
};