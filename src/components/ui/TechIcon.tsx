import type { ComponentType } from 'react';
import {
  siAnthropic, siDocker, siFastapi, siFramer, siGit, siGithub, siGitlab, siHuggingface, siJavascript,
  siLangchain, siLanggraph, siLinux, siNextdotjs, siOpencv, siPalantir, siPandas, siPostgresql, siPython,
  siPytorch, siRaspberrypi, siReact, siScikitlearn, siTailwindcss, siTypescript, siVite, siXyflow,
  type SimpleIcon,
} from 'simple-icons';
import {
  Bot, Boxes, BrainCircuit, Database, Eye, Layers, type LucideProps, MessageSquareCode, Network,
  ShieldCheck, Sparkles, Terminal, Webhook, Workflow, Cpu, Cloud, AppWindow, Wrench,
} from 'lucide-react';

type Resolved = { kind: 'brand'; icon: SimpleIcon } | { kind: 'glyph'; icon: ComponentType<LucideProps> };

/** First match wins, so put specific names before generic ones. */
const RULES: [RegExp, Resolved][] = [
  [/langgraph/i, { kind: 'brand', icon: siLanggraph }],
  [/langchain/i, { kind: 'brand', icon: siLangchain }],
  [/hugging/i, { kind: 'brand', icon: siHuggingface }],
  [/pytorch/i, { kind: 'brand', icon: siPytorch }],
  [/opencv/i, { kind: 'brand', icon: siOpencv }],
  [/claude|anthropic/i, { kind: 'brand', icon: siAnthropic }],
  [/typescript/i, { kind: 'brand', icon: siTypescript }],
  [/python/i, { kind: 'brand', icon: siPython }],
  [/fastapi/i, { kind: 'brand', icon: siFastapi }],
  [/next/i, { kind: 'brand', icon: siNextdotjs }],
  [/react flow/i, { kind: 'brand', icon: siXyflow }],
  [/react/i, { kind: 'brand', icon: siReact }],
  [/tailwind/i, { kind: 'brand', icon: siTailwindcss }],
  [/framer/i, { kind: 'brand', icon: siFramer }],
  [/postgres|pgvector/i, { kind: 'brand', icon: siPostgresql }],
  [/palantir/i, { kind: 'brand', icon: siPalantir }],
  [/docker/i, { kind: 'brand', icon: siDocker }],
  [/linux/i, { kind: 'brand', icon: siLinux }],
  [/gitlab/i, { kind: 'brand', icon: siGitlab }],
  [/github/i, { kind: 'brand', icon: siGithub }],
  [/^git/i, { kind: 'brand', icon: siGit }],
  [/pandas/i, { kind: 'brand', icon: siPandas }],
  [/scikit/i, { kind: 'brand', icon: siScikitlearn }],
  [/vite/i, { kind: 'brand', icon: siVite }],
  [/raspberry/i, { kind: 'brand', icon: siRaspberrypi }],
  [/javascript/i, { kind: 'brand', icon: siJavascript }],
  [/cloud/i, { kind: 'glyph', icon: Cloud }],
  [/full.?stack/i, { kind: 'glyph', icon: AppWindow }],
  [/knowledge graph/i, { kind: 'glyph', icon: Network }],
  [/toolkit/i, { kind: 'glyph', icon: Wrench }],
  [/openai|llm|language model|generative/i, { kind: 'glyph', icon: Sparkles }],
  [/rag|retriev/i, { kind: 'glyph', icon: Layers }],
  [/agent/i, { kind: 'glyph', icon: Bot }],
  [/vector|database|data eng/i, { kind: 'glyph', icon: Database }],
  [/vision|clip/i, { kind: 'glyph', icon: Eye }],
  [/prompt/i, { kind: 'glyph', icon: MessageSquareCode }],
  [/rest|api/i, { kind: 'glyph', icon: Webhook }],
  [/architecture|system/i, { kind: 'glyph', icon: Boxes }],
  [/safety|evaluation/i, { kind: 'glyph', icon: ShieldCheck }],
  [/automation|workflow/i, { kind: 'glyph', icon: Workflow }],
  [/network|graph/i, { kind: 'glyph', icon: Network }],
  [/learning|nlp|ai/i, { kind: 'glyph', icon: BrainCircuit }],
  [/iot/i, { kind: 'glyph', icon: Cpu }],
];

/** Dark brand colours vanish on midnight, so lift them to ink. */
function readable(hex: string) {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 90 ? '#e9edf7' : `#${hex}`;
}

/** Small logo for a technology: the brand mark when one exists, a matching glyph otherwise. */
export function TechIcon({ name, size = 14, mono = false, className = '' }: { name: string; size?: number; mono?: boolean; className?: string }) {
  const hit = RULES.find(([re]) => re.test(name))?.[1];
  if (!hit) return <Terminal size={size} className={className} aria-hidden />;
  if (hit.kind === 'glyph') {
    const G = hit.icon;
    return <G size={size} className={className} aria-hidden />;
  }
  return (
    <svg role="img" aria-hidden viewBox="0 0 24 24" width={size} height={size} className={className}
      fill={mono ? 'currentColor' : readable(hit.icon.hex)}>
      <path d={hit.icon.path} />
    </svg>
  );
}
