import { motion } from 'framer-motion';
import { Download, Eye, FileText } from 'lucide-react';
import { profile } from '../../data/profile';
import { Tilt3D } from './Tilt3D';

const RESUME = 'assets/resume/Sundaralingam_D_Resume.pdf';

/** A stack of paper sheets rendered with CSS 3D transforms that leans toward the cursor. */
export function ResumeCard3D() {
  return (
    <motion.div
      initial={{ opacity: 0, rotateX: 35, y: 40 }}
      whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
      style={{ transformPerspective: 1000 }}
      className="panel rounded-[28px] p-8 md:p-10 flex flex-col sm:flex-row lg:flex-col gap-10 items-center"
    >
      <Tilt3D max={18} scale={1.04} glare={false} className="no-ring shrink-0 w-[190px] h-[250px]">
        <div className="absolute inset-0 rounded-lg bg-cobalt-deep/70 border border-cobalt/40" style={{ transform: 'translateZ(-40px) rotateZ(-8deg)' }} />
        <div className="absolute inset-0 rounded-lg bg-cobalt/60 border border-cobalt-soft/30" style={{ transform: 'translateZ(-20px) rotateZ(4deg)' }} />
        <a href={RESUME} target="_blank" rel="noreferrer" aria-label="Open resume"
          className="absolute inset-0 rounded-lg bg-[#f4f6fb] shadow-[0_30px_60px_rgba(0,0,0,0.6),0_0_40px_rgba(47,91,255,0.3)] p-4 flex flex-col overflow-hidden"
          style={{ transform: 'translateZ(10px)' }}>
          <div className="h-1.5 -mx-4 -mt-4 mb-3 bg-gradient-to-r from-cobalt to-lime" />
          <p className="text-midnight font-display font-extrabold text-[10px] tracking-tight leading-tight">{profile.name.toUpperCase()}</p>
          <p className="text-cobalt-deep font-mono text-[7px] mt-1 mb-3">{profile.title}</p>
          {[...Array(4)].map((_, s) => (
            <div key={s} className="mb-2.5">
              <div className="h-1.5 w-14 bg-midnight/80 rounded mb-1.5" />
              {[90, 100, 75].map((w, i) => (
                <div key={i} className="h-1 bg-slate-400/60 rounded mb-1" style={{ width: `${w - s * 5}%` }} />
              ))}
            </div>
          ))}
          <div className="mt-auto flex items-center justify-between">
            <span className="text-[7px] font-mono text-slate-500">PDF · 1 page</span>
            <FileText size={12} className="text-cobalt-deep" />
          </div>
        </a>
        <div className="absolute -top-3 -right-5 px-3 py-1.5 rounded-full bg-lime text-midnight text-[10px] font-mono font-medium uppercase tracking-widest shadow-[0_10px_25px_-5px_rgba(198,255,26,0.6)]"
          style={{ transform: 'translateZ(60px)' }}>
          Résumé
        </div>
      </Tilt3D>

      <div className="text-center sm:text-left lg:text-center">
        <h3 className="font-display font-bold text-3xl text-ink tracking-tight mb-3">The one-page version.</h3>
        <p className="text-mute leading-relaxed mb-6 text-sm">Internships, production RAG &amp; multi-agent systems, and certifications — on a single page.</p>
        <div className="flex flex-wrap gap-3 justify-center sm:justify-start lg:justify-center">
          <a href={RESUME} target="_blank" rel="noreferrer" className="btn-lime px-5 py-3 text-sm"><Eye size={16} /> View</a>
          <a href={RESUME} download className="btn-ghost px-5 py-3 text-sm"><Download size={16} /> Download</a>
        </div>
      </div>
    </motion.div>
  );
}
