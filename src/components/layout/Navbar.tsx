import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certificates', href: '#certificates' },
  { name: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenResume }: { onOpenResume?: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsOpen(false); // Close mobile menu if open
    
    // Extract ID without the #
    const id = targetId.replace('#', '');
    window.dispatchEvent(new CustomEvent('scrollToId', { detail: id }));
  };

  return (
    <nav
      className={twMerge(
        clsx(
          'fixed top-0 left-0 w-full z-50 transition-all duration-300',
          scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'
        )
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <a 
          href="#hero" 
          onClick={(e) => handleNavClick(e, '#hero')}
          className="text-lg md:text-xl font-bold font-sans tracking-tighter text-white cursor-pointer flex items-center px-6 py-2.5 bg-black/20 backdrop-blur-md border border-white/10 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.1)] hover:border-neonCyan/30 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all"
        >
          SUNDARALINGAM<span className="text-neonCyan mx-1">.</span>D
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center p-1.5 bg-black/20 backdrop-blur-md border border-white/10 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.1)] relative">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={(e) => handleNavClick(e, link.href)}
              className="relative px-5 py-2.5 rounded-full text-xs font-bold text-gray-300 hover:text-neonCyan transition-colors uppercase tracking-widest z-10"
            >
              {hoveredIndex === index && (
                <motion.div
                  layoutId="nav-hover"
                  className="absolute inset-0 bg-neonCyan/10 rounded-full border border-neonCyan/20 -z-10"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              {link.name}
            </a>
          ))}
          <div className="w-px h-6 bg-white/20 mx-2"></div>
          <a
            href="/assets/resume/Sundaralingam_D_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-2 ml-1 mr-1 bg-neonCyan/10 border border-neonCyan/50 text-neonCyan hover:bg-neonCyan hover:text-black hover:shadow-[0_0_15px_rgba(6,182,212,0.5)] transition-all rounded-full text-xs font-bold uppercase tracking-widest cursor-pointer flex items-center justify-center"
          >
            Resume
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div
        className={clsx(
          'md:hidden fixed inset-0 bg-black/95 backdrop-blur-lg transition-transform duration-300 flex flex-col items-center justify-center gap-8 -z-10',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={(e) => handleNavClick(e, link.href)}
            className="text-2xl font-medium text-white hover:text-neonCyan transition-colors uppercase tracking-widest"
          >
            {link.name}
          </a>
        ))}
        <a
          href="/assets/resume/Sundaralingam_D_Resume.pdf"
          target="_blank"
          rel="noreferrer"
          onClick={() => setIsOpen(false)}
          className="px-8 py-3 border border-neonCyan text-neonCyan rounded-sm text-xl uppercase tracking-widest mt-4 cursor-pointer text-center"
        >
          Resume
        </a>
      </div>
    </nav>
  );
}
