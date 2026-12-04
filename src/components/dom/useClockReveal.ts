"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { BEATS } from "@/lib/beats";
import { range, subscribe } from "@/lib/scroll-store";
import { introDone, reducedMotion } from "@/lib/stores";

export type RevealWindow = {
  /** Beat-local progress where the reveal starts / completes. */
  inStart?: number;
  inEnd?: number;
  /** Beat-local progress where the exit starts / completes. */
  outStart?: number;
  outEnd?: number;
  /** Never exit (the finale). */
  keep?: boolean;
};

/**
 * Scrubs an editorial block from the master clock.
 *
 * One paused GSAP timeline per block, two seconds long: 0→1 is the entrance
 * (masked lines rise, rule draws, details fade up), 1→2 the exit (lines lift
 * out the top of their masks). Every tick, the block's beat-local progress
 * maps to a point on that timeline, so text is literally bolted to the
 * camera: scrub back and the type un-writes itself.
 *
 * Beat 01 is the exception on the way in: its entrance plays on time once
 * the preloader curtain clears, then hands over to scroll for the exit.
 *
 * Markup contract inside the block: [data-line] inside an overflow-hidden
 * mask, [data-rule] for hairlines, [data-fade] for everything else.
 */
export function useClockReveal(ref: RefObject<HTMLElement | null>, beatIndex: number, w: RevealWindow = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { inStart = 0.04, inEnd = 0.3, outStart = 0.8, outEnd = 0.97, keep = false } = w;
    const beat = BEATS[beatIndex];
    const q = gsap.utils.selector(el);

    const still = reducedMotion.get();
    const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
    if (still) {
      // Reduced motion: no travel — everything simply fades.
      tl.fromTo(q("[data-line], [data-fade], [data-rule]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: "power1.out" }, 0)
        .to(q("[data-line], [data-fade], [data-rule]"), { autoAlpha: 0, duration: 0.5, ease: "power1.in" }, 1.1)
        .set({}, {}, 2);
    } else
    tl.fromTo(q("[data-line]"), { yPercent: 115 }, { yPercent: 0, duration: 0.62, stagger: 0.07 }, 0)
      .fromTo(q("[data-rule]"), { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "power3.inOut", transformOrigin: "left center" }, 0.05)
      .fromTo(q("[data-fade]"), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.05 }, 0.25)
      .to(q("[data-line]"), { yPercent: -115, duration: 0.55, stagger: 0.04, ease: "power3.in" }, 1.1)
      .to(q("[data-fade], [data-rule]"), { autoAlpha: 0, duration: 0.45, ease: "power2.in" }, 1.1)
      .set({}, {}, 2);

    // Beat 01 entrance runs on the clock of the intro, not the scroll.
    const intro = { v: beatIndex === 0 ? 0 : 1 };
    const playIntro = () => {
      if (beatIndex === 0 && introDone.get()) gsap.to(intro, { v: 1, duration: 1.8, ease: "none", delay: 0.1 });
    };
    playIntro();
    const unsubIntro = introDone.subscribe(playIntro);

    let lastVisible: boolean | null = null;
    const unsub = subscribe((s) => {
      const local = range(s.progress, beat.start, beat.end);
      const inT = beatIndex === 0 ? intro.v : range(local, inStart, inEnd);
      const outT = keep ? 0 : range(local, outStart, outEnd);
      tl.progress((inT + outT) / 2);
      const visible = inT > 0.5 && outT < 0.5;
      if (visible !== lastVisible) {
        lastVisible = visible;
        el.style.pointerEvents = visible ? "auto" : "none";
        el.toggleAttribute("inert", !visible);
        el.setAttribute("aria-hidden", visible ? "false" : "true");
      }
    });

    return () => {
      unsub();
      unsubIntro();
      tl.kill();
    };
    // The window is authored once per block; it is read on mount only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, beatIndex]);
}
