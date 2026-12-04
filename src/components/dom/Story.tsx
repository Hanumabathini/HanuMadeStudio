"use client";

import { useRef, type ReactNode } from "react";
import { CATEGORIES } from "@/lib/catalogue";
import { useClockReveal, type RevealWindow } from "./useClockReveal";
import { Selector } from "./Selector";
import Link from "next/link";
import { MOBILE_DOCK } from "./layout";

/**
 * The editorial layer. Fixed above the canvas; each block sits in the
 * negative space its camera shot leaves (see beats.ts copySide) and is
 * scrubbed by the master clock through useClockReveal.
 */
export function Story() {
  return (
    <div className="pointer-events-none fixed inset-0 z-20 text-bone">
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[62vh] bg-[linear-gradient(0deg,rgba(12,21,23,0.94)_0%,rgba(12,21,23,0.7)_45%,rgba(12,21,23,0)_100%)] md:hidden" />
      <Establishing />
      <Reveal />
      <Macro />
      <Selector />
      <Finale />
    </div>
  );
}

/* ── Typographic primitives ─────────────────────────────────────────── */

export function Kicker({ children }: { children: ReactNode }) {
  return (
    <div data-short-tight className="mb-6 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-bone/70">
      <span data-fade>{children}</span>
      <span data-rule className="h-px w-12 bg-bone/50" />
    </div>
  );
}

export function Headline({ lines, className = "" }: { lines: ReactNode[]; className?: string }) {
  return (
    <h2 data-short-h className={`font-serif font-normal leading-[0.94] tracking-[-0.015em] ${className}`}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <span data-line className="block will-change-transform">
            {l}
          </span>
        </span>
      ))}
    </h2>
  );
}

const Em = ({ children }: { children: ReactNode }) => <em className="italic text-tungsten">{children}</em>;

function Block({
  beat,
  side,
  window,
  className = "",
  children,
}: {
  beat: number;
  side: "left" | "right" | "center";
  window?: RevealWindow;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useClockReveal(ref, beat, window);
  const pos =
    side === "left"
      ? "md:left-[6vw] md:top-1/2 md:-translate-y-1/2"
      : side === "right"
        ? "md:right-[8vw] md:top-1/2 md:-translate-y-1/2"
        : "md:left-1/2 md:bottom-[8vh] md:-translate-x-1/2 md:text-center md:items-center";
  return (
    <section ref={ref} aria-hidden="true" className={`absolute flex flex-col ${MOBILE_DOCK} ${pos} ${className}`} style={{ pointerEvents: "none" }}>
      {children}
    </section>
  );
}


/* ── Beats ──────────────────────────────────────────────────────────── */

// Copy windows tuned to the camera: each block lands after its shot settles
// and leaves before the next move starts.
const W1: RevealWindow = { outStart: 0.55, outEnd: 0.9 };
const W2: RevealWindow = { inStart: 0.32, inEnd: 0.6, outStart: 0.86, outEnd: 0.99 };
const W3: RevealWindow = { inStart: 0.3, inEnd: 0.55, outStart: 0.85, outEnd: 0.98 };
const W5: RevealWindow = { inStart: 0.35, inEnd: 0.8, keep: true };

function Establishing() {
  return (
    <Block beat={0} side="right" window={W1} className="w-[min(40vw,560px)]">
      <Kicker>Hanumade Studio — The reading room</Kicker>
      <Headline className="text-[clamp(44px,5.6vw,96px)]" lines={["Thoughtful paper", <>for quiet, <Em>useful</Em></>, "moments."]} />
      <p data-fade data-short-p className="mt-8 max-w-[40ch] text-[15px] leading-[1.65] text-bone/75 max-md:mt-5 max-md:text-[14px]">
        Coloring books, planners, journals, workbooks and digital tools — thirty editions on one wall, each made for a
        specific person and a specific job.
      </p>
      <div data-fade className="mt-10 flex items-center gap-3 max-md:mt-6 font-mono text-[11px] uppercase tracking-[0.22em] text-bone/55">
        <span className="inline-block h-6 w-px origin-top animate-[scrollcue_2.4s_ease-in-out_infinite] bg-bone/70" />
        Scroll to enter
      </div>
    </Block>
  );
}

function Reveal() {
  const rows = Object.values(CATEGORIES);
  return (
    <Block beat={1} side="left" window={W2} className="w-[min(36vw,500px)]">
      <Kicker>02 — Along the shelves</Kicker>
      <Headline className="text-[clamp(40px,4.8vw,84px)]" lines={["Six shelves.", "One for every", <Em key="d">kind of day.</Em>]} />
      <ol className="mt-9 w-full border-t border-bone/15 max-md:hidden">
        {rows.map((c, i) => (
          <li
            key={c}
            data-fade
            className="flex items-baseline justify-between border-b border-bone/15 py-[9px] font-mono text-[11px] uppercase tracking-[0.16em] text-bone/75"
          >
            <span>
              <span className="mr-4 text-bone/40 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              {c}
            </span>
            <span className="text-bone/40 tabular-nums">×05</span>
          </li>
        ))}
      </ol>
    </Block>
  );
}

function Macro() {
  return (
    <>
      {/* Authored scrim: the macro frame is busy, so the copy gets a soft ink falloff. */}
      <MacroScrim />
      <Block beat={2} side="left" window={W3} className="w-[min(34vw,470px)]">
        <Kicker>03 — Paper &amp; binding</Kicker>
        <Headline className="text-[clamp(40px,4.8vw,84px)]" lines={["Made to be", <><Em>opened</Em>, not</>, "admired."]} />
        <p data-fade data-short-p className="mt-8 max-w-[38ch] text-[15px] leading-[1.65] text-bone/75">
          Spiral planners fold back on themselves, cloth journals close with an elastic band, and the digital editions
          arrive as files you can edit and print at home.
        </p>
      </Block>
    </>
  );
}

function MacroScrim() {
  const ref = useRef<HTMLDivElement>(null);
  useClockReveal(ref, 2, { inStart: 0.25, inEnd: 0.5, outStart: 0.85, outEnd: 0.98 });
  return (
    <div ref={ref} className="absolute inset-y-0 left-0 w-[55vw] max-md:hidden">
      <div data-fade className="h-full w-full bg-[linear-gradient(90deg,rgba(12,21,23,0.88)_0%,rgba(12,21,23,0.55)_55%,rgba(12,21,23,0)_100%)]" />
    </div>
  );
}

function Finale() {
  return (
    <Block beat={4} side="center" window={W5} className="w-[min(90vw,900px)]">
      <div data-fade className="mb-6 font-mono text-[11px] uppercase tracking-[0.22em] text-bone/70">
        05 — Visit the bookstore
      </div>
      <Headline className="text-[clamp(40px,4.6vw,80px)]" lines={["Find the one", <Em key="d">for your desk.</Em>]} />
      <div data-fade className="mt-9 flex flex-wrap items-center justify-center gap-4 max-md:mt-6 max-md:justify-start">
        <Link
          href="/shop"
          className="group relative overflow-hidden rounded-full bg-bone px-8 py-4 font-mono text-[12px] uppercase tracking-[0.2em] text-ink"
        >
          <span className="relative z-10">Shop all 30 editions</span>
          <span className="absolute inset-0 origin-bottom scale-y-0 bg-tungsten transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-y-100" />
        </Link>
        <Link
          href="/editions/winter-hygge-nooks"
          className="rounded-full border border-bone/35 px-8 py-4 font-mono text-[12px] uppercase tracking-[0.2em] text-bone transition-colors duration-300 hover:border-bone"
        >
          This season&apos;s edition
        </Link>
      </div>
      <footer
        data-fade
        className="mt-[5vh] flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-2 max-md:justify-start border-t border-bone/15 pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/45"
      >
        <span>© 2026 Hanumade Studio</span>
        <span>Thoughtful paper goods &amp; digital tools</span>
        <span>Some editions shown are concept previews</span>
      </footer>
    </Block>
  );
}
