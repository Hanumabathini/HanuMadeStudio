"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import type { Edition } from "@/lib/catalogue";
import { interiorPages, isSample, spreadsOf } from "@/lib/interior";
import { bookView, setBook } from "@/lib/stores";

const useBook = () => useSyncExternalStore(bookView.subscribe, bookView.get, bookView.get);

/**
 * Controls for the open book: open/close, page turns (also ← / → keys, Esc
 * closes) and "Enlarge", which shows the current spread flat and full size
 * for actually reading the page.
 */
export function BookControls({ edition, className = "", tone = "dark" }: { edition: Edition; className?: string; tone?: "dark" | "glass" }) {
  const v = useBook();
  const last = Math.max(0, v.count - 1);

  useEffect(() => {
    if (!v.open) return;
    const key = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      const cur = bookView.get();
      if (e.key === "ArrowRight") setBook({ spread: Math.min(cur.spread + 1, Math.max(0, cur.count - 1)) });
      else if (e.key === "ArrowLeft") setBook({ spread: Math.max(cur.spread - 1, 0) });
      else if (e.key === "Escape") setBook(cur.zoom ? { zoom: false } : { open: false, spread: 0 });
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [v.open]);

  const btn =
    "font-mono text-[11px] uppercase tracking-[0.18em] transition-colors disabled:cursor-not-allowed disabled:opacity-30";
  const shell = tone === "glass" ? "bg-obsidian/70 backdrop-blur border border-bone/15" : "";

  if (!v.open)
    return (
      <button
        type="button"
        onClick={() => setBook({ open: true, spread: 0, zoom: false })}
        className={`group inline-flex items-center gap-3 whitespace-nowrap rounded-full border border-bone/40 px-5 py-[10px] text-bone hover:border-bone ${btn} ${shell} ${className}`}
      >
        <BookIcon />
        Open book
        <span data-short-hide className="text-bone/45">· {isSample(edition) ? "sample pages" : "preview pages"}</span>
      </button>
    );

  return (
    <>
      <div role="group" aria-label="Book pages" className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-bone ${shell} ${className}`}>
        <button type="button" aria-label="Previous pages" disabled={v.spread <= 0} onClick={() => setBook({ spread: v.spread - 1 })} className={`px-3 py-2 hover:text-tungsten max-sm:px-2 ${btn}`}>
          ←
        </button>
        <span aria-live="polite" className="min-w-[44px] text-center font-mono text-[10px] uppercase tracking-[0.16em] text-bone/60 tabular-nums sm:min-w-[88px]">
          {v.count ? (
            <>
              <span className="max-sm:hidden">Spread </span>
              {v.spread + 1} / {v.count}
            </>
          ) : (
            "…"
          )}
        </span>
        <button type="button" aria-label="Next pages" disabled={v.spread >= last} onClick={() => setBook({ spread: v.spread + 1 })} className={`px-3 py-2 hover:text-tungsten max-sm:px-2 ${btn}`}>
          →
        </button>
        <span className="mx-1 h-4 w-px bg-bone/20" />
        <button type="button" onClick={() => setBook({ zoom: true })} className={`px-3 py-2 hover:text-tungsten max-sm:px-2 ${btn}`}>
          Enlarge
        </button>
        <button type="button" onClick={() => setBook({ open: false, spread: 0, zoom: false })} className={`px-3 py-2 hover:text-tungsten max-sm:px-2 ${btn}`}>
          Close
        </button>
      </div>
      {v.zoom && createPortal(<SpreadViewer edition={edition} />, document.body)}
    </>
  );
}

/** Full-size, flat view of the current spread (two pages; one per row on phones). */
function SpreadViewer({ edition }: { edition: Edition }) {
  const v = useBook();
  const [urls, setUrls] = useState<string[][] | null>(null);
  useEffect(() => {
    let live = true;
    interiorPages(edition).then((pages) => live && setUrls(spreadsOf(edition, pages).map((s) => s.map((c) => c.toDataURL("image/webp", 0.9)))));
    return () => {
      live = false;
    };
  }, [edition]);
  const pair = urls?.[v.spread];
  const last = Math.max(0, v.count - 1);
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${edition.title} — pages`}
      className="fixed inset-0 z-[60] flex flex-col bg-obsidian/95 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && setBook({ zoom: false })}
      data-lenis-prevent
    >
      <div className="flex items-center justify-between px-[4vw] py-5 font-mono text-[11px] uppercase tracking-[0.18em] text-bone max-md:px-5">
        <span className="truncate text-bone/60">{edition.title}</span>
        <button type="button" onClick={() => setBook({ zoom: false })} className="shrink-0 px-2 py-1 hover:text-tungsten" autoFocus>
          Close ✕
        </button>
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto px-[4vw] pb-4 max-md:items-start max-md:px-5" onClick={(e) => e.target === e.currentTarget && setBook({ zoom: false })}>
        {pair ? (
          <div className="flex max-h-full gap-[2px] shadow-[0_40px_80px_-30px_rgba(0,0,0,.9)] max-md:flex-col max-md:gap-4">
            {pair.map((u, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={u} alt={i === 0 ? "Left page" : "Right page"} className="max-h-[78svh] w-auto max-md:max-h-none max-md:w-full" />
            ))}
          </div>
        ) : (
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-bone/50">Loading pages…</span>
        )}
      </div>
      <div className="flex items-center justify-center gap-6 pb-6 font-mono text-[11px] uppercase tracking-[0.18em] text-bone">
        <button type="button" disabled={v.spread <= 0} onClick={() => setBook({ spread: v.spread - 1 })} className="px-4 py-2 hover:text-tungsten disabled:opacity-30">
          ← Prev
        </button>
        <span className="tabular-nums text-bone/60">
          {v.spread + 1} / {v.count || "…"}
        </span>
        <button type="button" disabled={v.spread >= last} onClick={() => setBook({ spread: v.spread + 1 })} className="px-4 py-2 hover:text-tungsten disabled:opacity-30">
          Next →
        </button>
      </div>
      {isSample(edition) && (
        <p className="px-5 pb-5 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-bone/40">Sample layouts — the finished interior may differ</p>
      )}
    </div>
  );
}

function BookIcon() {
  return (
    <svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden>
      <path d="M8 2.2C6.4 1 4 .8 1 1v9.6c3-.2 5.4 0 7 1.2 1.6-1.2 4-1.4 7-1.2V1c-3-.2-5.4 0-7 1.2Z" stroke="currentColor" strokeWidth="1.1" />
      <path d="M8 2.2v9.4" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}
