"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-24 relative px-6">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="max-w-5xl mx-auto rounded-3xl relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600" />
        {/* Pattern overlay */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        
        <div className="relative z-10 py-16 px-8 md:px-16 text-center flex flex-col items-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Start Your Open Source Journey Today
          </h2>
          <p className="text-lg text-white/90 mb-10 max-w-2xl">
            Whether you're making your first commit or you're a seasoned maintainer, 
            there's a place for you in our community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="#apply"
              className="px-8 py-4 rounded-full bg-white text-black font-bold hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-xl"
            >
              Apply Now <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="#discord"
              className="px-8 py-4 rounded-full bg-black/20 backdrop-blur-md font-bold text-white hover:bg-black/30 transition-colors border border-white/20 flex items-center justify-center"
            >
              Join Discord
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
