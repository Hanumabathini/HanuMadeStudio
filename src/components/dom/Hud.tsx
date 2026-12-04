"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { BEATS, lensAt } from "@/lib/beats";
import { subscribe } from "@/lib/scroll-store";
import { introDone, reducedMotion } from "@/lib/stores";


/** The film runs 3 minutes at 24fps; the timecode is scroll progress on that reel. */
const RUNTIME_S = 180;
const FPS = 24;

function timecode(p: number) {
  const frames = Math.round(p * RUNTIME_S * FPS);
  const ff = frames % FPS;
  const s = Math.floor(frames / FPS);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(ff)}`;
}

/**
 * Cinema HUD. Four corners of metadata plus a progress rail, all written
 * straight from the master clock (textContent / transform), never via React
 * state. Beat changes swap the slate label with a masked roll.
 */
export function Hud() {
  const root = useRef<HTMLDivElement>(null);
  const tc = useRef<HTMLSpanElement>(null);
  const lens = useRef<HTMLSpanElement>(null);
  const idx = useRef<HTMLSpanElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const rail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.set(root.current, { autoAlpha: 0 });
    const show = () => {
      if (introDone.get()) gsap.to(root.current, { autoAlpha: 1, duration: 1.2, ease: "power2.out", delay: 0.4 });
    };
    show();
    const unsubIntro = introDone.subscribe(show);

    let beat = -1;
    const unsub = subscribe((s) => {
      if (tc.current) tc.current.textContent = timecode(s.progress);
      if (lens.current) lens.current.textContent = `${Math.round(lensAt(s.progress))}MM`;
      if (rail.current) rail.current.style.transform = `scaleY(${s.progress})`;
      if (s.beat !== beat) {
        const first = beat === -1;
        beat = s.beat;
        const b = BEATS[s.beat];
        const swap = () => {
          if (idx.current) idx.current.textContent = String(b.index).padStart(2, "0");
          if (label.current) label.current.textContent = b.label;
        };
        if (first || reducedMotion.get()) swap();
        else
          gsap
            .timeline()
            .to([idx.current, label.current], { yPercent: -110, duration: 0.25, ease: "power2.in" })
            .call(swap)
            .fromTo([idx.current, label.current], { yPercent: 110 }, { yPercent: 0, duration: 0.45, ease: "expo.out" });
      }
    });
    return () => {
      unsub();
      unsubIntro();
    };
  }, []);

  return (
    <div ref={root} className="pointer-events-none fixed inset-0 z-30 text-bone" style={{ visibility: "hidden" }}>
      {/* Top-left: wordmark */}
      <Link
        href="/"
        className="pointer-events-auto absolute left-[3vw] top-[3.5vh] flex items-center gap-3 outline-offset-4"
        aria-label="Hanumade Studio home"
      >
        <span className="grid h-8 w-8 place-items-center border border-bone/70 font-serif text-[15px] leading-none">HS</span>
        <span className="font-serif text-[21px] leading-none tracking-[-0.005em] max-md:text-[18px]">Hanumade Studio</span>
      </Link>

      {/* Top-right: shop link */}
      <nav className="pointer-events-auto absolute right-[3vw] top-[3.5vh] flex items-center gap-7 font-mono text-[11px] uppercase tracking-[0.2em]">
        <span className="hidden text-bone/50 lg:inline">Paper goods &amp; digital tools</span>
        <Link href="/shop" className="group relative py-1 text-bone">
          Shop
          <span className="absolute inset-x-0 -bottom-px h-px origin-right scale-x-0 bg-bone transition-transform duration-500 ease-out group-hover:origin-left group-hover:scale-x-100" />
        </Link>
      </nav>

      {/* Bottom-left: slate */}
      <div className="absolute bottom-[3.5vh] left-[3vw] flex items-baseline gap-4 max-md:bottom-[2.5vh] max-md:left-5 font-mono text-[11px] uppercase tracking-[0.2em]">
        <span className="flex overflow-hidden tabular-nums">
          <span ref={idx} className="inline-block">01</span>
          <span className="text-bone/40">&nbsp;/ 05</span>
        </span>
        <span className="h-px w-8 self-center bg-bone/40" />
        <span className="overflow-hidden">
          <span ref={label} className="inline-block text-bone/80">
            {BEATS[0].label}
          </span>
        </span>
      </div>

      {/* Bottom-right: camera metadata */}
      <div data-short-hide className="absolute bottom-[3.5vh] right-[3vw] flex items-baseline gap-5 max-md:hidden font-mono text-[11px] uppercase tracking-[0.2em] text-bone/60 tabular-nums">
        <span>
          Lens <span ref={lens} className="text-bone/90">35MM</span>
        </span>
        <span>
          TC <span ref={tc} className="text-bone/90">00:00:00:00</span>
        </span>
      </div>

      {/* Right rail */}
      <div className="absolute right-[3vw] top-1/2 hidden h-[38vh] w-px -translate-y-1/2 bg-bone/15 md:block">
        <div ref={rail} className="absolute inset-0 origin-top bg-bone/80" style={{ transform: "scaleY(0)" }} />
        {BEATS.map((b) => (
          <span
            key={b.id}
            className="absolute right-2 -translate-y-1/2 font-mono text-[10px] tracking-[0.15em] text-bone/40 tabular-nums"
            style={{ top: `${b.start * 100}%` }}
          >
            {String(b.index).padStart(2, "0")}
          </span>
        ))}
      </div>
    </div>
  );
}
