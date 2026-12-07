import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Calendar, MapPin } from 'lucide-react';
import { experiences } from '../../data/experience';
import { SectionTitle } from '../ui/SectionTitle';
import { TechPill } from '../ui/TechPill';
import { Tilt3D } from '../ui/Tilt3D';

export function Experience({ onOpenCertificate }: { onOpenCertificate?: (url: string) => void }) {
  return (
    <section id="experience" className="py-20 md:py-28 relative">
      <div className="mx-auto max-w-[1400px] px-5 md:px-12">
        <SectionTitle title="Experience" subtitle="02. Career" intro={`${experiences.length === 4 ? 'Four' : experiences.length} engineering internships building AI systems that run in production — not just in notebooks.`} />

        <div className="flex flex-col gap-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 70, rotateX: 14 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: '-80px' }} style={{ transformPerspective: 1400 }}
              transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <Tilt3D max={2.5} scale={1.004} className="panel group rounded-[28px]">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Meta column */}
                  <div className="lg:col-span-4 p-7 md:p-10 lg:border-r border-b lg:border-b-0 border-white/[0.06] relative">
                    <span className="display-xl text-[5.5rem] md:text-[7rem] text-outline opacity-30 absolute top-4 right-6 select-none pointer-events-none">0{index + 1}</span>
                    <div className="w-16 h-16 rounded-2xl bg-white p-2.5 flex items-center justify-center mb-8 shadow-[0_20px_40px_-15px_rgba(47,91,255,0.7)]" style={{ transform: 'translateZ(40px)' }}>
                      <img src={exp.logo} alt={exp.company} className="max-w-full max-h-full object-contain" />
                    </div>
                    <p className="eyebrow !text-cobalt-soft mb-2">{exp.company}</p>
                    <h3 className="font-display font-bold text-2xl md:text-3xl text-ink leading-tight mb-6 group-hover:text-lime transition-colors">{exp.role}</h3>
                    <div className="flex flex-col gap-2 text-sm text-mute font-mono">
                      <span className="flex items-center gap-2"><Calendar size={14} className="text-lime" /> {exp.date}</span>
                      {exp.location && <span className="flex items-center gap-2"><MapPin size={14} className="text-lime" /> {exp.location}</span>}
                    </div>
                    {exp.certificate && (
                      <button type="button"
                        onClick={(e) => { e.stopPropagation(); if (onOpenCertificate) onOpenCertificate(exp.certificate!); else window.open(exp.certificate!, '_blank'); }}
                        className="btn-ghost mt-8 px-5 py-2.5 text-xs font-mono uppercase tracking-widest cursor-pointer relative z-10">
                        <Award size={14} className="text-lime" /> Certificate <ArrowUpRight size={14} />
                      </button>
                    )}
                  </div>

                  {/* Detail column */}
                  <div className="lg:col-span-8 p-7 md:p-10 flex flex-col gap-8">
                    <p className="font-display font-medium text-xl md:text-2xl text-ink leading-snug tracking-tight">{exp.overview}</p>

                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <p className="eyebrow mb-4">Key results</p>
                        <ul className="flex flex-col gap-3">
                          {exp.metrics.map((m, i) => (
                            <li key={i} className="flex gap-3 text-sm text-ink/85 leading-relaxed">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-lime shrink-0 shadow-[0_0_10px_#c6ff1a]" />{m}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="eyebrow mb-4">Architecture</p>
                        <p className="text-sm text-mute leading-relaxed">{exp.architecture}</p>
                      </div>
                    </div>

                    <div className="rounded-2xl border-l-2 border-lime bg-lime/[0.04] px-5 py-4">
                      <p className="eyebrow !text-lime mb-2">Business impact</p>
                      <p className="text-ink/85 text-sm leading-relaxed">{exp.businessImpact}</p>
                    </div>

                    <div className="flex flex-col gap-4">
                      <div className="flex flex-wrap gap-2">
                        {exp.majorProjects.map((p) => (
                          <span key={p} className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-ink/80">{p}</span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((t) => <TechPill key={t} tech={t} />)}
                      </div>
                    </div>
                  </div>
                </div>
              </Tilt3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
