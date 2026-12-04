"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { CATEGORIES, EDITIONS, FORMAT_LABEL } from "@/lib/catalogue";
import { fromPrice, money, purchaseFor, SHELF_NOTES } from "@/lib/purchase";
import { reducedMotion } from "@/lib/stores";
import { PageScroll } from "@/providers/PageScroll";
import { Curtain, SiteFooter, SiteHeader, useReveal } from "@/components/site/SiteChrome";
import { BuyPanel } from "./BuyPanel";
import { CoverImage } from "./CoverImage";
import { BookControls } from "@/components/book/BookControls";
import { LookInside } from "@/components/book/LookInside";
import { setBook } from "@/lib/stores";

const EditionStage = dynamic(() => import("@/components/stage/EditionStage").then((m) => m.EditionStage), { ssr: false });

/**
 * Product page. Left: the edition as a lit object you can turn (sticky while
 * the right column scrolls). Right: title, buy panel, what's inside, details,
 * and the rest of its shelf. Phones stack the stage above the copy and get a
 * sticky price bar that jumps to the formats.
 */
export function EditionView({ id }: { id: string }) {
  const edition = EDITIONS.find((e) => e.id === id)!;
  const index = EDITIONS.indexOf(edition);
  const prev = EDITIONS[(index - 1 + EDITIONS.length) % EDITIONS.length];
  const next = EDITIONS[(index + 1) % EDITIONS.length];
  const shelf = EDITIONS.filter((e) => e.category === edition.category && e.id !== edition.id);
  const { options, onSale, from } = purchaseFor(edition);
  const root = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  useReveal(root, [id]);
  useEffect(() => {
    setBook({ open: false, spread: 0, zoom: false, count: 0 });
    return () => setBook({ open: false, spread: 0, zoom: false, count: 0 });
  }, [id]);

  useEffect(() => {
    if (reducedMotion.get()) return;
    // context().revert() restores the lines, so StrictMode's double effect can't strand them off-screen.
    const ctx = gsap.context(() => {
      gsap.from("[data-line]", { yPercent: 110, duration: 1.2, ease: "expo.out", stagger: 0.08, delay: 0.95 });
    }, title);
    return () => ctx.revert();
  }, [id]);

  return (
    <PageScroll>
      <SiteHeader />
      <main ref={root} className="relative text-bone">
        <div className="lg:grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          {/* Stage */}
          <div className="relative h-[64svh] lg:sticky lg:top-0 lg:h-svh">
            <EditionStage edition={edition} className="absolute inset-0" />
            <div className="pointer-events-none absolute bottom-[4vh] left-[3vw] flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/50 max-lg:hidden">
              <span className="tabular-nums">No. {String(index + 1).padStart(2, "0")} / {EDITIONS.length}</span>
              <span className="h-px w-8 bg-bone/30" />
              <span className="max-lg:hidden">Drag to turn</span>
            </div>
            <div className="absolute bottom-[4vh] right-[3vw] max-lg:inset-x-0 max-lg:bottom-4 max-lg:flex max-lg:justify-center">
              <BookControls edition={edition} tone="glass" />
            </div>
          </div>

          {/* Copy column */}
          <div className="relative px-[4vw] pb-24 pt-[18vh] max-lg:px-5 max-lg:pt-10">
            <nav aria-label="Breadcrumb" className="mb-8 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/50">
              <Link href="/shop" className="hover:text-bone">Shop</Link>
              <span className="mx-3 text-bone/25">/</span>
              <Link href={`/shop#${edition.category}`} className="hover:text-bone">{CATEGORIES[edition.category]}</Link>
            </nav>

            <h1 ref={title} className="font-serif text-[clamp(44px,5.4vw,96px)] font-normal leading-[0.92] tracking-[-0.02em]">
              {splitTitle(edition.title).map((l, i) => (
                <span key={i} className="block overflow-hidden pb-[0.08em]">
                  <span data-line className={`block ${i === 1 ? "italic text-tungsten" : ""}`}>{l}</span>
                </span>
              ))}
            </h1>
            <p className="mt-5 max-w-[40ch] text-[16px] leading-[1.6] text-bone/75">{edition.subtitle}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em]">
              <span className={`rounded-full border px-3 py-[6px] ${onSale ? "border-tungsten/60 text-tungsten" : "border-bone/25 text-bone/55"}`}>
                {onSale ? "Available now" : edition.live ? "Listing soon" : "Concept edition"}
              </span>
              <span className="text-bone/50">{FORMAT_LABEL[edition.format]}</span>
              <span className="text-bone/50">From {money(from)}</span>
            </div>

            <section id="buy" aria-label="Buy" className="mt-12 scroll-mt-24">
              <BuyPanel edition={edition} />
            </section>

            <LookInside edition={edition} />

            <section aria-labelledby="inside" className="mt-16" data-reveal>
              <h2 id="inside" className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/55">What&apos;s inside</h2>
              <ul className="border-t border-bone/15">
                {SHELF_NOTES[edition.category].map((n, i) => (
                  <li key={n} className="flex gap-5 border-b border-bone/15 py-4 text-[15px] leading-[1.55] text-bone/80">
                    <span className="w-6 font-mono text-[10px] tabular-nums text-bone/40">{String(i + 1).padStart(2, "0")}</span>
                    {n}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="details" className="mt-14" data-reveal>
              <h2 id="details" className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/55">Details</h2>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 font-mono text-[11px] uppercase tracking-[0.14em]">
                <Detail k="Shelf" v={CATEGORIES[edition.category]} />
                <Detail k="Format" v={FORMAT_LABEL[edition.format]} />
                <Detail k="Delivery" v={options.some((o) => !o.digital) ? "Printed to order · or instant PDF" : "Instant download"} />
                <Detail k="Status" v={onSale ? "On sale" : edition.live ? "Finished · listing soon" : "In development"} />
              </dl>
            </section>
          </div>
        </div>

        {/* More from this shelf */}
        <section aria-labelledby="more" className="border-t border-bone/15 px-[6vw] py-24 max-lg:px-5">
          <div className="mb-12 flex items-end justify-between gap-6" data-reveal>
            <h2 id="more" className="font-serif text-[clamp(34px,4vw,64px)] leading-[0.95] tracking-[-0.015em]">
              More from <em className="italic text-tungsten">this shelf</em>
            </h2>
            <Link href="/shop" className="shrink-0 border-b border-bone/40 pb-px font-mono text-[11px] uppercase tracking-[0.18em] hover:border-bone">
              All 30 editions
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
            {shelf.map((e) => (
              <li key={e.id} data-reveal>
                <Link href={`/editions/${e.id}`} className="group block">
                  <div className="[perspective:900px]">
                    <div className="shadow-[0_30px_50px_-20px_rgba(0,0,0,.7)] transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:[transform:rotateY(-10deg)_translateY(-6px)]">
                      <CoverImage edition={e} />
                    </div>
                  </div>
                  <div className="mt-4 font-serif text-[20px] leading-tight group-hover:text-tungsten">{e.title}</div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-bone/45">From {money(fromPrice(e))}</div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Prev / next */}
        <nav aria-label="Other editions" className="grid grid-cols-2 border-t border-bone/15">
          {[prev, next].map((e, i) => (
            <Link
              key={e.id}
              href={`/editions/${e.id}`}
              className={`group px-[6vw] py-14 max-lg:px-5 ${i === 1 ? "border-l border-bone/15 text-right" : ""}`}
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone/45">{i === 0 ? "← Previous" : "Next →"}</div>
              <div className="mt-3 font-serif text-[clamp(22px,2.6vw,40px)] leading-tight transition-colors group-hover:text-tungsten">{e.title}</div>
            </Link>
          ))}
        </nav>
      </main>
      <SiteFooter />
      <div aria-hidden className="h-20 lg:hidden" />

      {/* Phone: sticky price bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-bone/15 bg-obsidian/90 px-5 py-3 backdrop-blur lg:hidden">
        <div className="min-w-0">
          <div className="truncate font-serif text-[18px] leading-tight">{edition.title}</div>
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-bone/50">From {money(from)}</div>
        </div>
        <a href="#buy" className={`shrink-0 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.18em] ${onSale ? "bg-bone text-ink" : "border border-bone/25 text-bone/60"}`}>
          {onSale ? "Choose format" : "Coming soon"}
        </a>
      </div>

      <Curtain label={edition.title} />
    </PageScroll>
  );
}

function Detail({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-bone/40">{k}</dt>
      <dd className="mt-1 text-bone/85">{v}</dd>
    </div>
  );
}

/** Break a title into two display lines; the second is set in italic tungsten. */
function splitTitle(t: string): string[] {
  const w = t.split(" ");
  if (w.length < 2) return [t];
  const cut = Math.ceil(w.length / 2);
  return [w.slice(0, cut).join(" "), w.slice(cut).join(" ")];
}

