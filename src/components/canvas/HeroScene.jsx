import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

const ComputerMesh = ({ active }) => {
  const computer = useGLTF("/desktop_pc/scene.gltf");
  const ref = useRef();

  useFrame((state) => {
    if (!active || !ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.y = -3.15 + Math.sin(t * 0.6) * 0.09;
    ref.current.rotation.y = -0.22 + Math.sin(t * 0.35) * 0.08;
  });

  return (
    <mesh>
      <hemisphereLight intensity={0.4} groundColor='#0C0B0E' />
      <ambientLight intensity={0.3} />
      <spotLight
        position={[-20, 45, 10]}
        angle={0.14}
        penumbra={1}
        intensity={1.15}
      />
      <pointLight position={[-8, 3, 5]} intensity={0.65} color='#D6A8D8' />
      <group ref={ref} position={[0, -3.15, -1.4]} rotation={[-0.01, -0.22, -0.06]} scale={0.78}>
        <primitive object={computer.scene} />
      </group>
    </mesh>
  );
};

const StaticFallback = () => (
  <div
    className='w-full h-full'
    style={{
      background:
        "radial-gradient(circle at 68% 42%, rgba(214, 168, 216, 0.14), rgba(12, 11, 14, 0) 55%)",
    }}
    aria-hidden='true'
  />
);

const canUse3D = () => {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(max-width: 767px)").matches) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4) return false;
  if (typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 4) return false;
  return true;
};

const HeroScene = () => {
  const containerRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    setEnabled(canUse3D());

    const mqMobile = window.matchMedia("(max-width: 767px)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(canUse3D());
    mqMobile.addEventListener("change", update);
    mqMotion.addEventListener("change", update);
    return () => {
      mqMobile.removeEventListener("change", update);
      mqMotion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className='absolute inset-0 w-full h-full overflow-hidden'
      aria-label='Interactive 3D workstation background'
    >
      {enabled ? (
        <Canvas
          frameloop={inView ? "always" : "never"}
          dpr={[1, 1.5]}
          camera={{ position: [20, 3, 5], fov: 25 }}
          gl={{ antialias: true, powerPreference: "default" }}
          className='w-full h-full block'
        >
          <Suspense fallback={null}>
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate={false}
              maxPolarAngle={Math.PI / 2}
              minPolarAngle={Math.PI / 2.25}
            />
            <ComputerMesh active={inView} />
            <Preload all />
          </Suspense>
        </Canvas>
      ) : (
        <StaticFallback />
      )}
    </div>
  );
};

export default HeroScene;
