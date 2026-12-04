"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { writeScroll } from "@/lib/scroll-store";
import { reducedMotion } from "@/lib/stores";

gsap.registerPlugin(ScrollTrigger);

/**
 * Smooth scroll for the editorial pages (shop, product pages).
 *
 * Same contract as the film's SmoothScroll — Lenis stepped from gsap.ticker,
 * ScrollTrigger kept in sync — and it still writes the master clock, so the
 * shared post stack's velocity-driven lens smear and any scroll-linked camera
 * work behave the same on every page. Native scroll restoration is kept here:
 * these are documents, not a film.
 */
export function PageScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduce = reducedMotion.get();
    const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: !reduce, touchMultiplier: 1.3 });
    lenis.on("scroll", ScrollTrigger.update);
    const start = performance.now();
    const tick = (time: number) => {
      lenis.raf(time * 1000);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const v = reduce ? 0 : (lenis.velocity * 60) / window.innerHeight / 4;
      writeScroll(window.scrollY / max, v, reduce ? 4 : (performance.now() - start) / 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return <>{children}</>;
}
