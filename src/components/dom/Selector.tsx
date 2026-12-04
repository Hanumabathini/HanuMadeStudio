"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { CATEGORIES, CATEGORY_SHORT, EDITIONS, FORMAT_LABEL, type Category } from "@/lib/catalogue";
import { selectedEdition, bookView, setBook } from "@/lib/stores";
import { subscribe } from "@/lib/scroll-store";
import { useEffect } from "react";
import { BookControls } from "@/components/book/BookControls";
import { fromPrice } from "@/lib/purchase";
import { useClockReveal } from "./useClockReveal";
import Link from "next/link";
import { MOBILE_DOCK } from "./layout";

/**
 * Beat 04 — the interactive climax. Six category tabs mirror the six bays;
 * picking a title pulls that edition off its shelf and springs it onto the
 * reading stand (the flight lives in Scene's <StandBook/>). Only interactive
 * while the block is on screen: useClockReveal toggles pointer-events/inert.
 */
const useSelected = () => useSyncExternalStore(selectedEdition.subscribe, selectedEdition.get, selectedEdition.get);

export function Selector() {
  const ref = useRef<HTMLElement>(null);
  useClockReveal(ref, 3, { inStart: 0.12, inEnd: 0.38, outStart: 0.9, outEnd: 1 });
  const selected = useSelected();
  // Phones: while the book is open, fold the title list away so the pages get the screen.
  const open = useSyncExternalStore(bookView.subscribe, () => bookView.get().open, () => false);
  const fold = open ? "max-md:hidden" : "";
  const current = EDITIONS.find((e) => e.id === selected)!;
  const [cat, setCat] = useState<Category>(current.category);
  const list = EDITIONS.filter((e) => e.category === cat);

  // The book only stays open while the reader is at the stand.
  useEffect(
    () =>
      subscribe((s) => {
        if (s.beat !== 3 && bookView.get().open) setBook({ open: false, spread: 0, zoom: false });
      }),
    [],
  );

  return (
    <section
      ref={ref}
      aria-hidden="true"
      aria-label="Choose an edition for the reading stand"
      className={`absolute flex flex-col md:right-[8vw] md:top-1/2 md:w-[min(34vw,470px)] md:-translate-y-1/2 ${MOBILE_DOCK} max-md:bottom-[7vh]`}
      style={{ pointerEvents: "none" }}
    >
      <div data-short-hide className={`mb-6 flex items-center gap-4 ${fold} font-mono text-[11px] uppercase tracking-[0.22em] text-bone/70`}>
        <span data-fade>04 — The reading stand</span>
        <span data-rule className="h-px w-12 bg-bone/50" />
      </div>
      <h2 data-short-hide className={`${fold} font-serif text-[clamp(32px,4.2vw,72px)] font-normal leading-[0.94] tracking-[-0.015em]`}>
        <span className="block overflow-hidden pb-[0.08em]">
          <span data-line className="block">Pull an edition</span>
        </span>
        <span className="block overflow-hidden pb-[0.08em]">
          <span data-line className="block">
            <em className="italic text-tungsten">onto the stand.</em>
          </span>
        </span>
      </h2>

      <div data-fade data-short-tight role="tablist" aria-label="Shelf" className={`${fold} mt-8 flex gap-x-1 gap-y-2 max-md:mt-4 max-md:-mx-5 max-md:overflow-x-auto max-md:px-5 max-md:pb-1 md:flex-wrap`}>
        {(Object.keys(CATEGORIES) as Category[]).map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={c === cat}
            onClick={() => setCat(c)}
            className={`shrink-0 rounded-full border px-3 py-[6px] font-mono text-[10px] uppercase tracking-[0.16em] transition-colors duration-300 ${
              c === cat ? "border-bone bg-bone text-ink" : "border-bone/25 text-bone/70 hover:border-bone/60 hover:text-bone"
            }`}
          >
            {CATEGORY_SHORT[c]}
          </button>
        ))}
      </div>

      <ul data-fade data-short-tight role="tabpanel" aria-label={CATEGORIES[cat]} className={`${fold} mt-5 border-t border-bone/15 max-md:mt-3`}>
        {list.map((e, i) => {
          const active = e.id === selected;
          return (
            <li key={e.id} className="border-b border-bone/15">
              <button
                onClick={() => {
                  setBook({ open: false, spread: 0, zoom: false, count: 0 });
                  selectedEdition.set(e.id);
                }}
                aria-pressed={active}
                data-short-row
                className="group flex w-full items-baseline gap-4 py-[11px] text-left max-md:py-[8px]"
              >
                <span className="w-5 font-mono text-[10px] tabular-nums text-bone/40">{String(i + 1).padStart(2, "0")}</span>
                <span
                  className={`flex-1 font-serif text-[19px] leading-tight transition-[color,transform] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:translate-x-1.5 ${
                    active ? "text-tungsten" : "text-bone/85 group-hover:text-bone"
                  }`}
                >
                  {e.title}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-bone/45 tabular-nums">${fromPrice(e)}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div data-fade data-short-tight className="mt-6 min-h-[88px] max-md:mt-3 max-md:min-h-0" aria-live="polite">
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone/50">
          {FORMAT_LABEL[current.format]} · From ${fromPrice(current)}
        </div>
        <p data-short-hide className="mt-2 text-[14px] leading-[1.6] text-bone/75 max-md:hidden">{current.subtitle}</p>
        <BookControls key={current.id} edition={current} className="mt-4 max-md:mt-3 [@media(max-height:520px)]:mt-1" />
        <div className="mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em]">
          <Link href={`/editions/${current.id}`} className="border-b border-bone/40 pb-px text-bone hover:border-bone">
            {current.live ? "See formats & prices →" : "View edition →"}
          </Link>
          {!current.live && <span className="text-bone/45">Concept · Coming soon</span>}
        </div>
      </div>
    </section>
  );
}
