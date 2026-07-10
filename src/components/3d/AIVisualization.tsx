import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// ═══════════════════════════════════════════════════════════════════════════════
// 1. HERO — Robot Head (Wireframe humanoid skull)
//    Message: "I am an AI Engineer."
// ═══════════════════════════════════════════════════════════════════════════════
function RobotHead({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const eyeLeftRef = useRef<THREE.Mesh>(null);
  const eyeRightRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.25;
      groupRef.current.rotation.x = Math.sin(t * 0.2) * 0.08;
    }
    if (eyeLeftRef.current) {
      const pulse = 0.6 + Math.sin(t * 2) * 0.4;
      (eyeLeftRef.current.material as THREE.MeshBasicMaterial).opacity = pulse;
    }
    if (eyeRightRef.current) {
      const pulse = 0.6 + Math.sin(t * 2 + 0.3) * 0.4;
      (eyeRightRef.current.material as THREE.MeshBasicMaterial).opacity = pulse;
    }
  });

  return (
    <group position={position} ref={groupRef}>
      <mesh position={[0, 0.6, 0]}>
        <sphereGeometry args={[2.2, 16, 12]} />
        <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.3} wireframe transparent opacity={0.5} />
      </mesh>
      <mesh position={[0, -1.2, 0.3]}>
        <sphereGeometry args={[1.5, 12, 8]} />
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.2} wireframe transparent opacity={0.35} />
      </mesh>
      <mesh ref={eyeLeftRef} position={[-0.7, 0.5, 1.8]}>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.8} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh ref={eyeRightRef} position={[0.7, 0.5, 1.8]}>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.8} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh position={[-0.7, 0.5, 1.6]}>
        <ringGeometry args={[0.4, 0.55, 16]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.4} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh position={[0.7, 0.5, 1.6]}>
        <ringGeometry args={[0.4, 0.55, 16]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.4} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh position={[0, 1.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.8, 0.02, 4, 32]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.3} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh position={[0, 0.6, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[2.2, 0.02, 4, 32]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.2} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// 2. ABOUT — Neural Brain
//    Message: "I think, I learn, I adapt."
// ═══════════════════════════════════════════════════════════════════════════════
function NeuralBrain({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.1;
      groupRef.current.rotation.x = Math.sin(t * 0.15) * 0.15;
    }
    if (coreRef.current) {
      const scale = 1 + Math.sin(t * 0.6) * 0.08;
      coreRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group position={position} ref={groupRef}>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[3, 2]} />
        <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.4} wireframe transparent opacity={0.35} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.8} wireframe transparent opacity={0.7} />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[3.5, 0.03, 8, 64]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.25} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh rotation={[0, Math.PI / 4, Math.PI / 6]}>
        <torusGeometry args={[4, 0.03, 8, 64]} />
        <meshBasicMaterial color="#d946ef" transparent opacity={0.15} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh rotation={[Math.PI / 2, Math.PI / 3, 0]}>
        <torusGeometry args={[3.8, 0.02, 8, 64]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.2} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// 3. EXPERIENCE — Agent Orchestration System
//    Message: "I build multi-agent AI systems."
// ═══════════════════════════════════════════════════════════════════════════════
function AgentSystem({ position }: { position: [number, number, number] }) {
  const coreRef = useRef<THREE.Mesh>(null);
  const agentRefs = useRef<(THREE.Group | null)[]>([]);

  const agents = useMemo(() => {
    const count = 6;
    return new Array(count).fill(0).map((_, i) => ({
      orbitRadius: 4 + Math.random() * 2,
      speed: 0.2 + Math.random() * 0.15,
      tilt: (Math.random() - 0.5) * 1.5,
      phase: (i / count) * Math.PI * 2,
      size: 0.3 + Math.random() * 0.3,
      color: ['#06b6d4', '#3b82f6', '#8b5cf6', '#d946ef', '#06b6d4', '#3b82f6'][i],
    }));
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (coreRef.current) {
      coreRef.current.rotation.x = t * 0.15;
      coreRef.current.rotation.y = t * 0.2;
      const breathe = 1 + Math.sin(t * 0.8) * 0.05;
      coreRef.current.scale.setScalar(breathe);
    }
    agents.forEach((agent, i) => {
      const g = agentRefs.current[i];
      if (!g) return;
      const angle = agent.phase + t * agent.speed;
      g.position.x = Math.cos(angle) * agent.orbitRadius;
      g.position.y = Math.sin(angle * 0.7) * agent.tilt * 2;
      g.position.z = Math.sin(angle) * agent.orbitRadius;
      g.rotation.x = t * 0.4;
      g.rotation.y = t * 0.3;
    });
  });

  return (
    <group position={position}>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.8} wireframe transparent opacity={0.85} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[2, 0]} />
        <meshBasicMaterial color="#3b82f6" wireframe transparent opacity={0.08} blending={THREE.AdditiveBlending} />
      </mesh>
      {agents.map((agent, i) => (
        <group key={i} ref={(el) => { agentRefs.current[i] = el; }}>
          <mesh>
            <icosahedronGeometry args={[agent.size, 1]} />
            <meshStandardMaterial color={agent.color} emissive={agent.color} emissiveIntensity={0.6} wireframe transparent opacity={0.8} />
          </mesh>
          <mesh>
            <ringGeometry args={[agent.size + 0.2, agent.size + 0.28, 24]} />
            <meshBasicMaterial color={agent.color} transparent opacity={0.2} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
          </mesh>
        </group>
      ))}
      {agents.map((agent, i) => (
        <mesh key={`orbit-${i}`} rotation={[Math.PI / 2 + agent.tilt * 0.3, 0, agent.phase * 0.5]}>
          <torusGeometry args={[agent.orbitRadius, 0.01, 4, 64]} />
          <meshBasicMaterial color={agent.color} transparent opacity={0.1} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}
    </group>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// 4. PROJECTS — RAG Pipeline
//    Message: "I build RAG systems and AI pipelines."
// ═══════════════════════════════════════════════════════════════════════════════
function RAGPipeline({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const chunksRef = useRef<THREE.InstancedMesh>(null);
  const chunkCount = 60;

  const chunks = useMemo(() => {
    return new Array(chunkCount).fill(0).map(() => ({
      startY: 8 + Math.random() * 6,
      speed: 1 + Math.random() * 2,
      x: (Math.random() - 0.5) * 4,
      z: (Math.random() - 0.5) * 4,
      phase: Math.random() * Math.PI * 2,
    }));
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.05;
    }
    if (chunksRef.current) {
      chunks.forEach((chunk, i) => {
        const yPos = ((chunk.startY - t * chunk.speed) % 14) - 6;
        const swirl = Math.sin(t + chunk.phase) * 0.5;
        dummy.position.set(chunk.x + swirl, yPos, chunk.z + swirl);
        dummy.rotation.set(t * 0.5, t * 0.3, 0);
        const fadeScale = yPos < -2 ? Math.max(0.1, 1 + (yPos + 2) * 0.3) : 1;
        dummy.scale.setScalar(fadeScale);
        dummy.updateMatrix();
        chunksRef.current!.setMatrixAt(i, dummy.matrix);
      });
      chunksRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group position={position} ref={groupRef}>
      <mesh position={[0, -3, 0]}>
        <cylinderGeometry args={[2.5, 2.5, 5, 32, 1, true]} />
        <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.3} wireframe transparent opacity={0.3} />
      </mesh>
      <mesh position={[0, -1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.5, 0.04, 4, 32]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.5} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh position={[0, -3.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.5, 0.04, 4, 32]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.4} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh position={[0, -5.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.5, 0.04, 4, 32]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.3} blending={THREE.AdditiveBlending} />
      </mesh>
      <instancedMesh ref={chunksRef} args={[undefined, undefined, chunkCount]}>
        <boxGeometry args={[0.25, 0.08, 0.2]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.7} blending={THREE.AdditiveBlending} />
      </instancedMesh>
      <mesh position={[0, 2, 0]}>
        <coneGeometry args={[0.5, 1.2, 4]} />
        <meshBasicMaterial color="#06b6d4" wireframe transparent opacity={0.3} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// 5. CERTIFICATES — Achievement Constellation
//    Message: "My credentials and mastery."
// ═══════════════════════════════════════════════════════════════════════════════
function AchievementConstellation({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  const stars = useMemo(() => {
    return new Array(20).fill(0).map(() => ({
      pos: [
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
      ] as [number, number, number],
      size: 0.1 + Math.random() * 0.25,
      color: ['#06b6d4', '#3b82f6', '#8b5cf6', '#d946ef', '#ffffff'][Math.floor(Math.random() * 5)],
    }));
  }, []);

  const lines = useMemo(() => {
    const result: { from: Float32Array }[] = [];
    stars.forEach((star, i) => {
      const next = stars[(i + 1) % stars.length];
      const positions = new Float32Array([...star.pos, ...next.pos]);
      result.push({ from: positions });
      if (i % 3 === 0) {
        const skip = stars[(i + 3) % stars.length];
        const positions2 = new Float32Array([...star.pos, ...skip.pos]);
        result.push({ from: positions2 });
      }
    });
    return result;
  }, [stars]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.04;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  return (
    <group position={position} ref={groupRef}>
      {stars.map((star, i) => (
        <mesh key={i} position={star.pos}>
          <octahedronGeometry args={[star.size, 0]} />
          <meshBasicMaterial color={star.color} transparent opacity={0.8} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}
      {lines.map((line, i) => (
        <lineSegments key={`line-${i}`}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" count={2} array={line.from} itemSize={3} args={[line.from, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color="#06b6d4" transparent opacity={0.12} blending={THREE.AdditiveBlending} />
        </lineSegments>
      ))}
    </group>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// 6. CONTACT — Communication Signal (expanding radar rings)
//    Message: "Let's connect."
// ═══════════════════════════════════════════════════════════════════════════════
function CommunicationSignal({ position }: { position: [number, number, number] }) {
  const ringCount = 5;
  const ringRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    ringRefs.current.forEach((ring, i) => {
      if (!ring) return;
      const phase = (t * 0.5 + i * 0.6) % 3;
      const scale = 1 + phase * 3;
      const opacity = Math.max(0, 0.4 - phase * 0.15);
      ring.scale.setScalar(scale);
      (ring.material as THREE.MeshBasicMaterial).opacity = opacity;
    });
  });

  return (
    <group position={position}>
      <mesh>
        <octahedronGeometry args={[0.5, 0]} />
        <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={1} wireframe transparent opacity={0.9} />
      </mesh>
      {new Array(ringCount).fill(0).map((_, i) => (
        <mesh key={i} ref={(el) => { ringRefs.current[i] = el; }} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1, 0.02, 4, 64]} />
          <meshBasicMaterial color="#06b6d4" transparent opacity={0.3} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}
    </group>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// AMBIENT — Subtle particle field spanning the entire scroll depth
// ═══════════════════════════════════════════════════════════════════════════════
function AmbientParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 400;

  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = -Math.random() * 70;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40 - 10;
    }
    return pos;
  }, [particleCount]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#06b6d4"
        size={0.04}
        sizeAttenuation
        depthWrite={false}
        opacity={0.25}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN EXPORT — Camera descends Y: 0 → -60
// Each vignette is placed at the Y position matching its portfolio section.
// ═══════════════════════════════════════════════════════════════════════════════
export function AIVisualization({ reducedMotion = false }: { reducedMotion?: boolean }) {
  if (reducedMotion) return null;

  return (
    <group>
      {/* Hero — Robot Head */}
      <RobotHead position={[3, 0, -5]} />

      {/* About — Neural Brain */}
      <NeuralBrain position={[-4, -8, -8]} />

      {/* Experience — Agent Orchestration */}
      <AgentSystem position={[4, -18, -8]} />

      {/* Projects — RAG Pipeline */}
      <RAGPipeline position={[-3, -28, -8]} />

      {/* Certificates — Achievement Constellation */}
      <AchievementConstellation position={[3, -40, -8]} />

      {/* Contact — Communication Signal */}
      <CommunicationSignal position={[0, -52, -6]} />

      {/* Ambient particles spanning entire scroll depth */}
      <AmbientParticles />
    </group>
  );
}

