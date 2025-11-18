import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Text, useTexture, Stars, Environment } from '@react-three/drei';
import * as THREE from 'three';

// A complex geometric shape with glass-like properties
const CentralArtifact = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime();
      // Slow, hypnotic rotation
      meshRef.current.rotation.x = Math.sin(t * 0.1) * 0.2;
      meshRef.current.rotation.y = t * 0.15;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} scale={1.5}>
        {/* A complex knot shape */}
        <torusKnotGeometry args={[1, 0.35, 200, 32]} />
        {/* Physical material simulating dark glass/obsidian */}
        <meshPhysicalMaterial 
          color="#1a1a1a" 
          roughness={0.15}
          metalness={0.8}
          transmission={0.2} // Slight transparency
          thickness={2}
          ior={1.5}
          clearcoat={1}
          clearcoatRoughness={0.1}
          emissive="#000000"
        />
      </mesh>
    </Float>
  );
};

const OrbitingParticles = () => {
    const groupRef = useRef<THREE.Group>(null);
    
    useFrame((state) => {
        if (groupRef.current) {
             groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
        }
    });

    // Create random particles manually for more control than Stars
    const count = 200;
    const positions = new Float32Array(count * 3);
    for(let i=0; i<count; i++) {
        const r = 8 + Math.random() * 10;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        
        positions[i*3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i*3+1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i*3+2] = r * Math.cos(phi);
    }

    return (
        <group ref={groupRef}>
            <points>
                <bufferGeometry>
                    <bufferAttribute 
                        attach="attributes-position" 
                        count={count} 
                        array={positions} 
                        itemSize={3} 
                    />
                </bufferGeometry>
                <pointsMaterial 
                    size={0.03} 
                    color="#444" 
                    transparent 
                    opacity={0.6} 
                    sizeAttenuation={true} 
                />
            </points>
        </group>
    )
}

export const Scene: React.FC = () => {
  return (
    <Canvas dpr={[1, 2]} gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}>
      <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={45} />
      
      <color attach="background" args={['#030303']} />
      <fog attach="fog" args={['#030303', 5, 20]} />

      {/* Lighting for the glass effect */}
      <ambientLight intensity={0.2} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#ffffff" />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#4c6ef5" />
      <pointLight position={[5, -5, 5]} intensity={1} color="#f03e3e" />

      <CentralArtifact />
      <OrbitingParticles />
      
      {/* Environment map for reflections */}
      <Environment preset="city" />
    </Canvas>
  );
};