import { useRef, useCallback, type ReactNode, type CSSProperties } from 'react';

interface Tilt3DProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Maximum tilt in degrees */
  max?: number;
  /** Show a moving light glare on hover */
  glare?: boolean;
  /** Scale on hover */
  scale?: number;
  onClick?: () => void;
}

/**
 * Wraps content in a perspective container that tilts toward the cursor.
 * Children can use the `.depth-*` utility classes (translateZ) to pop out in 3D.
 * Uses direct style writes (no React state) so it stays at 60fps.
 */
export function Tilt3D({ children, className = '', style, max = 10, glare = true, scale = 1.02, onClick }: Tilt3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const handleMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.transform = `perspective(1200px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) scale3d(${scale},${scale},${scale})`;
      if (glareRef.current) {
        glareRef.current.style.opacity = '1';
        glareRef.current.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.14), transparent 55%)`;
      }
    });
  }, [max, scale]);

  const handleLeave = useCallback(() => {
    cancelAnimationFrame(frame.current);
    if (ref.current) ref.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
    if (glareRef.current) glareRef.current.style.opacity = '0';
  }, []);

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={onClick}
      className={`tilt-3d relative ${className}`}
      style={{ transformStyle: 'preserve-3d', transition: 'transform 0.25s ease-out', willChange: 'transform', ...style }}
    >
      {children}
      {glare && (
        <div
          ref={glareRef}
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-30 transition-opacity duration-300"
          style={{ opacity: 0 }}
        />
      )}
    </div>
  );
}
