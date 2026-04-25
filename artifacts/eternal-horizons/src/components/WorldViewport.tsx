import { Canvas, useFrame } from '@react-three/fiber';
import { Sky, OrbitControls, Environment, ContactShadows, Grid } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function AnimatedBox() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1 + 0.5;
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0.5, 0]} castShadow>
      <octahedronGeometry args={[0.5, 0]} />
      <meshStandardMaterial color="hsl(38, 70%, 50%)" metalness={0.8} roughness={0.2} />
    </mesh>
  );
}

export default function WorldViewport() {
  return (
    <div className="w-full h-full relative">
      <Canvas shadows camera={{ position: [0, 2, 6], fov: 60 }}>
        <color attach="background" args={['#0e1116']} />
        <fog attach="fog" args={['#0e1116', 5, 20]} />
        
        <ambientLight intensity={0.2} />
        <directionalLight position={[10, 10, 5]} intensity={1} castShadow shadow-bias={-0.0001} />

        {/* Environment details */}
        <Sky sunPosition={[100, 20, 100]} turbidity={0.5} rayleigh={0.5} />
        
        {/* Simple fantasy ground grid styling */}
        <Grid 
          infiniteGrid 
          fadeDistance={25} 
          sectionColor="hsl(38, 30%, 20%)" 
          cellColor="hsl(38, 20%, 15%)" 
          position={[0, -0.01, 0]} 
        />

        {/* Player Character / Core object */}
        <AnimatedBox />
        
        {/* Some decorative objects (stones/trees) */}
        <mesh position={[-2, 0.5, -3]} castShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#222" />
        </mesh>
        <mesh position={[-2.5, 0.25, -2.5]} castShadow>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshStandardMaterial color="#333" />
        </mesh>
        
        {/* Abstract trees */}
        <group position={[3, 0, -2]}>
          <mesh position={[0, 0.5, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.1, 1, 8]} />
            <meshStandardMaterial color="#443222" />
          </mesh>
          <mesh position={[0, 1.25, 0]} castShadow>
            <coneGeometry args={[0.8, 1.5, 8]} />
            <meshStandardMaterial color="#1a3b22" />
          </mesh>
        </group>

        <group position={[4, 0, -3]}>
          <mesh position={[0, 0.4, 0]} castShadow>
            <cylinderGeometry args={[0.08, 0.08, 0.8, 8]} />
            <meshStandardMaterial color="#443222" />
          </mesh>
          <mesh position={[0, 1.1, 0]} castShadow>
            <coneGeometry args={[0.6, 1.2, 8]} />
            <meshStandardMaterial color="#1a3d2f" />
          </mesh>
        </group>

        <ContactShadows resolution={512} scale={20} blur={2} opacity={0.6} far={10} color="#000" />

        <OrbitControls 
          makeDefault 
          minPolarAngle={Math.PI / 6} 
          maxPolarAngle={Math.PI / 2 - 0.05} 
          minDistance={2} 
          maxDistance={15} 
          target={[0, 0.5, 0]}
        />
      </Canvas>

      <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[10px] text-[hsl(38,40%,50%)] pointer-events-none drop-shadow-md bg-black/40 px-2 py-1 rounded">
        Drag to rotate camera • Scroll to zoom
      </div>
    </div>
  );
}
