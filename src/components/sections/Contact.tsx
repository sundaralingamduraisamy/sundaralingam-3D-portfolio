import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Phone, type LucideProps } from 'lucide-react';
import { siGithub, siGitlab, siGmail, type SimpleIcon } from 'simple-icons';
import type { ComponentType } from 'react';
import { profile } from '../../data/profile';
import { ResumeCard3D } from '../ui/ResumeCard3D';

export function Contact() {
  const mail = `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`;
  // simple-icons dropped LinkedIn's mark, so it is drawn inline
  const linkedin = { path: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z', hex: '0A66C2' };
  type Brand = Pick<SimpleIcon, 'path' | 'hex'>;
  const channels: { name: string; value: string; href: string; brand?: Brand; glyph?: ComponentType<LucideProps>; wide?: boolean }[] = [
    { name: 'Email', value: profile.email, href: mail, brand: siGmail, wide: true },
    { name: 'LinkedIn', value: 'in/sundaralingam17', href: profile.links.linkedin, brand: linkedin },
    { name: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, '')}`, glyph: Phone },
    { name: 'GitHub', value: 'github.com/sundaralingamduraisamy', href: profile.links.github, brand: siGithub, wide: true },
    { name: 'GitLab', value: 'gitlab.com/sundaralingamduraisamy17', href: profile.links.gitlab, brand: siGitlab, wide: true },
    { name: 'Based in', value: `${profile.location}, India`, href: `https://maps.google.com/?q=${encodeURIComponent(profile.location)}`, glyph: MapPin, wide: true },
  ];

  return (
    <section id="contact" className="pt-20 md:pt-32 pb-10 relative overflow-hidden">
      {/* Cobalt light pool */}
      <div className="pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 w-[900px] h-[500px] bg-cobalt/25 blur-[140px] rounded-full" />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-12">
        <div className="hairline mb-6" />
        <div className="flex items-center justify-between mb-12">
          <span className="eyebrow"><span className="text-lime">(05)</span> &nbsp;What's next</span>
          <span className="eyebrow flex items-center gap-2"><span className="live-dot" /> Available for full-time roles</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
          className="display-xl text-[3.2rem] sm:text-7xl md:text-8xl xl:text-[9.5rem] text-ink"
        >
          Let's build <br />
          something <span className="text-lime">intelligent.</span>
        </motion.h2>

        <motion.a
          href={mail} target="_blank" rel="noopener noreferrer"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3, duration: 0.8 }}
          className="group mt-12 inline-flex items-center gap-4 md:gap-6"
        >
          <span className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-lime text-midnight flex items-center justify-center group-hover:rotate-45 transition-transform duration-500 shrink-0">
            <ArrowUpRight size={30} />
          </span>
          <span className="font-display font-bold text-xl sm:text-3xl md:text-5xl text-ink break-all border-b-2 border-white/15 group-hover:border-lime transition-colors pb-1">
            {profile.email}
          </span>
        </motion.a>

        <div className="mt-24 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5">
            <ResumeCard3D />
          </div>
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-5">
              <p className="eyebrow"><span className="text-lime">( Elsewhere )</span> &nbsp;Find me online</p>
              <p className="eyebrow hidden md:block">Tap a card to connect</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {channels.map((c, i) => {
                const Glyph = c.glyph;
                const external = c.href.startsWith('http');
                return (
                  <motion.a
                    key={c.name} href={c.href}
                    target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}
                    initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.6 }}
                    className={`contact-tile group relative overflow-hidden rounded-2xl p-5 flex items-center gap-4 ${c.wide ? 'sm:col-span-2' : ''}`}
                  >
                    <span className="contact-icon w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-500"
                      style={{ ['--brand' as string]: c.brand ? `#${c.brand.hex}` : '#c6ff1a' }}>
                      {c.brand
                        ? <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden><path d={c.brand.path} /></svg>
                        : Glyph && <Glyph size={22} />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[10px] tracking-[0.2em] uppercase text-mute mb-1">{c.name}</span>
                      <span className={`block font-display font-bold text-ink group-hover:text-lime transition-colors [overflow-wrap:anywhere] leading-tight ${c.wide ? 'text-lg md:text-xl' : 'text-base md:text-lg'}`}>{c.value}</span>
                    </span>
                    <ArrowUpRight size={18} className="text-mute group-hover:text-lime group-hover:rotate-45 transition-all duration-300 shrink-0" />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
