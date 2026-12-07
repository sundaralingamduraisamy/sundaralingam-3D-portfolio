import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll } from '@react-three/drei';
import * as THREE from 'three';

/**
 * A rolling terrain of points — cobalt in the valleys, acid-lime on the crests.
 * Scrolling flies the camera forward across it, so the page always feels
 * like it is moving through a living data landscape.
 */
const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uTravel;
  uniform vec2 uPointer;
  uniform float uPixelRatio;
  varying float vHeight;
  varying float vFade;
  varying float vScreenY;

  float wave(vec2 p) {
    float h = 0.0;
    h += sin(p.x * 0.35 + uTime * 0.6) * 0.55;
    h += sin(p.y * 0.28 - uTime * 0.45 + p.x * 0.12) * 0.65;
    h += sin((p.x + p.y) * 0.6 + uTime * 0.9) * 0.18;
    h += sin(length(p - vec2(uPointer.x * 12.0, -8.0)) * 0.9 - uTime * 2.0) * 0.12; // cursor ripple
    return h;
  }

  void main() {
    vec3 pos = position;
    vec2 sp = vec2(pos.x, pos.z - uTravel);
    float h = wave(sp);
    pos.y += h;
    vHeight = h;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    vScreenY = gl_Position.y / gl_Position.w;
    float dist = -mv.z;
    vFade = smoothstep(42.0, 8.0, dist) * smoothstep(1.5, 5.0, dist);
    gl_PointSize = (1.6 + smoothstep(0.7, 1.2, h) * 2.4) * uPixelRatio * (14.0 / dist);
  }
`;

const fragment = /* glsl */ `
  varying float vHeight;
  varying float vFade;
  varying float vScreenY;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.0, d);
    vec3 cobalt = vec3(0.184, 0.357, 1.0);
    vec3 deep = vec3(0.05, 0.09, 0.35);
    vec3 lime = vec3(0.776, 1.0, 0.102);
    vec3 col = mix(deep, cobalt, smoothstep(-1.0, 0.6, vHeight));
    col = mix(col, lime, smoothstep(1.0, 1.35, vHeight) * 0.8);
    float band = smoothstep(-0.25, -0.75, vScreenY);
    gl_FragColor = vec4(col, soft * vFade * band * 0.55);
  }
`;

export function DataTerrain({ dense = true }: { dense?: boolean }) {
  const points = useRef<THREE.Points>(null);
  const scroll = useScroll();

  const geometry = useMemo(() => {
    const cols = dense ? 130 : 80;
    const rows = dense ? 90 : 60;
    const gap = dense ? 0.46 : 0.65;
    const arr = new Float32Array(cols * rows * 3);
    let i = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        arr[i++] = (c - cols / 2) * gap;
        arr[i++] = 0;
        arr[i++] = -r * gap + 4;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    return g;
  }, [dense]);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uTravel: { value: 0 },
    uPointer: { value: new THREE.Vector2() },
    uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
  }), []);

  useFrame((state, dt) => {
    uniforms.uTime.value += dt;
    uniforms.uTravel.value = THREE.MathUtils.damp(uniforms.uTravel.value, scroll.offset * 60, 3, dt);
    uniforms.uPointer.value.lerp(state.pointer, 0.05);
  });

  return (
    <points ref={points} geometry={geometry} position={[0, -2.6, 0]} frustumCulled={false}>
      <shaderMaterial vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms}
        transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}
