import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

const SneakerModel = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.5;
      meshRef.current.position.y = Math.sin(state.clock.getElapsedTime()) * 0.2;
    }
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[2, 1, 3]} />
      <meshStandardMaterial
        color="#dc2626"
        metalness={0.8}
        roughness={0.2}
        emissive="#000000"
      />
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[1.8, 0.3, 2.8]} />
        <meshStandardMaterial
          color="#ffffff"
          metalness={0.6}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[-0.3, -0.3, 1]}>
        <boxGeometry args={[1.2, 0.4, 1]} />
        <meshStandardMaterial
          color="#000000"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
    </mesh>
  );
};

const Sneaker3D = () => {
  return (
    <div className="w-full h-[500px] bg-gradient-to-b from-black to-gray-900 rounded-lg overflow-hidden">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#dc2626" />
        <SneakerModel />
        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={2}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
};

export default Sneaker3D;
