import { motion } from 'framer-motion';

interface SectionTitleProps {
  title: string;
  subtitle: string;
}

export function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <div className="mb-16 md:mb-24 relative w-full">
      {/* Subtle Background Watermark Text */}
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="absolute -top-8 md:-top-16 -left-2 md:-left-6 text-[4.5rem] md:text-[8rem] font-bold font-sans uppercase tracking-tighter select-none pointer-events-none -z-10 whitespace-nowrap"
        style={{ 
          color: 'transparent',
          WebkitTextStroke: '1px rgba(255,255,255,0.06)' 
        }}
      >
        {title}
      </motion.div>

      <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between w-full">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex items-center gap-3 mb-4 md:mb-5"
          >
            {/* Cyberpunk Data Line - slightly thicker and brighter */}
            <div className="flex items-center gap-1.5 opacity-100 hidden md:flex">
              <div className="h-[3px] w-3 bg-neonCyan shadow-[0_0_10px_rgba(6,182,212,1)]"></div>
              <div className="h-[3px] w-12 bg-neonCyan shadow-[0_0_10px_rgba(6,182,212,1)]"></div>
            </div>
            
            <div className="text-neonCyan font-mono text-sm md:text-base font-bold uppercase tracking-[0.2em] flex items-center gap-2 px-4 py-1.5 bg-neonCyan/10 border border-neonCyan/30 rounded backdrop-blur-sm shadow-[0_0_15px_rgba(6,182,212,0.2)]">
              <span className="text-white/50 font-light">{'//'}</span> {subtitle}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="relative inline-block group"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-sans text-white uppercase tracking-tight drop-shadow-xl pr-6 pb-2">
              {title}
            </h2>
            
            {/* Corner Bracket Accents */}
            <div className="absolute top-0 -left-4 w-4 h-4 border-t-2 border-l-2 border-neonCyan/50 group-hover:border-neonCyan transition-colors duration-500"></div>
            <div className="absolute bottom-2 right-0 w-4 h-4 border-b-2 border-r-2 border-neonCyan/50 group-hover:border-neonCyan transition-colors duration-500"></div>
          </motion.div>
        </div>

        {/* Tech Grid Decorator (Right aligned on desktop) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="hidden md:flex flex-col items-end justify-end mb-2 opacity-50 hover:opacity-100 transition-opacity duration-500"
        >
          <div className="flex gap-1.5 mb-1.5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div 
                key={i} 
                className={`w-1.5 h-1.5 rounded-sm ${i === 3 || i === 5 ? 'bg-neonCyan animate-pulse' : 'bg-white/40'}`}
                style={{ animationDelay: `${i * 0.2}s` }}
              ></div>
            ))}
          </div>
          <div className="text-[10px] font-mono text-white/50 tracking-[0.4em] uppercase">
            SYS.READY
          </div>
        </motion.div>
      </div>
    </div>
  );
}
