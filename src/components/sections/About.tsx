"use client";

import { motion } from "framer-motion";
import { Sparkles, Users, Laptop, Trophy } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Beginner Friendly",
    description: "Never contributed to open source before? No problem. We provide the resources and environment to make your first PR seamless.",
    color: "from-pink-500 to-rose-400"
  },
  {
    icon: Users,
    title: "Mentorship Driven",
    description: "Get paired with experienced mentors who will guide you, review your code, and help you navigate complex projects.",
    color: "from-blue-500 to-cyan-400"
  },
  {
    icon: Laptop,
    title: "Real-world Projects",
    description: "Contribute to impactful projects that are used by thousands of people globally. Build a portfolio that stands out.",
    color: "from-purple-500 to-indigo-400"
  },
  {
    icon: Trophy,
    title: "Earn Rewards",
    description: "Top contributors earn exclusive swags, certificates, and potential internship opportunities with our partner companies.",
    color: "from-amber-500 to-orange-400"
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why join the program?</h2>
          <p className="text-lg text-zinc-400">
            OpenSourcePro is designed to bridge the gap between learning and building. 
            We provide a structured environment to accelerate your growth as a developer.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6 rounded-3xl relative overflow-hidden group"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.color} opacity-10 rounded-full blur-[40px] group-hover:opacity-20 transition-opacity`} />
              
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 text-white shadow-lg`}>
                <feature.icon className="w-6 h-6" />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
