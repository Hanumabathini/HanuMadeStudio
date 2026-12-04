"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { introDone, loadProgress, reducedMotion } from "@/lib/stores";

/**
 * Authored preloader.
 *
 * The counter follows the real load pipeline (fonts → 30 typeset editions →
 * shader compile), eased so it never jumps. At 100 the type lifts out and an
 * ink curtain wipes upward off the establishing shot; Beat 01's headline
 * starts revealing while the curtain is still clearing, so the hand-off reads
 * as one move.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const shown = { v: 0 };
    let exiting = false;
    let tween: gsap.core.Tween | null = null;

    const render = () => {
      const pct = Math.round(shown.v * 100);
      if (count.current) count.current.textContent = String(pct).padStart(3, "0");
      if (bar.current) bar.current.style.transform = `scaleX(${shown.v})`;
    };

    const exit = () => {
      if (exiting) return;
      exiting = true;
      const tl = gsap.timeline({ onComplete: () => setGone(true) });
      if (reducedMotion.get()) {
        tl.to(root.current, { autoAlpha: 0, duration: 0.6, ease: "power1.out" }).call(() => introDone.set(true), [], 0.3);
        return;
      }
      tl.to("[data-pre-line]", { yPercent: -110, duration: 0.7, ease: "power3.in", stagger: 0.05 }, 0.15)
        .to(bar.current, { scaleX: 0, transformOrigin: "right center", duration: 0.6, ease: "power3.inOut" }, 0.1)
        .to(root.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.25, ease: "expo.inOut" }, 0.55)
        .call(() => introDone.set(true), [], 1.15);
    };

    const follow = () => {
      tween?.kill();
      const target = loadProgress.get();
      tween = gsap.to(shown, {
        v: target,
        duration: target >= 1 ? 0.9 : 1.6,
        ease: "power2.out",
        onUpdate: render,
        onComplete: () => {
          if (shown.v >= 1) exit();
        },
      });
    };

    if (!reducedMotion.get()) gsap.from("[data-pre-line]", { yPercent: 110, duration: 1, ease: "expo.out", stagger: 0.08, delay: 0.1 });
    follow();
    return loadProgress.subscribe(follow);
  }, []);

  if (gone) return null;

  return (
    <div
      ref={root}
      role="status"
      aria-live="polite"
      aria-label="Loading the reading room"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-obsidian px-[6vw] py-[7vh] text-bone"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div className="flex items-start justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-bone/55">
        <Mask>Hanumade Studio</Mask>
        <Mask>Reading room · Vol. 01</Mask>
      </div>

      <div className="flex flex-col items-start">
        <div className="font-serif text-[clamp(44px,8vw,132px)] leading-[0.95] tracking-[-0.01em]">
          <Mask>Setting the</Mask>
          <Mask>
            <em className="text-tungsten">reading room</em>
          </Mask>
        </div>
      </div>

      <div className="flex items-end justify-between">
        <div className="w-[min(46vw,520px)]">
          <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-bone/55">
            <Mask>Typesetting 30 editions</Mask>
          </div>
          <div className="h-px w-full bg-bone/15">
            <div ref={bar} className="h-px origin-left bg-bone" style={{ transform: "scaleX(0)" }} />
          </div>
        </div>
        <div className="font-mono text-[clamp(40px,6vw,88px)] leading-none tabular-nums text-bone/90">
          <Mask>
            <span ref={count}>000</span>
          </Mask>
        </div>
      </div>
    </div>
  );
}

function Mask({ children }: { children: React.ReactNode }) {
  return (
    <span className="block overflow-hidden">
      <span data-pre-line className="block will-change-transform">
        {children}
      </span>
    </span>
  );
}
