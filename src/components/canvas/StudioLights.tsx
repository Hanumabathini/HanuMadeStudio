"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Object3D, type DirectionalLight, type SpotLight } from "three";
import { range, scroll } from "@/lib/scroll-store";
import { STAND } from "@/lib/shelf-layout";
import { isSmallScreen } from "@/lib/stores";

const SHADOW = isSmallScreen() ? 1024 : 2048;

/**
 * Lighting is a photo studio, not a constellation of point lights:
 *
 *  • A baked <Environment> (256px cube, rendered once) holding Lightformer
 *    softboxes: a large warm key panel, a cool fill strip, two rim strips
 *    behind the wall edges and a tungsten disc that reads in the brass.
 *  • One real shadow-casting key that sweeps ~110° across the spines in
 *    Beat 02 — the "window light moving across the room".
 *  • The desk lamp: a tungsten spot that warms up for the Beat 04 climax.
 */
export function StudioLights() {
  const key = useRef<DirectionalLight>(null);
  const lamp = useRef<SpotLight>(null);

  useEffect(() => {
    // Lights aim at their .target, which must be in the scene graph to update.
    const k = key.current!;
    k.target.position.set(0.4, 0.2, 0);
    k.parent?.add(k.target);
    const l = lamp.current!;
    const t = new Object3D();
    t.position.set(...STAND.book.position);
    l.parent?.add(t);
    l.target = t;
    return () => {
      k.target.removeFromParent();
      t.removeFromParent();
    };
  }, []);

  useFrame(() => {
    const p = scroll.progress;
    if (key.current) {
      // Low raking window light from the left → swings to a 3/4 front key.
      const a = -1.25 + range(p, 0.18, 0.46) * 1.9;
      key.current.position.set(Math.sin(a) * 10, 6.5 - range(p, 0.18, 0.46) * 1.5, Math.cos(a) * 10);
      // Dim during the macro so the pulled books carry the frame, swell for the finale.
      key.current.intensity = 2.6 - 0.9 * range(p, 0.5, 0.62) + 0.9 * range(p, 0.9, 1.0) - 0.6 * range(p, 0.72, 0.8) * (1 - range(p, 0.88, 0.95));
    }
    if (lamp.current) {
      lamp.current.intensity = 1.5 + 6.5 * range(p, 0.7, 0.8) - 3 * range(p, 0.9, 1);
    }
  });

  return (
    <>
      <Environment resolution={256} frames={1} environmentIntensity={0.85}>
        {/* Key softbox: big, warm, high camera-left */}
        <Lightformer form="rect" intensity={2.2} color="#fff1df" position={[-6, 5, 7]} scale={[9, 5, 1]} target={[0, 0, 0]} />
        {/* Cool fill strip from the front, low */}
        <Lightformer form="rect" intensity={0.5} color="#d5e4e6" position={[2, -1, 10]} scale={[12, 1.5, 1]} target={[0, 0, 0]} />
        {/* Rim strips behind the carcass edges */}
        <Lightformer form="rect" intensity={3} color="#ffe6c7" position={[-5, 2, -5]} scale={[0.6, 9, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={3} color="#ffe6c7" position={[6, 2, -4]} scale={[0.6, 9, 1]} target={[0, 0, 0]} />
        {/* Tungsten disc — the warm glint in brass and on cloth sheen */}
        <Lightformer form="circle" intensity={4} color="#f2b35e" position={[5, 3, 5]} scale={1.6} target={[0, 0, 0]} />
        {/* Ceiling bounce */}
        <Lightformer form="rect" intensity={0.35} color="#f6f2ea" position={[0, 9, 2]} rotation-x={Math.PI / 2} scale={[14, 8, 1]} />
      </Environment>

      <directionalLight
        ref={key}
        color="#ffe9cf"
        intensity={2.6}
        position={[-9, 6.5, 3]}
        castShadow
        shadow-mapSize={[SHADOW, SHADOW]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={6}
        shadow-camera-bottom={-4}
        shadow-camera-near={1}
        shadow-camera-far={30}
      />

      <spotLight
        ref={lamp}
        position={STAND.lamp.shade}
        color="#ffc77d"
        intensity={3}
        angle={0.75}
        penumbra={0.85}
        distance={7}
        decay={2}
        castShadow
        shadow-mapSize={[SHADOW / 2, SHADOW / 2]}
        shadow-bias={-0.0006}
      />
    </>
  );
}
