import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react';
import { projects, type Project } from '../../data/projects';
import { SectionTitle } from '../ui/SectionTitle';
import { TechPill } from '../ui/TechPill';
import { thumbUrl } from '../3d/assets';

function RepoIcon({ size = 18 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
  );
}

export function Projects({ onOpenArchive, onOpenCaseStudy }: { onOpenArchive?: () => void; onOpenCaseStudy?: (project: Project) => void }) {
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="mx-auto max-w-[1400px] px-5 md:px-12">
        <SectionTitle title="Selected work" subtitle="03. Projects" intro="Four systems I'm proudest of — each with a full engineering case study covering architecture, trade-offs and results." />

        <div className="flex flex-col gap-24 md:gap-36">
          {featured.map((project, index) => {
            const flip = index % 2 === 1;
            const img = project.caseStudy?.heroImage;
            return (
              <div key={project.id} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                {/* 3D screenshot */}
                <motion.div
                  initial={{ opacity: 0, rotateY: flip ? 25 : -25, x: flip ? 60 : -60 }}
                  whileInView={{ opacity: 1, rotateY: flip ? 8 : -8, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
                  style={{ transformPerspective: 1600 }}
                  whileHover={{ rotateY: 0, rotateX: 0, scale: 1.02 }}
                  className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}
                >
                  <button type="button" onClick={() => onOpenCaseStudy?.(project)} className="group relative block w-full cursor-pointer text-left">
                    <div className="absolute -inset-6 bg-cobalt/25 blur-3xl rounded-full opacity-60 group-hover:opacity-100 transition-opacity" />
                    <div className="relative rounded-[22px] border border-white/10 bg-midnight-2 p-2 shadow-[0_50px_100px_-40px_rgba(47,91,255,0.8)]">
                      <div className="flex items-center gap-1.5 px-3 py-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-white/15" /><span className="w-2.5 h-2.5 rounded-full bg-white/15" /><span className="w-2.5 h-2.5 rounded-full bg-lime/80" />
                        <span className="ml-3 font-mono text-[10px] text-mute truncate">{project.id}.case-study</span>
                      </div>
                      <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-midnight-3">
                        {img && <img src={thumbUrl(img)} alt={project.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-[1.2s]" />}
                      </div>
                    </div>
                    <span className="absolute -bottom-5 right-8 btn-lime px-5 py-3 text-sm opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                      Read case study <ArrowUpRight size={16} />
                    </span>
                  </button>
                </motion.div>

                {/* Copy */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.9, delay: 0.15 }}
                  className={`lg:col-span-5 glass rounded-3xl p-6 md:p-8 ${flip ? 'lg:order-1' : ''}`}
                >
                  <div className="flex items-center gap-4 mb-5">
                    <span className="font-mono text-lime text-sm">0{index + 1}</span>
                    <span className="h-px flex-1 bg-white/10" />
                    <span className="eyebrow">{project.date}</span>
                  </div>
                  <h3 className="font-display font-bold tracking-tight text-[1.8rem] md:text-[2.3rem] xl:text-[2.7rem] text-ink mb-5 leading-[1.05] [overflow-wrap:break-word]">{project.title}</h3>
                  <p className="text-ink/75 leading-relaxed mb-6">{project.description}</p>

                  {(project.challenges || project.lessons) && (
                    <div className="grid gap-4 mb-6">
                      {project.challenges && (
                        <div className="border-l border-cobalt/60 pl-4">
                          <p className="eyebrow !text-cobalt-soft mb-1">Challenge</p>
                          <p className="text-sm text-ink/80 leading-relaxed">{project.challenges}</p>
                        </div>
                      )}
                      {project.lessons && (
                        <div className="border-l border-lime/70 pl-4">
                          <p className="eyebrow !text-lime mb-1">Solution</p>
                          <p className="text-sm text-ink/80 leading-relaxed">{project.lessons}</p>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.techStack.map((t) => <TechPill key={t} tech={t} />)}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {project.caseStudy && onOpenCaseStudy && (
                      <button type="button" onClick={() => onOpenCaseStudy(project)} className="btn-lime px-5 py-3 text-sm cursor-pointer">
                        Case study <ArrowUpRight size={16} />
                      </button>
                    )}
                    <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn-ghost px-5 py-3 text-sm">
                      <RepoIcon size={16} /> Source
                    </a>
                    {project.demoUrl && (
                      <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn-ghost px-5 py-3 text-sm">
                        <ExternalLink size={16} /> Live
                      </a>
                    )}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        <div className="mt-28 flex justify-center">
          <button onClick={onOpenArchive} className="group flex items-center gap-5 cursor-pointer">
            <span className="w-16 h-16 rounded-full border border-white/15 flex items-center justify-center text-ink group-hover:bg-lime group-hover:text-midnight group-hover:border-lime transition-colors duration-300">
              <Layers size={22} />
            </span>
            <span className="text-left">
              <span className="block eyebrow mb-1">{projects.length} projects in total</span>
              <span className="block font-display font-bold text-2xl md:text-3xl text-ink group-hover:text-lime transition-colors">Explore the full archive →</span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
