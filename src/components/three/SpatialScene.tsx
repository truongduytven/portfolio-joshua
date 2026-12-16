"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { usePortfolio } from "@/context/PortfolioContext";

/**
 * Generates a high-contrast virtual studio reflection map (cyan, indigo, soft white softboxes)
 * using Three.js native PMREMGenerator — zero external HDR network requests or drei barrel imports.
 */
function StudioEnvironment() {
  const { gl } = useThree();

  const envRT = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color("#05070e");

    const addPanel = (
      color: string,
      intensity: number,
      size: [number, number],
      pos: [number, number, number],
      lookAt: [number, number, number] = [0, 0, 0]
    ) => {
      const geo = new THREE.PlaneGeometry(size[0], size[1]);
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(intensity),
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(pos[0], pos[1], pos[2]);
      mesh.lookAt(lookAt[0], lookAt[1], lookAt[2]);
      envScene.add(mesh);
    };

    // Studio softbox lighting rig for crisp metallic & glass reflections
    addPanel("#e0f2fe", 4.5, [10, 4], [6, 7, 5]);
    addPanel("#38bdf8", 4.0, [8, 8], [-8, 3, 4]);
    addPanel("#818cf8", 3.6, [9, 5], [7, -5, -4]);
    addPanel("#c084fc", 3.0, [6, 6], [-6, -6, 3]);
    addPanel("#ffffff", 5.5, [5, 2], [0, 9, 2]);
    addPanel("#0ea5e9", 2.5, [12, 3], [0, -8, 4]);

    const rt = pmrem.fromScene(envScene, 0.035);
    pmrem.dispose();
    envScene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
    return rt;
  }, [gl]);

  useEffect(() => {
    return () => {
      envRT.dispose();
    };
  }, [envRT]);

  return <primitive attach="environment" object={envRT.texture} />;
}

function LiquidTitaniumSculpture({ isPaused }: { isPaused: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const innerKnotRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const scrollRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  const isWide = viewport.width > 7.2;
  const baseX = isWide ? 2.45 : 0;
  const baseY = isWide ? 0.05 : -0.4;
  const baseScale = isWide ? 0.96 : 0.7;

  useFrame((state, delta) => {
    if (isPaused || !groupRef.current) return;
    const t = state.clock.elapsedTime;
    const s = scrollRef.current;

    // Smoothly shrink and sweep diagonally from right to left across the viewport as user scrolls
    const easedScroll = Math.min(1, s * 1.15);
    const targetX = THREE.MathUtils.lerp(
      baseX,
      isWide ? -2.95 : -0.95,
      easedScroll
    );
    const targetY =
      THREE.MathUtils.lerp(baseY, -0.35, Math.min(1, s * 1.6)) +
      Math.sin(t * 0.9) * 0.12 +
      pointerRef.current.y * 0.24;
    const targetZ = THREE.MathUtils.lerp(0.15, -3.8, Math.min(1, s * 1.8));
    const targetScale = THREE.MathUtils.lerp(
      baseScale,
      baseScale * 0.64,
      Math.min(1, s * 1.8)
    );

    const k = Math.min(1, delta * 3.0);
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      targetX + pointerRef.current.x * 0.35,
      k
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      k
    );
    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      targetZ,
      k
    );
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, k)
    );

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      pointerRef.current.x * 0.55 + s * Math.PI * 1.5,
      Math.min(1, delta * 2.6)
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -pointerRef.current.y * 0.38 + s * 0.4,
      Math.min(1, delta * 2.6)
    );

    // Continuous smooth 3D sculpture motion
    if (knotRef.current) {
      knotRef.current.rotation.x = t * 0.22;
      knotRef.current.rotation.y = t * 0.32;
      knotRef.current.rotation.z = Math.sin(t * 0.4) * 0.18;
    }
    if (innerKnotRef.current) {
      innerKnotRef.current.rotation.x = t * 0.22;
      innerKnotRef.current.rotation.y = t * 0.32;
      innerKnotRef.current.rotation.z = Math.sin(t * 0.4) * 0.18;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.26;
      ring1Ref.current.rotation.x = Math.PI / 2.45 + Math.sin(t * 0.45) * 0.08;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.19;
      ring2Ref.current.rotation.y = -0.45 + Math.cos(t * 0.35) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[baseX, baseY, 0.15]} scale={baseScale}>
      {/* Main Sculpted Liquid-Titanium & Iridescent Obsidian Torus Knot */}
      <mesh ref={knotRef}>
        <torusKnotGeometry args={[1.02, 0.28, 256, 48, 2, 3]} />
        <meshPhysicalMaterial
          color="#cbd5e1"
          emissive="#1e1b4b"
          emissiveIntensity={0.28}
          metalness={0.96}
          roughness={0.09}
          clearcoat={1}
          clearcoatRoughness={0.04}
          iridescence={1}
          iridescenceIOR={1.38}
          iridescenceThicknessRange={[140, 480]}
          envMapIntensity={2.3}
        />
      </mesh>

      {/* Subtle Luminous Cyan Rim Accent Filament */}
      <mesh ref={innerKnotRef} scale={1.012}>
        <torusKnotGeometry args={[1.02, 0.025, 160, 12, 2, 3]} />
        <meshStandardMaterial
          color="#7dd3fc"
          emissive="#38bdf8"
          emissiveIntensity={2.2}
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* Sleek Titanium Halo Ring 1 */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.45, 0.25, 0]}>
        <torusGeometry args={[2.05, 0.011, 16, 140]} />
        <meshStandardMaterial
          color="#bae6fd"
          emissive="#38bdf8"
          emissiveIntensity={1.2}
          metalness={0.9}
          roughness={0.12}
          transparent
          opacity={0.55}
        />
        <mesh position={[2.05, 0, 0]}>
          <sphereGeometry args={[0.058, 16, 16]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#38bdf8"
            emissiveIntensity={3.5}
          />
        </mesh>
      </mesh>

      {/* Sleek Indigo Halo Ring 2 */}
      <mesh ref={ring2Ref} rotation={[-Math.PI / 3.0, -0.45, 0.2]}>
        <torusGeometry args={[2.38, 0.008, 16, 140]} />
        <meshStandardMaterial
          color="#ddd6fe"
          emissive="#818cf8"
          emissiveIntensity={1.0}
          metalness={0.9}
          roughness={0.15}
          transparent
          opacity={0.42}
        />
        <mesh position={[-2.38, 0, 0]}>
          <sphereGeometry args={[0.048, 16, 16]} />
          <meshStandardMaterial
            color="#f5f3ff"
            emissive="#a78bfa"
            emissiveIntensity={3.0}
          />
        </mesh>
      </mesh>
    </group>
  );
}

function AmbientStarfield({ isPaused }: { isPaused: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 560;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#7dd3fc"),
      new THREE.Color("#818cf8"),
      new THREE.Color("#c084fc"),
      new THREE.Color("#f8fafc"),
    ];

    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * 22;
      pos[i * 3 + 1] = (rand() - 0.5) * 14;
      pos[i * 3 + 2] = (rand() - 0.5) * 10 - 2;

      const c = palette[Math.floor(rand() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, []);

  useFrame((state) => {
    if (isPaused || !pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.016;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.028) * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.044}
        vertexColors
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

class CanvasErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function SpatialScene() {
  const { isMotionPaused } = usePortfolio();
  const [contextLost, setContextLost] = useState(false);

  const fallbackGlow = (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_44%,rgba(56,189,248,0.18),transparent_48%),radial-gradient(circle_at_22%_78%,rgba(99,102,241,0.14),transparent_52%)]" />
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    >
      {/* Studio atmospheric aura behind the 3D WebGL scene */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_73%_46%,rgba(56,189,248,0.15),transparent_65%),radial-gradient(ellipse_48%_45%_at_18%_78%,rgba(99,102,241,0.12),transparent_68%)]" />

      {contextLost ? (
        fallbackGlow
      ) : (
        <CanvasErrorBoundary fallback={fallbackGlow}>
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0, 6.8], fov: 44 }}
            frameloop={isMotionPaused ? "demand" : "always"}
            gl={{
              antialias: true,
              alpha: true,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.18,
              powerPreference: "high-performance",
            }}
            onCreated={({ gl }) => {
              gl.domElement.addEventListener("webglcontextlost", (e) => {
                e.preventDefault();
                setContextLost(true);
              });
              gl.domElement.addEventListener("webglcontextrestored", () => {
                setContextLost(false);
              });
            }}
          >
            <ambientLight intensity={0.4} />
            <directionalLight position={[5, 6, 5]} intensity={2.4} color="#e0f2fe" />
            <pointLight position={[-4, -2, 4]} intensity={2.0} color="#818cf8" />
            <pointLight position={[3, 2, 4]} intensity={2.0} color="#38bdf8" />
            <pointLight position={[1, -3, 3]} intensity={1.5} color="#c084fc" />

            <StudioEnvironment />
            <LiquidTitaniumSculpture isPaused={isMotionPaused} />
            <AmbientStarfield isPaused={isMotionPaused} />
          </Canvas>
        </CanvasErrorBoundary>
      )}
    </div>
  );
}
