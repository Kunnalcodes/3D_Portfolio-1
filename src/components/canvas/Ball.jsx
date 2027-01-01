import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Decal,
  Float,
  OrbitControls,
  Preload,
  useTexture,
} from "@react-three/drei";
import CanvasLoader from "../Loader";

const SingleBallMesh = ({ imgUrl, position, speed = 1.6, rotOffset = 0 }) => {
  const [decal] = useTexture([imgUrl]);
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.y = Math.sin(t * 0.7 + rotOffset) * 0.55;
    meshRef.current.rotation.x = Math.cos(t * 0.5 + rotOffset) * 0.18;
  });

  return (
    <Float
      speed={speed}
      rotationIntensity={0.45}
      floatIntensity={0.85}
      position={position}
    >
      <mesh ref={meshRef} castShadow receiveShadow scale={0.68}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color='#f1f5f9'
          roughness={0.35}
          metalness={0.1}
          polygonOffset
          polygonOffsetFactor={-5}
          flatShading
        />
        <Decal
          position={[0, 0, 1]}
          rotation={[2 * Math.PI, 0, 6.25]}
          scale={1}
          map={decal}
          flatShading
        />
      </mesh>
    </Float>
  );
};

// Single shared WebGL Canvas for all rotating 3D tech balls (1 context = 60 FPS, zero dropped contexts)
export const TechBallsCanvas = ({ items }) => {
  const cols = 6;
  const xSpacing = 2.05;
  const ySpacing = 2.05;

  return (
    <Canvas
      frameloop='always'
      dpr={[1, 2]}
      camera={{ position: [0, 0, 8.2], fov: 42 }}
      gl={{ preserveDrawingBuffer: true, antialias: true }}
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[5, 6, 8]} intensity={1.1} color='#ffffff' />
      <pointLight position={[-6, -3, 4]} intensity={0.9} color='#10B981' />
      <pointLight position={[6, 3, 4]} intensity={0.9} color='#8B5CF6' />

      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 1.75}
          minPolarAngle={Math.PI / 2.35}
        />
        {items.map((tech, idx) => {
          const row = Math.floor(idx / cols);
          const col = idx % cols;
          const rowsCount = Math.ceil(items.length / cols);
          const itemsInRow = row === rowsCount - 1 ? items.length - row * cols : cols;
          const x = (col - (itemsInRow - 1) / 2) * xSpacing;
          const y = ((rowsCount - 1) / 2 - row) * ySpacing;

          return (
            <SingleBallMesh
              key={tech.name}
              imgUrl={tech.icon}
              position={[x, y, 0]}
              speed={1.4 + (idx % 3) * 0.25}
              rotOffset={idx * 0.65}
            />
          );
        })}
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

// Backwards-compatible single BallCanvas
const Ball = (props) => {
  const [decal] = useTexture([props.imgUrl]);
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.y = Math.sin(t * 0.8) * 0.5;
  });

  return (
    <Float speed={1.75} rotationIntensity={0.6} floatIntensity={1.6}>
      <ambientLight intensity={0.45} />
      <directionalLight position={[0, 0, 2]} intensity={1} />
      <mesh ref={meshRef} castShadow receiveShadow scale={2.75}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color='#f1f5f9'
          polygonOffset
          polygonOffsetFactor={-5}
          flatShading
        />
        <Decal
          position={[0, 0, 1]}
          rotation={[2 * Math.PI, 0, 6.25]}
          scale={1}
          map={decal}
          flatShading
        />
      </mesh>
    </Float>
  );
};

const BallCanvas = ({ icon }) => {
  return (
    <Canvas
      frameloop='always'
      dpr={[1, 2]}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls enableZoom={false} />
        <Ball imgUrl={icon} />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default BallCanvas;
