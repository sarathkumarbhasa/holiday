import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "AITS Canteen",
    subtitle: "Management System",
    description: "College Canteen Management System featuring real-time order tracking, UPI/QR payment integration, and Google authentication. Powered by Google Gemini.",
    tech: "React, TypeScript, Firebase",
    github: "#",
    live: "#",
  },
  {
    title: "FitStreak",
    subtitle: "Social Fitness",
    description: "Social Fitness Tracking App where users log workouts, maintain activity streaks, and share milestones via a social feed.",
    tech: "Next.js 14, MongoDB, NextAuth",
    github: "#",
    live: "#",
  },
  {
    title: "Mantra",
    subtitle: "Wellness Platform",
    description: "Mood-Based Music & Wellness Platform offering tailored audio experiences to support relaxation and focus.",
    tech: "HTML, CSS, JavaScript",
    github: "#",
    live: "#",
  },
];

export default function Projects() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -300]);

  const [isMobile, setIsMobile] = useState(true);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section id="projects" className="py-32 relative" ref={containerRef}>
      <div className="container mx-auto px-6">
        <h2 className="text-sm uppercase tracking-widest font-bold mb-24">Selected Works // 01</h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-32 md:gap-x-12">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            const yTransform = isEven ? y1 : y2;

            return (
              <motion.div
                key={index}
                style={isMobile ? undefined : { y: yTransform }}
                className={`flex flex-col group hover-trigger ${
                  isEven ? "md:col-span-7 md:col-start-1" : "md:col-span-6 md:col-start-7 mt-0 md:mt-32"
                }`}
              >
                {/* Image Placeholder */}
                <div className="w-full aspect-[4/3] bg-[#111] relative overflow-hidden mb-8">
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-zinc-700 font-bold uppercase tracking-widest text-sm opacity-50">
                    Project Visual
                  </div>
                  {/* Hover reveal text */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 bg-black/40 backdrop-blur-sm">
                    <span className="px-6 py-3 border border-white rounded-full uppercase text-xs tracking-widest font-bold bg-white text-black">
                      View Case Study
                    </span>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/20 pb-8">
                  <div>
                    <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-2 group-hover:text-zinc-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xl text-zinc-500 font-medium">
                      {project.subtitle}
                    </p>
                  </div>
                  <div className="flex gap-4">
                    <a href={project.live} className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors hover-trigger">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>

                <div className="mt-8 flex flex-col md:flex-row justify-between gap-8">
                  <p className="text-zinc-400 max-w-sm text-sm leading-relaxed">
                    {project.description}
                  </p>
                  <div className="text-xs font-bold uppercase tracking-widest text-zinc-600 max-w-[200px] text-left md:text-right">
                    {project.tech}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
