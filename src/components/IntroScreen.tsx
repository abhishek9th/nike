import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FireParticle {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  life: number;
  maxLife: number;
  size: number;
}

const FireParticles = () => {
  const particlesRef = useRef<THREE.Points>(null);
  const particlesDataRef = useRef<FireParticle[]>([]);
  const geometryRef = useRef<THREE.BufferGeometry>(null);

  useEffect(() => {
    const particleCount = 150;
    const particles: FireParticle[] = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * 30,
          Math.random() * -20 - 10,
          (Math.random() - 0.5) * 20
        ),
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.02,
          Math.random() * 0.05 + 0.03,
          (Math.random() - 0.5) * 0.02
        ),
        life: Math.random(),
        maxLife: Math.random() * 2 + 1,
        size: Math.random() * 0.5 + 0.3,
      });
    }

    particlesDataRef.current = particles;
  }, []);

  useFrame(() => {
    if (!particlesRef.current || !geometryRef.current) return;

    const positions = geometryRef.current.attributes.position.array as Float32Array;
    const colors = geometryRef.current.attributes.color.array as Float32Array;
    const sizes = geometryRef.current.attributes.size.array as Float32Array;

    particlesDataRef.current.forEach((particle, i) => {
      particle.position.add(particle.velocity);
      particle.life += 0.016;

      if (particle.life >= particle.maxLife) {
        particle.position.set(
          (Math.random() - 0.5) * 30,
          -20,
          (Math.random() - 0.5) * 20
        );
        particle.life = 0;
      }

      positions[i * 3] = particle.position.x;
      positions[i * 3 + 1] = particle.position.y;
      positions[i * 3 + 2] = particle.position.z;

      const lifeRatio = 1 - particle.life / particle.maxLife;
      const opacity = Math.sin(lifeRatio * Math.PI) * 0.6;

      colors[i * 3] = 1.0;
      colors[i * 3 + 1] = 0.3 + lifeRatio * 0.3;
      colors[i * 3 + 2] = 0.0;

      sizes[i] = particle.size * lifeRatio * 2;

      colors[i * 3] *= opacity;
      colors[i * 3 + 1] *= opacity;
      colors[i * 3 + 2] *= opacity;
    });

    geometryRef.current.attributes.position.needsUpdate = true;
    geometryRef.current.attributes.color.needsUpdate = true;
    geometryRef.current.attributes.size.needsUpdate = true;
  });

  const particleCount = 150;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const sizes = new Float32Array(particleCount);

  return (
    <points ref={particlesRef}>
      <bufferGeometry ref={geometryRef}>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particleCount}
          array={colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={particleCount}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={1}
        vertexColors
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
        map={(() => {
          const canvas = document.createElement('canvas');
          canvas.width = 64;
          canvas.height = 64;
          const ctx = canvas.getContext('2d')!;
          const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
          gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
          gradient.addColorStop(0.4, 'rgba(255, 200, 100, 0.8)');
          gradient.addColorStop(1, 'rgba(255, 100, 0, 0)');
          ctx.fillStyle = gradient;
          ctx.fillRect(0, 0, 64, 64);
          const texture = new THREE.CanvasTexture(canvas);
          return texture;
        })()}
      />
    </points>
  );
};

interface IntroScreenProps {
  onComplete: () => void;
}

const IntroScreen = ({ onComplete }: IntroScreenProps) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => {
        onComplete();
      }, 1000);
    }, 3400);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 bg-black flex items-center justify-center transition-opacity duration-1000 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="absolute inset-0">
        <Canvas camera={{ position: [0, 0, 15], fov: 75 }}>
          <FireParticles />
        </Canvas>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none">
        <div className="fire-effect"></div>
      </div>

      <div
        className={`relative z-10 text-center px-6 transition-opacity duration-1500 ${
          fadeOut ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          animation: 'fadeIn 1.5s ease-in-out',
        }}
      >
        <p className="text-white text-4xl md:text-6xl lg:text-7xl font-light tracking-wide leading-relaxed">
          <span className="block" style={{ fontFamily: "'Lucida Console', monospace" }}>
            If you can walk,
          </span>
          <span className="block mt-4" style={{ fontFamily: "'Lucida Console', monospace" }}>
            you're an athlete
          </span>
          <span className="block mt-8 text-2xl md:text-3xl text-white/70" style={{ fontFamily: "'Lucida Console', monospace" }}>
            ~ Nike
          </span>
        </p>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .fire-effect {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 100%;
          background: linear-gradient(
            to top,
            rgba(255, 80, 0, 0.4) 0%,
            rgba(255, 120, 0, 0.3) 20%,
            rgba(255, 180, 0, 0.2) 40%,
            rgba(255, 200, 50, 0.1) 60%,
            transparent 100%
          );
          animation: fireFlicker 0.3s infinite alternate, fireGlow 2s infinite ease-in-out;
          filter: blur(20px);
        }

        .fire-effect::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 120%;
          background: radial-gradient(
            ellipse at bottom,
            rgba(255, 100, 0, 0.6) 0%,
            rgba(255, 150, 0, 0.4) 20%,
            rgba(255, 200, 50, 0.2) 40%,
            transparent 70%
          );
          animation: fireFlicker2 0.4s infinite alternate, fireRise 3s infinite ease-in-out;
          filter: blur(30px);
        }

        .fire-effect::after {
          content: '';
          position: absolute;
          bottom: -20px;
          left: 0;
          right: 0;
          height: 80px;
          background: linear-gradient(
            to top,
            rgba(220, 50, 0, 0.5) 0%,
            rgba(255, 100, 0, 0.3) 50%,
            transparent 100%
          );
          animation: fireBase 0.2s infinite alternate;
          filter: blur(15px);
        }

        @keyframes fireFlicker {
          0% {
            opacity: 0.8;
            transform: scaleY(1) translateY(0);
          }
          100% {
            opacity: 1;
            transform: scaleY(1.05) translateY(-5px);
          }
        }

        @keyframes fireFlicker2 {
          0% {
            opacity: 0.7;
            transform: scaleX(1) scaleY(1);
          }
          100% {
            opacity: 0.9;
            transform: scaleX(1.03) scaleY(1.08);
          }
        }

        @keyframes fireBase {
          0% {
            opacity: 0.9;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes fireGlow {
          0% {
            filter: blur(20px) brightness(1);
          }
          50% {
            filter: blur(25px) brightness(1.2);
          }
          100% {
            filter: blur(20px) brightness(1);
          }
        }

        @keyframes fireRise {
          0% {
            transform: translateY(0) scaleX(1);
          }
          50% {
            transform: translateY(-10px) scaleX(1.05);
          }
          100% {
            transform: translateY(0) scaleX(1);
          }
        }
      `}</style>
    </div>
  );
};

export default IntroScreen;
