import { motion } from 'framer-motion';

interface SectionTitleProps {
  title: string;
  subtitle: string;
  /** Optional short paragraph shown on the right on desktop */
  intro?: string;
}

/** Editorial section header: index + label above an oversized display title. */
export function SectionTitle({ title, subtitle, intro }: SectionTitleProps) {
  const [num, ...rest] = subtitle.split('.');
  const label = rest.join('.').trim() || subtitle;
  return (
    <div className="mb-14 md:mb-20 w-full">
      <motion.div
        initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
        className="hairline origin-left mb-6"
      />
      <div className="flex items-center justify-between mb-8">
        <span className="eyebrow flex items-center gap-3">
          <span className="text-lime">({num.trim().padStart(2, '0')})</span> {label}
        </span>
        <span className="eyebrow hidden md:block">Sundaralingam D — Portfolio</span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <motion.h2
          initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          className="display-xl text-5xl md:text-7xl xl:text-8xl text-ink lg:col-span-8"
        >
          {title}<span className="text-lime">.</span>
        </motion.h2>
        {intro && (
          <motion.p
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3, duration: 0.8 }}
            className="glass rounded-2xl px-5 py-4 text-ink/75 text-sm md:text-[15px] leading-relaxed lg:col-span-4 max-w-md"
          >
            {intro}
          </motion.p>
        )}
      </div>
    </div>
  );
}
