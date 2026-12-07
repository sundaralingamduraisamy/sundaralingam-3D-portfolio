import { Asterisk } from 'lucide-react';

const items = [
  'Retrieval-Augmented Generation', 'Multi-Agent Systems', 'LangGraph', 'LLM Guardrails', 'FastAPI',
  'pgvector', 'Computer Vision', 'Claude & OpenAI APIs', 'React · TypeScript', 'Docker',
];

/** Two counter-rotating ticker bands — a lime band crossing a cobalt one. */
export function Marquee() {
  const row = (reverse = false) => (
    <div className={`marquee-track ${reverse ? 'reverse' : ''}`}>
      {[...items, ...items].map((t, i) => (
        <span key={i} className="flex items-center gap-6 px-6 font-display font-bold text-xl md:text-3xl whitespace-nowrap">
          {t} <Asterisk size={22} className="shrink-0" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="relative py-16 md:py-24 overflow-hidden" aria-hidden="true">
      <div className="bg-cobalt text-ink py-4 rotate-[2deg] scale-105 opacity-90">{row(true)}</div>
      <div className="bg-lime text-midnight py-4 -rotate-[2deg] scale-105 -mt-10 relative shadow-[0_20px_60px_-10px_rgba(198,255,26,0.25)]">{row()}</div>
    </div>
  );
}
