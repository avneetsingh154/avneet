import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float, Billboard, Image } from '@react-three/drei';
import * as THREE from 'three';

function RevolvingObjects() {
  const groupRef = useRef();
  
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.5; // Rotate the whole group
      groupRef.current.rotation.z = Math.sin(t * 0.2) * 0.2; // Slight wobble
    }
  });

  return (
    <group ref={groupRef}>
      {/* Object 1: Red Icosahedron */}
      <mesh position={[4, 1, 0]}>
        <icosahedronGeometry args={[0.5, 0]} />
        <meshStandardMaterial color="#dc2626" wireframe />
      </mesh>
      
      {/* Object 2: White Torus Knot */}
      <mesh position={[-3, -2, 2]}>
        <torusKnotGeometry args={[0.4, 0.1, 64, 16]} />
        <meshStandardMaterial color="#ffffff" wireframe />
      </mesh>

      {/* Object 3: Dark Box */}
      <mesh position={[2, 3, -3]}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial color="#400000" wireframe />
      </mesh>
      
      {/* Object 4: Orbiting sphere */}
      <mesh position={[-4, 2, -1]}>
         <sphereGeometry args={[0.3, 16, 16]} />
         <meshStandardMaterial color="#ffccd5" wireframe />
      </mesh>
    </group>
  );
}

function CentralAvatar() {
  const avatarRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const scrollY = window.scrollY;
    if (avatarRef.current) {
      // Rotate left to right slowly, but use a sine wave on the scroll so it never spins 180 degrees backwards
      // This creates a swaying motion that responds to scroll dynamically.
      avatarRef.current.rotation.y = Math.sin(t * 0.5) * 0.3 + Math.sin(scrollY * 0.003) * 0.6;
    }
  });

  return (
    <group ref={avatarRef}>
      <Image url="/avatar.png" scale={[5, 5]} transparent opacity={0.9} />
    </group>
  );
}

export default function GlobalCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 8] }}>
      <color attach="background" args={['transparent']} />
      <ambientLight intensity={0.1} />
      <pointLight position={[10, 10, 10]} intensity={1.2} color="#dc2626" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#ffffff" />
      
      <Stars radius={100} depth={50} count={3000} factor={4} saturation={1} fade speed={2} />
      
      {/* Central Samurai Avatar Image */}
      <Float speed={2} rotationIntensity={0} floatIntensity={0.5}>
        <CentralAvatar />
      </Float>

      {/* Shapes revolving around the avatar */}
      <RevolvingObjects />

    </Canvas>
  );
}
