import { motion } from "framer-motion";

export default function Skills() {
  const row1 = ["HTML", "CSS", "JAVASCRIPT", "REACT", "BOOTSTRAP", "TAILWIND CSS", "FIGMA", "FRAMER"];
  const row2 = ["PYTHON", "FLASK", "FASTAPI", "OPENCV", "NETWORKX", "MONGODB", "FIREBASE"];

  return (
    <section id="skills" className="py-32 relative overflow-hidden bg-white text-black">
      <div className="container mx-auto px-6 mb-16">
        <h2 className="text-sm uppercase tracking-widest font-bold">Capabilities // Technical Arsenal</h2>
      </div>

      <div className="flex flex-col gap-8 transform -rotate-2 scale-110">
        {/* Row 1 */}
        <div className="flex whitespace-nowrap overflow-hidden">
          <div className="animate-marquee flex items-center gap-16">
            {[...row1, ...row1, ...row1].map((skill, index) => (
              <span key={index} className="text-6xl md:text-8xl font-black uppercase tracking-tighter">
                {skill}
                <span className="text-black/20 ml-16">*</span>
              </span>
            ))}
          </div>
        </div>

        {/* Row 2 */}
        <div className="flex whitespace-nowrap overflow-hidden">
          <div className="animate-marquee-reverse flex items-center gap-16">
            {[...row2, ...row2, ...row2].map((skill, index) => (
              <span key={index} className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-transparent" style={{ WebkitTextStroke: "2px black" }}>
                {skill}
                <span className="text-black/20 ml-16" style={{ WebkitTextStroke: "0px" }}>*</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
