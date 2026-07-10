interface TechPillProps {
  tech: string;
}

export function TechPill({ tech }: TechPillProps) {
  return (
    <span className="px-3 py-1 text-xs font-mono rounded-full border border-neonCyan/30 bg-neonCyan/5 text-neonCyan shadow-[0_0_10px_rgba(6,182,212,0.1)]">
      {tech}
    </span>
  );
}
