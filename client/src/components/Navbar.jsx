import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-8 md:py-10 flex justify-between items-center mix-blend-difference pointer-events-none">
      <Link to="/" className="pointer-events-auto">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-display font-black text-3xl tracking-tighter"
        >
          EVNT.SYS
        </motion.div>
      </Link>
      
      <div className="flex gap-8 items-center pointer-events-auto">
        <Link to="/" className="font-mono text-xs uppercase tracking-widest hover:text-accent-primary transition-colors">
          Discovery
        </Link>
        <Link to="/admin" className="font-mono text-xs uppercase tracking-widest hover:text-accent-primary transition-colors">
          Console_
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
