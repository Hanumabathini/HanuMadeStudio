"use client";

import { useEffect, useState } from "react";
import { PerformanceMonitor } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { ACESFilmicToneMapping, SRGBColorSpace } from "three";
import { CameraRig } from "./CameraRig";
import { Scene } from "./Scene";
import { AnchorProjector } from "./AnchorProjector";
import { PostFX } from "./PostFX";
import { SHOTS, lensToFov } from "@/lib/beats";
import { isSmallScreen, loadProgress } from "@/lib/stores";

/**
 * Fixed full-viewport canvas behind the DOM. pointer-events are off so wheel
 * and touch go straight to Lenis; Phase 3's climax controls will opt specific
 * DOM hit-areas back in rather than letting the canvas eat input.
 *
 * Covers are typeset on canvases with the brand webfonts, so the scene waits
 * for those faces before it builds a single texture.
 */
function useBrandFontsReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const cs = getComputedStyle(document.documentElement);
    const serif = cs.getPropertyValue("--font-instrument-serif").trim();
    const mono = cs.getPropertyValue("--font-jetbrains-mono").trim();
    Promise.all([document.fonts.load(`48px ${serif}`), document.fonts.load(`500 24px ${mono}`)])
      .catch(() => undefined)
      .then(() => document.fonts.ready)
      .then(() => {
        loadProgress.set(0.25);
        setReady(true);
      });
  }, []);
  return ready;
}

export default function Experience({ debug }: { debug: boolean }) {
  const fontsReady = useBrandFontsReady();
  // Adaptive quality: start at the device's best, step resolution down if the
  // frame rate sags, and back up when it recovers. Phones start lower.
  const [small] = useState(isSmallScreen);
  const [dpr, setDpr] = useState(small ? 1.5 : 2);
  return (
    <div className="fixed inset-0 pointer-events-none" aria-hidden>
      <Canvas
        dpr={dpr}
        eventSource={typeof document !== "undefined" ? document.body : undefined}
        eventPrefix="client"
        shadows="percentage"
        gl={{ antialias: true, toneMapping: ACESFilmicToneMapping, toneMappingExposure: 1.15, outputColorSpace: SRGBColorSpace }}
        camera={{ position: SHOTS[0].position, fov: lensToFov(SHOTS[0].lens), near: 0.1, far: 120 }}
      >
        <color attach="background" args={["#0c1517"]} />
        <fog attach="fog" args={["#0c1517", 18, 48]} />
        {fontsReady && <Scene />}
        <CameraRig showPaths={debug} />
        <AnchorProjector />
        <PerformanceMonitor
          bounds={() => [45, 58]}
          flipflops={3}
          onDecline={() => setDpr((d) => Math.max(1, d - 0.5))}
          onIncline={() => setDpr((d) => Math.min(small ? 1.5 : 2, d + 0.5))}
          onFallback={() => setDpr(1)}
        />
        {fontsReady && <PostFX multisampling={small ? 0 : 4} />}
        {debug && <gridHelper args={[80, 40, "#2c2c30", "#232326"]} position-y={-2.59} />}
      </Canvas>
    </div>
  );
}
