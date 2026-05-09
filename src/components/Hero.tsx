import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <header className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-surface-container-lowest">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 scale-105">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuA7yGKK_gF-39sQrAWwfI7Iwo640z344mZuGCUX4YliZ8B2r_0-4SUti8GwNcba1JLp_4OrZaeKyIhgFYBivYPXjAu32Xz2B6ESNBG0jVouIPcDwyaq7ce_R-TaZdfZglRth_3hyHD79UAlWP-0Sy7oW2y0Rm1uJbxKfMCjWlkUZhStla_hpojlCFeGc73_qH-amYoLjiWib4vgLsxH0lvngQHJ7_-PphIcR6ACQYSid8oJZ518yobIHVR4vz3h74BIlKX_yCocoQ')`,
          }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-background/20 backdrop-blur-[2px]" />
      </div>

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 text-center px-5 md:px-20 max-w-[1440px] mx-auto flex flex-col items-center gap-8 translate-y-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-md mb-4">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="font-inter text-[10px] md:text-xs font-semibold text-primary tracking-[0.2em] uppercase">
            Orbital Flights Now Available
          </span>
        </div>

        <h1 className="font-montserrat text-5xl md:text-8xl font-bold text-on-surface max-w-4xl leading-tight tracking-tight">
          Explore The World In <span className="text-gradient italic font-bold">Luxury</span>
        </h1>

        <p className="font-inter text-lg md:text-xl text-on-surface-variant max-w-2xl font-light">
          Transcend the ordinary. Embark on hyper-curated journeys across terrestrial and exo-atmospheric destinations, designed exclusively for the modern visionary.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-luxury px-8 py-4 rounded-full font-inter text-xs font-semibold tracking-[0.1em] text-primary-fixed uppercase flex items-center justify-center gap-2"
            href="#"
          >
            Discover Destinations
            <ArrowRight className="w-4 h-4" />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full border border-outline-variant glass-card font-inter text-xs font-semibold tracking-[0.1em] text-on-surface uppercase hover:bg-surface-variant/30 transition-all duration-300"
            href="#"
          >
            View Fleet
          </motion.a>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <span className="font-inter text-[10px] text-on-surface-variant tracking-[0.4em] uppercase">
          Scroll to explore
        </span>
        <motion.div
          animate={{ height: [0, 48, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-[1px] bg-gradient-to-b from-primary to-transparent"
        />
      </div>
    </header>
  );
}
