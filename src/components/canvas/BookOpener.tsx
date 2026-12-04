"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { damp } from "maath/easing";
import { CanvasTexture, MeshStandardMaterial, SRGBColorSpace, type Group, type Texture } from "three";
import { TRIM, type Edition } from "@/lib/catalogue";
import { interiorPages, spreadsOf } from "@/lib/interior";
import { coverTexture } from "@/lib/textures";
import { bookAnim, bookView, reducedMotion, setBook } from "@/lib/stores";

/**
 * Opens a closed Edition3D (same local frame: front cover faces +X, spine
 * at +Z). A cover board hinged on the spine edge swings open to the left,
 * revealing a right-hand page; page turns are single leaves hinged on the
 * same edge, with the real preview page on the front and the next page on
 * the back. Everything is driven from the bookView store in useFrame; React
 * only renders once the page textures exist.
 */
const SPIRAL_GAP = 0.05;
const TURN_S = 0.75;

function tex(c: HTMLCanvasElement) {
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Swap a page texture (map + emissiveMap, so the page glows with its own ink). */
function setMap(m: MeshStandardMaterial, t: Texture) {
  m.map = t;
  m.emissiveMap = t;
  m.needsUpdate = true;
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function BookOpener({ edition }: { edition: Edition }) {
  const [S, H, D] = TRIM[edition.format];
  const gap = edition.format === "spiral" ? SPIRAL_GAP : 0;
  const Dp = D - gap;
  const xf = S / 2;
  const zh = D / 2 - gap;

  const [spreads, setSpreads] = useState<Texture[][] | null>(null);
  useEffect(() => {
    let live = true;
    let made: Texture[] = [];
    interiorPages(edition).then((pages) => {
      if (!live) return;
      const s = spreadsOf(edition, pages).map(([l, r]) => [tex(l), tex(r)]);
      made = s.flat();
      setSpreads(s);
      setBook({ count: s.length });
    });
    return () => {
      live = false;
      made.forEach((t) => t.dispose());
    };
  }, [edition]);

  const mats = useMemo(() => {
    // A touch of self-illumination keeps pages legible under the warm key.
    const paper = { roughness: 0.9, color: "#ffffff", emissive: "#ffffff", emissiveIntensity: 0.28 };
    const coverMap = coverTexture(edition, H / Dp);
    return {
      coverMap,
      cover: new MeshStandardMaterial({ map: coverMap, roughness: 0.7 }),
      left: new MeshStandardMaterial(paper),
      right: new MeshStandardMaterial(paper),
      front: new MeshStandardMaterial(paper),
      back: new MeshStandardMaterial(paper),
      edge: new MeshStandardMaterial({ color: edition.cover, roughness: 0.8 }),
      paperEdge: new MeshStandardMaterial({ color: "#efe8da", roughness: 0.95 }),
    };
  }, [edition, H, Dp]);
  useEffect(
    () => () => {
      mats.coverMap.dispose();
      Object.values(mats).forEach((m) => "dispose" in m && m.dispose());
    },
    [mats],
  );

  const root = useRef<Group>(null);
  const cover = useRef<Group>(null);
  const leaf = useRef<Group>(null);
  const st = useRef({ o: 0, shown: 0, flip: null as null | { dir: 1 | -1; t: number } });

  // Start each book closed on spread 0.
  useEffect(() => {
    bookAnim.o = 0;
    return () => {
      bookAnim.o = 0;
    };
  }, [edition]);

  useEffect(() => {
    if (!spreads) return;
    const s = st.current;
    s.shown = 0;
    setMap(mats.left, spreads[0][0]);
    setMap(mats.right, spreads[0][1]);
  }, [spreads, mats]);

  useFrame((_, delta) => {
    const s = st.current;
    const view = bookView.get();
    if (process.env.NODE_ENV !== "production") (window as unknown as { __book: unknown }).__book = { ...s, view, n: spreads?.length };
    const still = reducedMotion.get();
    const target = spreads && view.open ? 1 : 0;
    if (still) s.o = target;
    else damp(s, "o", target, 0.35, Math.min(delta, 1 / 20));
    bookAnim.o = s.o;
    const visible = s.o > 0.002;
    if (root.current) root.current.visible = visible;
    if (!spreads || !visible) return;
    if (cover.current) cover.current.rotation.y = -s.o * Math.PI * 0.985;

    const want = Math.min(Math.max(view.spread, 0), spreads.length - 1);
    if (!s.flip && want !== s.shown && s.o > 0.9) {
      const dir: 1 | -1 = want > s.shown ? 1 : -1;
      if (dir > 0) {
        setMap(mats.front, spreads[s.shown][1]);
        setMap(mats.back, spreads[s.shown + 1][0]);
        setMap(mats.right, spreads[s.shown + 1][1]);
      } else {
        setMap(mats.front, spreads[s.shown - 1][1]);
        setMap(mats.back, spreads[s.shown][0]);
        setMap(mats.left, spreads[s.shown - 1][0]);
      }
      s.flip = { dir, t: still ? 1 : 0 };
    }
    const f = s.flip;
    if (f) {
      f.t = Math.min(1, f.t + delta / TURN_S);
      const a = ease(f.t);
      if (leaf.current) {
        leaf.current.visible = true;
        leaf.current.rotation.y = -(f.dir > 0 ? a : 1 - a) * Math.PI * 0.98;
        // A little lift mid-turn so the leaf doesn't skim the page.
        leaf.current.position.x = Math.sin(a * Math.PI) * 0.03;
      }
      if (f.t >= 1) {
        if (f.dir > 0) {
          setMap(mats.left, spreads[s.shown + 1][0]);
          s.shown++;
        } else {
          setMap(mats.right, spreads[s.shown - 1][1]);
          s.shown--;
        }
        s.flip = null;
        if (leaf.current) leaf.current.visible = false;
      }
    }
  });

  const t = 0.01;
  return (
    <group ref={root} visible={false}>
      {/* Right-hand page, laid over the closed cover face */}
      <mesh position={[xf + 0.002, 0, zh - Dp / 2]} rotation-y={Math.PI / 2} material={mats.right} receiveShadow>
        <planeGeometry args={[Dp, H]} />
      </mesh>
      <group position={[xf, 0, zh]}>
        {/* Cover board: outside = cover, inside = left-hand page */}
        <group ref={cover}>
          <mesh position={[t / 2 + 0.003, 0, -Dp / 2]} material={[mats.cover, mats.left, mats.edge, mats.edge, mats.edge, mats.edge]} castShadow>
            <boxGeometry args={[t, H, Dp]} />
          </mesh>
        </group>
        {/* Turning leaf */}
        <group ref={leaf} visible={false}>
          <mesh position={[0.005, 0, -Dp / 2]} material={[mats.front, mats.back, mats.paperEdge, mats.paperEdge, mats.paperEdge, mats.paperEdge]} castShadow>
            <boxGeometry args={[0.002, H * 0.995, Dp * 0.995]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
