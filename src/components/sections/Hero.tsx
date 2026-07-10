import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { profile } from '../../data/profile';
import { GlitchText } from '../ui/GlitchText';
import { MagneticButton } from '../ui/MagneticButton';
import { X, MapPin } from 'lucide-react';

export function Hero() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Close modal on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsProfileOpen(false);
    };
    if (isProfileOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isProfileOpen]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6 relative"
        >
          <div 
            className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-2 border-neonCyan/30 p-1 relative z-10 cursor-zoom-in group"
            onClick={() => setIsProfileOpen(true)}
          >
            <img 
              src="assets/profile/Sundaralingam D.png" 
              alt={profile.name} 
              className="w-full h-full object-cover object-top rounded-full grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500" 
            />
          </div>
          {/* Subtle glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-neonCyan/20 blur-3xl -z-10 rounded-full"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-flex flex-col md:flex-row items-center bg-black/80 backdrop-blur-xl border border-white/10 p-1.5 rounded-3xl md:rounded-full shadow-[0_0_30px_rgba(0,0,0,0.8)] mb-6 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-neonCyan/0 via-neonCyan/10 to-neonCyan/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
          
          <span className="text-neonCyan font-mono text-xs md:text-sm font-bold uppercase tracking-widest bg-neonCyan/10 px-5 py-2 rounded-full border border-neonCyan/20 relative z-10 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neonCyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neonCyan"></span>
            </span>
            {profile.title}
          </span>
          
          <div className="h-px w-3/4 md:w-px md:h-6 bg-white/10 mx-2 my-2 md:my-0"></div>
          
          <span className="text-gray-300 font-mono text-[10px] md:text-xs tracking-widest flex items-center gap-1.5 px-4 py-1.5 md:py-2 relative z-10">
            <MapPin size={14} className="text-gray-400 group-hover:text-neonCyan transition-colors duration-300" />
            {profile.location}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 bg-black/80 backdrop-blur-xl border border-[#D4AF37]/40 px-5 py-2.5 rounded-full shadow-[0_0_20px_rgba(212,175,55,0.15)] group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/0 via-[#D4AF37]/10 to-[#D4AF37]/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
            <span className="text-2xl drop-shadow-[0_0_10px_rgba(212,175,55,0.8)] relative z-10 group-hover:scale-110 transition-transform duration-300">🏆</span>
            <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-3 text-left md:text-center relative z-10">
              <span className="text-[#D4AF37] font-bold tracking-widest uppercase text-xs md:text-sm">Vishwakarma Awards</span>
              <span className="hidden md:inline text-white/20">|</span>
              <span className="text-gray-300 font-mono text-[10px] md:text-xs">Top 6 National Finalist (IIT Hyderabad)</span>
            </div>
          </div>
        </motion.div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-sans text-white tracking-tighter my-6 leading-tight">
          <GlitchText text="ARCHITECTING" delay={0.4} /> <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">INTELLIGENT</span> <br className="hidden md:block" />
          <GlitchText text="SYSTEMS." delay={0.6} />
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="max-w-3xl mt-4 mb-12"
        >
          <div className="bg-black/40 backdrop-blur-xl border border-white/10 px-8 py-4 rounded-full shadow-[0_0_30px_rgba(0,0,0,0.5)]">
            <p className="text-gray-200 text-lg md:text-xl font-mono text-center drop-shadow-md">
              {profile.tagline}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="flex flex-col sm:flex-row gap-6 items-center z-20"
        >
          <MagneticButton>
            <a href="#projects" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('scrollToId', { detail: 'projects' })); }} className="px-8 py-4 bg-white text-black font-bold tracking-wide rounded-full hover:bg-neonCyan hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all duration-300 flex items-center gap-2">
              Explore Work
            </a>
          </MagneticButton>
          <MagneticButton>
            <a href="#contact" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('scrollToId', { detail: 'contact' })); }} className="px-8 py-4 border border-white/20 bg-black/20 backdrop-blur-md text-white font-bold tracking-wide rounded-full hover:border-neonCyan hover:text-neonCyan transition-all duration-300">
              Contact Me
            </a>
          </MagneticButton>
        </motion.div>
        
        {/* Scroll Indicator - Placed in normal flow to prevent overlap */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-20 flex flex-col items-center gap-2 text-gray-400 hover:text-neonCyan transition-colors cursor-pointer"
          onClick={() => { window.dispatchEvent(new CustomEvent('scrollToId', { detail: 'about' })); }}
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] opacity-70">Scroll to Explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-8 h-12 rounded-full border-2 border-current flex items-start justify-center p-1"
          >
            <motion.div 
              animate={{ y: [0, 16, 0], opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="w-1.5 h-1.5 rounded-full bg-current"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* 3D Animated Profile Picture Modal */}
      <AnimatePresence>
        {isProfileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsProfileOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl cursor-zoom-out p-6"
            style={{ perspective: 1000 }}
          >
            <button className="absolute top-8 right-8 text-gray-400 hover:text-neonCyan transition-colors">
              <X size={32} />
            </button>
            
            <motion.div
              initial={{ scale: 0.5, rotateY: -90, opacity: 0 }}
              animate={{ scale: 1, rotateY: 0, opacity: 1 }}
              exit={{ scale: 0.8, rotateY: 45, opacity: 0 }}
              transition={{ type: "spring", damping: 20, stiffness: 100 }}
              onClick={(e) => e.stopPropagation()} // Prevent clicks on image from closing modal
              className="relative max-w-full max-h-[85vh] rounded-lg overflow-hidden shadow-[0_0_80px_rgba(6,182,212,0.2)] border border-neonCyan/30"
            >
              <img 
                src="assets/profile/Sundaralingam D.png" 
                alt={profile.name} 
                className="max-w-full max-h-[85vh] object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
