"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { damp, damp3 } from "maath/easing";
import { MathUtils, Object3D, type Group, type SpotLight } from "three";
import { TRIM, type Edition } from "@/lib/catalogue";
import { lensToFov } from "@/lib/beats";
import { bookAnim, reducedMotion } from "@/lib/stores";
import { BookOpener } from "@/components/canvas/BookOpener";
import { Edition3D } from "@/components/canvas/Edition3D";
import { useStudio } from "@/components/canvas/materials";
import { StageCanvas } from "./StageCanvas";

/**
 * Product hero: one edition on a walnut plinth under a tungsten key.
 *
 * Entrance: the lamp warms up while the book rises onto the plinth and turns
 * from its spine to its cover. After that the reader can turn it by dragging
 * (clamped to ±40° — a product turntable, not free orbit); left alone it
 * breathes a few degrees. Pointer position adds 2–3° of camera parallax.
 * Reduced motion: the book is simply there, cover-on, lit.
 */
type Drag = { yaw: number; active: boolean };

export function EditionStage({ edition, className }: { edition: Edition; className?: string }) {
  const drag = useRef<Drag>({ yaw: 0, active: false });
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current!;
    let x0 = 0;
    let yaw0 = 0;
    const down = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // touch scrolls the page; the book breathes instead
      if ((e.target as HTMLElement).closest("button,a")) return;
      drag.current.active = true;
      x0 = e.clientX;
      yaw0 = drag.current.yaw;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (!drag.current.active) return;
      drag.current.yaw = MathUtils.clamp(yaw0 + ((e.clientX - x0) / el.clientWidth) * 2.4, -0.7, 0.7);
    };
    const up = () => {
      drag.current.active = false;
      el.style.cursor = "";
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <div ref={wrap} className={`cursor-grab select-none ${className ?? ""}`}>
      <StageCanvas className="h-full w-full" fov={lensToFov(55)} position={[0, 0.12, 3.6]}>
        <EditionSet key={edition.id} edition={edition} drag={drag} />
      </StageCanvas>
    </div>
  );
}

function EditionSet({ edition, drag }: { edition: Edition; drag: React.RefObject<Drag> }) {
  const s = useStudio();
  const book = useRef<Group>(null);
  const key = useRef<SpotLight>(null);
  const camera = useThree((st) => st.camera);
  const size = useThree((st) => st.size);
  const [, H, D] = TRIM[edition.format];
  const floor = -0.55;
  const start = useRef<number | null>(null);
  const still = reducedMotion.get();

  useEffect(() => {
    const t = new Object3D();
    t.position.set(0, floor + H / 2, 0);
    key.current!.parent?.add(t);
    key.current!.target = t;
    return () => {
      t.removeFromParent();
    };
  }, [H]);

  // Frame the book: narrow portrait screens dolly back so it never crops.
  const aspect = size.width / size.height;
  const dist = aspect < 0.8 ? 4.3 : aspect < 1.1 ? 3.9 : 3.5;

  useFrame((state, delta) => {
    if (start.current === null) start.current = state.clock.elapsedTime;
    const t = state.clock.elapsedTime - start.current;
    const intro = still ? 1 : MathUtils.smootherstep(t, 0.15, 2.2);
    const g = book.current;
    if (g) {
      const o = bookAnim.o;
      const idle = still || drag.current.active ? 0 : Math.sin(t * 0.45) * 0.12 * (1 - o);
      const turn = -Math.PI / 2 + (1 - intro) * 1.15 + drag.current.yaw * (1 - 0.6 * o) + idle;
      // Opening swings the cover out to the left: slide the book right so the spread stays centred.
      g.position.x = (D / 2) * o;
      if (still) g.rotation.y = turn;
      else damp(g.rotation, "y", turn, 0.12, delta);
      g.position.y = floor + H / 2 + 0.002 - (1 - intro) * 0.35;
    }
    if (key.current) key.current.intensity = 26 * MathUtils.smoothstep(still ? 1 : t, 0, 1.6);
    const px = still ? 0 : state.pointer.x * 0.12;
    const py = still ? 0 : state.pointer.y * 0.06;
    damp3(camera.position, [px, 0.12 + py, dist * (1 + bookAnim.o * (aspect < 0.8 ? 0.95 : 0.3))], 0.35, delta);
    camera.lookAt(0, floor + H * 0.52, 0);
  });

  return (
    <>
      <spotLight
        ref={key}
        position={[1.9, 2.6, 2.3]}
        color="#ffcf92"
        intensity={0}
        angle={0.42}
        penumbra={0.9}
        distance={9}
        decay={2}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-3, 2.5, -2.5]} color="#cfe0e2" intensity={0.9} />
      <group ref={book} position={[0, floor + H / 2, 0]} rotation={[-0.04, -Math.PI / 2, 0]}>
        <Edition3D edition={edition} />
        <BookOpener edition={edition} />
      </group>
      <RoundedBox args={[1.9, 0.07, 1.15]} radius={0.012} smoothness={3} position={[0, floor - 0.035, 0.05]} material={s.walnut} receiveShadow castShadow />
      <mesh position={[0, floor - 1.2, -0.2]} receiveShadow>
        <cylinderGeometry args={[0.55, 0.62, 2.3, 48]} />
        <primitive object={s.walnutVert} attach="material" />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, floor - 2.3, 0]} receiveShadow material={s.plaster}>
        <planeGeometry args={[40, 40]} />
      </mesh>
      <mesh position={[0, 1, -3.2]} receiveShadow material={s.linen}>
        <planeGeometry args={[30, 12]} />
      </mesh>
    </>
  );
}
