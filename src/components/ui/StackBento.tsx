import { useRef, type ComponentType, type MouseEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Binary, BrainCircuit, Container, DatabaseZap, FileText, MessageSquareText, PanelsTopLeft, Search, ServerCog, type LucideProps } from 'lucide-react';
import { profile } from '../../data/profile';
import { TechIcon } from './TechIcon';
import { experiences } from '../../data/experience';

type Meta = { icon: ComponentType<LucideProps>; tagline: string; span: string; featured?: boolean; visual?: ReactNode };

/* ───────── Mini visuals that show the stack *doing* something ───────── */

const STEPS = [
  { icon: FileText, label: 'Ingest', note: 'PDF · DOCX · images' },
  { icon: Binary, label: 'Embed', note: 'HF transformers' },
  { icon: Search, label: 'Retrieve', note: 'pgvector top-k' },
  { icon: BrainCircuit, label: 'Reason', note: 'LangGraph agents' },
  { icon: MessageSquareText, label: 'Respond', note: 'grounded + cited' },
];

/** A live RAG / agent pipeline: a lime packet travels through each stage. */
function RagPipeline() {
  return (
    <div className="relative rounded-2xl border border-white/10 bg-midnight/45 p-5 md:p-6">
      <div className="flex items-center justify-between mb-5">
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-ink/60">rag_pipeline.run()</span>
        <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-lime"><span className="live-dot" /> live</span>
      </div>
      <div className="relative">
        {/* rail + travelling packet */}
        <div className="absolute left-[10%] right-[10%] top-[18px] sm:top-6 h-px bg-gradient-to-r from-cobalt-soft/50 via-white/20 to-lime/60" />
        <div className="pipeline-packet absolute top-[18px] sm:top-6 -mt-[5px] left-[10%] w-2.5 h-2.5 rounded-full bg-lime shadow-[0_0_14px_#c6ff1a]" />
        <div className="relative grid grid-cols-5 gap-1 sm:gap-2">
          {STEPS.map(({ icon: I, label, note }, i) => (
            <div key={label} className="flex flex-col items-center text-center">
              <span className="pipeline-node w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#0a1240] border border-cobalt-soft/40 text-cobalt-soft flex items-center justify-center"
                style={{ animationDelay: `${i * 0.6}s` }}>
                <I size={18} />
              </span>
              <span className="mt-2 sm:mt-3 font-display font-bold text-[10px] sm:text-[13px] md:text-sm text-ink">{label}</span>
              <span className="hidden sm:block mt-0.5 font-mono text-[9px] md:text-[10px] text-ink/50 leading-tight">{note}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
        {[['2 min', 'RFQ drafts (was hours)'], ['45%', 'lower inference latency'], [String(experiences.length).padStart(2, '0'), 'internships']].map(([k, l]) => (
          <div key={l}><p className="font-display font-bold text-lg md:text-xl text-lime leading-none">{k}</p><p className="font-mono text-[10px] text-ink/55 mt-1">{l}</p></div>
        ))}
      </div>
    </div>
  );
}

/** Multi-agent trace: each line fades in like a streaming log. */
const TRACE: [string, string, string][] = [
  ['planner', 'split query → 3 sub-tasks', 'text-cobalt-soft'],
  ['retriever', '5 chunks · cosine 0.91', 'text-cobalt-soft'],
  ['analyst', 'draft answer with citations', 'text-cobalt-soft'],
  ['critic', 'grounded ✓  hallucination ✗', 'text-lime'],
];
function AgentTrace() {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#05070d]/70 px-4 sm:px-5 py-4 font-mono text-[10.5px] sm:text-[11.5px] leading-[1.9]">
      <div className="flex items-center justify-between mb-1.5 text-[10px] tracking-[0.25em] uppercase text-ink/50">
        <span>langgraph · agent trace</span><span>4 / 4 nodes</span>
      </div>
      {TRACE.map(([who, what, tone], i) => (
        <div key={who} className="trace-line flex gap-3" style={{ animationDelay: `${i * 0.7}s` }}>
          <span className="text-ink/30">{String(i + 1).padStart(2, '0')}</span>
          <span className={`w-16 sm:w-20 shrink-0 ${tone}`}>{who}</span>
          <span className="text-ink/75 truncate">{what}</span>
        </div>
      ))}
    </div>
  );
}

type Tok = [string, string?];
/** Tiny syntax-coloured code / terminal window. */
function Snippet({ file, lines }: { file: string; lines: Tok[][] }) {
  return (
    <div className="relative rounded-xl border border-white/10 bg-[#05070d]/80 overflow-hidden mb-5">
      <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/[0.06]">
        <span className="w-2 h-2 rounded-full bg-white/15" /><span className="w-2 h-2 rounded-full bg-white/15" /><span className="w-2 h-2 rounded-full bg-lime/70" />
        <span className="ml-2 font-mono text-[10px] text-ink/45">{file}</span>
      </div>
      <pre className="px-4 py-3 font-mono text-[11.5px] leading-[1.7] text-ink/80 overflow-x-auto">
        {lines.map((l, i) => (
          <div key={i}>{l.map(([t, c], j) => <span key={j} className={c}>{t}</span>)}{i === lines.length - 1 && <span className="caret" />}</div>
        ))}
      </pre>
    </div>
  );
}

const K = 'text-lime', S = 'text-cobalt-soft', C = 'text-ink/35';


/** Visual metadata per category; anything unknown falls back to a plain card. */
const META: Record<string, Meta> = {
  'AI & Machine Learning': {
    icon: BrainCircuit, featured: true,
    tagline: 'Where most of my time goes — retrieval, agents, fine-tuned models and the evals around them.',
    span: 'md:col-span-2 lg:col-span-7 lg:row-span-2',
    visual: <div className="flex flex-col gap-4"><RagPipeline /><AgentTrace /></div>,
  },
  'Languages & Backend': {
    icon: ServerCog, tagline: 'Typed, tested APIs that serve models in production.', span: 'lg:col-span-5',
    visual: <Snippet file="api/main.py" lines={[
      [['@app', K], ['.post('], ['"/ask"', S], [')']],
      [['async def ', K], ['ask(q: Query):']],
      [['    return await ', K], ['agent.run(q)']],
    ]} />,
  },
  'Data & Databases': {
    icon: DatabaseZap, tagline: 'Relational + vector storage for semantic search.', span: 'lg:col-span-5',
    visual: <Snippet file="retrieve.sql" lines={[
      [['SELECT ', K], ['chunk, source ']],
      [['FROM ', K], ['documents']],
      [['ORDER BY ', K], ['embedding '], ['<=>', S], [' $1 '], ['LIMIT ', K], ['5;']],
    ]} />,
  },
  'Frontend & UI': {
    icon: PanelsTopLeft, tagline: 'Interfaces that make AI feel obvious to use.', span: 'lg:col-span-6',
    visual: <Snippet file="AgentGraph.tsx" lines={[
      [['<', C], ['ReactFlow', K], [' nodes', S], ['={agents}']],
      [['  edges', S], ['={handoffs}'], [' fitView', S], [' />', C]],
      [['// live multi-agent trace in the browser', C]],
    ]} />,
  },
  'Tools & Deployment': {
    icon: Container, tagline: 'Shipping, versioning and running it all.', span: 'lg:col-span-6',
    visual: <Snippet file="zsh" lines={[
      [['$ ', K], ['docker compose up -d']],
      [['✔ ', K], ['api  '], ['✔ ', K], ['worker  '], ['✔ ', K], ['pgvector']],
      [['$ ', K], ['git push origin main']],
    ]} />,
  },
};

function StackCard({ category, skills, index }: { category: string; skills: string[]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const meta = META[category] ?? { icon: ServerCog, tagline: '', span: 'lg:col-span-6' };
  const Icon = meta.icon;
  const featured = !!meta.featured;

  // cursor-following spotlight (CSS vars only — no re-render)
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 40, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: index * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
      style={{ transformPerspective: 1200 }}
      className={`stack-card group relative overflow-hidden rounded-[26px] p-7 md:p-8 flex flex-col ${meta.span} ${featured ? 'stack-card--featured' : 'min-h-[240px]'}`}
    >
      {/* giant watermark icon */}
      <Icon aria-hidden strokeWidth={0.6}
        className={`pointer-events-none absolute -right-8 -bottom-10 transition-transform duration-[1.2s] group-hover:rotate-[8deg] group-hover:scale-110 ${featured ? 'w-[340px] h-[340px] text-lime/[0.07]' : 'w-52 h-52 text-cobalt-soft/[0.06]'}`} />

      <div className="relative flex items-start justify-between gap-4 mb-6">
        <span className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors duration-500 ${featured ? 'bg-lime text-midnight shadow-[0_15px_40px_-10px_rgba(198,255,26,0.7)]' : 'bg-cobalt/15 border border-cobalt/40 text-cobalt-soft group-hover:bg-lime group-hover:text-midnight group-hover:border-lime'}`}>
          <Icon size={22} />
        </span>
        <span className="font-mono text-[11px] tracking-[0.2em] text-mute">
          <span className="text-lime">{String(index + 1).padStart(2, '0')}</span> / {String(skills.length).padStart(2, '0')} skills
        </span>
      </div>

      <h4 className={`relative font-display font-bold text-ink leading-[1.05] tracking-tight mb-3 ${featured ? 'text-3xl md:text-5xl' : 'text-2xl md:text-[1.7rem]'}`}>
        {category.split(' & ').map((part, i, arr) => (
          <span key={part}>{part}{i < arr.length - 1 && <span className="text-lime"> &amp; </span>}</span>
        ))}
      </h4>
      {meta.tagline && <p className={`relative text-ink/65 text-sm leading-relaxed max-w-md ${featured ? 'mb-7' : 'mb-5'}`}>{meta.tagline}</p>}
      {meta.visual && <div className={`relative ${featured ? 'mb-7' : ''}`}>{meta.visual}</div>}

      <div className="relative mt-auto flex flex-wrap gap-2">
        {skills.map((s) => (
          <span key={s}
            className={`stack-chip inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] transition-all duration-300 hover:-translate-y-0.5 ${featured ? 'border-white/15 bg-midnight/40 text-ink' : 'border-white/10 bg-white/[0.03] text-ink/85'}`}>
            <TechIcon name={s} size={14} className="shrink-0 transition-[fill,color]" />{s}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

/** Bento grid of the core stack — replaces the old plain list. */
export function StackBento() {
  // order follows META so the bento tiles interlock (big AI tile + two stacked on its right)
  const order = Object.keys(META);
  const entries = Object.entries(profile.skills).sort(
    ([a], [b]) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99),
  );
  const total = entries.reduce((n, [, s]) => n + s.length, 0);
  return (
    <div className="mt-24 md:mt-32">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="eyebrow mb-4"><span className="text-lime">( Toolkit )</span> &nbsp;Core stack</p>
          <h3 className="display-xl text-5xl md:text-6xl xl:text-[5.2rem] text-ink">
            The <span className="text-outline">stack</span> I ship with<span className="text-lime">.</span>
          </h3>
        </div>
        <div className="glass rounded-2xl px-5 py-4 flex items-center gap-6 shrink-0">
          <div><p className="display-xl text-4xl text-lime leading-none">{total}</p><p className="eyebrow mt-1">Technologies</p></div>
          <span className="w-px h-10 bg-white/10" />
          <div><p className="display-xl text-4xl text-ink leading-none">{String(entries.length).padStart(2, '0')}</p><p className="eyebrow mt-1">Disciplines</p></div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 md:gap-5">
        {entries.map(([category, skills], i) => (
          <StackCard key={category} category={category} skills={skills} index={i} />
        ))}
      </div>
    </div>
  );
}
