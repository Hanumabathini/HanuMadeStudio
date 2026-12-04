"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, type Ref } from "react";
import type { ThreeElements } from "@react-three/fiber";
import { Matrix4, Quaternion, Vector3, MeshStandardMaterial, type Group, type InstancedMesh, type Material } from "three";
import { TRIM, type Edition } from "@/lib/catalogue";
import { coverTexture, spineTexture } from "@/lib/textures";
import { useStudio } from "./materials";

/**
 * One edition, built from its format.
 *
 * Local frame: spine faces +Z, front cover faces +X, fore-edge faces -Z,
 * head is +Y. BoxGeometry material order is [+X, -X, +Y, -Y, +Z, -Z].
 * Every format is a few boxes, so all 30 editions cost ~120 draw calls before
 * instancing; spiral coils are a single InstancedMesh per planner.
 */
type Props = ThreeElements["group"] & { edition: Edition; ref?: Ref<Group> };

const COIL_GAP = 0.05;

export function Edition3D({ edition, ref, ...group }: Props) {
  const studio = useStudio();
  const f = edition.format;
  const [S, H, D] = TRIM[f];

  const mats = useMemo(() => {
    const cloth = f === "hardcover" || f === "folio";
    const faceW = f === "spiral" ? D - COIL_GAP : D;
    const coverMap = coverTexture(edition, H / faceW);
    const spineMap = f === "spiral" || f === "notepad" || f === "pocket" ? null : spineTexture(edition, H / S);
    const rough = cloth ? 0.92 : f === "notepad" ? 0.8 : 0.66;
    const bump = cloth ? { bumpMap: studio.weave, bumpScale: 0.9 } : {};
    const cover = new MeshStandardMaterial({ map: coverMap, roughness: rough, ...bump });
    const spine = spineMap ? new MeshStandardMaterial({ map: spineMap, roughness: rough, ...bump }) : null;
    const back = new MeshStandardMaterial({ color: edition.cover, roughness: rough, ...bump });
    return { cover, spine, back, maps: [coverMap, spineMap] };
  }, [edition, f, S, H, D, studio.weave]);

  useEffect(
    () => () => {
      mats.maps.forEach((m) => m?.dispose());
      [mats.cover, mats.spine, mats.back].forEach((m) => m?.dispose());
    },
    [mats],
  );

  const { cover, back } = mats;
  const spine = mats.spine ?? back;
  const edge = studio.paperEdge;

  return (
    <group ref={ref} {...group}>
      {(f === "paperback" || f === "workbook") && (
        <Box size={[S, H, D]} material={[cover, back, edge, edge, spine, edge]} />
      )}

      {f === "folio" && <Box size={[S, H, D]} material={[cover, back, back, back, spine, back]} />}

      {f === "notepad" && (
        <>
          <Box size={[S, H, D]} material={[cover, back, back, edge, edge, edge]} />
          {/* Gummed head strip */}
          <Box size={[S + 0.004, 0.05, D + 0.004]} position={[0, H / 2 - 0.022, 0]} material={back} />
        </>
      )}

      {f === "hardcover" && <Hardcover S={S} H={H} D={D} cover={cover} back={back} spine={spine} />}

      {f === "spiral" && <Spiral S={S} H={H} D={D} cover={cover} back={back} />}

      {f === "pocket" && <Pocket S={S} H={H} D={D} cover={cover} back={back} />}
    </group>
  );
}

function Box({ size, material, ...rest }: { size: [number, number, number]; material: Material | Material[] } & ThreeElements["mesh"]) {
  return (
    <mesh castShadow receiveShadow material={material} {...rest}>
      <boxGeometry args={size} />
    </mesh>
  );
}

type Part = { S: number; H: number; D: number; cover: Material; back: Material };

function Hardcover({ S, H, D, cover, back, spine }: Part & { spine: Material }) {
  const studio = useStudio();
  const b = 0.016; // board thickness
  const o = 0.018; // board overhang (squares)
  return (
    <>
      <Box size={[b, H, D - b]} position={[S / 2 - b / 2, 0, -b / 2]} material={[cover, back, back, back, back, back]} />
      <Box size={[b, H, D - b]} position={[-S / 2 + b / 2, 0, -b / 2]} material={back} />
      <Box size={[S, H, b]} position={[0, 0, D / 2 - b / 2]} material={[back, back, back, back, spine, back]} />
      <Box size={[S - 2 * b, H - 2 * o, D - o - b]} position={[0, 0, (o - b) / 2]} material={studio.paperEdge} />
      {/* Elastic closure band near the fore-edge */}
      <Box size={[S + 0.01, H + 0.004, 0.022]} position={[0, 0, -D / 2 + 0.075]} material={studio.elastic} />
      {/* Ribbon marker tail */}
      <Box size={[0.004, 0.16, 0.018]} position={[0, -H / 2 - 0.06, 0.02]} rotation-z={0.08} material={studio.elastic} />
    </>
  );
}

function Spiral({ S, H, D, cover, back }: Part) {
  const studio = useStudio();
  const coil = useRef<InstancedMesh>(null);
  const b = 0.009;
  const o = 0.012;
  const boardD = D - COIL_GAP + 0.03;
  const zHole = D / 2 - COIL_GAP + 0.014;
  const R = S / 2 + 0.012;
  const loops = Math.floor((H - 0.06) / 0.042);

  useLayoutEffect(() => {
    const m = new Matrix4();
    const q = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), Math.PI / 2);
    const s = new Vector3(1, 1, 1);
    for (let i = 0; i < loops; i++) {
      const y = -H / 2 + 0.03 + (i + 0.5) * ((H - 0.06) / loops);
      m.compose(new Vector3(0, y, zHole + 0.02), q, s);
      coil.current!.setMatrixAt(i, m);
    }
    coil.current!.instanceMatrix.needsUpdate = true;
  }, [H, loops, zHole]);

  return (
    <>
      <Box size={[b, H, boardD]} position={[S / 2 - b / 2, 0, -D / 2 + boardD / 2]} material={[cover, back, back, back, back, back]} />
      <Box size={[b, H, boardD]} position={[-S / 2 + b / 2, 0, -D / 2 + boardD / 2]} material={back} />
      <Box
        size={[S - 2 * b, H - 2 * o, D - COIL_GAP - o + 0.02]}
        position={[0, 0, (o - COIL_GAP + 0.02) / 2]}
        material={studio.paperEdge}
      />
      <instancedMesh ref={coil} args={[undefined, undefined, loops]} material={studio.brass} castShadow>
        <torusGeometry args={[R, 0.0045, 6, 24]} />
      </instancedMesh>
    </>
  );
}

function Pocket({ S, H, D, cover, back }: Part) {
  const studio = useStudio();
  const t = S / 3 - 0.003;
  return (
    <>
      {[1, 0, -1].map((i) => (
        <Box
          key={i}
          size={[t, H, D]}
          position={[i * (t + 0.0045), 0, 0]}
          material={i === 1 ? [cover, back, studio.paperEdge, studio.paperEdge, back, studio.paperEdge] : [back, back, studio.paperEdge, studio.paperEdge, back, studio.paperEdge]}
        />
      ))}
      {/* Kraft belly band holding the set together */}
      <Box size={[S + 0.008, 0.13, D + 0.008]} position={[0, -H * 0.12, 0]} material={studio.band} />
    </>
  );
}
