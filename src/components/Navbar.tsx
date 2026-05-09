import { Search } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/30 backdrop-blur-2xl border-b border-white/10 transition-all duration-700 hover:bg-surface/50">
      <div className="flex justify-between items-center w-full px-5 md:px-20 max-w-[1440px] mx-auto h-24">
        {/* Brand */}
        <a className="font-montserrat text-3xl md:text-5xl tracking-tighter text-primary italic font-bold" href="#">
          TOURIUM
        </a>

        {/* Navigation Links (Desktop) */}
        <div className="hidden md:flex space-x-8 font-inter text-xs font-semibold tracking-[0.2em] uppercase">
          <a className="text-primary border-b-2 border-primary pb-1" href="#">Destinations</a>
          <a className="text-on-surface-variant hover:text-on-surface hover:scale-105 transition-all duration-500 ease-out" href="#">Experiences</a>
          <a className="text-on-surface-variant hover:text-on-surface hover:scale-105 transition-all duration-500 ease-out" href="#">Fleets</a>
          <a className="text-on-surface-variant hover:text-on-surface hover:scale-105 transition-all duration-500 ease-out" href="#">Concierge</a>
          <a className="text-on-surface-variant hover:text-on-surface hover:scale-105 transition-all duration-500 ease-out" href="#">Journal</a>
        </div>

        {/* Trailing Action */}
        <div className="flex items-center gap-6">
          <Search className="w-5 h-5 text-primary cursor-pointer hover:scale-110 transition-transform hidden md:block" />
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-luxury px-6 py-3 rounded-full font-inter text-xs font-semibold tracking-[0.1em] text-primary-fixed uppercase"
            href="#"
          >
            Book Flight
          </motion.a>
        </div>
      </div>
    </nav>
  );
}
