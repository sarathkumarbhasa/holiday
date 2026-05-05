import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-32 relative overflow-hidden bg-black text-white border-t border-white/10">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-[10vw] font-black uppercase tracking-tighter leading-none mb-16 hover-trigger">
          Let's Talk.
        </h2>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-24">
          <a
            href="mailto:bhasasarathkumar051@gmail.com"
            className="text-xl md:text-3xl font-bold uppercase tracking-widest hover:text-zinc-500 transition-colors border-b-2 border-transparent hover:border-zinc-500 pb-2 hover-trigger"
          >
            bhasasarathkumar051@gmail.com
          </a>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/10 text-sm font-bold uppercase tracking-widest text-zinc-500">
          <p>© {new Date().getFullYear()} SARATH.</p>
          <div className="flex gap-8 mt-8 md:mt-0">
            <a href="https://linkedin.com" className="hover:text-white transition-colors hover-trigger">LinkedIn</a>
            <a href="https://github.com" className="hover:text-white transition-colors hover-trigger">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
