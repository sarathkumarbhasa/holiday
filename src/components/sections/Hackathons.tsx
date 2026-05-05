import { motion } from "framer-motion";

const hackathons = [
  {
    title: "Women Ideathon 1.0 Finalist",
    organization: "Chaitanya Bharathi Institute of Technology",
    date: "MAR 2026",
    description: "Built Sakhi — a WhatsApp-based health companion. Pitched to industry experts.",
  },
  {
    title: "Anantapur Police AI Hackathon Finalist",
    organization: "Anantapur Police Department",
    date: "MAR 2026",
    description: "Built FraudShield — a fraud detection system using FastAPI and NetworkX.",
  }
];

export default function Hackathons() {
  return (
    <section id="hackathons" className="py-32 relative border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 md:gap-32">
          
          <div className="md:w-1/3">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter sticky top-32">
              Competitive <br/> Edge.
            </h2>
            <p className="text-zinc-500 mt-6 text-sm uppercase tracking-widest font-bold">Hackathons & Competitions</p>
          </div>

          <div className="md:w-2/3 flex flex-col gap-24">
            {hackathons.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="flex flex-col border-b border-white/10 pb-16 hover-trigger group"
              >
                <div className="flex justify-between items-end mb-6">
                  <span className="text-sm font-bold text-zinc-600 tracking-widest">{item.date}</span>
                </div>
                <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-4 group-hover:text-zinc-400 transition-colors">
                  {item.title}
                </h3>
                <h4 className="text-xl text-zinc-300 font-medium mb-6">
                  {item.organization}
                </h4>
                <p className="text-zinc-500 max-w-xl text-lg">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
