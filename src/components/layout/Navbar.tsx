import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const navLinks = [
  { name: 'About', id: 'about' },
  { name: 'Experience', id: 'experience' },
  { name: 'Work', id: 'projects' },
  { name: 'Credentials', id: 'certificates' },
  { name: 'Contact', id: 'contact' },
];

const RESUME = 'assets/resume/Sundaralingam_D_Resume.pdf';
const go = (id: string) => window.dispatchEvent(new CustomEvent('scrollToId', { detail: id }));

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState('');

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata', hour12: false }));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  const click = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    go(id);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-4 md:px-8 pt-4">
      <div className="mx-auto max-w-[1400px] flex items-center justify-between gap-4 rounded-full border border-white/[0.07] bg-midnight/60 backdrop-blur-xl pl-3 pr-2 py-2 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.9)]">
        <a href="#hero" onClick={(e) => click(e, 'top')} className="flex items-center gap-3 group">
          <span className="w-9 h-9 rounded-full bg-lime text-midnight font-display font-extrabold text-sm flex items-center justify-center group-hover:rotate-[360deg] transition-transform duration-700">SD</span>
          <span className="hidden sm:flex flex-col leading-none">
            <span className="font-display font-bold text-sm tracking-tight text-ink">Sundaralingam D</span>
            <span className="font-mono text-[10px] text-mute mt-1">AI Engineer · {time} IST</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((l, i) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => click(e, l.id)}
              className="group relative px-4 py-2 rounded-full text-sm text-ink/75 hover:text-ink transition-colors">
              <span className="font-mono text-[10px] text-cobalt-soft mr-1.5 align-top">0{i + 1}</span>
              {l.name}
              <span className="absolute left-4 right-4 bottom-1 h-px bg-lime scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a href={RESUME} target="_blank" rel="noreferrer" className="btn-lime px-5 py-2.5 text-sm">
            Résumé <ArrowUpRight size={16} />
          </a>
          <button aria-label="Menu" onClick={() => setOpen(!open)} className="md:hidden w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-ink">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="md:hidden mt-3 rounded-3xl border border-white/10 bg-midnight/95 backdrop-blur-xl p-6 flex flex-col gap-1"
          >
            {navLinks.map((l, i) => (
              <a key={l.id} href={`#${l.id}`} onClick={(e) => click(e, l.id)} className="flex items-baseline gap-3 py-3 border-b border-white/5 last:border-0">
                <span className="font-mono text-xs text-cobalt-soft">0{i + 1}</span>
                <span className="font-display font-bold text-3xl text-ink">{l.name}</span>
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
