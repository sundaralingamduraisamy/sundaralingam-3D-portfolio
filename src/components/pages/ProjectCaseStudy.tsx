import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '../../data/projects';
import { ExternalLink, ArrowLeft, Target, Lightbulb, Server, Database, Code2, Network, Zap, CheckCircle2 } from 'lucide-react';
import { TechPill } from '../ui/TechPill';

export function ProjectCaseStudy({ project, onClose }: { project: Project | null; onClose: () => void }) {
  // Prevent body scrolling when modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [project]);

  if (!project || !project.caseStudy) return null;

  const { caseStudy } = project;

  return (
    <AnimatePresence>
      {project && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-xl overflow-y-auto"
        >
          {/* Navigation Bar */}
          <div className="fixed top-0 left-0 right-0 z-[110] bg-black/40 backdrop-blur-md border-b border-white/10 px-6 py-4 flex justify-between items-center">
            <button 
              onClick={onClose}
              className="flex items-center gap-2 text-gray-400 hover:text-neonCyan transition-colors"
            >
              <ArrowLeft size={20} />
              <span className="font-mono text-sm uppercase tracking-wider">Back to Portfolio</span>
            </button>
            <div className="flex gap-4">
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md text-sm font-mono transition-colors flex items-center gap-2">
                <Code2 size={16} /> Repository
              </a>
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noreferrer" className="px-4 py-2 bg-neonCyan/10 hover:bg-neonCyan/20 border border-neonCyan/20 text-neonCyan rounded-md text-sm font-mono transition-colors flex items-center gap-2">
                  <ExternalLink size={16} /> Live Demo
                </a>
              )}
            </div>
          </div>

          <div className="min-h-screen text-white pt-24 pb-32 relative">
            {/* Background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[500px] bg-neonCyan/5 rounded-full blur-[150px] pointer-events-none"></div>

            <div className="container mx-auto px-6 max-w-4xl relative z-10">
              
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-12 text-center"
              >
                <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 text-gray-400 text-xs font-mono mb-6 rounded-full">
                  Engineering Case Study
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight text-white">{project.title}</h1>
                <div className="flex flex-wrap justify-center gap-2 mb-8">
                  {project.techStack.map(tech => (
                    <TechPill key={tech} tech={tech} />
                  ))}
                </div>
              </motion.div>

              {/* Hero Image */}
              {caseStudy.heroImage && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="w-full aspect-[21/9] bg-black/50 rounded-2xl overflow-hidden border border-white/10 mb-16 relative group"
                >
                  <img 
                    src={caseStudy.heroImage} 
                    alt={`${project.title} Architecture`} 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                  />
                  <div className="absolute inset-0 border border-white/5 rounded-2xl pointer-events-none mix-blend-overlay"></div>
                </motion.div>
              )}

              <div className="prose prose-invert prose-lg max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-neonCyan">
                
                {/* Executive Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-6 md:p-8">
                    <h3 className="flex items-center gap-3 text-xl text-white mt-0 mb-4">
                      <Target className="text-neonCyan" /> Problem Statement
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed m-0">{caseStudy.problemStatement}</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-6 md:p-8">
                    <h3 className="flex items-center gap-3 text-xl text-white mt-0 mb-4">
                      <Lightbulb className="text-yellow-400" /> Why It Matters
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed m-0">{caseStudy.whyItMatters}</p>
                  </div>
                </div>

                <hr className="border-white/10 my-16" />

                {/* Architecture */}
                <h2 className="text-3xl text-white flex items-center gap-4 mb-8">
                  <Network className="text-neonCyan" /> System Architecture
                </h2>
                <p className="text-gray-300 mb-12 leading-relaxed">{caseStudy.systemArchitecture}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                  {caseStudy.backendArchitecture && (
                    <div className="border-l-2 border-white/10 pl-6">
                      <h4 className="text-lg text-white flex items-center gap-2 mb-3">
                        <Server size={18} className="text-neonCyan" /> Backend
                      </h4>
                      <p className="text-gray-400 text-sm">{caseStudy.backendArchitecture}</p>
                    </div>
                  )}
                  {caseStudy.databaseDesign && (
                    <div className="border-l-2 border-white/10 pl-6">
                      <h4 className="text-lg text-white flex items-center gap-2 mb-3">
                        <Database size={18} className="text-neonCyan" /> Database
                      </h4>
                      <p className="text-gray-400 text-sm">{caseStudy.databaseDesign}</p>
                    </div>
                  )}
                  {caseStudy.apiDesign && (
                    <div className="border-l-2 border-white/10 pl-6">
                      <h4 className="text-lg text-white flex items-center gap-2 mb-3">
                        <Code2 size={18} className="text-neonCyan" /> API Design
                      </h4>
                      <p className="text-gray-400 text-sm">{caseStudy.apiDesign}</p>
                    </div>
                  )}
                  {caseStudy.aiPipeline && (
                    <div className="border-l-2 border-white/10 pl-6">
                      <h4 className="text-lg text-white flex items-center gap-2 mb-3">
                        <Network size={18} className="text-neonCyan" /> AI Pipeline
                      </h4>
                      <p className="text-gray-400 text-sm">{caseStudy.aiPipeline}</p>
                    </div>
                  )}
                </div>

                <hr className="border-white/10 my-16" />

                {/* Engineering Challenges & Decisions */}
                <h2 className="text-3xl text-white mb-8">Engineering Challenges</h2>
                <div className="space-y-6 mb-16">
                  {caseStudy.engineeringChallenges.map((challenge, i) => (
                    <div key={i} className="flex gap-4 items-start bg-red-500/5 border border-red-500/20 rounded-lg p-5">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 shrink-0"></div>
                      <p className="text-gray-300 text-sm m-0 leading-relaxed">{challenge}</p>
                    </div>
                  ))}
                </div>

                <h2 className="text-3xl text-white mb-8">Key Technical Decisions</h2>
                <div className="grid gap-6 mb-16">
                  {caseStudy.technicalDecisions.map((decision, i) => (
                    <div key={i} className="bg-[#0a0a0a] border border-white/10 rounded-lg p-6">
                      <h4 className="text-white font-mono text-sm mb-3">Decision: <span className="text-neonCyan">{decision.decision}</span></h4>
                      <p className="text-gray-400 text-sm m-0 leading-relaxed"><span className="text-white/50">Rationale:</span> {decision.rationale}</p>
                    </div>
                  ))}
                </div>

                <hr className="border-white/10 my-16" />

                {/* Performance & Results */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                  <div>
                    <h2 className="text-2xl text-white flex items-center gap-3 mb-6">
                      <Zap className="text-yellow-400" /> Performance Optimizations
                    </h2>
                    <ul className="list-none pl-0 space-y-4">
                      {caseStudy.performanceOptimizations?.map((opt, i) => (
                        <li key={i} className="flex gap-3 text-gray-300 text-sm items-start">
                          <CheckCircle2 size={16} className="text-yellow-400 mt-0.5 shrink-0" />
                          <span className="leading-relaxed">{opt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h2 className="text-2xl text-white flex items-center gap-3 mb-6">
                      <Target className="text-green-400" /> Metrics & Results
                    </h2>
                    <ul className="list-none pl-0 space-y-4">
                      {caseStudy.metricsResults.map((result, i) => (
                        <li key={i} className="flex gap-3 text-gray-300 text-sm items-start">
                          <CheckCircle2 size={16} className="text-green-400 mt-0.5 shrink-0" />
                          <span className="leading-relaxed">{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <hr className="border-white/10 my-16" />

                {/* Responsibilities & Lessons */}
                <h2 className="text-3xl text-white mb-8">My Responsibilities</h2>
                <ul className="text-gray-300 text-sm leading-relaxed mb-16 bg-white/5 border border-white/10 rounded-xl p-8">
                  {caseStudy.myResponsibilities.map((resp, i) => (
                    <li key={i} className="mb-2">{resp}</li>
                  ))}
                </ul>

                <h2 className="text-3xl text-white mb-8">Lessons Learned</h2>
                <ul className="text-gray-300 text-sm leading-relaxed mb-16 border-l-2 border-neonCyan pl-6">
                  {caseStudy.lessonsLearned.map((lesson, i) => (
                    <li key={i} className="mb-4">{lesson}</li>
                  ))}
                </ul>

              </div>

            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
