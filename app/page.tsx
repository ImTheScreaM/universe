"use client";

import { Sparkles, Stars } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef } from "react";
import Galaxy from "./components/galaxy/Galaxy";

export default function Home() {
  const audioRef = useRef<HTMLAudioElement | null>(null);




  return (
    <main
      style={{
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        background:
          "radial-gradient(circle at center, #250016 0%, #080008 50%, #000000 100%)",
      }}
    >
      <Canvas
        camera={{
          position: [3, 3, 18],
          fov: 55,
        }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.8} />

        <pointLight
          position={[0, 5, 8]}
          color="#ff4d8d"
          intensity={20}
          distance={30}
        />

        <Suspense fallback={null}>
          <Galaxy/>
          <Stars
            radius={60}
            depth={30}
            count={8000}
            factor={5}
            saturation={0}
            fade
            speed={2}
          />

          <Sparkles
            count={100}
            speed={1}
            opacity={1}
            color="#f00000"
            size={10}
            scale={40}
          />
        </Suspense>
      </Canvas>
    </main>
  );
}
