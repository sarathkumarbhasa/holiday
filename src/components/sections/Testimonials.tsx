"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Participating in this program completely changed my career trajectory. The mentorship I received helped me land my first tech job.",
    author: "Jane Doe",
    role: "Frontend Developer at TechCorp",
    avatar: "https://i.pravatar.cc/150?u=10"
  },
  {
    quote: "I was intimidated by open source at first, but the community here is so welcoming. I merged 5 PRs in my first week!",
    author: "Rahul Singh",
    role: "CS Student",
    avatar: "https://i.pravatar.cc/150?u=11"
  },
  {
    quote: "As a mentor, seeing my mentees grow and build amazing projects is incredibly fulfilling. Best OS program out there.",
    author: "Emily Chen",
    role: "Senior Engineer & Mentor",
    avatar: "https://i.pravatar.cc/150?u=12"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/10 rounded-full blur-[100px]" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">What our community says</h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="glass-card p-8 rounded-3xl relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-white/10" />
              <p className="text-zinc-300 italic mb-8 relative z-10">"{testimonial.quote}"</p>
              
              <div className="flex items-center gap-4">
                <img src={testimonial.avatar} alt={testimonial.author} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-white text-sm">{testimonial.author}</h4>
                  <p className="text-xs text-zinc-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
