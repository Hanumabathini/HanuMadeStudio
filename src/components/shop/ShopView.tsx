"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CATEGORIES, EDITIONS, FORMAT_LABEL, type Category, type Edition } from "@/lib/catalogue";
import { bundleFor, money, purchaseFor } from "@/lib/purchase";
import { reducedMotion } from "@/lib/stores";
import { PageScroll } from "@/providers/PageScroll";
import { Curtain, SiteFooter, SiteHeader, useReveal } from "@/components/site/SiteChrome";
import { CoverImage } from "./CoverImage";
import { FAMILY_LEGACY } from "@/lib/family-legacy";
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "/HanuMadeStudio";

const ShopStage = dynamic(() => import("@/components/stage/ShopStage").then((m) => m.ShopStage), { ssr: false });

const CATS = Object.keys(CATEGORIES) as Category[];

/**
 * The shop. A lit hero of one edition from each shelf (camera trucks on
 * scroll), then six shelves of covers. Each shelf opens with its bundle offer;
 * each card shows format, price and whether it can be bought today.
 */
export function ShopView() {
  const [filter, setFilter] = useState<Category | "all" | "legacy">("all");
  const root = useRef<HTMLElement>(null);
  const hero = useRef<HTMLHeadingElement>(null);
  useReveal(root, [filter]);

  useEffect(() => {
    if (reducedMotion.get()) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-line]", { yPercent: 110, duration: 1.3, ease: "expo.out", stagger: 0.09, delay: 1.0 });
    }, hero);
    return () => ctx.revert();
  }, []);

  const shown = filter === "all" ? CATS : filter === "legacy" ? [] : [filter];
  const onSale = EDITIONS.filter((e) => purchaseFor(e).onSale).length;

  return (
    <PageScroll>
      <SiteHeader />
      <main ref={root} className="relative text-bone">
        {/* Hero */}
        <section className="relative h-[100svh] overflow-hidden" aria-labelledby="shop-title">
          <ShopStage className="absolute inset-0" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-obsidian via-obsidian/60 to-transparent" />
          <div className="pointer-events-none absolute bottom-[9vh] left-[6vw] right-[6vw] flex flex-wrap items-end justify-between gap-8 max-md:left-5 max-md:right-5">
            <div>
              <div className="mb-5 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-bone/70">
                <span>Catalogue · Vol. 01</span>
                <span className="h-px w-12 bg-bone/50" />
              </div>
              <h1 id="shop-title" ref={hero} className="font-serif text-[clamp(48px,7.2vw,128px)] font-normal leading-[0.9] tracking-[-0.02em]">
                <span className="block overflow-hidden pb-[0.08em]"><span data-line className="block">Thirty-six editions,</span></span>
                <span className="block overflow-hidden pb-[0.08em]"><span data-line className="block italic text-tungsten">seven shelves.</span></span>
              </h1>
            </div>
            <div className="max-w-[34ch] font-mono text-[11px] uppercase leading-[1.9] tracking-[0.16em] text-bone/60">
              Coloring books, planners, journals, workbooks, spreadsheets and templates.{" "}
              {onSale > 0 ? `${onSale} available today — the rest are coming to the shelf.` : "Editions open for sale as each listing goes live."}
              <span className="mt-3 block text-bone/40 max-md:hidden">Click a book to open it</span>
            </div>
          </div>
        </section>

        {/* Filter */}
        <div className="sticky top-[calc(3.5vh+48px)] z-30 border-y border-bone/15 bg-obsidian/85 backdrop-blur">
          <div role="tablist" aria-label="Filter by shelf" className="flex gap-2 overflow-x-auto px-[6vw] py-4 [scrollbar-width:none] max-md:px-5" data-lenis-prevent-wheel>
            {(["all", "legacy", ...CATS] as const).map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                onClick={() => setFilter(c)}
                className={`shrink-0 rounded-full border px-4 py-[7px] font-mono text-[10px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                  filter === c ? "border-bone bg-bone text-ink" : "border-bone/25 text-bone/70 hover:border-bone/60 hover:text-bone"
                }`}
              >
                {c === "all" ? "All 36" : c === "legacy" ? "Family Legacy" : CATEGORIES[c]}
              </button>
            ))}
          </div>
        </div>

        {/* Shelves */}
        <div key={filter}>
          {(filter === "all" || filter === "legacy") && <LegacyShelf /> }
          {shown.map((c) => (
            <Shelf key={c} category={c} number={CATS.indexOf(c) + 1} />
          ))}
        </div>
      </main>
      <SiteFooter />
      <Curtain label="The shop" />
    </PageScroll>
  );
}

function Shelf({ category, number }: { category: Category; number: number }) {
  const editions = EDITIONS.filter((e) => e.category === category);
  const bundle = bundleFor(category);
  return (
    <section id={category} aria-labelledby={`h-${category}`} className="scroll-mt-40 border-b border-bone/15 px-[6vw] py-24 max-md:px-5 max-md:py-16">
      <div className="mb-14 grid gap-8 md:grid-cols-[1fr_auto] md:items-end" data-reveal>
        <div>
          <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-bone/50 tabular-nums">Shelf {String(number).padStart(2, "0")}</div>
          <h2 id={`h-${category}`} className="font-serif text-[clamp(38px,4.6vw,76px)] font-normal leading-[0.95] tracking-[-0.015em]">
            {CATEGORIES[category]}
          </h2>
        </div>
        <div className="border-l border-bone/15 pl-6 font-mono text-[11px] uppercase leading-[1.9] tracking-[0.16em] text-bone/60">
          <div className="text-tungsten">Bundle all five · {money(bundle.price)}</div>
          <div>
            <s className="text-bone/35">{money(bundle.full)}</s> · save {Math.round((1 - bundle.price / bundle.full) * 100)}%
          </div>
          {bundle.href ? (
            <a href={bundle.href} target="_blank" rel="noopener noreferrer" className="border-b border-bone/40 text-bone hover:border-bone">Get the bundle ↗</a>
          ) : (
            <div className="text-bone/40">Bundle coming soon</div>
          )}
        </div>
      </div>
      <ul className="grid grid-cols-2 gap-x-6 gap-y-14 md:grid-cols-3 lg:grid-cols-5">
        {editions.map((e) => (
          <Card key={e.id} edition={e} />
        ))}
      </ul>
    </section>
  );
}

function Card({ edition }: { edition: Edition }) {
  const { onSale, from } = purchaseFor(edition);
  return (
    <li data-reveal>
      <Link href={`/editions/${edition.id}`} className="group block" aria-label={`${edition.title} — ${FORMAT_LABEL[edition.format]}, from ${money(from)}`}>
        <div className="relative [perspective:1000px]">
          <div className="relative origin-left shadow-[0_34px_50px_-24px_rgba(0,0,0,.8)] transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(-14deg)_translateY(-8px)]">
            <CoverImage edition={edition} />
            {/* spine hinge + page edge, for a book rather than a picture */}
            <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-[7%] bg-gradient-to-r from-black/35 via-white/10 to-transparent" />
            <span aria-hidden className="pointer-events-none absolute inset-y-[1.5%] -right-[5px] w-[5px] bg-[repeating-linear-gradient(0deg,#efe7d8_0_1px,#d9cfbd_1px_2px)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </div>
        </div>
        <div className="mt-5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em]">
          <span className={`h-[5px] w-[5px] rounded-full ${onSale ? "bg-tungsten" : "bg-bone/30"}`} />
          <span className={onSale ? "text-tungsten/90" : "text-bone/40"}>{onSale ? "Available" : "Coming soon"}</span>
        </div>
        <div className="mt-2 font-serif text-[21px] leading-[1.1] transition-colors duration-300 group-hover:text-tungsten">{edition.title}</div>
        <div className="mt-1 line-clamp-2 text-[13px] leading-[1.5] text-bone/55">{edition.subtitle}</div>
        <div className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-bone/50">
          <span>{FORMAT_LABEL[edition.format]}</span>
          <span className="tabular-nums text-bone/80">From {money(from)}</span>
        </div>
      </Link>
    </li>
  );
}

function LegacyShelf() {
  return <section id="family-legacy" aria-labelledby="legacy-shelf" className="scroll-mt-40 border-b border-bone/15 px-[6vw] py-24 max-md:px-5 max-md:py-16">
    <div className="mb-10"><p className="font-mono text-[11px] uppercase tracking-widest text-tungsten">New collection · Six upcoming editions</p><h2 id="legacy-shelf" className="mt-4 font-serif text-[clamp(38px,4.6vw,76px)] leading-none">Family Legacy</h2><p className="mt-4 text-bone/70">Guided keepsake journals for the stories only your family can tell.</p><Link href="/family-legacy" className="inline-block mt-5 border-b border-bone/40">Explore the collection and free samples</Link></div>
    <ul className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-6">{FAMILY_LEGACY.map(ed => <li key={ed.id} data-reveal><Link href={`/family-legacy#${ed.id}`} className="group block"><img src={`${BASE}/family-legacy/${ed.id}/cover.webp`} alt={ed.title + " cover"} width={700} height={1000} loading="lazy" className="w-full shadow-xl transition-transform duration-500 motion-safe:group-hover:-translate-y-1"/><p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-bone/50">Coming soon</p><h3 className="mt-2 font-serif text-xl leading-tight">{ed.title}</h3><p className="mt-2 text-sm text-bone/60">{ed.audience} · 152 pages</p></Link></li>)}</ul>
  </section>;
}
