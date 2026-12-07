import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { certificatesData } from '../../data/certificates';
import { experiences } from '../../data/experience';
import { SectionTitle } from '../ui/SectionTitle';
import { Tilt3D } from '../ui/Tilt3D';
import { ArrowUpRight, Mail, RotateCcw } from 'lucide-react';
import { CertificateCarousel3D, type CarouselItem } from '../3d/CertificateCarousel3D';
import { thumbUrl } from '../3d/assets';

export function Certificates({ onOpenCertificate }: { onOpenCertificate?: (url: string | string[]) => void }) {
  const open = (src: string | string[]) => {
    if (onOpenCertificate) onOpenCertificate(src);
    else window.open(Array.isArray(src) ? src[0] : src, '_blank');
  };

  // Every certificate image in the portfolio becomes a card in the 3D ring
  const carouselItems = useMemo<CarouselItem[]>(() => {
    const items: CarouselItem[] = [];
    for (const cert of certificatesData) {
      const images = cert.gallery ?? [cert.imagePath];
      images.forEach((img, i) => {
        items.push({
          id: `${cert.id}-${i}`,
          title: images.length > 1 ? `${cert.title} (${i + 1}/${images.length})` : cert.title,
          subtitle: `${cert.organization} · ${cert.date}`,
          tag: cert.category,
          image: img,
          open: cert.gallery ? [img, ...cert.gallery.filter((g) => g !== img)] : cert.imagePath,
        });
      });
    }
    for (const exp of experiences) {
      if (!exp.certificate) continue;
      items.push({
        id: `intern-${exp.id}`,
        title: `${exp.role} — ${exp.company}`,
        subtitle: [exp.company, exp.date].join(' · '),
        tag: 'Internship Certificate',
        image: exp.certificate,
        open: exp.certificate,
      });
    }
    return items;
  }, []);

  // A closing tile fills whatever is left of the last grid row, so the
  // index never ends on a lone card with empty space beside it.
  const n = certificatesData.length;
  const fillMd = n % 2 === 0 ? 'md:col-span-2' : 'md:col-span-1';
  const fillLg = ['lg:col-span-3', 'lg:col-span-2', 'lg:col-span-1'][n % 3];
  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    certificatesData.forEach((c) => counts.set(c.category, (counts.get(c.category) ?? 0) + 1));
    return [...counts.entries()];
  }, []);
  const goTo = (id: string) => window.dispatchEvent(new CustomEvent('scrollToId', { detail: id }));

  return (
    <section id="certificates" className="py-20 md:py-28 relative">
      <div className="mx-auto max-w-[1400px] px-5 md:px-12">
        <SectionTitle title="Credentials" subtitle="04. Achievements" intro={`${carouselItems.length} certificates — national awards, Anthropic agentic-AI training, NPTEL Elite, internships and state-level sport. Drag the ring to explore.`} />

        <motion.div
          initial={{ opacity: 0, y: 50, rotateX: 14 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
          style={{ transformPerspective: 1400 }}
        >
          <CertificateCarousel3D items={carouselItems} onOpen={open} />
        </motion.div>

        {/* Index of all credentials */}
        <div className="mt-24">
          <div className="flex items-center justify-between mb-8">
            <p className="eyebrow"><span className="text-lime">( Index )</span> &nbsp;Details &amp; skills</p>
            <p className="eyebrow hidden md:block">Click any card to view</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {certificatesData.map((cert, i) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.08, duration: 0.6 }}
              >
                <Tilt3D max={12} onClick={() => open(cert.gallery || cert.imagePath)}
                  className="panel group h-full rounded-[22px] cursor-pointer flex flex-col">
                  <div className="h-44 m-2.5 mb-0 rounded-2xl overflow-hidden relative bg-midnight-3" style={{ transform: 'translateZ(30px)' }}>
                    <img src={thumbUrl(cert.imagePath)} alt={cert.title} loading="lazy"
                      className="w-full h-full object-cover object-top opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                    {cert.featured && (
                      <span className="absolute top-3 left-3 bg-lime text-midnight text-[10px] font-mono font-medium tracking-widest uppercase px-2.5 py-1 rounded-full">Top achievement</span>
                    )}
                    {cert.gallery && (
                      <span className="absolute top-3 right-3 bg-midnight/80 text-ink text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded-full border border-white/15">{cert.gallery.length} certificates</span>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-grow" style={{ transform: 'translateZ(20px)' }}>
                    <div className="flex items-center justify-between mb-3">
                      <span className="eyebrow !text-cobalt-soft">{cert.category}</span>
                      <span className="font-mono text-xs text-mute">{cert.date}</span>
                    </div>
                    <h4 className="font-display font-bold text-xl text-ink leading-tight group-hover:text-lime transition-colors flex items-start justify-between gap-3 mb-1">
                      {cert.title} <ArrowUpRight size={18} className="shrink-0 mt-1 opacity-40 group-hover:opacity-100 group-hover:text-lime transition" />
                    </h4>
                    <p className="text-mute text-xs font-mono mb-4">{cert.organization}</p>
                    <p className="text-mute text-sm leading-relaxed line-clamp-3 mb-5">{cert.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {cert.skills.slice(0, 3).map((skill) => (
                        <span key={skill} className="text-[11px] text-ink/70 border border-white/10 px-2.5 py-1 rounded-full">{skill}</span>
                      ))}
                    </div>
                  </div>
                </Tilt3D>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className={`col-span-1 ${fillMd} ${fillLg}`}
            >
              <div className="relative h-full min-h-[320px] overflow-hidden rounded-[22px] border border-cobalt/40 bg-gradient-to-br from-cobalt-deep via-[#0a1a6e] to-midnight-2 p-8 md:p-10 flex flex-col justify-between gap-8">
                <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />
                <div className="absolute -right-24 -bottom-24 w-80 h-80 rounded-full bg-lime/20 blur-3xl pointer-events-none" />

                <div className="relative flex flex-wrap items-end justify-between gap-6">
                  <div>
                    <p className="eyebrow !text-lime mb-3">( Summary )</p>
                    <p className="display-xl text-6xl md:text-7xl text-ink leading-none">{carouselItems.length}</p>
                    <p className="font-display font-bold text-xl md:text-2xl text-ink mt-2">certificates &amp; awards</p>
                  </div>
                  <p className="text-ink/75 text-sm leading-relaxed max-w-sm">
                    From national innovation awards to Anthropic agentic-AI training — proof of work across AI, engineering and the field.
                  </p>
                </div>

                <div className="relative flex flex-wrap gap-2">
                  {categories.map(([cat, count]) => (
                    <span key={cat} className="flex items-center gap-2 rounded-full bg-midnight/50 border border-white/15 px-3.5 py-1.5 text-xs text-ink">
                      <span className="font-mono text-lime">{String(count).padStart(2, '0')}</span>{cat}
                    </span>
                  ))}
                </div>

                <div className="relative flex flex-wrap gap-3">
                  <button type="button" onClick={() => goTo('contact')} className="btn-lime px-5 py-3 text-sm cursor-pointer">
                    <Mail size={16} /> Let&apos;s work together
                  </button>
                  <button type="button" onClick={() => goTo('certificates')} className="btn-ghost px-5 py-3 text-sm cursor-pointer">
                    <RotateCcw size={16} /> Back to the 3D ring
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
