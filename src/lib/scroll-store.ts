/**
 * The master clock.
 *
 * A single mutable object, written once per frame by <SmoothScroll/> and read
 * by everything else: the camera rig, shader uniforms, lights and DOM reveals.
 * It is deliberately NOT React state — useFrame consumers read it directly so
 * scrolling never triggers a React render. DOM consumers that need to react
 * subscribe() and mutate their own nodes.
 */
import { BEATS, type BeatId } from "./beats";

export type ScrollState = {
  /** Normalised document progress, 0 → 1 (Lenis-smoothed). */
  progress: number;
  /** Signed scroll velocity, normalised to viewport heights / second, clamped to ±1. */
  velocity: number;
  /** Index into BEATS for the beat `progress` currently sits in. */
  beat: number;
  /** 0 → 1 progress local to the current beat. */
  beatProgress: number;
  /** Seconds since the clock started (mirrors uTime). */
  time: number;
};

export const scroll: ScrollState = {
  progress: 0,
  velocity: 0,
  beat: 0,
  beatProgress: 0,
  time: 0,
};

type Listener = (s: Readonly<ScrollState>) => void;
const listeners = new Set<Listener>();

export function subscribe(fn: Listener) {
  listeners.add(fn);
  fn(scroll);
  return () => {
    listeners.delete(fn);
  };
}

export function beatIndexAt(p: number) {
  for (let i = BEATS.length - 1; i >= 0; i--) if (p >= BEATS[i].start) return i;
  return 0;
}

/** Called by the scroll driver only. */
export function writeScroll(progress: number, velocity: number, time: number) {
  const p = Math.min(1, Math.max(0, progress));
  const b = beatIndexAt(p);
  const beat = BEATS[b];
  scroll.progress = p;
  scroll.velocity = Math.max(-1, Math.min(1, velocity));
  scroll.beat = b;
  scroll.beatProgress = (p - beat.start) / (beat.end - beat.start);
  scroll.time = time;
  listeners.forEach((fn) => fn(scroll));
}

/** Local 0→1 progress inside an arbitrary window of the master clock. */
export function range(p: number, start: number, end: number) {
  return Math.min(1, Math.max(0, (p - start) / (end - start)));
}

export function isBeat(id: BeatId) {
  return BEATS[scroll.beat].id === id;
}
