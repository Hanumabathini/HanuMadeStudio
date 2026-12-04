"use client";

import { useEffect, useRef } from "react";
import { BEATS, lensAt } from "@/lib/beats";
import { subscribe } from "@/lib/scroll-store";

/**
 * Review HUD for Phase 1: reads the master clock and writes textContent
 * directly — no React state, no re-render per frame. Also draws a rail with
 * beat boundaries so pacing can be judged at a glance.
 */
export function DebugHud() {
  const out = useRef<HTMLPreElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frames = 0;
    let last = performance.now();
    let fps = 0;
    return subscribe((s) => {
      frames++;
      const now = performance.now();
      if (now - last > 500) {
        fps = (frames * 1000) / (now - last);
        frames = 0;
        last = now;
      }
      const b = BEATS[s.beat];
      if (out.current)
        out.current.textContent =
          `BEAT     ${String(b.index).padStart(2, "0")} / 05  ${b.label}\n` +
          `progress ${s.progress.toFixed(4)}\n` +
          `beat     ${s.beatProgress.toFixed(3)}\n` +
          `velocity ${s.velocity >= 0 ? " " : ""}${s.velocity.toFixed(3)}\n` +
          `lens     ${lensAt(s.progress).toFixed(1)}mm\n` +
          `fps      ${fps.toFixed(0)}`;
      if (bar.current) bar.current.style.transform = `scaleY(${s.progress})`;
    });
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-40 font-mono text-[11px] text-white/70">
      <pre ref={out} className="absolute left-5 top-5 leading-5" />
      <div className="absolute right-5 top-1/2 h-[60vh] w-px -translate-y-1/2 bg-white/15">
        <div ref={bar} className="absolute inset-0 origin-top bg-white/80" style={{ transform: "scaleY(0)" }} />
        {BEATS.map((b) => (
          <div key={b.id} className="absolute right-0 flex items-center gap-2" style={{ top: `${b.start * 100}%` }}>
            <span className="text-white/45">{String(b.index).padStart(2, "0")}</span>
            <span className="h-px w-2 bg-white/60" />
          </div>
        ))}
      </div>
      <div className="absolute bottom-5 left-5 text-white/40">
        phase 2 · add ?debug for camera paths · window.__scrollTo(p)
      </div>
    </div>
  );
}
