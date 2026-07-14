import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FloatingMeshProps {
  geometry: THREE.BufferGeometry;
  color: string;
  position: [number, number, number];
  scale?: number;
  rotationSpeed?: [number, number, number];
  isWireframe?: boolean;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

function FloatingMesh({ 
  geometry, 
  color, 
  position, 
  scale = 1, 
  rotationSpeed = [0.005, 0.005, 0.005],
  isWireframe = false,
  mouseRef
}: FloatingMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialPos = position;

  useFrame((state) => {
    if (!meshRef.current) return;

    // Graceful continuous rotation
    meshRef.current.rotation.x += rotationSpeed[0];
    meshRef.current.rotation.y += rotationSpeed[1];
    meshRef.current.rotation.z += rotationSpeed[2];

    // Subtle drift over time based on sine/cosine
    const time = state.clock.getElapsedTime();
    const driftY = Math.sin(time * 0.5 + position[0]) * 0.25;
    const driftX = Math.cos(time * 0.4 + position[2]) * 0.25;

    // React to mouse coordinates (normalized -1 to 1) with an elastic smoothing effect
    const targetX = initialPos[0] + driftX + mouseRef.current.x * 1.2;
    const targetY = initialPos[1] + driftY + mouseRef.current.y * 1.2;

    meshRef.current.position.x += (targetX - meshRef.current.position.x) * 0.04;
    meshRef.current.position.y += (targetY - meshRef.current.position.y) * 0.04;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <primitive object={geometry} />
      {isWireframe ? (
        <meshBasicMaterial color={color} wireframe transparent opacity={0.12} />
      ) : (
        <meshStandardMaterial 
          color={color} 
          roughness={0.4} 
          metalness={0.2} 
          transparent 
          opacity={0.05} 
          flatShading
        />
      )}
    </mesh>
  );
}

function FloatingFormsScene() {
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates to -1 to 1 range
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Use useMemo inside component if rendering multiple times, but here they are instantiated once
  const torusGeom = useRef(new THREE.TorusGeometry(1, 0.28, 12, 48)).current;
  const icosaGeom = useRef(new THREE.IcosahedronGeometry(1.1, 1)).current;
  const octGeom = useRef(new THREE.OctahedronGeometry(1.2)).current;
  const dodecaGeom = useRef(new THREE.DodecahedronGeometry(0.85)).current;

  return (
    <>
      <ambientLight intensity={1.4} />
      <directionalLight position={[4, 6, 3]} intensity={1.8} />
      <pointLight position={[-5, -5, -3]} intensity={0.6} />

      {/* Floating abstract geometrical shapes representing Anthola's multi-sector ventures */}
      <FloatingMesh
        geometry={torusGeom}
        color="#2563eb" // Blue
        position={[-3.5, 1.8, -2]}
        scale={1.25}
        rotationSpeed={[0.003, 0.004, 0.002]}
        mouseRef={mouseRef}
      />
      <FloatingMesh
        geometry={icosaGeom}
        color="#0891b2" // Cyan wireframe
        position={[3.8, 2.2, -1.8]}
        scale={1.15}
        rotationSpeed={[0.004, 0.002, 0.005]}
        isWireframe={true}
        mouseRef={mouseRef}
      />
      <FloatingMesh
        geometry={octGeom}
        color="#f59e0b" // Amber
        position={[-2.2, -2.0, -3]}
        scale={1.0}
        rotationSpeed={[0.005, 0.003, 0.004]}
        mouseRef={mouseRef}
      />
      <FloatingMesh
        geometry={dodecaGeom}
        color="#10b981" // Emerald wireframe
        position={[3.0, -1.9, -2.2]}
        scale={0.95}
        rotationSpeed={[0.003, 0.004, 0.003]}
        isWireframe={true}
        mouseRef={mouseRef}
      />
      <FloatingMesh
        geometry={icosaGeom}
        color="#4f46e5" // Indigo solid
        position={[0.5, 0.5, -4]}
        scale={1.6}
        rotationSpeed={[0.002, 0.003, 0.002]}
        mouseRef={mouseRef}
      />
    </>
  );
}

export default function ThreeBackground() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        style={{ width: '100%', height: '100%' }}
        gl={{ alpha: true, antialias: true }}
      >
        <FloatingFormsScene />
      </Canvas>
    </div>
  );
}
