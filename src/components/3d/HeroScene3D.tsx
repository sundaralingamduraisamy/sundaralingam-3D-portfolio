import { Suspense, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Environment, Lightformer, RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import { ViewCanvas } from './ViewCanvas';

const DISPLAY_FONT = 'fonts/syne-latin-800-normal.woff';
const MONO_FONT = 'fonts/jetbrains-mono-latin-500-normal.woff';
const LIME = '#c6ff1a';
const COBALT = '#2f5bff';

/**
 * The hero is a live diagram of the kind of system I build: an LLM core with
 * my actual stack orbiting it as nodes, and data packets streaming between
 * them — retrieval in, generation out — like a RAG / multi-agent pipeline.
 */
const STACK = [
  'Python', 'LangChain', 'LangGraph', 'FastAPI', 'pgvector', 'PyTorch',
  'Hugging Face', 'Claude API', 'OpenAI', 'OpenCV', 'React', 'Docker',
];

/* ───────────────────────────── Name ───────────────────────────── */

function NameType({ mobile }: { mobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  const Z = -2.2;
  const textRef = useRef<THREE.Mesh & { textRenderInfo?: { blockBounds: number[] } }>(null);

  useFrame((state) => {
    const info = textRef.current?.textRenderInfo;
    if (!info || !group.current) return;
    const cam = state.camera as THREE.PerspectiveCamera;
    const visH = 2 * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * (cam.position.z - Z);
    const visW = visH * (state.size.width / state.size.height);
    // troika block bounds under-report Syne's wide glyphs by ~25-30%, so aim lower
    const target = visW * (mobile ? 0.66 : 0.55);
    const [minX, , maxX] = info.blockBounds;
    const w = maxX - minX;
    if (w > 0) group.current.scale.setScalar(target / w);
  });

  return (
    <group position={[0, mobile ? 1.6 : 1.0, Z]}>
      <group ref={group}>
        <Text ref={textRef} font={DISPLAY_FONT} fontSize={1} letterSpacing={-0.04} anchorX="center" anchorY="middle"
          lineHeight={0.9} textAlign="center">
          {mobile ? 'SUNDARA\nLINGAM' : 'SUNDARALINGAM'}
          <meshBasicMaterial color="#f2f5fc" toneMapped={false} />
        </Text>
        <Text font={DISPLAY_FONT} fontSize={0.16} letterSpacing={0.45}
          position={[0, mobile ? -1.2 : -0.75, 0]} anchorX="center" anchorY="middle">
          AI ENGINEER  ·  SOFTWARE DEVELOPER
          <meshBasicMaterial color={LIME} toneMapped={false} />
        </Text>
      </group>
    </group>
  );
}

/* ─────────────────────────── LLM core ─────────────────────────── */

function LLMCore() {
  const inner = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);
  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (inner.current) { inner.current.rotation.x += dt * 0.4; inner.current.rotation.y += dt * 0.55; }
    if (shell.current) shell.current.scale.setScalar(1 + Math.sin(t * 1.6) * 0.03);
    if (ring.current) ring.current.rotation.z += dt * 0.6;
  });
  return (
    <group>
      {/* neural lattice */}
      <mesh ref={inner}>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshBasicMaterial color="#8ea6ff" wireframe toneMapped={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.22, 32, 32]} />
        <meshBasicMaterial color={LIME} toneMapped={false} />
      </mesh>
      {/* polished glass shell (no transmission pass — cheap) */}
      <mesh ref={shell}>
        <sphereGeometry args={[0.95, 64, 64]} />
        <meshPhysicalMaterial color="#3a63ff" transparent opacity={0.28} roughness={0.08} metalness={0.1}
          clearcoat={1} clearcoatRoughness={0.05} envMapIntensity={1.6} depthWrite={false} />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI / 2.3, 0, 0]}>
        <torusGeometry args={[1.25, 0.012, 8, 120]} />
        <meshBasicMaterial color={LIME} transparent opacity={0.7} toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ──────────────────────────── Nodes ───────────────────────────── */

function StackNode({ label, position }: { label: string; position: THREE.Vector3 }) {
  const root = useRef<THREE.Group>(null);
  const bg = useRef<THREE.MeshStandardMaterial>(null);
  const dot = useRef<THREE.MeshBasicMaterial>(null);
  const [hovered, setHovered] = useState(false);
  const world = useMemo(() => new THREE.Vector3(), []);
  const width = label.length * 0.118 + 0.5;

  useFrame((_, dt) => {
    const g = root.current;
    if (!g) return;
    g.getWorldPosition(world);
    // nodes in front are bright and large, nodes behind recede
    const depth = THREE.MathUtils.smoothstep(world.z, -9, -1.5);
    const s = THREE.MathUtils.damp(g.scale.x, (0.68 + depth * 0.22) * (hovered ? 1.15 : 1), 8, dt);
    g.scale.setScalar(s);
    if (bg.current) {
      bg.current.opacity = 0.35 + depth * 0.6;
      bg.current.emissive.set(hovered ? LIME : COBALT);
      bg.current.emissiveIntensity = hovered ? 0.35 : 0.12 + depth * 0.18;
    }
    if (dot.current) dot.current.color.set(hovered ? '#ffffff' : LIME);
  });

  return (
    <group position={position}>
      <Billboard>
        <group
          ref={root}
          onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
          onPointerOut={() => { setHovered(false); document.body.style.cursor = ''; }}
        >
          <RoundedBox args={[width, 0.38, 0.05]} radius={0.19} smoothness={4}>
            <meshStandardMaterial ref={bg} color="#0b0f1c" metalness={0.6} roughness={0.3} transparent />
          </RoundedBox>
          <mesh position={[-width / 2 + 0.2, 0, 0.03]}>
            <circleGeometry args={[0.05, 20]} />
            <meshBasicMaterial ref={dot} color={LIME} toneMapped={false} />
          </mesh>
          <Text font={MONO_FONT} fontSize={0.155} anchorX="left" anchorY="middle" position={[-width / 2 + 0.32, 0.005, 0.03]}>
            {label}
            <meshBasicMaterial color="#eef2fb" toneMapped={false} />
          </Text>
        </group>
      </Billboard>
    </group>
  );
}

/* ─────────────────────── Edges + data packets ─────────────────── */

function Network({ points }: { points: THREE.Vector3[] }) {
  const packets = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const count = points.length;

  // spokes (core ↔ node) + a ring linking neighbours, like a pipeline
  const edges = useMemo(() => {
    const arr: number[] = [];
    points.forEach((p, i) => {
      arr.push(0, 0, 0, p.x, p.y, p.z);
      const n = points[(i + 1) % count];
      arr.push(p.x, p.y, p.z, n.x, n.y, n.z);
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
    return g;
  }, [points, count]);

  const phases = useMemo(() => points.map((_, i) => ({ phase: (i * 0.618) % 1, speed: 0.35 + (i % 3) * 0.12, inbound: i % 2 === 0 })), [points]);

  useFrame((state) => {
    const m = packets.current;
    if (!m) return;
    const t = state.clock.elapsedTime;
    phases.forEach((p, i) => {
      const k = (t * p.speed + p.phase) % 1;
      const f = p.inbound ? 1 - k : k; // retrieval flows in, generation flows out
      dummy.position.copy(points[i]).multiplyScalar(f);
      dummy.scale.setScalar(0.6 + Math.sin(k * Math.PI) * 0.6);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#5b7dff" transparent opacity={0.28} toneMapped={false} />
      </lineSegments>
      <instancedMesh ref={packets} args={[undefined, undefined, count]}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshBasicMaterial color={LIME} toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

/* ─────────────────────────── System ───────────────────────────── */

function AISystem({ mobile }: { mobile: boolean }) {
  const spin = useRef<THREE.Group>(null);
  const radius = mobile ? 1.75 : 3.3;
  const points = useMemo(
    () => STACK.map((_, i) => {
      const a = (i / STACK.length) * Math.PI * 2;
      // slight vertical wave so the orbit feels organic, not a flat ring
      return new THREE.Vector3(Math.sin(a) * radius, Math.sin(a * 3) * 0.25, Math.cos(a) * radius);
    }),
    [radius],
  );

  useFrame((state, dt) => {
    const g = spin.current;
    if (!g) return;
    g.rotation.y += dt * 0.12;
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.07 + state.pointer.y * 0.04, 2, dt);
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, -state.pointer.x * 0.1, 2, dt);
  });

  return (
    <group position={[0, mobile ? 0.35 : -0.25, -5.2]} scale={mobile ? 0.8 : 1}>
      <LLMCore />
      <group ref={spin}>
        <Network points={points} />
        {STACK.map((label, i) => <StackNode key={label} label={label} position={points[i]} />)}
      </group>
    </group>
  );
}

/** Soft cobalt light pool behind the system. */
function LightBackdrop() {
  const texture = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d')!;
    g.fillStyle = '#05060a';
    g.fillRect(0, 0, 256, 256);
    const grad = g.createRadialGradient(128, 128, 0, 128, 128, 120);
    grad.addColorStop(0, 'rgba(47,91,255,0.3)');
    grad.addColorStop(1, 'rgba(47,91,255,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  return (
    <mesh position={[0, 0, -12]}>
      <planeGeometry args={[40, 40]} />
      <meshBasicMaterial map={texture} toneMapped={false} depthWrite={false} />
    </mesh>
  );
}

function Rig() {
  useFrame((state, dt) => {
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, state.pointer.x * 0.4, 2, dt);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, state.pointer.y * 0.25, 2, dt);
    state.camera.lookAt(0, 0.2, -3);
  });
  return null;
}

export function HeroScene3D({ className }: { className?: string }) {
  const mobile = typeof window !== 'undefined' && window.innerWidth < 768;
  return (
    <ViewCanvas className={className} camera={{ position: [0, 0, 7], fov: 38 }} dpr={[1, 1.5]}>
      <color attach="background" args={['#05060a']} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 4]} intensity={1.5} />
      <Rig />
      <Suspense fallback={null}>
        <LightBackdrop />
        <AISystem mobile={mobile} />
        <NameType mobile={mobile} />
        {/* Studio reflections built from light panels — rendered once, no HDR download */}
        <Environment resolution={128}>
          <Lightformer form="rect" intensity={6} color={COBALT} position={[-5, 2, -2]} scale={[6, 10, 1]} />
          <Lightformer form="rect" intensity={3} color={LIME} position={[5, -1, 1]} scale={[3, 6, 1]} />
          <Lightformer form="ring" intensity={5} color="#ffffff" position={[0, 4, 4]} scale={3} />
        </Environment>
      </Suspense>
    </ViewCanvas>
  );
}
