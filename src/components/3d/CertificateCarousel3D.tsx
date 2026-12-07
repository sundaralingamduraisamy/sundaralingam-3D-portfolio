import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshReflectorMaterial, RoundedBox, Sparkles, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { ChevronLeft, ChevronRight, Maximize2, Hand } from 'lucide-react';
import { ViewCanvas } from './ViewCanvas';
import { thumbUrl } from './assets';

export interface CarouselItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  image: string;
  open: string | string[];
}

const TWO_PI = Math.PI * 2;
const BOX = 2.25; // max card edge in world units

interface RingProps {
  items: CarouselItem[];
  target: React.MutableRefObject<number>;
  dragged: React.MutableRefObject<boolean>;
  onActive: (i: number) => void;
  onPick: (i: number) => void;
}

function Card({ item, index, count, radius, texture, isActive, onPick, dragged }: {
  item: CarouselItem; index: number; count: number; radius: number; texture: THREE.Texture; isActive: boolean;
  onPick: (i: number) => void; dragged: React.MutableRefObject<boolean>;
}) {
  const ref = useRef<THREE.Group>(null);
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  const glow = useRef<THREE.MeshBasicMaterial>(null);
  const [hovered, setHovered] = useState(false);
  const angle = (index / count) * TWO_PI;

  const [w, h] = useMemo(() => {
    const img = texture.image as { width: number; height: number } | undefined;
    const aspect = img ? img.width / img.height : 1.4;
    return aspect >= 1 ? [BOX, BOX / aspect] : [BOX * aspect, BOX];
  }, [texture]);

  useFrame((_, dt) => {
    if (!ref.current) return;
    const lift = isActive ? 1.12 : hovered ? 1.05 : 0.92;
    const s = THREE.MathUtils.damp(ref.current.scale.x, lift, 6, dt);
    ref.current.scale.setScalar(s);
    ref.current.position.y = THREE.MathUtils.damp(ref.current.position.y, isActive ? 0.15 : 0, 6, dt);
    if (mat.current) {
      const c = THREE.MathUtils.damp(mat.current.color.r, isActive || hovered ? 1 : 0.42, 6, dt);
      mat.current.color.setRGB(c, c, c);
    }
    if (glow.current) {
      glow.current.opacity = THREE.MathUtils.damp(glow.current.opacity, isActive ? 1 : hovered ? 0.6 : 0.18, 6, dt);
      glow.current.color.set(isActive ? '#c6ff1a' : '#2f5bff');
    }
  });

  return (
    <group position={[Math.sin(angle) * radius, 0, Math.cos(angle) * radius]} rotation={[0, angle, 0]}>
      <group
        ref={ref}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = ''; }}
        onClick={(e) => { e.stopPropagation(); if (!dragged.current) onPick(index); }}
      >
        <mesh position={[0, 0, -0.05]}>
          <planeGeometry args={[w + 0.12, h + 0.12]} />
          <meshBasicMaterial ref={glow} color="#2f5bff" transparent opacity={0.18} toneMapped={false} />
        </mesh>
        <RoundedBox args={[w + 0.05, h + 0.05, 0.06]} radius={0.025} smoothness={3} position={[0, 0, -0.02]}>
          <meshStandardMaterial color="#0a0d16" metalness={0.9} roughness={0.25} />
        </RoundedBox>
        <mesh position={[0, 0, 0.012]}>
          <planeGeometry args={[w, h]} />
          <meshBasicMaterial ref={mat} map={texture} toneMapped={false} />
        </mesh>
      </group>
      {/* label for screen readers / debugging */}
      <group name={item.id} />
    </group>
  );
}

function Ring({ items, target, dragged, onActive, onPick }: RingProps) {
  const group = useRef<THREE.Group>(null);
  const urls = useMemo(() => items.map((i) => thumbUrl(i.image)), [items]);
  const textures = useTexture(urls) as THREE.Texture[];
  const [active, setActive] = useState(0);
  const count = items.length;
  const radius = Math.max(4.2, (count * (BOX + 0.35)) / TWO_PI);

  useEffect(() => {
    textures.forEach((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; });
  }, [textures]);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, target.current, 4, dt);
    const step = TWO_PI / count;
    const idx = (((Math.round(-g.rotation.y / step)) % count) + count) % count;
    if (idx !== active) { setActive(idx); onActive(idx); }
    // camera sways a little with the pointer
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, state.pointer.x * 0.8, 2, dt);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, 1.1 + state.pointer.y * 0.4, 2, dt);
    state.camera.lookAt(0, 0.1, radius - 1.5);
  });

  return (
    <group ref={group} position={[0, 0, 0]}>
      {items.map((item, i) => (
        <Card key={item.id} item={item} index={i} count={count} radius={radius} texture={textures[i]}
          isActive={i === active} onPick={onPick} dragged={dragged} />
      ))}
      <mesh position={[0, -1.55, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius - 0.05, radius + 0.05, 128]} />
        <meshBasicMaterial color="#2f5bff" transparent opacity={0.8} toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export function CertificateCarousel3D({ items, onOpen }: { items: CarouselItem[]; onOpen: (src: string | string[]) => void }) {
  const target = useRef(0);
  const dragged = useRef(false);
  const drag = useRef<{ x: number; start: number } | null>(null);
  const paused = useRef(false);
  const [active, setActive] = useState(0);
  const step = TWO_PI / items.length;
  const count = items.length;
  const radius = Math.max(4.2, (count * (BOX + 0.35)) / TWO_PI);

  const goTo = (i: number) => {
    // rotate the shortest way to card i
    const current = -target.current / step;
    let delta = (i - current) % count;
    if (delta > count / 2) delta -= count;
    if (delta < -count / 2) delta += count;
    target.current = -(current + delta) * step;
  };

  // Auto-advance unless the visitor is interacting
  useEffect(() => {
    const id = setInterval(() => {
      if (!paused.current && !drag.current) target.current -= step;
    }, 3800);
    return () => clearInterval(id);
  }, [step]);

  const pick = (i: number) => {
    if (i === active) onOpen(items[i].open);
    else goTo(i);
  };

  const current = items[active];

  return (
    <div className="relative">
      <div
        className="relative h-[440px] md:h-[560px] w-full cursor-grab active:cursor-grabbing select-none rounded-[28px] overflow-hidden border border-white/[0.06]"
        style={{ touchAction: 'pan-y' }}
        onPointerEnter={() => { paused.current = true; }}
        onPointerLeave={() => { paused.current = false; drag.current = null; }}
        onPointerDown={(e) => { drag.current = { x: e.clientX, start: target.current }; dragged.current = false; }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const dx = e.clientX - drag.current.x;
          if (Math.abs(dx) > 6) dragged.current = true;
          target.current = drag.current.start + dx * 0.006;
        }}
        onPointerUp={() => {
          if (drag.current && dragged.current) target.current = Math.round(target.current / step) * step;
          drag.current = null;
          // allow the click handler on the card to read `dragged` first
          setTimeout(() => { dragged.current = false; }, 0);
        }}
      >
        <ViewCanvas className="absolute inset-0" camera={{ position: [0, 1.1, radius + 5], fov: 38 }}>
          <color attach="background" args={['#05060a']} />
          <fog attach="fog" args={['#05060a', radius + 4, radius * 3 + 6]} />
          <ambientLight intensity={0.6} />
          <pointLight position={[0, 4, radius + 2]} intensity={80} color="#8ea6ff" />
          <pointLight position={[-6, -2, 0]} intensity={50} color="#2f5bff" />
          {/* Polished midnight floor that mirrors the certificates */}
          <mesh position={[0, -1.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[60, 60]} />
            <MeshReflectorMaterial blur={[300, 80]} resolution={256} mixBlur={1} mixStrength={18} roughness={0.9}
              depthScale={1.1} minDepthThreshold={0.4} maxDepthThreshold={1.4} color="#07080e" metalness={0.6} mirror={0.6} />
          </mesh>
          <Suspense fallback={null}>
            <Ring items={items} target={target} dragged={dragged} onActive={setActive} onPick={pick} />
          </Suspense>
          <Sparkles count={50} scale={[radius * 2.5, 4, radius * 2.5]} size={2} speed={0.3} color="#c6ff1a" />
        </ViewCanvas>
        <div className="pointer-events-none absolute top-3 right-3 md:right-6 flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-ink/70 bg-midnight/70 border border-white/10 rounded-full px-3 py-1.5 backdrop-blur-md">
          <Hand size={12} className="text-lime" /> Drag to rotate · Click to open
        </div>
      </div>

      {/* Active certificate details */}
      <div className="panel mt-4 flex flex-col md:flex-row items-center justify-between gap-6 rounded-[22px] p-5 md:p-6">
        <button aria-label="Previous certificate" onClick={() => goTo((active - 1 + count) % count)}
          className="hidden md:flex w-12 h-12 shrink-0 rounded-full border border-white/15 items-center justify-center text-ink hover:bg-lime hover:text-midnight hover:border-lime transition-colors cursor-pointer">
          <ChevronLeft size={22} />
        </button>
        <div className="flex-1 text-center md:text-left min-w-0">
          <span className="inline-block text-[10px] font-mono uppercase tracking-widest text-cobalt-soft border border-cobalt/40 bg-cobalt/10 rounded-full px-3 py-1 mb-3">{current.tag}</span>
          <h3 className="font-display text-xl md:text-2xl font-bold text-ink leading-tight">{current.title}</h3>
          <p className="text-gray-400 font-mono text-xs md:text-sm mt-1">{current.subtitle}</p>
          <div className="flex justify-center md:justify-start gap-1.5 mt-3 flex-wrap">
            {items.map((it, i) => (
              <button key={it.id} aria-label={`Show ${it.title}`} onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${i === active ? 'w-6 bg-lime' : 'w-1.5 bg-white/25 hover:bg-white/50'}`} />
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button aria-label="Previous certificate" onClick={() => goTo((active - 1 + count) % count)}
            className="md:hidden w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-gray-300 cursor-pointer"><ChevronLeft size={20} /></button>
          <button onClick={() => onOpen(current.open)}
            className="btn-gradient flex items-center gap-2 px-5 py-3 font-bold rounded-full text-sm cursor-pointer">
            <Maximize2 size={16} /> View Certificate
          </button>
          <button aria-label="Next certificate" onClick={() => goTo((active + 1) % count)}
            className="w-11 h-11 md:w-12 md:h-12 rounded-full border border-white/15 flex items-center justify-center text-ink hover:bg-lime hover:text-midnight hover:border-lime transition-colors cursor-pointer">
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </div>
  );
}
