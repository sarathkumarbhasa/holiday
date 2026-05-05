import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 mix-blend-difference transition-all duration-500 ${
          isScrolled ? "py-4" : "py-8"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="#home" className="text-xl font-bold tracking-tighter text-white uppercase hover-trigger">
            SARATH.
          </Link>

          <button
            className="text-white hover-trigger hidden md:flex items-center gap-2 text-sm uppercase tracking-widest font-bold"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="w-8 h-px bg-white block"></span>
            Menu
          </button>

          <button
            className="md:hidden text-white hover-trigger"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Fullscreen Overlay Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
          animate={{ opacity: 1, clipPath: "circle(150% at 100% 0)" }}
          exit={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[60] bg-white text-black flex flex-col justify-center px-12 md:px-24"
        >
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-8 right-6 md:right-12 hover-trigger p-4"
          >
            <X size={32} />
          </button>

          <nav className="flex flex-col space-y-6">
            {["Home", "Skills", "Projects", "Hackathons", "Education"].map((item, i) => (
              <motion.div
                key={item}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                className="overflow-hidden"
              >
                <Link
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-4xl md:text-8xl font-black uppercase tracking-tighter hover:text-gray-400 transition-colors hover-trigger inline-block"
                >
                  {item}
                </Link>
              </motion.div>
            ))}
          </nav>
        </motion.div>
      )}
    </>
  );
}
