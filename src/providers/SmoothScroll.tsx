"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { beatIndexAt, writeScroll } from "@/lib/scroll-store";
import { STILL_FRAME_AT } from "@/lib/beats";
import { introDone, reducedMotion } from "@/lib/stores";

gsap.registerPlugin(ScrollTrigger);

/**
 * Lenis owns the scroll; GSAP's ticker owns the frame loop.
 *
 * Lenis is stepped from gsap.ticker so ScrollTrigger and Lenis agree on the
 * same frame. A single ScrollTrigger spanning the whole document produces the
 * normalised 0→1 progress, which (with Lenis's velocity) is written into the
 * master clock every tick. Nothing else reads window.scrollY.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: !reducedMotion.get(),
      touchMultiplier: 1.4,
    });

    lenis.on("scroll", ScrollTrigger.update);

    // Every visit opens on the establishing shot; scroll is held until the
    // preloader curtain clears so nobody can scroll into an unbuilt scene.
    history.scrollRestoration = "manual";
    lenis.scrollTo(0, { immediate: true, force: true });
    if (!introDone.get()) lenis.stop();
    const unsubMotion = reducedMotion.subscribe(() => {
      lenis.options.smoothWheel = !reducedMotion.get();
    });
    const unsubIntro = introDone.subscribe(() => {
      if (introDone.get()) lenis.start();
    });

    let progress = 0;
    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        progress = self.progress;
      },
    });

    const start = performance.now();
    const tick = (time: number) => {
      lenis.raf(time * 1000);
      // lenis.velocity is px per frame (~60fps); normalise to viewport heights / second
      const vhPerSec = (lenis.velocity * 60) / window.innerHeight;
      if (reducedMotion.get()) {
        // Reduced motion: every consumer sees one still moment per beat, no
        // velocity and a frozen clock — the film becomes five photographs.
        writeScroll(STILL_FRAME_AT[beatIndexAt(progress)], 0, 4);
      } else {
        writeScroll(progress, vhPerSec / 4, (performance.now() - start) / 1000);
      }
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Debug / review helper: window.__scrollTo(0.45) jumps to a beat boundary
    (window as unknown as { __scrollTo: (p: number) => void }).__scrollTo = (p: number) =>
      lenis.scrollTo(p * (document.documentElement.scrollHeight - window.innerHeight), { immediate: true });

    return () => {
      unsubIntro();
      unsubMotion();
      gsap.ticker.remove(tick);
      st.kill();
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
