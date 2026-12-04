"use client";

import { RoundedBox } from "@react-three/drei";
import { Euler, MeshStandardMaterial, Quaternion, Vector3 } from "three";
import { useEffect, useMemo } from "react";
import { STAND, WALL } from "@/lib/shelf-layout";
import { useStudio } from "./materials";

/**
 * Reading table, walnut book easel and a brass desk lamp — the set for the
 * interactive climax. The easel is solved from the featured book's lean so a
 * different book (Phase 3 selector) still sits flush on it.
 */
export function ReadingNook() {
  const s = useStudio();
  const [tx, ty, tz] = STAND.table.position;
  const [tw, th, td] = STAND.table.size;
  const tableTop = ty + th / 2;
  const legH = tableTop - th - WALL.floorY;

  const easel = useMemo(() => {
    const p = new Vector3(...STAND.book.position);
    const lean = new Euler(STAND.book.rotation[0], 0, 0);
    const back = new Vector3(0, 0, -1).applyEuler(lean);
    const up = new Vector3(0, 1, 0).applyEuler(lean);
    const board = p.clone().addScaledVector(back, 0.06);
    const ledge = p.clone().addScaledVector(up, -0.52).addScaledVector(back, -0.02);
    const strutTop = board.clone().addScaledVector(up, 0.3).addScaledVector(back, 0.012);
    const strutFoot = new Vector3(strutTop.x, tableTop, strutTop.z - 0.38);
    const dir = strutFoot.clone().sub(strutTop);
    const strutQ = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir.clone().normalize());
    return { board, ledge, strutMid: strutTop.clone().add(strutFoot).multiplyScalar(0.5), strutLen: dir.length(), strutQ };
  }, [tableTop]);

  const lamp = useMemo(() => {
    const base = new Vector3(...STAND.lamp.base);
    const shade = new Vector3(...STAND.lamp.shade);
    const elbow = new Vector3(base.x, shade.y + 0.2, base.z);
    const arm = shade.clone().add(new Vector3(0, 0.1, 0)).sub(elbow);
    const armQ = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), arm.clone().normalize());
    // Shade opening (its -Y) aims at the book on the stand.
    const aim = new Vector3(...STAND.book.position).sub(shade).normalize();
    const shadeQ = new Quaternion().setFromUnitVectors(new Vector3(0, -1, 0), aim);
    return { base, shade, elbow, armMid: elbow.clone().addScaledVector(arm, 0.5), armLen: arm.length(), armQ, shadeQ };
  }, []);

  const bulb = useMemo(
    () => new MeshStandardMaterial({ color: "#fff3dc", emissive: "#ffcf8a", emissiveIntensity: 4, roughness: 0.4 }),
    [],
  );
  useEffect(() => () => bulb.dispose(), [bulb]);

  return (
    <group>
      {/* Table */}
      <RoundedBox args={[tw, th, td]} radius={0.015} smoothness={3} position={[tx, ty, tz]} material={s.walnut} castShadow receiveShadow />
      {[-1, 1].flatMap((sx) =>
        [-1, 1].map((sz) => (
          <mesh
            key={`${sx}${sz}`}
            position={[tx + sx * (tw / 2 - 0.12), WALL.floorY + legH / 2, tz + sz * (td / 2 - 0.1)]}
            material={s.walnutVert}
            castShadow
          >
            <cylinderGeometry args={[0.028, 0.018, legH, 16]} />
          </mesh>
        )),
      )}

      {/* Easel */}
      <RoundedBox
        args={[0.62, 0.86, 0.022]}
        radius={0.008}
        smoothness={2}
        position={easel.board}
        rotation={[STAND.book.rotation[0], 0, 0]}
        material={s.walnut}
        castShadow
        receiveShadow
      />
      <RoundedBox
        args={[0.68, 0.035, 0.11]}
        radius={0.008}
        smoothness={2}
        position={easel.ledge}
        rotation={[STAND.book.rotation[0], 0, 0]}
        material={s.walnut}
        castShadow
      />
      <mesh position={easel.strutMid} quaternion={easel.strutQ} material={s.walnutVert} castShadow>
        <cylinderGeometry args={[0.012, 0.012, easel.strutLen, 10]} />
      </mesh>

      {/* Lamp */}
      <mesh position={[lamp.base.x, tableTop + 0.012, lamp.base.z]} material={s.brass} castShadow>
        <cylinderGeometry args={[0.1, 0.11, 0.024, 40]} />
      </mesh>
      <mesh position={[lamp.base.x, (tableTop + lamp.elbow.y) / 2, lamp.base.z]} material={s.brass} castShadow>
        <cylinderGeometry args={[0.009, 0.009, lamp.elbow.y - tableTop, 12]} />
      </mesh>
      <mesh position={lamp.armMid} quaternion={lamp.armQ} material={s.brass} castShadow>
        <cylinderGeometry args={[0.008, 0.008, lamp.armLen, 12]} />
      </mesh>
      <mesh position={lamp.elbow} material={s.brass}>
        <sphereGeometry args={[0.016, 16, 12]} />
      </mesh>
      <group position={lamp.shade} quaternion={lamp.shadeQ}>
        <mesh material={s.brass}>
          <cylinderGeometry args={[0.055, 0.16, 0.2, 48, 1, true]} />
        </mesh>
        <mesh position={[0, 0.1, 0]} material={s.brass}>
          <cylinderGeometry args={[0.055, 0.055, 0.01, 32]} />
        </mesh>
        <mesh position={[0, -0.02, 0]} material={bulb}>
          <sphereGeometry args={[0.032, 20, 14]} />
        </mesh>
      </group>
    </group>
  );
}
