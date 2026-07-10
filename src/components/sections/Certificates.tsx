import { motion } from 'framer-motion';
import { certificatesData } from '../../data/certificates';
import { SectionTitle } from '../ui/SectionTitle';
import { Award, ArrowRight } from 'lucide-react';

export function Certificates({ onOpenCertificate }: { onOpenCertificate?: (url: string | string[]) => void }) {
  const tier1Certs = certificatesData.filter(c => c.tier === 1);
  const tier2Certs = certificatesData.filter(c => c.tier === 2);

  const featuredCert = tier1Certs.find(c => c.featured) || tier1Certs[0];
  const otherTier1Certs = tier1Certs.filter(c => c.id !== featuredCert.id);

  return (
    <section id="certificates" className="py-12 md:py-20 relative bg-transparent">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <SectionTitle title="Professional Achievements" subtitle="04. Certifications" />
        
        {/* TIER 1: The Bento Grid */}
        <div className="mt-12 flex flex-col gap-6">
          <h3 className="text-xl font-mono text-neonCyan mb-4 flex items-center gap-2">
            <Award size={20} /> Featured Achievements
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Featured Hero Card - Spans all 3 columns on large screens */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onClick={(e) => {
                e.stopPropagation();
                if (onOpenCertificate) onOpenCertificate(featuredCert.gallery || featuredCert.imagePath);
                else window.open(featuredCert.imagePath, '_blank');
              }}
              className="lg:col-span-3 group relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden flex flex-col hover:border-neonCyan/50 transition-all duration-500 cursor-pointer hover:shadow-[0_0_40px_rgba(6,182,212,0.15)]"
            >
              <div className="absolute top-4 right-[-35px] bg-[#D4AF37] text-black text-[10px] font-bold tracking-widest uppercase px-10 py-1 rotate-45 z-30 shadow-lg">
                Top Achievement
              </div>
              <div className="h-64 md:h-[400px] w-full relative overflow-hidden bg-black/80">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                <img 
                  src={featuredCert.imagePath} 
                  alt={featuredCert.title} 
                  className="w-full h-full object-cover object-top opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out" 
                />
                <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-20 w-11/12 md:w-3/4">
                  <div className="px-3 py-1 bg-neonCyan/20 backdrop-blur-md border border-neonCyan/30 rounded text-[10px] font-mono text-neonCyan tracking-widest uppercase shadow-lg inline-block mb-3">
                    {featuredCert.category}
                  </div>
                  <h3 className="text-2xl md:text-5xl font-bold text-white mb-3 group-hover:text-neonCyan transition-colors leading-tight">
                    {featuredCert.title}
                  </h3>
                  <p className="text-gray-300 text-sm md:text-lg leading-relaxed max-w-2xl">
                    {featuredCert.description}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Other Tier 1 Cards */}
            {otherTier1Certs.map((cert, i) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (onOpenCertificate) onOpenCertificate(cert.gallery || cert.imagePath);
                  else window.open(cert.imagePath, '_blank');
                }}
                className="group relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden flex flex-col hover:border-neonCyan/50 transition-all duration-500 cursor-pointer hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]"
              >
                <div className="h-48 w-full relative overflow-hidden bg-black/80 border-b border-white/10">
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
                  <img 
                    src={cert.imagePath} 
                    alt={cert.title} 
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out" 
                  />
                  <div className="absolute bottom-4 left-4 z-20">
                    <div className="px-2 py-1 bg-black/60 backdrop-blur-md border border-white/20 rounded text-[9px] font-mono text-gray-200 tracking-widest uppercase mb-1 shadow-lg">
                      {cert.category}
                    </div>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow bg-gradient-to-b from-black to-gray-900/50">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neonCyan transition-colors leading-tight">
                    {cert.title}
                  </h3>
                  <p className="text-neonCyan/70 font-mono text-xs mb-4">{cert.organization} | {cert.date}</p>
                  <p className="text-gray-400 text-sm mb-6 flex-grow leading-relaxed line-clamp-3">
                    {cert.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {cert.skills.slice(0, 3).map(skill => (
                      <span key={skill} className="text-[10px] text-gray-300 border border-white/10 bg-white/5 px-2 py-1 rounded uppercase tracking-wider group-hover:border-neonCyan/30 group-hover:text-neonCyan transition-colors">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* TIER 2: The Vault (Compact List) */}
        <div className="mt-20">
          <h3 className="text-xl font-mono text-gray-400 mb-6 flex items-center gap-2">
            The Vault <span className="text-[10px] tracking-widest text-gray-500 uppercase border border-gray-700 px-2 py-1 rounded ml-2">Additional Certifications</span>
          </h3>
          
          <div className="flex flex-col gap-3">
            {tier2Certs.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (onOpenCertificate) onOpenCertificate(cert.gallery || cert.imagePath);
                  else window.open(cert.imagePath, '_blank');
                }}
                className="group relative flex flex-col md:flex-row md:items-center justify-between p-4 md:p-5 bg-white/[0.02] hover:bg-neonCyan/5 rounded-xl border border-white/5 hover:border-neonCyan/30 transition-all duration-300 cursor-pointer overflow-hidden"
              >
                {/* Floating Thumbnail on Hover (Desktop Only) */}
                <div className="hidden lg:block absolute right-[20%] top-1/2 -translate-y-1/2 w-48 h-32 rounded-lg border border-white/20 overflow-hidden opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 z-10 pointer-events-none shadow-2xl">
                  <img src={cert.imagePath} alt="preview" className="w-full h-full object-cover" />
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-8 z-20">
                  <div className="w-40 shrink-0">
                    <span className="text-[10px] text-neonCyan/80 font-mono uppercase tracking-widest border border-neonCyan/20 bg-neonCyan/5 px-2 py-1 rounded">
                      {cert.category}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base md:text-lg group-hover:text-neonCyan transition-colors">
                      {cert.title}
                    </h4>
                    <p className="text-gray-400 text-xs md:text-sm">{cert.organization}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 mt-4 md:mt-0 z-20">
                  <span className="text-gray-500 font-mono text-sm">{cert.date}</span>
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-neonCyan/20 group-hover:text-neonCyan transition-colors shrink-0">
                    <ArrowRight size={14} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
