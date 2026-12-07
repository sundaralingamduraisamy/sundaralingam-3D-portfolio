import { TechIcon } from './TechIcon';

interface TechPillProps {
  tech: string;
}

export function TechPill({ tech }: TechPillProps) {
  return (
    <span className="inline-flex items-center gap-1.5 pl-2 pr-3 py-1 text-[11px] font-mono rounded-full border border-cobalt/35 bg-cobalt/10 text-cobalt-soft">
      <TechIcon name={tech} size={12} className="shrink-0" />
      {tech}
    </span>
  );
}
