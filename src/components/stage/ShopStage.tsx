"use client";

import { useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { damp, damp3 } from "maath/easing";
import { MathUtils, Object3D, type Group, type SpotLight } from "three";
import { CATEGORIES, EDITIONS, TRIM, type Category, type Edition } from "@/lib/catalogue";
import { lensToFov } from "@/lib/beats";
import { reducedMotion } from "@/lib/stores";
import { Edition3D } from "@/components/canvas/Edition3D";
import { useStudio } from "@/components/canvas/materials";
import { StageCanvas } from "./StageCanvas";

/**
 * Shop hero: one edition from each of the six shelves, face-out on a long
 * walnut ledge. As the page scrolls through the hero the camera trucks right
 * and pushes in while a tungsten key rakes across the row. Hovering a book
 * lifts it; clicking opens its edition page.
 */
export const SHOWCASE: Edition[] = (Object.keys(CATEGORIES) as Category[]).map(
  (c) => EDITIONS.find((e) => e.category === c && e.live) ?? EDITIONS.find((e) => e.category === c)!,
);

const GAP = 0.98;
const LEDGE_Y = -0.62;

export function ShopStage({ className }: { className?: string }) {
  return (
    <StageCanvas className={className} fov={lensToFov(40)} position={[-0.9, 0.35, 6.4]} interactive>
      <Showcase />
    </StageCanvas>
  );
}

function Showcase() {
  const s = useStudio();
  const router = useRouter();
  const camera = useThree((st) => st.camera);
  const size = useThree((st) => st.size);
  const key = useRef<SpotLight>(null);
  const books = useRef<(Group | null)[]>([]);
  const hover = useRef(-1);
  const still = reducedMotion.get();
  const x0 = (-(SHOWCASE.length - 1) * GAP) / 2;

  const target = useMemo(() => new Object3D(), []);
  useEffect(() => {
    key.current!.parent?.add(target);
    key.current!.target = target;
    return () => {
      target.removeFromParent();
      document.body.style.cursor = "";
    };
  }, [target]);

  // Fit the row: portrait screens step back so all six stay in frame.
  const aspect = size.width / size.height;
  // Portrait can't hold all six at a readable size, so the camera becomes a
  // slow tracking shot along the ledge instead of pulling back to a postage stamp.
  const portrait = aspect < 0.8;
  const back = portrait ? 1.4 : aspect < 1.2 ? 2.2 : 0;

  useFrame((state, delta) => {
    const hero = still ? 0.35 : MathUtils.clamp(window.scrollY / window.innerHeight, 0, 1);
    const t = state.clock.elapsedTime;
    const track = portrait ? (still ? 0 : Math.sin(t * 0.16) * 2.3) : 0;
    const cx = portrait ? track : -0.9 + hero * 1.6;
    damp3(camera.position, [cx + state.pointer.x * 0.15, 0.35 - hero * 0.15 + state.pointer.y * 0.08, 6.4 - hero * 1.2 + back], 0.3, delta);
    camera.lookAt(portrait ? track : -0.4 + hero * 1.0, LEDGE_Y + (portrait ? -0.1 : 0.12) + hero * 0.3, 0);
    if (key.current) {
      const a = -0.9 + hero * 1.5 + (still ? 0 : Math.sin(t * 0.15) * 0.05);
      key.current.position.set(Math.sin(a) * 4.2, 3.1, Math.cos(a) * 3.6);
      target.position.set(Math.sin(a) * 1.2, LEDGE_Y + 0.5, 0);
      key.current.intensity = still ? 34 : 34 * MathUtils.smoothstep(t, 0.2, 2);
    }
    books.current.forEach((g, i) => {
      if (!g) return;
      const [, H] = TRIM[SHOWCASE[i].format];
      const lift = hover.current === i ? 0.09 : 0;
      const intro = still ? 1 : MathUtils.smootherstep(t, 0.3 + i * 0.12, 1.5 + i * 0.12);
      damp(g.position, "y", LEDGE_Y + H / 2 + 0.002 + lift - (1 - intro) * 0.4, 0.14, delta);
      damp(g.rotation, "y", -Math.PI / 2 + (hover.current === i ? 0.12 : 0.22 * (i % 2 ? 1 : -1) * 0.35), 0.2, delta);
    });
  });

  return (
    <>
      <spotLight ref={key} color="#ffcf92" intensity={0} angle={0.62} penumbra={0.85} distance={12} decay={2} castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004} />
      <directionalLight position={[-3, 2.5, -2.5]} color="#cfe0e2" intensity={0.8} />
      {SHOWCASE.map((ed, i) => {
        const [, H] = TRIM[ed.format];
        return (
          <group
            key={ed.id}
            ref={(g) => {
              books.current[i] = g;
            }}
            position={[x0 + i * GAP, LEDGE_Y + H / 2 - 0.4, 0]}
            rotation={[-0.05, -Math.PI / 2, 0]}
            onPointerOver={(e) => {
              e.stopPropagation();
              hover.current = i;
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              if (hover.current === i) hover.current = -1;
              document.body.style.cursor = "";
            }}
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/editions/${ed.id}`);
            }}
          >
            <Edition3D edition={ed} />
          </group>
        );
      })}
      <RoundedBox args={[SHOWCASE.length * GAP + 0.8, 0.07, 1.0]} radius={0.012} smoothness={3} position={[0, LEDGE_Y - 0.035, 0.02]} material={s.walnut} receiveShadow castShadow />
      <mesh position={[0, 1.2, -1.6]} receiveShadow material={s.linen}>
        <planeGeometry args={[30, 12]} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, -2.2, 0]} receiveShadow material={s.plaster}>
        <planeGeometry args={[40, 40]} />
      </mesh>
    </>
  );
}
