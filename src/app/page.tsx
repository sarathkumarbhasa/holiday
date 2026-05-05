"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Hackathons from "@/components/sections/Hackathons";
import Education from "@/components/sections/Education";

export default function Home() {
  return (
    <main className="min-h-screen bg-black selection:bg-white/30 selection:text-white">
      <Navbar />
      
      <Hero />
      <Skills />
      <Projects />
      <Hackathons />
      <Education />

      <Footer />
    </main>
  );
}
