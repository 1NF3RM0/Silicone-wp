
'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Suspense, useMemo, useRef, useState } from 'react';
import { InstancedMesh, Object3D, Vector3, PointLight } from 'three';
import { useIntersect, Text, useScroll, ScrollControls } from '@react-three/drei';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import * as THREE from 'three';

const particleCount = 1500;
const lineDistanceThreshold = 0.3;
const codeSnippets = ['fn main() -> {}', 'import numpy as np', 'SELECT * FROM users;', 'git commit -m "feat"'];

function Particles({ onParticlesReady, isStatic = false }: { onParticlesReady: (particles: { position: Vector3; initialIndex: number }[]) => void, isStatic?: boolean }) {
  const instancedMeshRef = useRef<InstancedMesh>(null);
  const dummy = useMemo(() => new Object3D(), []);

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < particleCount; i++) {
      const t = Math.random() * 100;
      const factor = 10 + Math.random() * 20;
      const speed = 0.005 + Math.random() / 400;
      const x = (Math.random() - 0.5) * factor;
      const y = (Math.random() - 0.5) * factor;
      const z = (Math.random() - 0.5) * factor;
      temp.push({ t, factor, speed, x, y, z, initialIndex: i });
    }
    return temp;
  }, []);

  useFrame(() => {
    if (!instancedMeshRef.current || isStatic) return;

interface ParticlePosition {
  position: THREE.Vector3;
  initialIndex: number;
}

    const positions: ParticlePosition[] = [];
    particles.forEach((particle, i) => {
      let { t, factor, speed, x, y, z } = particle;
      t = particle.t += speed;
      const a = Math.cos(t) + Math.sin(t * 1) / 10;
      const b = Math.sin(t) + Math.cos(t * 2) / 10;
      const s = Math.max(0.1, Math.cos(t) * 0.5 + 0.5);
      dummy.position.set(x + a, y + b, z + Math.sin(t * 1.5));
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      instancedMeshRef.current!.setMatrixAt(i, dummy.matrix);
      positions.push({ position: dummy.position.clone(), initialIndex: particle.initialIndex });
    });
    instancedMeshRef.current.instanceMatrix.needsUpdate = true;
    onParticlesReady(positions);
  });

  return (
    <instancedMesh ref={instancedMeshRef} args={[undefined, undefined, particleCount]}>
      <sphereGeometry args={[0.015, 8, 8]} />
      <meshStandardMaterial color="#888888" />
    </instancedMesh>
  );
}

function Lines({ particles }: { particles: { position: Vector3 }[] }) {
  const lineMeshRef = useRef<THREE.LineSegments>(null);

  if (!particles) {
    return null;
  }

  const connections = useMemo(() => {
    const conns = [];
    if (particles.length > 0) {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          if (
            particles[i].position.distanceTo(particles[j].position) <
            lineDistanceThreshold
          ) {
            conns.push([i, j]);
          }
        }
      }
    }
    return conns;
  }, [particles]);

  useFrame(() => {
    if (
      !lineMeshRef.current ||
      particles.length === 0 ||
      connections.length === 0
    ) {
      if (lineMeshRef.current) {
        lineMeshRef.current.geometry.setDrawRange(0, 0);
      }
      return;
    }

    const vertices = [];
    for (const [i, j] of connections) {
      if (particles[i] && particles[j]) {
        vertices.push(
          particles[i].position.x,
          particles[i].position.y,
          particles[i].position.z
        );
        vertices.push(
          particles[j].position.x,
          particles[j].position.y,
          particles[j].position.z
        );
      }
    }

    const geometry = lineMeshRef.current.geometry;
    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(vertices, 3)
    );
  });

  return (
    <lineSegments ref={lineMeshRef}>
      <bufferGeometry />
      <lineBasicMaterial color="#cccccc" transparent opacity={0.1} />
    </lineSegments>
  );
}

function CodeSnippets({ particles }: { particles: { position: Vector3; initialIndex: number }[] }) {
    return (
        <>
            {particles.slice(0, codeSnippets.length).map((particle, i) => (
                <Text key={i} position={particle.position} fontSize={0.08} color="#aaffff" anchorX="left" anchorY="middle">
                    {codeSnippets[i]}
                </Text>
            ))}
        </>
    );
}


function SceneContent() {
  const [particles, setParticles] = useState<{ position: Vector3; initialIndex: number }[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();
  const scroll = useScroll();
  const { camera, mouse } = useThree();
  const lightRef = useRef<PointLight>(null);

  useFrame((state) => {
    if (prefersReducedMotion) return;
    camera.position.z = 5 - scroll.offset * 5;
    if (lightRef.current) {
        lightRef.current.position.x = mouse.x * state.viewport.width / 2;
        lightRef.current.position.y = mouse.y * state.viewport.height / 2;
    }
  });

  if (prefersReducedMotion) {
    return (
      <>
        <Particles onParticlesReady={setParticles} isStatic={true} />
        <Text color="white" fontSize={0.5} position={[0, 0, 0]}>
            Silicone Innovations
        </Text>
      </>
    );
  }

  return (
    <>
      <pointLight ref={lightRef} position={[0, 0, 2]} distance={5} intensity={5} color="lightblue" />
      <Particles onParticlesReady={setParticles} />
      {particles.length > 0 && <Lines particles={particles} />}
      {particles.length > 0 && <CodeSnippets particles={particles} />}
    </>
  );
}

export function HeroScene() {
  const visible = useRef(false);

  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.2} />
        <ScrollControls pages={3} damping={0.3}>
          <group ref={useIntersect((isVisible) => (visible.current = isVisible))}>
            <SceneContent />
          </group>
        </ScrollControls>
      </Suspense>
    </Canvas>
  );
}
