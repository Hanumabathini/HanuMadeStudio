"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { ChromaticAberration, EffectComposer, Noise, ToneMapping, Vignette } from "@react-three/postprocessing";
import { BlendFunction, ToneMappingMode, type ChromaticAberrationEffect } from "postprocessing";
import { Vector2 } from "three";
import { damp } from "maath/easing";
import { scroll } from "@/lib/scroll-store";

/**
 * Filmic finish, deliberately quiet:
 *  • chromatic aberration that only exists while the reader is scrolling —
 *    the lens "smears" with velocity and settles back to zero at rest,
 *    radially modulated so the centre of frame stays sharp;
 *  • ACES Filmic (the composer disables renderer tone mapping, so it's
 *    re-applied here, before the display-referred effects);
 *  • a soft vignette and fine overlay grain.
 * No bloom.
 */
export function PostFX({ multisampling = 4 }: { multisampling?: number }) {
  const ca = useRef<ChromaticAberrationEffect>(null);
  const offset = useMemo(() => new Vector2(0, 0), []);
  const amount = useRef({ v: 0 });

  useFrame((_, delta) => {
    const a = amount.current;
    damp(a, "v", Math.min(1, Math.abs(scroll.velocity) * 2.2), 0.18, delta);
    const px = 0.0022 * a.v;
    offset.set(px, px * 0.35);
    if (ca.current) ca.current.offset = offset;
  });

  return (
    <EffectComposer multisampling={multisampling} enableNormalPass={false}>
      <ChromaticAberration ref={ca} offset={offset} radialModulation modulationOffset={0.25} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      <Vignette offset={0.32} darkness={0.62} eskil={false} />
      <Noise premultiply blendFunction={BlendFunction.OVERLAY} opacity={0.32} />
    </EffectComposer>
  );
}
