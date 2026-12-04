/**
 * Small external stores that sit beside the scroll clock.
 *
 * These change rarely (a load stage, a click), so React may subscribe to them
 * with useSyncExternalStore. Per-frame values stay in scroll-store, which
 * React never subscribes to.
 */
import type { Object3D, Vector3 } from "three";
import { STAND } from "./shelf-layout";

function createStore<T>(initial: T) {
  let value = initial;
  const listeners = new Set<() => void>();
  return {
    get: () => value,
    set(next: T) {
      if (Object.is(next, value)) return;
      value = next;
      listeners.forEach((l) => l());
    },
    subscribe(l: () => void) {
      listeners.add(l);
      return () => {
        listeners.delete(l);
      };
    },
  };
}

/** Load pipeline: 0 → fonts (0.25) → textures built (0.7) → shaders compiled (1). */
export const loadProgress = createStore(0);
/** Flips true once the preloader curtain has fully cleared. */
export const introDone = createStore(false);

/** The edition currently on the reading stand. */
export const selectedEdition = createStore<string>(STAND.featuredId);

/**
 * 3D → DOM anchors. The scene registers objects, the DOM registers elements;
 * a projector inside the Canvas pairs them by id every frame and writes the
 * element's transform directly.
 */
export type AnchorObject = { object: Object3D; offset: Vector3 };
export const anchorObjects = new Map<string, AnchorObject>();
export const anchorElements = new Map<string, HTMLElement>();

/**
 * prefers-reduced-motion, live. `?motion=reduce` forces it for review.
 * Read once at module load on the client, then kept in sync with the OS.
 */
export const reducedMotion = createStore(false);
if (typeof window !== "undefined") {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const forced = new URLSearchParams(window.location.search).get("motion") === "reduce";
  reducedMotion.set(forced || mq.matches);
  mq.addEventListener("change", () => reducedMotion.set(forced || mq.matches));
}

/** Coarse device class for quality presets (not for layout — CSS owns that). */
export const isSmallScreen = () => typeof window !== "undefined" && Math.min(window.innerWidth, window.innerHeight) < 600;

/**
 * The open book (reading room stand, product page stage). `spread` is the
 * target spread; the 3D book animates page turns toward it one leaf at a
 * time. `count` is filled in once the pages are loaded.
 */
export type BookView = { open: boolean; spread: number; count: number; zoom: boolean };
export const bookView = createStore<BookView>({ open: false, spread: 0, count: 0, zoom: false });
export const setBook = (patch: Partial<BookView>) => bookView.set({ ...bookView.get(), ...patch });
/** Per-frame openness 0→1 written by the 3D book (never read by React). */
export const bookAnim = { o: 0 };
