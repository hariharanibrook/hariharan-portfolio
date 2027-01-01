import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, OrbitControls, Stars, Torus, Sphere } from '@react-three/drei';

function Core() {
  const group = useRef();
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.16;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.12;
    }
  });
  return <group ref={group}>
    <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.55}>
      <Sphere args={[1.05, 64, 64]}>
        <MeshDistortMaterial color="#b8ff5c" roughness={0.2} metalness={0.68} distort={0.28} speed={1.5} />
      </Sphere>
    </Float>
    <Torus args={[1.55, 0.012, 12, 180]} rotation={[0.9, 0.25, 0.3]}>
      <meshStandardMaterial color="#d9ff9b" emissive="#8bcf35" emissiveIntensity={1.4} />
    </Torus>
    <Torus args={[1.85, 0.008, 10, 180]} rotation={[1.2, 0.8, -0.55]}>
      <meshStandardMaterial color="#769d4b" emissive="#6d963a" emissiveIntensity={0.8} />
    </Torus>
  </group>;
}

export default function Scene() {
  return <div className="scene-canvas" aria-label="Abstract animated 3D sphere">
    <Canvas camera={{ position: [0, 0, 5.6], fov: 42 }} dpr={[1, 1.7]}>
      <ambientLight intensity={0.75} />
      <pointLight position={[4, 3, 4]} intensity={2.2} color="#caff83" />
      <pointLight position={[-4, -2, 1]} intensity={1.2} color="#496b34" />
      <Stars radius={70} depth={35} count={900} factor={2.1} saturation={0} fade speed={0.4} />
      <Core />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.22} />
    </Canvas>
  </div>;
}