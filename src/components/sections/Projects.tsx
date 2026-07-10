import { motion } from 'framer-motion';
import { projects, type Project } from '../../data/projects';
import { SectionTitle } from '../ui/SectionTitle';
import { TechPill } from '../ui/TechPill';
import { ExternalLink, Database, Cpu, Network, Lock } from 'lucide-react';

function GithubIcon({ size = 24 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
  )
}

// Map project IDs to specific tech icons
const projectIcons: Record<string, React.ReactNode> = {
  'stellantis-rfq': <Database size={32} />,
  'auto-component': <Cpu size={32} />,
  'jailbreaker': <Lock size={32} />,
  'graph-analyzer': <Network size={32} />,
};

export function Projects({ onOpenArchive, onOpenCaseStudy }: { onOpenArchive?: () => void, onOpenCaseStudy?: (project: Project) => void }) {
  // Strictly enforce the "Elite 4" rule by only showing featured projects
  const displayedProjects = projects.filter(p => p.featured);

  return (
    <section id="projects" className="py-12 md:py-16 relative bg-transparent">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col mb-12">
          <SectionTitle title="Featured Projects" subtitle="03. Elite Engineering" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {displayedProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-black/40 backdrop-blur-md border border-white/5 rounded-xl p-8 flex flex-col h-full hover:bg-black/60 hover:border-neonCyan/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all duration-500 overflow-hidden"
            >
              {/* Glowing Top Border */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-neonCyan/20 to-transparent group-hover:via-neonCyan transition-all duration-500"></div>
              
              {/* Cyberpunk Corner Accents */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-neonCyan/0 group-hover:border-neonCyan/50 rounded-tl-xl transition-all duration-500"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-neonCyan/0 group-hover:border-neonCyan/50 rounded-br-xl transition-all duration-500"></div>

              {/* Watermark Number */}
              <div className="absolute -right-4 -bottom-6 text-[10rem] font-black font-mono text-white/[0.02] group-hover:text-neonCyan/[0.03] transition-colors duration-500 select-none pointer-events-none z-0">
                0{index + 1}
              </div>
              
              <div className="flex justify-between items-start mb-8 relative z-20">
                <div className="text-neonCyan/70 group-hover:text-neonCyan group-hover:scale-110 transition-all duration-500">
                  {projectIcons[project.id] || <Cpu size={32} />}
                </div>
                <div className="flex gap-4">
                  <a href={project.repoUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-all duration-300">
                    <GithubIcon size={22} />
                  </a>
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-neonCyan hover:scale-110 transition-all duration-300">
                      <ExternalLink size={22} />
                    </a>
                  )}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-neonCyan transition-colors z-10">
                {project.title}
              </h3>
              
              <div className="text-gray-400 text-sm mb-8 flex-grow z-10">
                <p className="mb-6 leading-relaxed text-base">{project.description}</p>
                
                <div className="grid grid-cols-1 gap-4">
                  {project.challenges && (
                    <div className="bg-white/5 border border-white/5 rounded-md p-4 group-hover:border-white/10 transition-colors">
                      <strong className="text-neonCyan font-mono text-xs uppercase block mb-2 tracking-wider flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span> Challenge
                      </strong>
                      <p className="text-sm leading-relaxed">{project.challenges}</p>
                    </div>
                  )}
                  {project.lessons && (
                    <div className="bg-white/5 border border-white/5 rounded-md p-4 group-hover:border-white/10 transition-colors">
                      <strong className="text-neonCyan font-mono text-xs uppercase block mb-2 tracking-wider flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> Solution
                      </strong>
                      <p className="text-sm leading-relaxed">{project.lessons}</p>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-white/10 z-10">
                {project.techStack.map(tech => (
                  <TechPill key={tech} tech={tech} />
                ))}
              </div>
              
              {project.caseStudy && onOpenCaseStudy && (
                <div className="mt-6 z-10">
                  <button 
                    onClick={() => onOpenCaseStudy(project)}
                    className="w-full py-3 bg-neonCyan/10 hover:bg-neonCyan/20 border border-neonCyan/20 text-neonCyan rounded-lg text-sm font-mono transition-colors flex justify-center items-center gap-2 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] cursor-pointer"
                  >
                    Read Engineering Case Study <ExternalLink size={16} />
                  </button>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* View All Projects Button */}
        <div className="mt-16 flex justify-center z-20 relative">
          <button 
            onClick={onOpenArchive}
            className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-black/40 backdrop-blur-md border border-white/20 text-white font-mono uppercase tracking-widest text-sm hover:border-neonCyan hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300 rounded-lg overflow-hidden cursor-pointer"
          >
            <span className="relative z-10 group-hover:text-neonCyan transition-colors">View Full Project Archive</span>
            <ExternalLink size={18} className="relative z-10 text-gray-400 group-hover:text-neonCyan transition-colors" />
            
            {/* Hover Scanline effect */}
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-neonCyan/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
          </button>
        </div>
      </div>
    </section>
  );
}
