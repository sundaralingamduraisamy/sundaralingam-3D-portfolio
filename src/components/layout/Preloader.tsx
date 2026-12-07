import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { experiences } from '../../data/experience';
import { certificatesData } from '../../data/certificates';

const certCount = certificatesData.reduce((n, c) => n + (c.gallery?.length ?? 1), 0) + experiences.filter((e) => e.certificate).length;

/** Boot log — each line appears once progress passes its threshold. */
const BOOT: [number, string, string][] = [
  [4, 'init', 'python runtime · fastapi gateway'],
  [18, 'embed', 'loading hugging face encoders'],
  [32, 'index', 'pgvector · building ann index'],
  [48, 'graph', 'compiling langgraph agent nodes'],
  [62, 'proof', `verifying ${experiences.length} internships · ${certCount} certificates`],
  [76, 'render', 'mounting three.js scene'],
  [90, 'guard', 'llm guardrails armed'],
  [99, 'ready', 'all systems nominal'],
];

/** 2D-canvas neural net that wires itself up as progress grows (no extra WebGL context). */
function NeuralCanvas({ progress }: { progress: React.MutableRefObject<number> }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0, h = 0;
    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // nodes on jittered concentric rings around the core
    const N = window.innerWidth < 768 ? 42 : 72;
    const nodes = Array.from({ length: N }, (_, i) => {
      const ring = 1 + (i % 4);
      const a = (i / N) * Math.PI * 2 * 3.7 + ring;
      return { a, r: 0.16 + ring * 0.11 + Math.random() * 0.05, s: 0.6 + Math.random() * 1.4, order: Math.random() };
    }).sort((p, q) => p.order - q.order);
    const edges: [number, number][] = [];
    nodes.forEach((n, i) => {
      // connect each node to its two nearest earlier nodes → graph grows outward
      const near = nodes.slice(0, i).map((m, j) => [j, Math.hypot(Math.cos(n.a) * n.r - Math.cos(m.a) * m.r, Math.sin(n.a) * n.r - Math.sin(m.a) * m.r)] as const)
        .sort((x, y) => x[1] - y[1]).slice(0, 2);
      near.forEach(([j]) => edges.push([j, i]));
    });

    let raf = 0;
    const draw = (t: number) => {
      const p = progress.current / 100;
      const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.62;
      const spin = t * 0.00006;
      const pos = nodes.map((n) => [cx + Math.cos(n.a + spin) * n.r * R * 1.25, cy + Math.sin(n.a + spin) * n.r * R * 0.8] as const);
      const live = Math.floor(p * N);
      ctx.clearRect(0, 0, w, h);

      // edges
      edges.forEach(([a, b], k) => {
        if (b >= live) return;
        const [x1, y1] = pos[a], [x2, y2] = pos[b];
        ctx.strokeStyle = 'rgba(91,125,255,0.22)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        // data pulse
        const f = ((t * 0.0006 + k * 0.137) % 1);
        ctx.fillStyle = 'rgba(198,255,26,0.85)';
        ctx.beginPath(); ctx.arc(x1 + (x2 - x1) * f, y1 + (y2 - y1) * f, 1.3, 0, Math.PI * 2); ctx.fill();
      });
      // spokes from the core to the newest nodes
      for (let i = Math.max(0, live - 6); i < live; i++) {
        const [x, y] = pos[i];
        const g = ctx.createLinearGradient(cx, cy, x, y);
        g.addColorStop(0, 'rgba(198,255,26,0.35)'); g.addColorStop(1, 'rgba(198,255,26,0)');
        ctx.strokeStyle = g; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.stroke();
      }
      // nodes
      nodes.forEach((n, i) => {
        if (i >= live) return;
        const [x, y] = pos[i];
        const fresh = i > live - 4;
        ctx.fillStyle = fresh ? '#c6ff1a' : 'rgba(142,166,255,0.9)';
        ctx.shadowColor = fresh ? '#c6ff1a' : '#2f5bff';
        ctx.shadowBlur = fresh ? 14 : 6;
        ctx.beginPath(); ctx.arc(x, y, n.s + (fresh ? 1.2 : 0), 0, Math.PI * 2); ctx.fill();
      });
      ctx.shadowBlur = 0;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, [progress]);

  return <canvas ref={ref} className="absolute inset-0 w-full h-full" aria-hidden />;
}

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'exit' | 'gone'>('loading');
  const progressRef = useRef(0);

  useEffect(() => {
    let p = 0;
    let fontsReady = false;
    if (document.fonts) document.fonts.ready.then(() => { fontsReady = true; });
    else fontsReady = true;
    const failsafe = setTimeout(() => { fontsReady = true; }, 3000); // never hang on slow font CDNs
    const id = setInterval(() => {
      // ease toward 100, but hold at 92 until fonts are in so the page doesn't reflow after reveal
      const cap = fontsReady ? 100 : 92;
      p = Math.min(cap, p + Math.max(1, Math.round((cap - p) * 0.08)));
      progressRef.current = p;
      setProgress(p);
      if (p >= 100) {
        clearInterval(id);
        setTimeout(() => setPhase('exit'), 450);
        setTimeout(() => setPhase('gone'), 1700);
      }
    }, 45);
    return () => { clearInterval(id); clearTimeout(failsafe); };
  }, []);

  const R = 74, C = 2 * Math.PI * R;
  const exiting = phase === 'exit';

  return (
    <AnimatePresence>
      {phase !== 'gone' && (
        <motion.div key="preloader" className="fixed inset-0 z-[200] overflow-hidden pointer-events-auto" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          {/* split doors that open on exit */}
          {(['top', 'bottom'] as const).map((side) => (
            <motion.div key={side}
              className={`absolute inset-x-0 ${side === 'top' ? 'top-0' : 'bottom-0'} h-1/2 bg-midnight`}
              animate={exiting ? { y: side === 'top' ? '-100%' : '100%' } : { y: 0 }}
              transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
            />
          ))}
          {/* lime seam flash */}
          <motion.div className="absolute left-0 right-0 top-1/2 h-[2px] -mt-px bg-lime shadow-[0_0_30px_#c6ff1a] origin-center"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={exiting ? { scaleX: [0, 1, 1], opacity: [0, 1, 0] } : { scaleX: 0, opacity: 0 }}
            transition={{ duration: 0.9, times: [0, 0.35, 1] }} />

          {/* content layer */}
          <motion.div className="absolute inset-0"
            animate={exiting ? { opacity: 0, scale: 1.08, filter: 'blur(6px)' } : { opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.5, ease: 'easeIn' }}
          >
            {/* atmosphere */}
            <div className="absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_50%,rgba(47,91,255,0.35),transparent_70%)]" />
            <div className="loader-aurora absolute -left-1/4 top-[-20%] w-[70vw] h-[70vw] rounded-full bg-cobalt/30 blur-[120px]" />
            <div className="loader-aurora absolute -right-1/4 bottom-[-30%] w-[60vw] h-[60vw] rounded-full bg-lime/10 blur-[120px]" style={{ animationDelay: '-4s' }} />
            <div className="absolute inset-0 dot-grid opacity-[0.18]" />
            <div className="loader-scan absolute inset-x-0 h-40 bg-gradient-to-b from-transparent via-cobalt/10 to-transparent" />

            {/* giant outlined name drifting behind everything */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden pointer-events-none select-none">
              <div className="loader-name inline-block whitespace-nowrap display-xl text-[22vw] md:text-[17vw] leading-none text-outline opacity-[0.07]">
                SUNDARALINGAM · SUNDARALINGAM ·
              </div>
            </div>

            <NeuralCanvas progress={progressRef} />

            {/* core + progress ring */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
              <div className="absolute w-64 h-64 rounded-full bg-cobalt/25 blur-3xl" />
              <svg width="190" height="190" viewBox="0 0 190 190" className="relative -rotate-90">
                <circle cx="95" cy="95" r={R} fill="none" stroke="rgba(233,237,247,0.08)" strokeWidth="2" />
                <circle cx="95" cy="95" r={R + 12} fill="none" stroke="rgba(142,166,255,0.25)" strokeWidth="1" strokeDasharray="2 6" className="loader-dash" />
                <circle cx="95" cy="95" r={R} fill="none" stroke="#c6ff1a" strokeWidth="3" strokeLinecap="round"
                  strokeDasharray={C} strokeDashoffset={C * (1 - progress / 100)}
                  style={{ filter: 'drop-shadow(0 0 8px #c6ff1a)', transition: 'stroke-dashoffset 0.12s linear' }} />
              </svg>
              <div className="absolute w-24 h-24 rounded-full border border-cobalt-soft/40 bg-[radial-gradient(circle_at_35%_30%,#3a63ff,#0b2ad8_55%,#05060a)] shadow-[0_0_60px_rgba(47,91,255,0.8)] flex items-center justify-center">
                <span className="loader-core w-7 h-7 rounded-full bg-lime shadow-[0_0_30px_#c6ff1a]" />
              </div>
            </div>

            {/* top bar */}
            <div className="absolute top-0 inset-x-0 flex justify-between items-center px-6 md:px-12 py-8">
              <span className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-lime text-midnight font-display font-bold text-sm flex items-center justify-center">SD</span>
                <span className="eyebrow !text-ink/80 hidden sm:inline">Sundaralingam Duraisamy</span>
              </span>
              <span className="eyebrow flex items-center gap-2"><span className="live-dot" /> Booting AI system</span>
            </div>

            {/* boot log */}
            <div className="absolute left-6 md:left-12 bottom-28 md:bottom-32 font-mono text-[10.5px] md:text-xs leading-[1.9] w-[min(92vw,440px)]">
              {BOOT.filter(([at]) => progress >= at).slice(-6).map(([, tag, msg]) => (
                <motion.div key={tag} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex gap-3">
                  <span className="text-lime w-12 shrink-0">[{tag}]</span>
                  <span className="text-ink/70 truncate">{msg}</span>
                  <span className="ml-auto text-cobalt-soft">ok</span>
                </motion.div>
              ))}
            </div>

            {/* headline + counter */}
            <div className="absolute inset-x-0 bottom-0 px-6 md:px-12 pb-8">
              <div className="flex items-end justify-between gap-6">
                <div className="hidden md:block">
                  <p className="eyebrow mb-2 !text-cobalt-soft">AI Engineer · Software Developer</p>
                  <p className="font-display font-bold text-3xl text-ink leading-tight">
                    Loading intelligent <span className="text-lime">systems</span>
                  </p>
                </div>
                <span className="display-xl text-[26vw] md:text-[11vw] leading-[0.8] tabular-nums text-ink ml-auto">
                  {String(progress).padStart(2, '0')}<span className="text-lime text-[0.4em] align-top">%</span>
                </span>
              </div>
              <div className="h-[3px] bg-white/10 mt-5 relative overflow-hidden rounded-full">
                <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-cobalt via-cobalt-soft to-lime shadow-[0_0_14px_#c6ff1a]" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
