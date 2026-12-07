import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { profile } from '../../data/profile';
import { experiences } from '../../data/experience';
import { certificatesData } from '../../data/certificates';

// counts follow the data, so adding an internship or certificate updates the hero
const certCount = certificatesData.reduce((n, c) => n + (c.gallery?.length ?? 1), 0) + experiences.filter((e) => e.certificate).length;
import { HeroScene3D } from '../3d/HeroScene3D';

const go = (id: string) => window.dispatchEvent(new CustomEvent('scrollToId', { detail: id }));

const stats = [
  { k: '8.17', l: 'CGPA / 10' },
  { k: String(experiences.length).padStart(2, '0'), l: 'Internships' },
  { k: String(certCount), l: 'Certificates' },
  { k: 'Top 6', l: 'National finalist' },
];

export function Hero() {
  return (
    <section id="hero" className="relative h-[100svh] min-h-[680px] w-full overflow-hidden">
      {/* 3D stage */}
      <HeroScene3D className="absolute inset-0" />

      {/* Cobalt light spill + bottom fade into the page */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,rgba(47,91,255,0.18),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-midnight via-midnight/70 to-transparent" />

      {/* Editorial overlay */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between px-5 md:px-12 pt-28 pb-8 md:pb-10">
        <motion.div
          initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}
          className="flex items-start justify-between gap-6"
        >
          <div className="flex items-center gap-3 pointer-events-auto">
            <span className="live-dot" />
            <span className="eyebrow !text-ink/80">Open to full-time AI roles · Class of {profile.education.graduationYear}</span>
          </div>
          <div className="hidden md:flex items-center gap-2 eyebrow">
            <MapPin size={13} className="text-lime" /> {profile.location}, IN
          </div>
        </motion.div>

        <h1 className="sr-only">Sundaralingam D — AI Engineer and Software Developer</h1>

        {/* One aligned glass bar: pitch + CTAs on the left, proof on the right */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          className="pointer-events-auto glass rounded-[28px] grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
        >
          <div className="lg:col-span-7 p-5 md:p-7 flex flex-col justify-center">
            <p className="font-display font-bold text-lg md:text-[1.7rem] text-ink leading-tight tracking-tight mb-4 sm:mb-2">
              I architect intelligent systems that <span className="text-lime">ship.</span>
            </p>
            <p className="hidden sm:block text-ink/70 text-sm md:text-[15px] leading-relaxed max-w-xl mb-5">
              Production RAG pipelines, multi-agent workflows and LLM guardrails — from vector search to the interface people actually use.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a href="#projects" onClick={(e) => { e.preventDefault(); go('projects'); }} className="btn-lime px-5 sm:px-6 py-3 text-sm">
                <span className="sm:hidden">My work</span><span className="hidden sm:inline">View selected work</span> <ArrowDownRight size={18} />
              </a>
              <a href="assets/resume/Sundaralingam_D_Resume.pdf" target="_blank" rel="noreferrer" className="btn-ghost px-5 sm:px-6 py-3 text-sm">
                Résumé <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-4 lg:grid-cols-2 border-t lg:border-t-0 lg:border-l border-white/10">
            {stats.map((s, i) => (
              <div key={s.l}
                className={`flex flex-col justify-center px-3 py-3 md:px-6 md:py-5 border-white/10 ${['', 'border-l', 'border-l lg:border-l-0', 'border-l'][i]} ${i < 2 ? 'lg:border-b' : ''}`}>
                <div className={`font-display font-bold text-lg md:text-3xl leading-none whitespace-nowrap ${i === 3 ? 'text-lime' : 'text-ink'}`}>{s.k}</div>
                <div className="eyebrow mt-2 !text-[9px] md:!text-[10px] !tracking-[0.15em]">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
