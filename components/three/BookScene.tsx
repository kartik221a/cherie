"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, RoundedBox, useTexture } from "@react-three/drei";
import * as THREE from "three";

const BOOK_W = 2.2;
const BOOK_H = 3.3;
const BOOK_D = 0.5;

function useReducedMotion3D() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    const onChange = () => setReduce(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduce;
}

function Book({ variant }: { variant: "hero" | "showcase" }) {
  const group = useRef<THREE.Group>(null);
  const reduce = useReducedMotion3D();

  const [cover, pages, spine] = useTexture([
    "/images/book-cover.jpg",
    "/textures/pages.jpg",
    "/textures/spine.jpg",
  ]);

  useMemo(() => {
    [cover, pages, spine].forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
    });
  }, [cover, pages, spine]);

  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    const t = clock.elapsedTime;
    if (reduce) return;
    if (variant === "hero") {
      // Gentle drift + cursor-responsive lean
      const targetY = Math.sin(t * 0.4) * 0.12 + pointer.x * 0.45;
      const targetX = Math.sin(t * 0.55) * 0.04 - pointer.y * 0.22;
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetY, 0.05);
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, 0.05);
    } else {
      // Showcase: gentle sway around the front cover that reacts to the cursor
      const targetY = Math.sin(t * 0.3) * 0.45 + pointer.x * 0.4;
      const targetX = Math.sin(t * 0.5) * 0.05 - pointer.y * 0.18;
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetY, 0.06);
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, 0.06);
    }
  });

  const initialRot = variant === "hero" ? [-0.12, -0.55, 0.06] : [-0.08, -0.15, 0.02];

  return (
    <group ref={group} rotation={initialRot as unknown as THREE.Euler} castShadow>
      {/* front cover */}
      <mesh position={[0, 0, BOOK_D / 2 + 0.001]} castShadow>
        <planeGeometry args={[BOOK_W, BOOK_H]} />
        <meshStandardMaterial map={cover} roughness={0.55} metalness={0.04} />
      </mesh>
      {/* back cover */}
      <mesh position={[0, 0, -BOOK_D / 2 - 0.001]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[BOOK_W, BOOK_H]} />
        <meshStandardMaterial color="#8a4a38" roughness={0.7} />
      </mesh>
      {/* spine */}
      <mesh position={[-BOOK_W / 2 - 0.001, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[BOOK_D, BOOK_H]} />
        <meshStandardMaterial map={spine} roughness={0.6} />
      </mesh>
      {/* fore-edge */}
      <mesh position={[BOOK_W / 2 + 0.001, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[BOOK_D, BOOK_H]} />
        <meshStandardMaterial map={pages} roughness={0.9} />
      </mesh>
      {/* cover edges (top + bottom wrap) */}
      <mesh position={[0, BOOK_H / 2 + 0.008, 0]} castShadow>
        <boxGeometry args={[BOOK_W, 0.018, BOOK_D]} />
        <meshStandardMaterial color="#7d4232" roughness={0.65} />
      </mesh>
      <mesh position={[0, -BOOK_H / 2 - 0.008, 0]} castShadow>
        <boxGeometry args={[BOOK_W, 0.018, BOOK_D]} />
        <meshStandardMaterial color="#7d4232" roughness={0.65} />
      </mesh>
      {/* page block */}
      <RoundedBox args={[BOOK_W - 0.08, BOOK_H - 0.045, BOOK_D - 0.05]} radius={0.015} smoothness={3} castShadow>
        <meshStandardMaterial map={pages} color="#f4ead6" roughness={0.95} />
      </RoundedBox>
    </group>
  );
}

function Rig({ variant }: { variant: "hero" | "showcase" }) {
  return (
    <>
      <ambientLight intensity={0.85} color="#ffe9d2" />
      <directionalLight
        position={[3.5, 4.5, 4]}
        intensity={2.1}
        color="#ffd9ae"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      {/* cool rim light from the "evening" side */}
      <directionalLight position={[-4, 2.5, -2]} intensity={0.7} color="#a9c6d5" />
      <pointLight position={[0, -2.5, 3]} intensity={0.5} color="#e9b58b" />

      {variant === "hero" ? (
        <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.9}>
          <Book variant={variant} />
        </Float>
      ) : (
        <Book variant={variant} />
      )}

      <ContactShadows position={[0, -2.05, 0]} opacity={0.4} scale={11} blur={2.6} far={4} color="#3a2a1e" />
    </>
  );
}

export default function BookScene({ variant = "hero" }: { variant?: "hero" | "showcase" }) {
  return (
    <Canvas
      camera={{ position: [0, 0.15, 6.4], fov: 33 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      shadows
      className="!absolute inset-0"
    >
      <Suspense fallback={null}>
        <Rig variant={variant} />
      </Suspense>
    </Canvas>
  );
}
