import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, X } from 'lucide-react';
import { profile } from '../../data/profile';
import { SectionTitle } from '../ui/SectionTitle';
import { Tilt3D } from '../ui/Tilt3D';
import { StackBento } from '../ui/StackBento';
import { thumbUrl } from '../3d/assets';

const PHOTO = 'assets/profile/Sundaralingam D.png';

export function About() {
  const [zoom, setZoom] = useState(false);

  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="mx-auto max-w-[1400px] px-5 md:px-12">
        <SectionTitle title="About" subtitle="01. Introduction" intro="Engineer first, designer of systems always — I care as much about reliability and architecture as I do about the model." />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Portrait */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, rotateY: -20, y: 40 }} whileInView={{ opacity: 1, rotateY: 0, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }} style={{ transformPerspective: 1200 }}
              className="lg:sticky lg:top-28"
            >
              <Tilt3D max={12} onClick={() => setZoom(true)} className="group rounded-[28px] cursor-zoom-in aspect-[4/5] w-full max-w-[460px] mx-auto">
                <div className="absolute inset-0 rounded-[28px] overflow-hidden bg-cobalt-deep">
                  <img src={thumbUrl(PHOTO)} alt={profile.name}
                    className="w-full h-full object-cover object-top grayscale contrast-125 mix-blend-luminosity opacity-90 group-hover:mix-blend-normal group-hover:grayscale-0 group-hover:contrast-100 group-hover:opacity-100 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/10 to-transparent" />
                  <div className="absolute inset-0 dot-grid opacity-40 mix-blend-overlay" />
                </div>
                {/* floating labels pop out in 3D */}
                <div className="absolute left-5 bottom-5 right-5 flex items-end justify-between" style={{ transform: 'translateZ(50px)' }}>
                  <div>
                    <p className="font-display font-bold text-2xl text-ink leading-none">{profile.name}</p>
                    <p className="eyebrow mt-2 !text-cobalt-soft">{profile.title}</p>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 rotate-6 bg-lime text-midnight rounded-full px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-widest shadow-[0_15px_30px_-10px_rgba(198,255,26,0.6)]"
                  style={{ transform: 'translateZ(70px) rotate(6deg)' }}>
                  Hover · Click
                </div>
              </Tilt3D>
            </motion.div>
          </div>

          {/* Story */}
          <div className="lg:col-span-7">
            <div className="glass rounded-3xl p-7 md:p-10 mb-6">
            <motion.p
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
              className="font-display font-medium text-2xl md:text-[2.1rem] leading-[1.25] text-ink tracking-tight mb-8"
            >
              I build <span className="lime-mark text-midnight">production-ready AI</span> — RAG systems, LLM applications and
              multi-agent workflows that turn messy enterprise data into <span className="text-cobalt-soft">practical business outcomes.</span>
            </motion.p>

            <div className="hairline mb-8" />
            <div className="grid md:grid-cols-2 gap-x-10 gap-y-5 text-ink/75 leading-relaxed">
              <p>Currently pursuing a B.Tech in Computer Science &amp; Business Systems at {profile.education.university}, I pair strong software engineering principles with modern AI.</p>
              <p>Across internships and personal work I have shipped automotive document intelligence, multi-agent workflows, retrieval platforms, fraud detection and computer-vision systems.</p>
              <p>Those projects sharpened my grip on scalable system design, APIs, vector databases, prompt engineering and taking AI from concept to production.</p>
              <p>I believe great AI products are defined less by the model and more by thoughtful architecture, reliability and an exceptional user experience.</p>
            </div>
            </div>

            {/* Education */}
            <Tilt3D max={6} className="panel rounded-3xl p-7 md:p-8 mb-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <span className="w-11 h-11 rounded-full bg-cobalt/20 border border-cobalt/40 text-cobalt-soft flex items-center justify-center shrink-0"><GraduationCap size={20} /></span>
                  <div>
                    <p className="eyebrow mb-2">Education · Class of {profile.education.graduationYear}</p>
                    <h3 className="font-display font-bold text-xl md:text-2xl text-ink leading-tight">{profile.education.degree}</h3>
                    <p className="text-mute text-sm mt-1">{profile.education.university}</p>
                  </div>
                </div>
                <div className="md:text-right shrink-0">
                  <p className="display-xl text-5xl text-lime">{profile.education.cgpa.split(' ')[0]}</p>
                  <p className="eyebrow mt-1">CGPA / 10</p>
                </div>
              </div>
              <div className="mt-6 h-1 rounded-full bg-white/5 overflow-hidden">
                <motion.div initial={{ width: 0 }} whileInView={{ width: '81.7%' }} viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.3, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-cobalt to-lime" />
              </div>
            </Tilt3D>

          </div>
        </div>

        <StackBento />
      </div>

      <AnimatePresence>
        {zoom && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setZoom(false)}
            className="fixed inset-0 z-[100] bg-midnight/95 backdrop-blur-xl flex items-center justify-center p-6 cursor-zoom-out">
            <button aria-label="Close" className="absolute top-6 right-6 w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-ink hover:bg-lime hover:text-midnight"><X size={20} /></button>
            <motion.img initial={{ scale: 0.85, rotateY: -30 }} animate={{ scale: 1, rotateY: 0 }} exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 120 }}
              src={PHOTO} alt={profile.name} className="max-h-[85vh] max-w-full rounded-2xl border border-cobalt/40 shadow-[0_0_80px_rgba(47,91,255,0.35)]" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
