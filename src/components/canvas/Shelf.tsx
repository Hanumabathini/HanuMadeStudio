"use client";

import { RoundedBox } from "@react-three/drei";
import { BAY_X0, BAY_WIDTH, BOOKEND_X, PLACEMENTS, ROW_BASE_Y, WALL } from "@/lib/shelf-layout";
import { useStudio } from "./materials";

/**
 * The walnut wall unit: carcass, linen back panel, shelf boards with a
 * radiused front edge, face-out ledges and brass bookends. Geometry is read
 * from shelf-layout so the books and the joinery can never disagree.
 */
export function Shelf() {
  const s = useStudio();
  const top = WALL.centerY + WALL.height / 2;
  const sideH = top - WALL.floorY + 0.06;
  const sideY = (top + WALL.floorY) / 2 + 0.03;
  const z = -0.1;

  return (
    <group>
      {/* Linen-wrapped back panel */}
      <mesh position={[0, sideY, WALL.backZ - 0.01]} material={s.linen} receiveShadow>
        <boxGeometry args={[WALL.width, sideH, 0.03]} />
      </mesh>

      {/* Sides + centre divider */}
      {[-WALL.width / 2, 0, WALL.width / 2].map((x, i) => (
        <RoundedBox
          key={i}
          args={[i === 1 ? 0.06 : 0.09, sideH, WALL.depth]}
          radius={0.012}
          smoothness={2}
          position={[x, sideY, z]}
          material={s.walnutVert}
          castShadow
          receiveShadow
        />
      ))}

      {/* Shelf boards + cornice */}
      {ROW_BASE_Y.map((y, i) => (
        <RoundedBox
          key={i}
          args={[WALL.width, 0.06, WALL.depth]}
          radius={0.012}
          smoothness={2}
          position={[0, y - 0.03, z]}
          material={s.walnut}
          castShadow
          receiveShadow
        />
      ))}
      <RoundedBox
        args={[WALL.width + 0.16, 0.09, WALL.depth + 0.1]}
        radius={0.02}
        smoothness={3}
        position={[0, top + 0.045, z + 0.03]}
        material={s.walnut}
        castShadow
        receiveShadow
      />
      {/* Recessed plinth */}
      <mesh position={[0, (WALL.floorY + ROW_BASE_Y[2] - 0.06) / 2, z - 0.06]} material={s.walnut} receiveShadow>
        <boxGeometry args={[WALL.width - 0.12, ROW_BASE_Y[2] - 0.06 - WALL.floorY, WALL.depth - 0.12]} />
      </mesh>

      {/* Face-out ledges */}
      {PLACEMENTS.filter((p) => p.faceOut).map((p) => (
        <RoundedBox
          key={p.edition.id}
          args={[0.98, 0.07, 0.035]}
          radius={0.01}
          smoothness={2}
          position={[p.position[0], ROW_BASE_Y[p.row] + 0.035, 0.2]}
          material={s.walnut}
          castShadow
        />
      ))}

      {/* Brass L bookends closing each spine run */}
      {ROW_BASE_Y.flatMap((y, r) =>
        BAY_X0.map((_, b) => {
          const x = Math.min(BOOKEND_X[r][b] + 0.008, BAY_X0[b] + BAY_WIDTH - 0.1);
          return (
            <group key={`${r}-${b}`} position={[x, y, -0.12]}>
              <mesh material={s.brass} position={[0, 0.27, 0]} castShadow>
                <boxGeometry args={[0.012, 0.54, 0.36]} />
              </mesh>
              <mesh material={s.brass} position={[-0.09, 0.003, 0]} castShadow>
                <boxGeometry args={[0.18, 0.006, 0.36]} />
              </mesh>
            </group>
          );
        }),
      )}
    </group>
  );
}
