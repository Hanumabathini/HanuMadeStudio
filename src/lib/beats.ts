/**
 * The storyboard, as data.
 *
 * BEATS defines the five scroll windows. SHOTS is the camera "edit decision
 * list": keyframes pinned to master-clock progress. Each keyframe carries a
 * camera position, a look-at target and a lens in millimetres (converted to a
 * vertical FOV on a full-frame 24mm-tall sensor). The rig threads one
 * CatmullRomCurve3 through all positions and another through all targets.
 *
 * Framing convention: the shelf wall is centred on the origin (5.8 wide ×
 * 5 tall, spines facing +Z); the reading table stands to its right at
 * x≈3.7, z≈2.2. Offsetting the *target* from the subject pushes the subject
 * the other way in frame, which is how each shot leaves negative space for
 * type: target.x right of the subject → subject sits frame-left, copy right.
 */
export type BeatId = "establish" | "reveal" | "macro" | "climax" | "finale";

export type Beat = {
  id: BeatId;
  index: number;
  label: string;
  start: number;
  end: number;
  /** Where the editorial copy lives for this beat (negative space). */
  copySide: "left" | "right" | "center";
};

export const BEATS: Beat[] = [
  { id: "establish", index: 1, label: "The Reading Room", start: 0.0, end: 0.2, copySide: "right" },
  { id: "reveal", index: 2, label: "Along the Shelves", start: 0.2, end: 0.45, copySide: "left" },
  { id: "macro", index: 3, label: "Paper & Binding", start: 0.45, end: 0.7, copySide: "left" },
  { id: "climax", index: 4, label: "The Reading Stand", start: 0.7, end: 0.88, copySide: "right" },
  { id: "finale", index: 5, label: "Visit the Bookstore", start: 0.88, end: 1.0, copySide: "center" },
];

export type Vec3 = [number, number, number];

export type Shot = {
  /** Master-clock progress this keyframe lands on. */
  at: number;
  position: Vec3;
  target: Vec3;
  /** Focal length in mm (full-frame equivalent). */
  lens: number;
  /** The point that must stay in frame — used to re-frame portrait viewports. */
  focus: Vec3;
  note: string;
};

export const SHOTS: Shot[] = [
  // ── Beat 01 · Establishing: the wall in silhouette, slow dolly-in, 35mm.
  { at: 0.0, position: [0.0, 0.4, 17.0], target: [2.4, 0.3, 0], lens: 35, focus: [0.9, 0.0, 0.6], note: "Wide, wall frame-left" },
  { at: 0.2, position: [0.4, 0.35, 10.5], target: [2.0, 0.3, 0], lens: 38, focus: [0.9, 0.0, 0.6], note: "Dolly-in complete" },

  // ── Beat 02 · Reveal: arc right, then rake along the spines as the key light sweeps.
  { at: 0.32, position: [8.5, 1.2, 9.5], target: [-2.0, 0.3, 0], lens: 40, focus: [0.4, 0.3, 0], note: "Arc, 3/4 from the right" },
  { at: 0.45, position: [6.2, 0.7, 2.6], target: [-1.2, 0.4, 0], lens: 45, focus: [0.2, 0.3, 0], note: "Raking along the spines" },

  // ── Beat 03 · Macro: the planners bay; three editions slide out and fan.
  { at: 0.56, position: [4.6, 2.75, 5.6], target: [0.9, 1.95, 0.6], lens: 50, focus: [1.55, 1.75, 0.9], note: "Pulled editions, 3/4 high" },
  { at: 0.7, position: [-0.4, 2.15, 5.2], target: [0.8, 1.9, 0.6], lens: 60, focus: [1.55, 1.75, 0.9], note: "Macro on bindings, counter-angle" },

  // ── Beat 04 · Climax: square-on to the reading stand, room left for the selector.
  { at: 0.79, position: [5.2, -0.6, 6.8], target: [4.6, -1.25, 2.2], lens: 50, focus: [3.7, -1.35, 2.2], note: "Stand frame-left, open room right" },
  { at: 0.88, position: [5.1, -0.65, 6.4], target: [4.55, -1.25, 2.2], lens: 52, focus: [3.7, -1.35, 2.2], note: "Hold for interaction" },

  // ── Beat 05 · Horizon: crane up and back to a calm, centred wide.
  { at: 1.0, position: [0.6, 3.4, 24.0], target: [0.6, -3.4, 0], lens: 32, focus: [1.0, 0.2, 0.6], note: "Crane out, balanced wide" },
];

/** Full-frame vertical FOV (deg) for a focal length. */
export function lensToFov(mm: number) {
  return (2 * Math.atan(12 / mm) * 180) / Math.PI;
}

/**
 * Map master progress → spline parameter u ∈ [0,1].
 *
 * Three's CatmullRomCurve3.getPoint(u) lands exactly on control point i at
 * u = i / (n - 1), so we remap piecewise between keyframes. That pins every
 * keyframe to its scroll position regardless of the path's arc length, and the
 * curve still interpolates smoothly between them. A smoothstep inside each
 * segment eases in/out of keyframes so holds read as deliberate.
 */
export function progressToSplineU(p: number, shots: Shot[] = SHOTS) {
  const n = shots.length;
  if (p <= shots[0].at) return 0;
  if (p >= shots[n - 1].at) return 1;
  for (let i = 0; i < n - 1; i++) {
    const a = shots[i];
    const b = shots[i + 1];
    if (p >= a.at && p <= b.at) {
      const local = (p - a.at) / (b.at - a.at);
      const eased = local * local * (3 - 2 * local);
      return (i + eased) / (n - 1);
    }
  }
  return 1;
}

/** Lens at progress p, eased the same way as the spline. */
export function lensAt(p: number, shots: Shot[] = SHOTS) {
  const n = shots.length;
  if (p <= shots[0].at) return shots[0].lens;
  if (p >= shots[n - 1].at) return shots[n - 1].lens;
  for (let i = 0; i < n - 1; i++) {
    const a = shots[i];
    const b = shots[i + 1];
    if (p >= a.at && p <= b.at) {
      const t = (p - a.at) / (b.at - a.at);
      const e = t * t * (3 - 2 * t);
      return a.lens + (b.lens - a.lens) * e;
    }
  }
  return shots[n - 1].lens;
}

/** Total scroll length in viewport heights. Each beat gets its share. */
export const SCROLL_VH = 900;

/**
 * Portrait re-framing. Landscape compositions park the subject left/right to
 * leave a copy column; a phone has no side column, so as the aspect narrows
 * each shot (a) swings its look-at onto the shot's focus point, (b) dollies
 * back along its own axis so the subject's width fits, (c) opens the lens a
 * touch, and (d) tilts down so the subject rides in the upper half of the
 * frame, leaving the lower half for type. Same choreography, new framing.
 */
export function adaptShotsForAspect(aspect: number): Shot[] {
  const t = Math.min(1, Math.max(0, (1.25 - aspect) / (1.25 - 0.46)));
  if (t === 0) return SHOTS;
  return SHOTS.map((s) => {
    const [fx, fy, fz] = s.focus;
    const tg: Vec3 = [s.target[0] + (fx - s.target[0]) * t, s.target[1] + (fy - s.target[1]) * t, s.target[2] + (fz - s.target[2]) * t];
    const d: Vec3 = [s.position[0] - s.target[0], s.position[1] - s.target[1], s.position[2] - s.target[2]];
    const m = 1 + 1.05 * t;
    const dist = Math.hypot(d[0], d[1], d[2]) * m;
    tg[1] -= 0.13 * dist * t;
    return {
      ...s,
      target: tg,
      position: [tg[0] + d[0] * m, tg[1] + d[1] * m + 0.13 * dist * t, tg[2] + d[2] * m],
      lens: s.lens * (1 - 0.15 * t),
    };
  });
}

/**
 * Reduced motion: the film becomes five still frames. Each beat is pinned to
 * one representative moment (chosen so its copy is fully revealed and its
 * set-dressing — fanned planners, lit stand — is in place).
 */
export const STILL_FRAME_AT = [0.06, 0.38, 0.635, 0.808, 1.0];
