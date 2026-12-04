"use client";

import { useMemo, useRef, useSyncExternalStore } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { CatmullRomCurve3, PerspectiveCamera, Vector2, Vector3 } from "three";
import { damp, damp2, damp3 } from "maath/easing";
import { Line } from "@react-three/drei";
import { SHOTS, adaptShotsForAspect, lensAt, lensToFov, progressToSplineU } from "@/lib/beats";
import { reducedMotion } from "@/lib/stores";
import { scroll } from "@/lib/scroll-store";

const PARALLAX_DEG = 2.5;
const PARALLAX_RAD = (PARALLAX_DEG * Math.PI) / 180;

/**
 * Authored camera: two centripetal Catmull-Rom splines (position + look-at),
 * sampled by the master clock, then spring-damped so the camera has mass.
 * Pointer parallax is a small yaw/pitch applied *after* lookAt, so it can
 * never break the composition by more than ±PARALLAX_DEG.
 */
export function CameraRig({ showPaths = false }: { showPaths?: boolean }) {
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  const size = useThree((s) => s.size);
  // Re-author the edit when the viewport changes class (bucketed, so a resize
  // drag rebuilds a handful of times rather than every pixel).
  const aspectBucket = Math.round((size.width / Math.max(1, size.height)) * 10) / 10;
  const reduced = useSyncExternalStore(reducedMotion.subscribe, reducedMotion.get, reducedMotion.get);

  const { posCurve, tgtCurve, shots } = useMemo(() => {
    const shots = adaptShotsForAspect(aspectBucket);
    return {
      shots,
      posCurve: new CatmullRomCurve3(shots.map((s) => new Vector3(...s.position)), false, "centripetal"),
      tgtCurve: new CatmullRomCurve3(shots.map((s) => new Vector3(...s.target)), false, "centripetal"),
    };
  }, [aspectBucket]);

  const pathPoints = useMemo(() => posCurve.getPoints(200), [posCurve]);
  const tgtPoints = useMemo(() => tgtCurve.getPoints(200), [tgtCurve]);

  // Scratch vectors — allocated once, mutated every frame.
  const goalPos = useRef(new Vector3());
  const goalTgt = useRef(new Vector3());
  const curTgt = useRef(new Vector3(...SHOTS[0].target));
  const pointer = useRef(new Vector2());
  const initialised = useRef(false);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 20); // never let a hitch fling the camera
    const u = progressToSplineU(scroll.progress, shots);
    posCurve.getPoint(u, goalPos.current);
    tgtCurve.getPoint(u, goalTgt.current);

    if (!initialised.current) {
      camera.position.copy(goalPos.current);
      curTgt.current.copy(goalTgt.current);
      initialised.current = true;
    }

    const fov = lensToFov(lensAt(scroll.progress, shots));

    if (reduced) {
      // Still frames: hard cuts, no travel, no drift (a DOM dip-to-ink covers the cut).
      camera.position.copy(goalPos.current);
      curTgt.current.copy(goalTgt.current);
      camera.lookAt(curTgt.current);
      if (camera.fov !== fov) {
        camera.fov = fov;
        camera.updateProjectionMatrix();
      }
      return;
    }

    // Scroll travel: critically-damped spring, ~0.35s settle.
    damp3(camera.position, goalPos.current, 0.35, dt);
    damp3(curTgt.current, goalTgt.current, 0.4, dt);
    camera.lookAt(curTgt.current);

    // Pointer parallax, heavier than the travel spring so it feels like a handheld drift.
    damp2(pointer.current, [state.pointer.x, state.pointer.y], 0.6, dt);
    camera.rotateY(-pointer.current.x * PARALLAX_RAD);
    camera.rotateX(pointer.current.y * PARALLAX_RAD * 0.6);

    // Lens: focal length eased along the edit, damped so zooms breathe.
    if (damp(camera, "fov", fov, 0.4, dt)) camera.updateProjectionMatrix();
  });

  if (!showPaths) return null;
  return (
    <group>
      <Line points={pathPoints} color="#d9a441" lineWidth={1} transparent opacity={0.6} />
      <Line points={tgtPoints} color="#6fa8dc" lineWidth={1} transparent opacity={0.6} />
      {shots.map((s, i) => (
        <mesh key={i} position={s.position}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshBasicMaterial color="#d9a441" />
        </mesh>
      ))}
    </group>
  );
}
