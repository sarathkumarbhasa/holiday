import { motion } from "framer-motion";

export default function Education() {
  return (
    <section id="education" className="py-32 relative border-t border-white/10 bg-white text-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 md:gap-32">
          
          <div className="md:w-1/3">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter sticky top-32">
              Academic <br/> Journey.
            </h2>
            <p className="text-zinc-500 mt-6 text-sm uppercase tracking-widest font-bold">Education & Certs</p>
          </div>

          <div className="md:w-2/3 flex flex-col gap-16">
            
            {/* Education */}
            <div className="flex flex-col gap-12">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className="flex flex-col md:flex-row justify-between md:items-end border-b border-black/10 pb-8 hover-trigger group"
              >
                <div>
                  <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tight mb-2 group-hover:text-zinc-500 transition-colors">
                    B.Tech, AI & ML
                  </h3>
                  <p className="text-zinc-600 font-medium">Annamacharya Institute of Technology and Sciences</p>
                </div>
                <div className="mt-4 md:mt-0 text-right">
                  <span className="block text-sm font-bold uppercase tracking-widest text-zinc-500">Expected 2028</span>
                  <span className="block font-black text-xl">CGPA: 9.03</span>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className="flex flex-col md:flex-row justify-between md:items-end border-b border-black/10 pb-8 hover-trigger group"
              >
                <div>
                  <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tight mb-2 group-hover:text-zinc-500 transition-colors">
                    Intermediate (MPC)
                  </h3>
                  <p className="text-zinc-600 font-medium">Narayana Junior College</p>
                </div>
                <div className="mt-4 md:mt-0 text-right">
                  <span className="block text-sm font-bold uppercase tracking-widest text-zinc-500">Mar 2024</span>
                  <span className="block font-black text-xl">94%</span>
                </div>
              </motion.div>
            </div>

            {/* Certifications */}
            <div className="mt-16">
              <h3 className="text-xl font-bold uppercase tracking-widest mb-8 text-zinc-400">Certifications</h3>
              <div className="flex flex-col gap-6">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="flex items-center gap-6 group hover-trigger"
                >
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm">
                    01
                  </div>
                  <div>
                    <h4 className="text-xl font-bold uppercase tracking-tight group-hover:text-zinc-500 transition-colors">Introduction to Generative AI Studio</h4>
                    <p className="text-zinc-500 text-sm font-medium">Google Cloud — 2025</p>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="flex items-center gap-6 group hover-trigger"
                >
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm">
                    02
                  </div>
                  <div>
                    <h4 className="text-xl font-bold uppercase tracking-tight group-hover:text-zinc-500 transition-colors">Programming Foundations</h4>
                    <p className="text-zinc-500 text-sm font-medium">LinkedIn — 2025</p>
                  </div>
                </motion.div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
