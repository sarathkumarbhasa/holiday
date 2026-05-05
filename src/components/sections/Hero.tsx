import { motion } from "framer-motion";

export default function Hero() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { y: "100%", opacity: 0 },
    show: { y: "0%", opacity: 1, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const } },
  };

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center relative overflow-hidden px-6 pt-20">
      <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
        {/* Abstract background shape */}
        <motion.div 
          animate={{ rotate: 360 }} 
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="w-[150vw] h-[150vw] md:w-[80vw] md:h-[80vw] border-[1px] border-white rounded-full mix-blend-overlay" 
        />
      </div>

      <div className="container mx-auto relative z-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col"
        >
          <div className="overflow-hidden">
            <motion.p variants={item} className="text-sm md:text-xl font-medium tracking-widest uppercase mb-4 text-zinc-400">
              Frontend Developer & UI/UX Designer
            </motion.p>
          </div>
          
          <div className="overflow-hidden mix-blend-difference">
            <motion.h1 variants={item} className="text-massive text-white whitespace-nowrap mix-blend-difference">
              SARATH
            </motion.h1>
          </div>

          <div className="overflow-hidden mix-blend-difference -mt-2 md:-mt-10 lg:-mt-20">
            <motion.h1 variants={item} className="text-massive text-white whitespace-nowrap ml-4 md:ml-[10vw] mix-blend-difference">
              BHASA.
            </motion.h1>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-24 md:mt-32 max-w-xl flex flex-col md:flex-row gap-8 justify-between"
        >
          <p className="text-lg text-zinc-400 leading-relaxed uppercase tracking-wide text-xs">
            Based in <br/><span className="text-white text-base">Tirupati, India</span>
          </p>
          <p className="text-lg text-zinc-400 leading-relaxed text-sm md:text-base">
            Aiming to join a frontend development team, where I can contribute meaningfully, keep learning, and help build experiences users genuinely enjoy.
          </p>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-zinc-500">Scroll</span>
        <div className="w-px h-16 bg-zinc-800 relative overflow-hidden">
          <motion.div 
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-full h-full bg-white absolute top-0"
          />
        </div>
      </motion.div>
    </section>
  );
}
