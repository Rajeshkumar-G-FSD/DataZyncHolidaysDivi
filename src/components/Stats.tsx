import { motion } from 'motion/react';

const stats = [
  { label: 'Global Destinations', value: '142' },
  { label: 'Luxury Fleets', value: '24' },
  { label: 'Exo-Atmospheric Ports', value: '8', suffix: '+' },
  { label: 'Seamless Experience', value: '1' },
];

export default function Stats() {
  return (
    <section className="py-24 border-y border-white/5 bg-surface-container-lowest relative overflow-hidden">
      {/* Abstract glowing background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-[1440px] mx-auto px-5 md:px-20 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center border-l first:border-l-0 border-white/5 md:pl-12 first:pl-0"
            >
              <span className="font-montserrat text-6xl md:text-8xl font-bold text-on-surface mb-2 tracking-tighter">
                {stat.value}
                {stat.suffix && <span className="text-primary text-4xl align-top block md:inline">{stat.suffix}</span>}
              </span>
              <span className="font-inter text-[10px] md:text-xs font-semibold text-on-surface-variant tracking-[0.2em] uppercase">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
