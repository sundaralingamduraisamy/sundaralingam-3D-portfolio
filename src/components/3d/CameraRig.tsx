import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * The camera hovers low over the data terrain. Scroll travel is handled by the
 * terrain itself; the camera only adds a gentle, cursor-driven parallax.
 */
export function CameraRig({ reducedMotion = false }: { reducedMotion?: boolean }) {
  useFrame((state, dt) => {
    const px = reducedMotion ? 0 : state.pointer.x;
    const py = reducedMotion ? 0 : state.pointer.y;
    const cam = state.camera;
    cam.position.x = THREE.MathUtils.damp(cam.position.x, px * 1.2, 2, dt);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, 0.6 + py * 0.4, 2, dt);
    cam.position.z = 8;
    cam.lookAt(px * 0.4, -0.4, -12);
  });
  return null;
}
