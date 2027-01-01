import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";
import * as THREE from "three";

import CanvasLoader from "../Loader";

const Computers = ({ isMobile }) => {
  const computer = useGLTF("/desktop_pc/scene.gltf");
  const groupRef = useRef();
  const scrollProgress = useRef(0);
  const entrance = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const h = window.innerHeight || 800;
      scrollProgress.current = THREE.MathUtils.clamp(window.scrollY / h, 0, 1.2);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    // Smooth cinematic entrance travel
    entrance.current = THREE.MathUtils.lerp(entrance.current, 1, 1 - Math.exp(-dt * 2.4));
    const s = scrollProgress.current;

    const baseScale = isMobile ? 0.68 : 0.78;
    const baseY = isMobile ? -3.0 : -3.35;
    const baseZ = isMobile ? -2.2 : -1.5;

    // Gentle orbital travel + scroll-driven travel
    const travelX = Math.sin(t * 0.45) * 0.35 + (1 - entrance.current) * 5.0 - s * 2.6;
    const travelY = baseY + Math.sin(t * 0.75) * 0.14 - (1 - entrance.current) * 0.9 - s * 1.1;
    const travelZ = baseZ + Math.cos(t * 0.45) * 0.25 + (1 - entrance.current) * 2.5 + s * 1.2;

    const targetRotX = -0.01 + Math.sin(t * 0.5) * 0.025 + s * 0.12;
    const targetRotY = -0.2 + Math.sin(t * 0.35) * 0.14 + (1 - entrance.current) * 0.45 + s * 0.65;
    const targetRotZ = -0.08 + Math.cos(t * 0.45) * 0.025 - s * 0.06;

    const targetScale = baseScale * (0.86 + entrance.current * 0.14) * (1 - s * 0.18);

    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, travelX, 1 - Math.exp(-dt * 5));
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, travelY, 1 - Math.exp(-dt * 5));
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, travelZ, 1 - Math.exp(-dt * 5));

    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 1 - Math.exp(-dt * 5));
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 1 - Math.exp(-dt * 5));
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRotZ, 1 - Math.exp(-dt * 5));

    const curScale = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 1 - Math.exp(-dt * 5));
    groupRef.current.scale.setScalar(curScale);
  });

  return (
    <mesh>
      <hemisphereLight intensity={0.32} groundColor='#08090E' />
      <ambientLight intensity={0.22} />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.14}
        penumbra={1}
        intensity={1.25}
        castShadow
        shadow-mapSize={1024}
      />
      {/* Studio Emerald & Violet Rim Lights */}
      <pointLight position={[-10, 4, 6]} intensity={0.85} color='#10B981' />
      <pointLight position={[10, 2, -6]} intensity={0.85} color='#8B5CF6' />
      <pointLight intensity={0.9} position={[0, 3, 2]} />

      <group ref={groupRef} position={[4, -4, 1]} scale={isMobile ? 0.58 : 0.68}>
        <primitive object={computer.scene} />
      </group>
    </mesh>
  );
};

const ComputersCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 500px)");
    setIsMobile(mediaQuery.matches);

    const handleMediaQueryChange = (event) => {
      setIsMobile(event.matches);
    };

    mediaQuery.addEventListener("change", handleMediaQueryChange);
    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  return (
    <Canvas
      frameloop='always'
      shadows
      dpr={[1, 2]}
      camera={{ position: [20, 3, 5], fov: 25 }}
      gl={{ preserveDrawingBuffer: true, antialias: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2.25}
        />
        <Computers isMobile={isMobile} />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default ComputersCanvas;
