"use client";
import React, { Component, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Environment,
  Lightformer,
  ContactShadows,
  Sparkles,
} from "@react-three/drei";
import type { Group, Mesh } from "three";
interface ErrorBoundaryState {
  hasError: boolean;
}
class SceneErrorBoundary extends Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div
          className="hero-canvas"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div className="hero-orb-fallback" aria-hidden="true" />
        </div>
      );
    }
    return this.props.children;
  }
}
const SHARD_CONFIGS = [
  { pos: [-2.65, 1.35, -0.4] as [number, number, number], scale: 0.22, speed: 1.6 },
  { pos: [2.7, -1.1, 0.35] as [number, number, number], scale: 0.19, speed: 1.9 },
  { pos: [-2.25, -1.65, 0.5] as [number, number, number], scale: 0.15, speed: 2.2 },
  { pos: [2.3, 1.65, -0.6] as [number, number, number], scale: 0.17, speed: 1.4 },
  { pos: [0.2, 2.55, -0.3] as [number, number, number], scale: 0.12, speed: 2.4 },
];
function GyroScene() {
  const rootRef = useRef<Group>(null);
  const ringARef = useRef<Group>(null);
  const ringBRef = useRef<Group>(null);
  const ringCRef = useRef<Mesh>(null);
  const innerRef = useRef<Mesh>(null);
  const satRef = useRef<Group>(null);
  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (rootRef.current) {
      const targetX = state.pointer.y * 0.34;
      const targetY = state.pointer.x * 0.52;
      rootRef.current.rotation.x +=
        (targetX - rootRef.current.rotation.x) * Math.min(1, delta * 3.5);
      rootRef.current.rotation.y +=
        (targetY - rootRef.current.rotation.y) * Math.min(1, delta * 3.5);
      rootRef.current.position.y = Math.sin(t * 0.9) * 0.1;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.32;
      ringARef.current.rotation.x = Math.PI * 0.42 + Math.sin(t * 0.45) * 0.14;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.22;
      ringBRef.current.rotation.y = t * 0.18;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.x = t * 0.15;
      ringCRef.current.rotation.z = -t * 0.12;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.25;
      innerRef.current.rotation.x = t * 0.16;
      const pulse = 1 + Math.sin(t * 2.1) * 0.04;
      innerRef.current.scale.setScalar(1.76 * pulse);
    }
    if (satRef.current) {
      satRef.current.rotation.y = t * 0.55;
      satRef.current.rotation.z = Math.sin(t * 0.35) * 0.22;
    }
  });

  const ringAArgs = useMemo<[number, number, number, number]>(
    () => [2.15, 0.018, 20, 140],
    []
  );
  const ringBArgs = useMemo<[number, number, number, number]>(
    () => [2.52, 0.011, 16, 140],
    []
  );
  const ringCArgs = useMemo<[number, number, number, number]>(
    () => [2.88, 0.008, 12, 140],
    []
  );

  return (
    <group ref={rootRef}>
      {/* Central liquid-metal crimson orb */}
      <Float speed={2.1} rotationIntensity={1.1} floatIntensity={1.15}>
        <mesh scale={1.45}>
          <icosahedronGeometry args={[1, 56]} />
          <MeshDistortMaterial
            color="#e51b35"
            emissive="#6d0014"
            emissiveIntensity={1.65}
            roughness={0.14}
            metalness={0.92}
            distort={0.42}
            speed={2.4}
          />
        </mesh>

        {/* Glassy outer lattice */}
        <mesh ref={innerRef} scale={1.76}>
          <icosahedronGeometry args={[1, 2]} />
          <meshBasicMaterial
            color="#ff3355"
            wireframe
            transparent
            opacity={0.1}
          />
        </mesh>
      </Float>

      {/* Primary crimson gyro ring with glowing satellite */}
      <group ref={ringARef} rotation={[Math.PI * 0.42, 0.2, 0]}>
        <mesh>
          <torusGeometry args={ringAArgs} />
          <meshStandardMaterial
            color="#ff2e4d"
            emissive="#e51b35"
            emissiveIntensity={2.2}
            roughness={0.15}
            metalness={0.95}
          />
        </mesh>
        <mesh position={[2.15, 0, 0]}>
          <sphereGeometry args={[0.075, 24, 24]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#ff2a4b"
            emissiveIntensity={3.2}
          />
        </mesh>
        <mesh position={[-2.15, 0, 0]}>
          <sphereGeometry args={[0.055, 20, 20]} />
          <meshStandardMaterial
            color="#ff667e"
            emissive="#e51b35"
            emissiveIntensity={2.6}
          />
        </mesh>
      </group>

      {/* Secondary metallic ring */}
      <group ref={ringBRef} rotation={[Math.PI * 0.68, -0.35, 0]}>
        <mesh>
          <torusGeometry args={ringBArgs} />
          <meshStandardMaterial
            color="#f5f5f5"
            roughness={0.22}
            metalness={0.95}
            transparent
            opacity={0.34}
          />
        </mesh>
        <mesh position={[0, 2.52, 0]}>
          <octahedronGeometry args={[0.09, 0]} />
          <meshStandardMaterial
            color="#ff3352"
            emissive="#ff1744"
            emissiveIntensity={2.4}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      </group>

      {/* Outer atmospheric hairline ring */}
      <mesh ref={ringCRef} rotation={[Math.PI * 0.25, 0.55, 0]}>
        <torusGeometry args={ringCArgs} />
        <meshStandardMaterial
          color="#ff4d67"
          emissive="#e51b35"
          emissiveIntensity={1.2}
          transparent
          opacity={0.24}
        />
      </mesh>

      {/* Floating orbiting geometric crystals */}
      <group ref={satRef}>
        {SHARD_CONFIGS.map((shard, i) => (
          <Float
            key={i}
            speed={shard.speed}
            rotationIntensity={1.8}
            floatIntensity={1.1}
            position={shard.pos}
          >
            <mesh scale={shard.scale}>
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? "#e51b35" : "#f5f5f5"}
                emissive={i % 2 === 0 ? "#910018" : "#222222"}
                emissiveIntensity={i % 2 === 0 ? 1.8 : 0.4}
                metalness={0.92}
                roughness={0.16}
              />
            </mesh>
          </Float>
        ))}
      </group>

      {/* Layered crimson & white ambient particles */}
      <Sparkles
        count={65}
        scale={6.4}
        size={2.6}
        speed={0.42}
        color="#ff4d67"
        opacity={0.68}
      />
      <Sparkles
        count={32}
        scale={5.8}
        size={1.7}
        speed={0.28}
        color="#ffffff"
        opacity={0.38}
      />
    </group>
  );
}

export default function HeroScene() {
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return (
      <div
        className="hero-canvas"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div className="hero-orb-fallback" aria-hidden="true" />
      </div>
    );
  }

  return (
    <SceneErrorBoundary>
      <div className="hero-canvas" aria-hidden="true">
        <Canvas
          dpr={[1, 1.85]}
          camera={{ position: [0, 0, 6.4], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
              setContextLost(true);
            });
          }}
        >
          <ambientLight intensity={0.45} />
          <pointLight position={[5, 4, 5]} color="#ff1744" intensity={62} />
          <pointLight position={[-5, -3, 3]} color="#ffffff" intensity={24} />
          <pointLight position={[0, 5, -4]} color="#ff4d6d" intensity={34} />
          <pointLight position={[0, -4, 4]} color="#b80020" intensity={20} />

          <GyroScene />

          {/* Procedural studio lighting (zero remote HDR dependencies) */}
          <Environment resolution={256} frames={1}>
            <Lightformer
              form="ring"
              intensity={3}
              position={[0, 6, 4]}
              scale={8}
              color="#ff3355"
            />
            <Lightformer
              form="rect"
              intensity={3.6}
              position={[6, 2, 2]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[10, 4, 1]}
              color="#ffffff"
            />
            <Lightformer
              form="rect"
              intensity={2.8}
              position={[-6, -1, 2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[10, 4, 1]}
              color="#ff1744"
            />
            <Lightformer
              form="circle"
              intensity={2}
              position={[0, -6, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={10}
              color="#590012"
            />
          </Environment>

          <ContactShadows
            position={[0, -2.7, 0]}
            opacity={0.46}
            scale={7.6}
            blur={2.4}
            far={4.8}
            color="#e51b35"
          />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
