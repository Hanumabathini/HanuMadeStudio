"use client";

import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { Color, DoubleSide, MeshStandardMaterial } from "three";
import { paperEdgeTexture, walnutTexture, weaveTexture } from "@/lib/textures";

/**
 * The material library. Three authored families, nothing else:
 *
 *  1. PAPER & CLOTH — matte, high roughness, micro-texture from a weave bump.
 *     Covers, page blocks, the linen back panel, plaster and elastic bands are
 *     all this family with different colour/maps.
 *  2. WALNUT — oiled hardwood, mid roughness, procedural grain.
 *  3. BRASS — brushed metal accent (spiral coils, lamp, bookends).
 *
 * Built once, shared by context, disposed on unmount.
 */
function build() {
  const weave = weaveTexture();
  const walnutH = walnutTexture(false);
  const walnutV = walnutTexture(true);
  const edges = paperEdgeTexture();

  const paperEdge = new MeshStandardMaterial({ map: edges, roughness: 0.95, color: "#ffffff" });
  const walnut = new MeshStandardMaterial({ map: walnutH, roughness: 0.5, metalness: 0, bumpMap: walnutH, bumpScale: 0.4 });
  const walnutVert = new MeshStandardMaterial({ map: walnutV, roughness: 0.5, bumpMap: walnutV, bumpScale: 0.4 });
  const linen = new MeshStandardMaterial({ color: "#16282b", roughness: 1, bumpMap: weave, bumpScale: 1.2 });
  const plaster = new MeshStandardMaterial({ color: "#121c1e", roughness: 1 });
  const floor = new MeshStandardMaterial({ map: walnutH.clone(), color: new Color("#6b5a50"), roughness: 0.62 });
  floor.map!.repeat.set(10, 40);
  floor.map!.needsUpdate = true;
  const brass = new MeshStandardMaterial({ color: "#b48f55", metalness: 1, roughness: 0.32, side: DoubleSide });
  const elastic = new MeshStandardMaterial({ color: "#1b1d1f", roughness: 0.55, bumpMap: weave, bumpScale: 0.6 });
  const band = new MeshStandardMaterial({ color: "#efe7d8", roughness: 0.9 });

  const all = { paperEdge, walnut, walnutVert, linen, plaster, floor, brass, elastic, band, weave };
  return {
    ...all,
    dispose() {
      [weave, walnutH, walnutV, edges, floor.map!].forEach((t) => t.dispose());
      [paperEdge, walnut, walnutVert, linen, plaster, floor, brass, elastic, band].forEach((m) => m.dispose());
    },
  };
}

export type Studio = ReturnType<typeof build>;
const Ctx = createContext<Studio | null>(null);

export function StudioMaterials({ children }: { children: ReactNode }) {
  const studio = useMemo(build, []);
  useEffect(() => () => studio.dispose(), [studio]);
  return <Ctx.Provider value={studio}>{children}</Ctx.Provider>;
}

export function useStudio() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStudio outside <StudioMaterials>");
  return s;
}
