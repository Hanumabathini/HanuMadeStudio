"use client";

import { useEffect, useState } from "react";
import type { CanvasTexture } from "three";
import { TRIM, type Edition } from "@/lib/catalogue";
import { coverTexture } from "@/lib/textures";
import { brandFonts } from "@/lib/useFontsReady";

/**
 * The same typeset cover the 3D books wear, rendered once to an image so a
 * grid of thirty covers costs zero WebGL contexts. Covers are built lazily as
 * they near the viewport and cached for the session.
 */
const cache = new Map<string, string>();
let queue: Promise<unknown> = Promise.resolve();

function build(ed: Edition): Promise<string> {
  const hit = cache.get(ed.id);
  if (hit) return Promise.resolve(hit);
  // Serialise builds and yield between them so a full grid never blocks input.
  const job = queue.then(
    () =>
      new Promise<string>((res) => {
        const run = () => {
          const [, H, D] = TRIM[ed.format];
          const tex = coverTexture(ed, H / D) as CanvasTexture;
          const url = (tex.image as HTMLCanvasElement).toDataURL("image/webp", 0.86);
          tex.dispose();
          cache.set(ed.id, url);
          res(url);
        };
        if ("requestIdleCallback" in window) requestIdleCallback(run, { timeout: 120 });
        else setTimeout(run, 16);
      }),
  );
  queue = job;
  return job;
}

export function coverAspect(ed: Edition) {
  const [, H, D] = TRIM[ed.format];
  return `${D} / ${H}`;
}

export function CoverImage({ edition, className = "", eager = false }: { edition: Edition; className?: string; eager?: boolean }) {
  const [src, setSrc] = useState<string | null>(() => cache.get(edition.id) ?? null);
  const [el, setEl] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    if (src || !el) return;
    let live = true;
    const go = () => brandFonts().then(() => build(edition)).then((u) => live && setSrc(u));
    if (eager) {
      go();
      return () => {
        live = false;
      };
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          go();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => {
      live = false;
      io.disconnect();
    };
  }, [edition, el, src, eager]);

  return (
    <div ref={setEl} className={`relative overflow-hidden ${className}`} style={{ aspectRatio: coverAspect(edition), background: edition.cover }}>
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={`${edition.title} — cover`} className="absolute inset-0 h-full w-full animate-[coverin_.7s_ease-out_both] object-cover" draggable={false} />
      )}
    </div>
  );
}
