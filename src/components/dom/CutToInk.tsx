"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { subscribe } from "@/lib/scroll-store";
import { reducedMotion } from "@/lib/stores";

/**
 * Reduced-motion editing: when the beat changes the camera hard-cuts to the
 * next still, so the frame dips briefly to ink and back — an opacity-only
 * transition, like a film cut through black. Inert when motion is allowed.
 */
export function CutToInk() {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let beat = -1;
    return subscribe((s) => {
      if (s.beat === beat) return;
      const first = beat === -1;
      beat = s.beat;
      if (first || !reducedMotion.get()) return;
      gsap.fromTo(el.current, { opacity: 1 }, { opacity: 0, duration: 0.55, ease: "power1.out", overwrite: true });
    });
  }, []);
  return <div ref={el} aria-hidden className="pointer-events-none fixed inset-0 z-[15] bg-obsidian opacity-0" />;
}
