"use client";

import { useRef, useEffect, MutableRefObject, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Stars, MeshDistortMaterial } from "@react-three/drei";
import { gsap, ScrollTrigger, EXPO_OUT } from "@/lib/gsap";
import * as THREE from "three";

// ─── Camera flies toward the geometry on scroll ───────────────────────────────
function CameraRig({ progress }: { progress: MutableRefObject<number> }) {
  const { camera } = useThree();

  useFrame(() => {
    const t = progress.current;
    const targetZ = THREE.MathUtils.lerp(7, 0.6, Math.min(t / 0.75, 1));
    const targetY = THREE.MathUtils.lerp(0, -1.8, Math.min(t / 0.75, 1));
    const targetFov = THREE.MathUtils.lerp(50, 70, Math.min(t / 0.75, 1));
    camera.position.z += (targetZ - camera.position.z) * 0.055;
    camera.position.y += (targetY - camera.position.y) * 0.055;
    if ((camera as THREE.PerspectiveCamera).fov !== undefined) {
      (camera as THREE.PerspectiveCamera).fov += (targetFov - (camera as THREE.PerspectiveCamera).fov) * 0.04;
      (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
    }
    camera.lookAt(0, 0, 0);
  });

  return null;
}

// ─── Central geometry: distorted icosahedron (abstract "data sphere") ─────────
function AbstractGeo() {
  const solidRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (solidRef.current) {
      solidRef.current.rotation.x = t * 0.09;
      solidRef.current.rotation.y = t * 0.14;
    }
    if (wireRef.current) {
      wireRef.current.rotation.x = t * 0.06;
      wireRef.current.rotation.y = -t * 0.1;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
      <group>
        {/* Inner solid — distorted sphere */}
        <mesh ref={solidRef}>
          <icosahedronGeometry args={[1.6, 4]} />
          <MeshDistortMaterial
            color="#1d4ed8"
            metalness={0.7}
            roughness={0.15}
            distort={0.38}
            speed={1.8}
            envMapIntensity={0.8}
          />
        </mesh>
        {/* Outer wireframe — slightly larger */}
        <mesh ref={wireRef} scale={1.14}>
          <icosahedronGeometry args={[1.6, 2]} />
          <meshBasicMaterial color="#60a5fa" wireframe transparent opacity={0.25} />
        </mesh>
      </group>
    </Float>
  );
}

// ─── Orbiting nodes (supply chain "hubs") ─────────────────────────────────────
function OrbitRing() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.elapsedTime * 0.22;
      groupRef.current.rotation.x = Math.sin(clock.elapsedTime * 0.08) * 0.15;
    }
  });

  const count = 7;
  const radius = 3.4;

  return (
    <group ref={groupRef}>
      {Array.from({ length: count }).map((_, i) => {
        const angle = (i / count) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * radius, Math.sin(angle * 0.6) * 0.5, Math.sin(angle) * radius]}
          >
            <sphereGeometry args={[0.07, 12, 12]} />
            <meshBasicMaterial color="#93c5fd" />
          </mesh>
        );
      })}
    </group>
  );
}

// ─── Scene root ───────────────────────────────────────────────────────────────
function Scene({ progress }: { progress: MutableRefObject<number> }) {
  return (
    <>
      <CameraRig progress={progress} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} color="#e0f2fe" />
      <pointLight position={[-4, -4, -4]} intensity={0.5} color="#3b82f6" />
      <AbstractGeo />
      <OrbitRing />
      <Stars radius={80} depth={60} count={3000} factor={3} saturation={0} fade speed={0.6} />
    </>
  );
}

// ─── HeroScene: sticky container + Canvas + glass overlay ─────────────────────
export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useRef(0);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Camera fly-through progress
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1.2,
        onUpdate: (self) => {
          scrollProgress.current = self.progress;
        },
      });

      // Text overlay fades out in first 35% of scroll
      gsap.to(overlayRef.current, {
        opacity: 0,
        y: -40,
        ease: EXPO_OUT,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "35% top",
          scrub: true,
        },
      });

      // Canvas fades out in last 25%
      gsap.to(canvasWrapRef.current, {
        opacity: 0,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "72% top",
          end: "92% top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} style={{ height: "280vh", position: "relative" }}>
      {/* Sticky viewport wrapper */}
      <div
        style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden", background: "#0a0a0a" }}
      >
        {/* 3D Canvas */}
        <div ref={canvasWrapRef} style={{ position: "absolute", inset: 0 }}>
          <Canvas
            camera={{ position: [0, 0, 7], fov: 50 }}
            dpr={[1, 2]}
            gl={{ antialias: true, alpha: false }}
            style={{ background: "#0a0a0a" }}
          >
            <Suspense fallback={null}>
              <Scene progress={scrollProgress} />
            </Suspense>
          </Canvas>
        </div>

        {/* Radial gradient vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse at center, transparent 30%, #0a0a0a 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Glass text overlay */}
        <div
          ref={overlayRef}
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
            zIndex: 10,
            padding: "0 1.5rem",
          }}
        >
          {/* Glass card */}
          <div
            style={{
              background: "rgba(255,255,255,0.04)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "16px",
              padding: "2.5rem 3rem",
              textAlign: "center",
              maxWidth: "680px",
            }}
          >
            <p
              style={{
                fontSize: "0.7rem",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#60a5fa",
                marginBottom: "1rem",
              }}
            >
              Open to opportunities in DACH
            </p>
            <h1
              style={{
                fontSize: "clamp(2.2rem, 5vw, 3.75rem)",
                fontWeight: 700,
                color: "#f4f4f5",
                letterSpacing: "-0.02em",
                lineHeight: 1.08,
                marginBottom: "1rem",
              }}
            >
              Samyak Gade
            </h1>
            <p
              style={{
                fontSize: "clamp(1rem, 2vw, 1.25rem)",
                fontWeight: 500,
                color: "#a1a1aa",
                marginBottom: "2rem",
                lineHeight: 1.5,
              }}
            >
              Supply Chain &amp; Tech Professional
              <br />
              <span style={{ fontSize: "0.9em", color: "#71717a" }}>
                ISM Hamburg · B.Tech CS · Logistics Automation
              </span>
            </p>
            <div
              style={{
                display: "flex",
                gap: "0.75rem",
                justifyContent: "center",
                flexWrap: "wrap",
                pointerEvents: "auto",
              }}
            >
              <a
                href="#projects"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  height: "2.75rem",
                  padding: "0 1.5rem",
                  borderRadius: "6px",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  background: "#3b82f6",
                  color: "white",
                  textDecoration: "none",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#2563eb")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#3b82f6")}
              >
                View my work
              </a>
              <a
                href="#contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  height: "2.75rem",
                  padding: "0 1.5rem",
                  borderRadius: "6px",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  background: "rgba(255,255,255,0.08)",
                  color: "#e4e4e7",
                  border: "1px solid rgba(255,255,255,0.12)",
                  textDecoration: "none",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.14)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
              >
                Get in touch
              </a>
            </div>
          </div>

          {/* Scroll hint */}
          <div
            style={{
              position: "absolute",
              bottom: "2rem",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.25rem",
              color: "#52525b",
              fontSize: "0.7rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            <span>Scroll</span>
            <span style={{ fontSize: "0.9rem" }}>↓</span>
          </div>
        </div>
      </div>
    </div>
  );
}
