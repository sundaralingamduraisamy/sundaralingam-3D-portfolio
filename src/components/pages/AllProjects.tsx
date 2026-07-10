import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../../data/projects';
import { ExternalLink, X, Database, Cpu, Lock, Network, Code2 } from 'lucide-react';
import { TechPill } from '../ui/TechPill';

function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
  )
}

function GitlabIcon({ size = 20 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 13.29-3.33-10a.42.42 0 0 0-.14-.18.38.38 0 0 0-.22-.11.39.39 0 0 0-.23.07.42.42 0 0 0-.14.18l-2.26 6.67H8.32L6.1 3.26a.42.42 0 0 0-.1-.18.38.38 0 0 0-.26-.08.39.39 0 0 0-.23.07.42.42 0 0 0-.14.18L2 13.29a.74.74 0 0 0 .27.83L12 21l9.69-6.88a.71.71 0 0 0 .31-.83Z"></path></svg>
  )
}

// Map project IDs to specific tech icons
const getProjectIcon = (id: string) => {
  switch (id) {
    case 'stellantis-rfq': return <Database size={24} />;
    case 'auto-component': return <Cpu size={24} />;
    case 'jailbreaker': return <Lock size={24} />;
    case 'graph-analyzer': return <Network size={24} />;
    default: return <Code2 size={24} />;
  }
};

export function AllProjects({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  // Prevent body scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md"
        >
          {/* Close Button - Fixed relative to the viewport/modal wrapper */}
          <button 
            onClick={onClose}
            className="absolute top-8 right-8 z-[110] p-4 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 text-gray-400 hover:text-white transition-all backdrop-blur-md cursor-pointer"
          >
            <X size={24} />
          </button>

          {/* Scrolling Content Container */}
          <div className="absolute inset-0 overflow-y-auto">
            <div className="min-h-screen text-white py-24 relative overflow-hidden">
              {/* Background glow effects */}
              <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-neonCyan/5 blur-[150px] pointer-events-none"></div>
            
            <div className="container mx-auto px-6 md:px-12 max-w-5xl relative z-10">
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mb-20"
              >
                <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">Project Archive</h1>
                <p className="text-gray-400 font-mono text-base max-w-2xl leading-relaxed">
                  A comprehensive log of my software engineering work, AI experiments, and technical explorations. 
                  Scroll down to view detailed architectures and lessons learned.
                </p>
              </motion.div>

        {/* Detailed Feed Layout */}
        <div className="flex flex-col gap-16 md:gap-24 pb-20 relative">
          
          {/* Vertical timeline line */}
          <div className="hidden md:block absolute left-[120px] top-0 bottom-0 w-[1px] bg-white/10 z-0"></div>

          {projects.map((project) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-16 group"
            >
              {/* Left Column: Date & Timeline Node */}
              <div className="md:w-[120px] shrink-0 pt-2 flex md:justify-end relative">
                {/* Timeline node marker (desktop) */}
                <div className="hidden md:block absolute right-[-8.5px] top-4 w-4 h-4 rounded-full bg-[#050505] border-2 border-white/20 group-hover:border-neonCyan group-hover:shadow-[0_0_10px_rgba(6,182,212,0.5)] transition-all duration-300 z-10"></div>
                
                <span className="text-neonCyan font-mono text-sm md:text-right w-full block md:pr-8">
                  {project.date}
                </span>
              </div>

              {/* Right Column: Detailed Content */}
              <div className="flex-grow bg-white/5 border border-white/10 rounded-xl p-6 md:p-10 hover:bg-white/[0.07] hover:border-white/20 transition-all duration-500 relative overflow-hidden">
                
                {/* Subtle Hover Gradient */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-neonCyan/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6 relative z-20">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="text-neonCyan/70">
                        {getProjectIcon(project.id)}
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold text-gray-100 group-hover:text-white transition-colors">
                        {project.title}
                      </h2>
                    </div>
                    {project.featured && (
                      <span className="inline-block px-3 py-1 bg-neonCyan/10 border border-neonCyan/20 text-neonCyan text-xs uppercase font-mono font-bold rounded-sm tracking-widest">
                        Featured Project
                      </span>
                    )}
                  </div>

                  <div className="flex gap-4">
                    <a href={project.repoUrl} target="_blank" rel="noreferrer" className="p-2 bg-white/5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                      {project.platform === 'gitlab' ? <GitlabIcon size={22} /> : <GithubIcon size={22} />}
                    </a>
                    {project.demoUrl && (
                      <a href={project.demoUrl} target="_blank" rel="noreferrer" className="p-2 bg-neonCyan/10 rounded-lg text-neonCyan hover:text-white hover:bg-neonCyan/20 transition-all">
                        <ExternalLink size={22} />
                      </a>
                    )}
                  </div>
                </div>

                <div className="prose prose-invert max-w-none">
                  <p className="text-gray-300 leading-relaxed text-base md:text-lg mb-8">
                    {project.description}
                  </p>

                  {(project.challenges || project.lessons) && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                      {project.challenges && (
                        <div className="bg-black/30 border border-white/5 rounded-lg p-5">
                          <h4 className="text-white font-mono text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span> Challenge
                          </h4>
                          <p className="text-sm text-gray-400 leading-relaxed m-0">{project.challenges}</p>
                        </div>
                      )}
                      {project.lessons && (
                        <div className="bg-black/30 border border-white/5 rounded-lg p-5">
                          <h4 className="text-white font-mono text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> Solution / Impact
                          </h4>
                          <p className="text-sm text-gray-400 leading-relaxed m-0">{project.lessons}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 pt-6 border-t border-white/10 mt-auto">
                  {project.techStack.map(tech => (
                    <TechPill key={tech} tech={tech} />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
           </div>
          </div>
        </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}