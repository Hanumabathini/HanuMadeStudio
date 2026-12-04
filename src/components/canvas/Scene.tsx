"use client";

import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Euler, Quaternion, Vector3, type Group } from "three";
import { range, scroll } from "@/lib/scroll-store";
import { MACRO_CATEGORY, PLACEMENTS, STAND, WALL } from "@/lib/shelf-layout";
import { EDITIONS } from "@/lib/catalogue";
import { anchorObjects, loadProgress, reducedMotion, selectedEdition } from "@/lib/stores";
import { StudioMaterials, useStudio } from "./materials";
import { BookOpener } from "./BookOpener";
import { Edition3D } from "./Edition3D";
import { Shelf } from "./Shelf";
import { ReadingNook } from "./ReadingNook";
import { StudioLights } from "./StudioLights";
import { Atmosphere } from "./Atmosphere";

/**
 * The set: room shell, walnut wall unit, 30 editions, reading nook, lights,
 * atmosphere. Choreography that belongs to objects (books sliding out in
 * Beat 03) lives here and reads the master clock; camera choreography lives
 * in CameraRig.
 */
export function Scene() {
  return (
    <StudioMaterials>
      <StudioLights />
      <Room />
      <Shelf />
      <Books />
      <ReadingNook />
      <Atmosphere />
      <ReadyGate />
    </StudioMaterials>
  );
}

/**
 * Mounted last, so its effect runs once every edition has typeset its
 * textures. It then pre-compiles every shader program off the critical path
 * and waits two presented frames before telling the preloader it may lift.
 */
function ReadyGate() {
  const { gl, scene, camera } = useThree();
  useEffect(() => {
    loadProgress.set(0.7);
    let cancelled = false;
    gl.compileAsync(scene, camera)
      .catch(() => undefined)
      .then(() => requestAnimationFrame(() => requestAnimationFrame(() => !cancelled && loadProgress.set(1))));
    return () => {
      cancelled = true;
    };
  }, [gl, scene, camera]);
  return null;
}

function Room() {
  const s = useStudio();
  return (
    <>
      <mesh rotation-x={-Math.PI / 2} position-y={WALL.floorY} material={s.floor} receiveShadow>
        <planeGeometry args={[40, 40]} />
      </mesh>
      <mesh position={[0, 4, -6]} material={s.plaster} receiveShadow>
        <planeGeometry args={[60, 20]} />
      </mesh>
    </>
  );
}

const useSelected = () => useSyncExternalStore(selectedEdition.subscribe, selectedEdition.get, selectedEdition.get);

function Books() {
  const pulled = useRef<(Group | null)[]>([]);
  const selected = useSelected();
  const macroBooks = useMemo(() => PLACEMENTS.filter((p) => p.edition.category === MACRO_CATEGORY && !p.faceOut), []);
  const rest = useMemo(() => PLACEMENTS.filter((p) => !macroBooks.includes(p)), [macroBooks]);

  useFrame(() => {
    const p = scroll.progress;
    // Beat 03: the planners slide out, staggered, and fan open like a hand of cards;
    // they re-shelve between 0.70 and 0.78.
    const back = range(p, 0.7, 0.78);
    const mid = (macroBooks.length - 1) / 2;
    macroBooks.forEach((b, i) => {
      const g = pulled.current[i];
      if (!g) return;
      const t = range(p, 0.47 + i * 0.025, 0.59 + i * 0.025) * (1 - back);
      const e = t * t * (3 - 2 * t);
      const k = i - mid;
      g.position.set(b.position[0] + k * 0.3 * e, b.position[1] + 0.1 * e - Math.abs(k) * 0.03 * e, b.position[2] + (0.8 + i * 0.1) * e);
      g.rotation.set(0, k * -0.42 * e, k * 0.05 * e);
    });
  });

  return (
    <>
      {rest.map((b) => (
        <Edition3D
          key={b.edition.id}
          edition={b.edition}
          position={b.position}
          rotation={b.rotation}
          visible={b.edition.id !== selected}
        />
      ))}
      {macroBooks.map((b, i) => (
        <Edition3D
          key={b.edition.id}
          edition={b.edition}
          position={b.position}
          visible={b.edition.id !== selected}
          ref={(g: Group | null) => {
            pulled.current[i] = g;
            const id = `macro-${i}`;
            const y = b.size[1] / 2 + 0.05;
            if (g) anchorObjects.set(id, { object: g, offset: new Vector3(0, y, 0) });
            else anchorObjects.delete(id);
          }}
        />
      ))}
      <StandBook key={selected} id={selected} />
    </>
  );
}

/**
 * The edition on the reading stand. When the reader picks a new one it is
 * pulled forward out of its shelf slot, arcs across the room on a quadratic
 * path and lands on the easel. Travel is driven by an under-damped spring
 * (ζ≈0.55), so it overshoots a hair and the landing settles with a wobble —
 * physical, not tweened. The first mount (page load) starts already landed.
 */
let firstStandMount = true;
const STAND_POS = new Vector3(...STAND.book.position);
const STAND_Q = new Quaternion().setFromEuler(new Euler(...STAND.book.rotation));

function StandBook({ id }: { id: string }) {
  const ref = useRef<Group>(null);
  const edition = EDITIONS.find((e) => e.id === id)!;
  const flight = useMemo(() => {
    const from = PLACEMENTS.find((p) => p.edition.id === id)!;
    const p0 = new Vector3(...from.position).add(new Vector3(0, 0.05, 0.75));
    const p2 = STAND_POS.clone();
    const p1 = p0.clone().lerp(p2, 0.5).add(new Vector3(0, 1.1, 1.0));
    const q0 = new Quaternion().setFromEuler(new Euler(...from.rotation));
    return { p0, p1, p2, q0 };
  }, [id]);
  const spring = useRef({ x: firstStandMount || reducedMotion.get() ? 1 : 0, v: 0 });
  useEffect(() => {
    firstStandMount = false;
  }, []);
  const tmp = useMemo(() => ({ a: new Vector3(), b: new Vector3(), q: new Quaternion(), wob: new Quaternion(), axis: new Vector3(1, 0, 0) }), []);

  useFrame((_, delta) => {
    const g = ref.current;
    if (!g) return;
    const s = spring.current;
    const dt = Math.min(delta, 1 / 30);
    const k = 34;
    const c = 2 * 0.55 * Math.sqrt(k);
    // Two sub-steps keep the integrator stable at low frame rates.
    for (let i = 0; i < 2; i++) {
      s.v += (-k * (s.x - 1) - c * s.v) * (dt / 2);
      s.x += s.v * (dt / 2);
    }
    const u = Math.min(Math.max(s.x, 0), 1);
    const { p0, p1, p2, q0 } = flight;
    // Quadratic Bézier: (1-u)²p0 + 2(1-u)u p1 + u²p2
    tmp.a.copy(p0).multiplyScalar((1 - u) * (1 - u));
    tmp.b.copy(p1).multiplyScalar(2 * (1 - u) * u);
    g.position.copy(tmp.a).add(tmp.b).add(tmp.b.copy(p2).multiplyScalar(u * u));
    tmp.q.slerpQuaternions(q0, STAND_Q, u * u * (3 - 2 * u));
    // Overshoot past the stand becomes a tip-back wobble about the easel.
    const over = s.x - 1;
    tmp.wob.setFromAxisAngle(tmp.axis, -over * 0.9 + Math.sin(scroll.time * 0.4) * 0.012);
    g.quaternion.copy(tmp.wob).multiply(tmp.q);
  });

  return (
    <group ref={ref}>
      <Edition3D edition={edition} />
      <BookOpener edition={edition} />
    </group>
  );
}
