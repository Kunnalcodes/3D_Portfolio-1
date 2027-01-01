import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";
import { Monitor } from "lucide-react";

const ComputerMesh = ({ active }) => {
  const computer = useGLTF("/desktop_pc/scene.gltf");
  const ref = useRef();

  useFrame((state) => {
    if (!active || !ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.y = -2.9 + Math.sin(t * 0.6) * 0.08;
    ref.current.rotation.y = -0.22 + Math.sin(t * 0.35) * 0.08;
  });

  return (
    <mesh>
      <hemisphereLight intensity={0.4} groundColor='#09090B' />
      <ambientLight intensity={0.3} />
      <spotLight
        position={[-20, 45, 10]}
        angle={0.14}
        penumbra={1}
        intensity={1.1}
      />
      <pointLight position={[-8, 3, 5]} intensity={0.6} color='#10B981' />
      <group ref={ref} position={[0, -2.9, -1.2]} rotation={[-0.01, -0.22, -0.06]} scale={0.72}>
        <primitive object={computer.scene} />
      </group>
    </mesh>
  );
};

const StaticFallback = () => (
  <div className='w-full h-full flex flex-col items-center justify-center bg-[#111114] border border-[#27272A] rounded-2xl p-6 text-center'>
    <div className='w-14 h-14 rounded-xl bg-[#10B981]/10 border border-[#10B981]/25 flex items-center justify-center text-[#10B981] mb-4'>
      <Monitor className='w-7 h-7' />
    </div>
    <p className='text-sm font-semibold text-[#FAFAFA]'>Workstation Preview</p>
    <p className='text-xs font-mono text-[#A1A1AA] mt-1 max-w-xs'>
      Static view shown on mobile, reduced motion, or low-power devices.
    </p>
  </div>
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
      className='w-full h-[260px] sm:h-[340px] lg:h-[400px] max-h-[420px] rounded-2xl overflow-hidden bg-[#111114] border border-[#27272A] relative'
      aria-label='Interactive 3D workstation preview'
    >
      {enabled ? (
        <Canvas
          frameloop={inView ? "always" : "never"}
          dpr={[1, 1.5]}
          camera={{ position: [19, 3, 5], fov: 26 }}
          gl={{ antialias: true, powerPreference: "default" }}
          className='w-full h-full block'
        >
          <Suspense fallback={null}>
            <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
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
