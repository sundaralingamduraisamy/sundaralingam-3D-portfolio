import { ArrowUp } from 'lucide-react';
import { profile } from '../../data/profile';

export function Footer() {
  const top = () => window.dispatchEvent(new CustomEvent('scrollToId', { detail: 'top' }));
  return (
    <footer className="relative w-full px-5 md:px-12 pt-10 pb-8 z-20">
      <div className="hairline mb-8" />
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="font-mono text-xs text-mute">© {new Date().getFullYear()} {profile.name} — Designed &amp; engineered in Erode, India.</p>
        <div className="flex items-center gap-6 font-mono text-xs">
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="text-mute hover:text-lime transition-colors">GitHub</a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="text-mute hover:text-lime transition-colors">LinkedIn</a>
          <a href={profile.links.gitlab} target="_blank" rel="noreferrer" className="text-mute hover:text-lime transition-colors">GitLab</a>
          <button onClick={top} aria-label="Back to top" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-ink hover:bg-lime hover:text-midnight hover:border-lime transition-colors cursor-pointer">
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
