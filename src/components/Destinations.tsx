import { ArrowRight, MoveUpRight, Diamond } from 'lucide-react';
import { motion } from 'motion/react';

export default function Destinations() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="destinations" className="relative py-32 px-5 md:px-20 max-w-[1440px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <h2 className="font-montserrat text-3xl md:text-4xl font-medium text-on-surface mb-4">Curated Coordinates</h2>
          <p className="font-inter text-base text-on-surface-variant max-w-xl">
            Exclusive access to the most coveted locations, seamlessly orchestrated by our global concierge network.
          </p>
        </div>
        <a className="inline-flex items-center gap-2 font-inter text-xs font-semibold tracking-[0.1em] text-primary hover:text-on-surface transition-colors border-b border-primary/30 pb-1 uppercase" href="#">
          View All Destinations <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      {/* Bento Grid Layout */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]"
      >
        {/* Large Feature Card: Paris */}
        <motion.div
          variants={itemVariants}
          className="md:col-span-2 relative group rounded-2xl overflow-hidden glass-card cursor-pointer"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
            style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuB9UHmG_8y95pbLF9BlpoL_41X0mAjKq79_989y78tpyULjauHb5003JTkfEscRyBhSpn3CFRHHwVnbBtdl8rKCJEoxRhds-gf_kLmSTSTZcY0Vdt7EGq2NnyMz4NxctNlHLyP0deNUW7nh39bdL86m3IEas2qukTQPOXqjrpqqDmx-VYdTsCKj2dwcy3jNOWWEDqDUWAfu9QBh9dcyGfjbb4oy6JgWx9NPUofgvbM-ub6mgBGgtEw1cRbjTPWiSrq1SDTrPuCKWA')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
          <div className="absolute bottom-0 left-0 p-8 w-full">
            <div className="flex justify-between items-end">
              <div>
                <span className="font-inter text-[10px] font-semibold text-primary tracking-[0.2em] uppercase block mb-2">Terrestrial • Europe</span>
                <h3 className="font-montserrat text-3xl text-on-surface font-medium">Parisian Exclusivity</h3>
              </div>
              <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center group-hover:bg-primary group-hover:text-background transition-colors duration-300">
                <MoveUpRight className="w-5 h-5" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Vertical Card: Aegean */}
        <motion.div
          variants={itemVariants}
          className="relative group rounded-2xl overflow-hidden glass-card cursor-pointer"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
            style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCKlBJW87fCoyOjDIWFwka8nDXjG5WxEgVvefx6slRxPvOKpDTayfDPIsL8WHoyRxA8HG0Z6ygm8PHOzsxo0C8NHBPdj8ws41aggV1O1aq8ISSnCOByp8Nvs4HfUczKmc3RjQlJMenUx0oD2Ui84Qao7NxlQTGpWpOBZYduyC5NiaNStkyO276zOx31XFhGm9JQl8XbHrR9rOYsG3a1XiEoOhfEFyJ0XGLBxJfUnXNh4ls8WbSyX6-Y8TK2lHuBDYi9G-fnnwYK6w')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
          <div className="absolute bottom-0 left-0 p-8 w-full">
            <span className="font-inter text-[10px] font-semibold text-primary tracking-[0.2em] uppercase block mb-2">Retreats</span>
            <h3 className="font-montserrat text-2xl text-on-surface leading-tight font-medium">Aegean Cliffside</h3>
          </div>
        </motion.div>

        {/* Small Card: Private Charters */}
        <motion.div
          variants={itemVariants}
          className="relative group rounded-2xl overflow-hidden glass-card cursor-pointer"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
            style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuB_j6m5qynGizDs6eJ0kvTX1ZP3Ak13Ws1K_efNk1Bf2fXqpTRVbJtKt-dzgKNit3icWiJG6CDntjeNai7wvn-xvqQgjgnZwpi8-UoQaA5H2gNLhqLhdQi9S1ItBu7dv7bpoxCZY7UcLeRZvkc_BU_wRcqp5d9IP0O_ram86rBVrlaqPNfDdc-0O7jh-C9XcSg85xmML9l3_1jZipXDp9KfIt1FU7tzln0198Q0zVl9glp3tNnRDm7nxJ1rFHsTw3PVbWSHC86BJg')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
          <div className="absolute bottom-0 left-0 p-8 w-full">
            <h3 className="font-montserrat text-2xl text-on-surface leading-tight font-medium">Private Charters</h3>
          </div>
        </motion.div>

        {/* Horizontal Card: Artisan Tour */}
        <motion.div
          variants={itemVariants}
          className="md:col-span-2 relative group rounded-2xl overflow-hidden glass-card cursor-pointer bg-surface-container-low flex flex-col md:flex-row items-center"
        >
          <div className="p-8 md:w-1/2 z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 mb-4">
              <Diamond className="w-3.5 h-3.5 text-primary" />
              <span className="font-inter text-[10px] font-semibold text-primary tracking-[0.1em] uppercase">Bespoke Service</span>
            </div>
            <h3 className="font-montserrat text-3xl font-medium text-on-surface mb-4">The Artisan Tour</h3>
            <p className="font-inter text-base text-on-surface-variant mb-6 leading-relaxed">
              A fully personalized itinerary crafted by our master travel artisans, blending culinary supremacy with cultural immersion.
            </p>
            <button className="font-inter text-xs font-semibold tracking-[0.1em] text-on-surface border-b border-on-surface pb-1 hover:text-primary hover:border-primary transition-colors uppercase">
              Inquire Now
            </button>
          </div>
          <div
            className="absolute right-0 top-0 bottom-0 w-full md:w-2/3 opacity-40 mix-blend-luminosity bg-cover bg-center"
            style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBMAi2JbC-j2aONKeZMRwuxCS4vYJVfuTHTi5wnRYYokufAsKc0i5ZIWzLjx5F-4o6hbHfzxMA1X-qWrwGryN__Q2wR_IpxxjZndOqKV_8lv2ksx1yzLkgXfRVSw_yl8hkGJ8vkJ3KAOzcHnTyYHqti5bIiQgSrZt5PgLz-1okuTzySO2CbAl7vqOsfaRraD3sAMf6y6pOTCOhmD8UttSXP8cRh2fpfhBDIy8D7LTbRexhc-WlgcXfJd4yWVfaZIjs6RDTaztYnFg')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-container-low via-surface-container-low/80 to-transparent z-0" />
        </motion.div>
      </motion.div>
    </section>
  );
}
