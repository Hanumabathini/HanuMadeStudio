"use client";

import { useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { ACESFilmicToneMapping, SRGBColorSpace } from "three";
import { StudioMaterials } from "@/components/canvas/materials";
import { PostFX } from "@/components/canvas/PostFX";
import { isSmallScreen } from "@/lib/stores";
import { useFontsReady } from "@/lib/useFontsReady";

/**
 * The product-photography set shared by the shop and edition pages: the same
 * renderer settings, material library, softbox environment and filmic post
 * stack as the reading room, so every page reads as the same film stock.
 * Children (camera work, lights, books) mount once the brand fonts are
 * drawable, because covers are typeset on canvases with them.
 */
export function StageCanvas({
  children,
  fov,
  position,
  className = "",
  interactive = false,
}: {
  children: ReactNode;
  fov: number;
  position: [number, number, number];
  className?: string;
  interactive?: boolean;
}) {
  const fonts = useFontsReady();
  const [small] = useState(isSmallScreen);
  const [dpr, setDpr] = useState(small ? 1.5 : 2);
  return (
    <div className={`${className} transition-opacity duration-[1200ms] ease-out ${fonts ? "opacity-100" : "opacity-0"}`} aria-hidden>
      <Canvas
        dpr={dpr}
        shadows="percentage"
        style={{ pointerEvents: interactive ? "auto" : "none", touchAction: "pan-y" }}
        gl={{ antialias: true, toneMapping: ACESFilmicToneMapping, toneMappingExposure: 1.1, outputColorSpace: SRGBColorSpace }}
        camera={{ position, fov, near: 0.05, far: 60 }}
      >
        <color attach="background" args={["#0c1517"]} />
        <fog attach="fog" args={["#0c1517", 7, 20]} />
        <Environment resolution={256} frames={1} environmentIntensity={0.7}>
          <Lightformer form="rect" intensity={2} color="#fff1df" position={[-5, 4, 6]} scale={[8, 4, 1]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={0.45} color="#d5e4e6" position={[2, -1, 8]} scale={[10, 1.4, 1]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={2.6} color="#ffe6c7" position={[-4, 2, -4]} scale={[0.6, 8, 1]} target={[0, 0, 0]} />
          <Lightformer form="circle" intensity={3.5} color="#f2b35e" position={[4, 3, 4]} scale={1.4} target={[0, 0, 0]} />
        </Environment>
        <PerformanceMonitor
          bounds={() => [45, 58]}
          flipflops={3}
          onDecline={() => setDpr((d) => Math.max(1, d - 0.5))}
          onIncline={() => setDpr((d) => Math.min(small ? 1.5 : 2, d + 0.5))}
          onFallback={() => setDpr(1)}
        />
        {fonts && <StudioMaterials>{children}</StudioMaterials>}
        <PostFX multisampling={small ? 0 : 4} />
      </Canvas>
    </div>
  );
}
