import { useFrame } from '@react-three/fiber';
import { useScroll } from '@react-three/drei';
import * as THREE from 'three';

export function CameraRig({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const scroll = useScroll();
  const vec = new THREE.Vector3();
  const target = new THREE.Vector3();
  const lookAtVec = new THREE.Vector3();
  const isMobile = window.innerWidth < 768;

  useFrame((state) => {
    if (reducedMotion) {
      // Static, optimal view for reduced motion
      state.camera.position.set(0, 0, 12);
      state.camera.lookAt(0, 0, -5);
      return;
    }

    // The scroll.offset goes from 0 to 1. 
    // We have 6 AI Vignettes at Y=0, -8, -18, -28, -40, -52
    // We want the camera to descend smoothly through these structures.
    const scrollY = -scroll.offset * 60; // Max depth -60

    if (isMobile) {
      // Mobile camera path (zoomed out slightly)
      target.set(0, scrollY, 15);
      lookAtVec.set(0, scrollY, -5);
    } else {
      // Desktop cinematic camera path
      // Add slight X and Z wobble to make it feel like floating through data
      const wobbleX = Math.sin(scroll.offset * Math.PI * 4) * 3;
      const wobbleZ = Math.cos(scroll.offset * Math.PI * 2) * 2;
      
      target.set(wobbleX, scrollY + 2, 10 + wobbleZ);
      lookAtVec.set(0, scrollY, -5);
    }

    // Smoothly interpolate camera position and lookAt target
    state.camera.position.lerp(target, 0.05);
    vec.copy(lookAtVec);
    state.camera.lookAt(state.camera.position.clone().add(vec.sub(state.camera.position).normalize().multiplyScalar(10)));
  });

  return null;
}
