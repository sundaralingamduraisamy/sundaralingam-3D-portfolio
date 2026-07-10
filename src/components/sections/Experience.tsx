import { motion } from 'framer-motion';
import { experiences } from '../../data/experience';
import { SectionTitle } from '../ui/SectionTitle';
import { TechPill } from '../ui/TechPill';
import { Building2, MapPin, Calendar, Server, Activity, Briefcase, Zap, Target, Award } from 'lucide-react';

export function Experience({ onOpenCertificate }: { onOpenCertificate?: (url: string) => void }) {
  return (
    <section id="experience" className="py-12 md:py-20 relative bg-transparent">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <SectionTitle title="Engineering Experience" subtitle="02. Career" />
        
        <div className="flex flex-col gap-12 mt-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative rounded-2xl overflow-hidden border border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl group"
            >
              {/* Subtle hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-neonCyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

              {/* Header Section */}
              <div className="p-8 md:p-10 border-b border-white/5 flex flex-col md:flex-row gap-6 md:gap-8 items-start md:items-center relative z-10 bg-white/[0.02]">
                <div className="w-20 h-20 md:w-24 md:h-24 bg-white p-3 rounded-xl flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                  {exp.logo ? (
                    <img src={exp.logo} alt={exp.company} className="max-w-full max-h-full object-contain" />
                  ) : (
                    <div className="text-3xl font-bold text-gray-800">{exp.company[0]}</div>
                  )}
                </div>
                
                <div className="flex flex-col gap-3 flex-grow w-full">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-1 group-hover:text-neonCyan transition-colors duration-300">{exp.role}</h3>
                      <p className="text-lg text-gray-300 font-medium flex items-center gap-2">
                        <Building2 size={18} className="text-neonCyan/70" /> {exp.company}
                      </p>
                    </div>
                    
                    {exp.certificate && (
                      <button 
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          if (onOpenCertificate) {
                            onOpenCertificate(exp.certificate!);
                          } else {
                            window.open(exp.certificate!, '_blank');
                          }
                        }}
                        className="flex items-center gap-2 bg-neonCyan/10 hover:bg-neonCyan/20 text-neonCyan border border-neonCyan/30 hover:border-neonCyan/60 px-4 py-2 rounded-lg font-mono text-xs tracking-wider uppercase transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.1)] hover:shadow-[0_0_25px_rgba(6,182,212,0.25)] group/btn shrink-0 relative z-50 cursor-pointer"
                      >
                        <Award size={16} className="group-hover/btn:scale-110 transition-transform" />
                        View Certificate
                      </button>
                    )}
                  </div>
                  
                  <div className="flex flex-wrap gap-4 md:gap-8 text-sm font-mono text-gray-400 mt-2">
                    <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-md border border-white/5">
                      <Calendar size={14} className="text-neonCyan" /> {exp.date}
                    </div>
                    <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-md border border-white/5">
                      <MapPin size={14} className="text-neonCyan" /> {exp.location}
                    </div>
                  </div>
                </div>
              </div>

              {/* Deep Dive Grid */}
              <div className="p-8 md:p-10 grid grid-cols-1 lg:grid-cols-2 gap-10 relative z-10">
                
                {/* Left Column: Scope & Impact */}
                <div className="flex flex-col gap-8">
                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-500 mb-3">
                      <Target size={16} className="text-neonCyan" /> Role Overview
                    </h4>
                    <p className="text-gray-300 leading-relaxed text-base">{exp.overview}</p>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-500 mb-3">
                      <Briefcase size={16} className="text-blue-400" /> Major Projects
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.majorProjects.map((project, i) => (
                        <span key={i} className="px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 text-blue-300 rounded-md text-sm font-medium">
                          {project}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-500 mb-3">
                      <Zap size={16} className="text-yellow-400" /> Business Impact
                    </h4>
                    <p className="text-gray-300 leading-relaxed text-base border-l-2 border-yellow-400/50 pl-4 italic bg-yellow-400/5 p-3 rounded-r-lg">
                      {exp.businessImpact}
                    </p>
                  </div>
                </div>

                {/* Right Column: Architecture & Metrics */}
                <div className="flex flex-col gap-8">
                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-500 mb-3">
                      <Server size={16} className="text-purple-400" /> System Architecture
                    </h4>
                    <p className="text-gray-300 leading-relaxed text-base">{exp.architecture}</p>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-500 mb-3">
                      <Activity size={16} className="text-green-400" /> Key Metrics
                    </h4>
                    <ul className="space-y-3">
                      {exp.metrics.map((metric, i) => (
                        <li key={i} className="flex items-start gap-3 bg-white/5 border border-white/5 p-3 rounded-lg">
                          <span className="text-green-400 font-bold mt-0.5">↑</span>
                          <span className="text-gray-300 text-sm">{metric}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-3 font-mono">
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <TechPill key={i} tech={tech} />
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
