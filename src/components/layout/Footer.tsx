import { profile } from '../../data/profile';
import { ArrowUp } from 'lucide-react';
export function Footer() {
  const scrollToTop = () => {
    window.dispatchEvent(new CustomEvent('scrollToId', { detail: 'top' }));
  };

  return (
    <footer className="relative w-full overflow-hidden border-t border-white/10 bg-black/40 backdrop-blur-xl mt-12 z-20">
      {/* Decorative Top Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[1px] bg-gradient-to-r from-transparent via-neonCyan/50 to-transparent"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-32 bg-neonCyan/10 blur-[80px] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Brand */}
          <div className="flex-1 md:text-left text-center">
            <h2 className="text-xl font-bold font-sans text-white tracking-tighter flex items-center justify-center md:justify-start gap-1 drop-shadow-md">
              SUNDARALINGAM<span className="text-neonCyan">.</span>D
            </h2>
          </div>
          
          {/* Copyright */}
          <div className="flex-1 text-center font-mono text-xs text-gray-500 space-y-1">
            <p className="text-gray-400">© {new Date().getFullYear()} {profile.name}.</p>
            <p className="opacity-70 flex items-center justify-center gap-1">
              Built with <span className="text-neonCyan font-bold">React</span> + <span className="text-neonCyan font-bold">Three.js</span>
            </p>
          </div>
          
          {/* Back to top button */}
          <div className="flex-1 flex justify-center md:justify-end">
            <button 
              onClick={scrollToTop} 
              className="group flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-neonCyan/10 hover:border-neonCyan/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]"
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-gray-300 group-hover:text-neonCyan transition-colors">Top</span>
              <div className="w-6 h-6 rounded-full bg-black/50 flex items-center justify-center text-gray-400 group-hover:text-neonCyan group-hover:-translate-y-1 transition-all duration-300">
                <ArrowUp size={14} />
              </div>
            </button>
          </div>
          
        </div>
      </div>
    </footer>
  );
}
