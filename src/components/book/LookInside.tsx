"use client";

import { useEffect, useState } from "react";
import type { Edition } from "@/lib/catalogue";
import { interiorPages, isSample, pageCount } from "@/lib/interior";
import { setBook } from "@/lib/stores";

/**
 * "Look inside" strip on the product page: thumbnails of every preview page.
 * Clicking one opens the 3D book on the stage at that page's spread.
 */
export function LookInside({ edition }: { edition: Edition }) {
  const [thumbs, setThumbs] = useState<string[] | null>(null);
  const n = pageCount(edition);

  useEffect(() => {
    let live = true;
    const el = document.getElementById("look-inside");
    // Build thumbnails only when the section approaches the viewport.
    const io = new IntersectionObserver(
      (es) => {
        if (!es.some((e) => e.isIntersecting)) return;
        io.disconnect();
        interiorPages(edition).then((pages) => live && setThumbs(pages.map((c) => c.toDataURL("image/webp", 0.8))));
      },
      { rootMargin: "400px 0px" },
    );
    if (el) io.observe(el);
    return () => {
      live = false;
      io.disconnect();
    };
  }, [edition]);

  const open = (i: number) => {
    setBook({ open: true, spread: Math.floor((i + 1) / 2), zoom: false });
    if (window.innerWidth < 1024) window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="look-inside" aria-labelledby="look" className="mt-16" data-reveal>
      <div className="mb-5 flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-bone/55">
        <h2 id="look">Look inside</h2>
        <span>
          {n} {isSample(edition) ? "sample pages" : "preview pages"}
        </span>
      </div>
      <ul className="-mx-1 flex snap-x gap-3 overflow-x-auto px-1 pb-3 [scrollbar-width:thin]" data-lenis-prevent-wheel>
        {Array.from({ length: n }, (_, i) => (
          <li key={i} className="w-[30%] min-w-[110px] shrink-0 snap-start">
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`Open the book at page ${i + 1}`}
              className="group block w-full text-left"
            >
              <span className="block overflow-hidden bg-[#fbf8f2] shadow-[0_18px_30px_-18px_rgba(0,0,0,.8)] transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-1">
                {thumbs ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={thumbs[i]} alt="" className="block w-full animate-[coverin_.6s_ease-out_both]" />
                ) : (
                  <span className="block aspect-[3/4] w-full animate-pulse bg-bone/10" />
                )}
              </span>
              <span className="mt-2 block font-mono text-[9px] uppercase tracking-[0.16em] text-bone/45 group-hover:text-bone">
                Page {String(i + 1).padStart(2, "0")}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {isSample(edition) && <p className="mt-2 text-[12px] leading-[1.5] text-bone/45">Sample layouts for a concept edition — the finished interior may differ.</p>}
    </section>
  );
}
