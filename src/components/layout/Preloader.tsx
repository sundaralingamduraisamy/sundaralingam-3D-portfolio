import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const bootSequence = [
  '> SYSTEM BOOT INITIATED...',
  '> LOADING NEURAL WEIGHTS... OK',
  '> CONNECTING AGENT NODES... OK',
  '> RAG PIPELINE ACTIVE... OK',
  '> VECTOR DB SYNC... OK',
  '> INITIALIZING AI CORE...',
];

function HexRain() {
  const columns = useMemo(() => {
    return new Array(20).fill(0).map((_, i) => ({
      left: `${(i / 20) * 100}%`,
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 3,
      chars: new Array(8).fill(0).map(() => 
        Math.random().toString(16).substr(2, 2).toUpperCase()
      ),
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.07]">
      {columns.map((col, i) => (
        <motion.div
          key={i}
          className="absolute top-0 font-mono text-[10px] text-neonCyan leading-tight"
          style={{ left: col.left }}
          initial={{ y: '-100%' }}
          animate={{ y: '100vh' }}
          transition={{ duration: col.duration, delay: col.delay, repeat: Infinity, ease: 'linear' }}
        >
          {col.chars.map((c, j) => (
            <div key={j}>{c}</div>
          ))}
        </motion.div>
      ))}
    </div>
  );
}

function ScanLine() {
  return (
    <motion.div
      className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-neonCyan/30 to-transparent pointer-events-none"
      initial={{ top: '0%' }}
      animate={{ top: '100%' }}
      transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
    />
  );
}

export function Preloader() {
  const [loading, setLoading] = useState(true);
  const [displayProgress, setDisplayProgress] = useState(0);
  const [visibleLines, setVisibleLines] = useState(0);
  const [glitchActive, setGlitchActive] = useState(false);

  // Progress counter
  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const increment = Math.random() * 5 + 2;
        return Math.min(prev + increment, 100);
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  // Boot sequence text reveal
  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleLines(prev => {
        if (prev >= bootSequence.length) {
          clearInterval(interval);
          return bootSequence.length;
        }
        return prev + 1;
      });
    }, 250);
    return () => clearInterval(interval);
  }, []);

  // Glitch effect on name
  useEffect(() => {
    const interval = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 150);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Exit when done
  useEffect(() => {
    if (displayProgress >= 100) {
      const timeout = setTimeout(() => setLoading(false), 800);
      return () => clearTimeout(timeout);
    }
  }, [displayProgress]);

  const progressRounded = Math.min(Math.round(displayProgress), 100);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#020617] flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Background Effects */}
          <HexRain />
          <ScanLine />

          {/* Vignette overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#020617_100%)] pointer-events-none" />

          {/* Corner decorations */}
          <div className="absolute top-6 left-6 flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-neonCyan/60 animate-pulse" />
            <div className="w-2 h-2 rounded-full bg-neonBlue/40" />
            <div className="w-2 h-2 rounded-full bg-neonPurple/30" />
          </div>
          <div className="absolute top-6 right-6 font-mono text-[10px] text-gray-600 tracking-widest">
            SYS.v2.4.1
          </div>
          <div className="absolute bottom-6 left-6 font-mono text-[10px] text-gray-700 tracking-widest">
            AI_PORTFOLIO_ENGINE
          </div>
          <div className="absolute bottom-6 right-6 font-mono text-[10px] text-neonCyan/40 tracking-widest">
            {progressRounded}% LOADED
          </div>

          {/* Main Content */}
          <div className="relative z-10 flex flex-col items-center gap-8">
            {/* Animated Ring */}
            <motion.div
              className="relative w-28 h-28 md:w-36 md:h-36"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            >
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border border-neonCyan/20" />
              {/* Inner ring spinning opposite */}
              <motion.div
                className="absolute inset-3 rounded-full border border-dashed border-neonBlue/30"
                animate={{ rotate: -360 }}
                transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
              />
              {/* Core dot */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="w-3 h-3 rounded-full bg-neonCyan"
                  animate={{ scale: [1, 1.8, 1], opacity: [1, 0.4, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </div>
              {/* Orbiting dot */}
              <motion.div
                className="absolute w-2 h-2 rounded-full bg-neonCyan/80 shadow-[0_0_10px_#06b6d4]"
                style={{ top: 0, left: '50%', marginLeft: -4 }}
              />
            </motion.div>

            {/* Name with glitch effect */}
            <div className="relative">
              <h1
                className={`text-3xl md:text-5xl font-bold font-sans text-white tracking-tighter transition-all duration-100 ${
                  glitchActive ? 'translate-x-[2px] skew-x-2' : ''
                }`}
              >
                SUNDARALINGAM<span className="text-neonCyan mx-1">.</span>D
              </h1>
              {/* Glitch layers */}
              {glitchActive && (
                <>
                  <h1 className="absolute inset-0 text-3xl md:text-5xl font-bold font-sans text-neonCyan/50 tracking-tighter translate-x-[3px] -translate-y-[2px] clip-glitch-1">
                    SUNDARALINGAM<span className="mx-1">.</span>D
                  </h1>
                  <h1 className="absolute inset-0 text-3xl md:text-5xl font-bold font-sans text-neonPink/30 tracking-tighter -translate-x-[3px] translate-y-[2px] clip-glitch-2">
                    SUNDARALINGAM<span className="mx-1">.</span>D
                  </h1>
                </>
              )}
            </div>

            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-gray-500 font-mono text-xs uppercase tracking-[0.5em]"
            >
              AI Engineer
            </motion.div>

            {/* Progress Bar */}
            <div className="w-72 md:w-96 relative">
              <div className="w-full h-[1px] bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-neonCyan via-neonBlue to-neonPurple"
                  initial={{ width: 0 }}
                  animate={{ width: `${displayProgress}%` }}
                  transition={{ ease: 'linear', duration: 0.2 }}
                />
              </div>
              {/* Progress glow dot */}
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-neonCyan shadow-[0_0_8px_#06b6d4,0_0_20px_#06b6d4]"
                style={{ left: `${displayProgress}%` }}
              />
            </div>

            {/* Boot Sequence Terminal */}
            <div className="w-72 md:w-96 h-28 md:h-32 bg-black/40 border border-white/5 rounded-lg p-3 overflow-hidden backdrop-blur-sm">
              <div className="flex flex-col gap-0.5">
                {bootSequence.slice(0, visibleLines).map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="font-mono text-[10px] md:text-xs"
                  >
                    <span className={line.includes('OK') ? 'text-green-400/70' : 'text-neonCyan/50'}>
                      {line}
                    </span>
                  </motion.div>
                ))}
                {visibleLines < bootSequence.length && (
                  <motion.span
                    className="inline-block w-1.5 h-3 bg-neonCyan/70"
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  />
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
