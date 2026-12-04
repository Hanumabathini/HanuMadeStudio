"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { Edition } from "@/lib/catalogue";
import { money, purchaseFor, type ResolvedOption } from "@/lib/purchase";

/**
 * Buy panel. Formats are a radio group; the primary button always says where
 * checkout happens and never points at a page that doesn't exist yet:
 * unlisted concept formats read "Coming soon" and are disabled.
 */
export function BuyPanel({ edition }: { edition: Edition }) {
  const { options, bundle } = purchaseFor(edition);
  const firstLive = options.findIndex((o) => o.href);
  const [pick, setPick] = useState(Math.max(0, firstLive));
  const sel = options[pick];
  const name = useId();

  return (
    <div className="relative">
      <fieldset>
        <legend className="mb-3 flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-bone/55">
          <span>Formats</span>
          <span>{options.filter((o) => o.href).length || "None"} on sale now</span>
        </legend>
        <div className="border-t border-bone/15">
          {options.map((o, i) => (
            <label
              key={o.id}
              className={`group relative flex cursor-pointer items-center gap-4 border-b border-bone/15 py-4 transition-colors duration-300 ${
                i === pick ? "text-bone" : "text-bone/70 hover:text-bone"
              }`}
            >
              <input type="radio" name={name} value={o.id} checked={i === pick} onChange={() => setPick(i)} className="peer sr-only" />
              <span
                aria-hidden
                className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border transition-colors peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-tungsten ${
                  i === pick ? "border-tungsten" : "border-bone/40"
                }`}
              >
                <span className={`h-2 w-2 rounded-full bg-tungsten transition-transform duration-300 ${i === pick ? "scale-100" : "scale-0"}`} />
              </span>
              <span className="flex-1">
                <span className="block font-serif text-[22px] leading-tight">{o.label}</span>
                <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-bone/45">{o.detail}</span>
              </span>
              <span className="text-right">
                <span className="block font-mono text-[15px] tabular-nums">{money(o.price)}</span>
                <span className={`mt-1 block font-mono text-[9px] uppercase tracking-[0.16em] ${o.href ? "text-tungsten/80" : "text-bone/35"}`}>
                  {o.href ? (o.digital ? "Instant" : "Ships") : "Soon"}
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <BuyButton option={sel} edition={edition} />

      <p className="mt-4 font-mono text-[10px] uppercase leading-[1.8] tracking-[0.16em] text-bone/45">
        {sel.href
          ? `Checkout on ${sel.via} · secure, and handled entirely by them`
          : edition.live
            ? "Finished and being listed — this format opens for sale soon."
            : "This edition is in development — formats and prices may change before release."}
      </p>

      {/* Bundle */}
      <div className="mt-10 border border-bone/15 p-5">
        <div className="flex items-baseline justify-between gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-tungsten">Shelf bundle · save {Math.round((1 - bundle.price / bundle.full) * 100)}%</span>
          <span className="font-mono text-[13px] tabular-nums">
            <s className="mr-2 text-bone/35">{money(bundle.full)}</s>
            {money(bundle.price)}
          </span>
        </div>
        <div className="mt-2 font-serif text-[22px] leading-tight">All five from {bundle.title.replace(/^The /, "the ")}</div>
        <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.12em] text-bone/50">
          {bundle.editions.map((e) => (
            <li key={e.id}>
              <Link href={`/editions/${e.id}`} className={e.id === edition.id ? "text-bone" : "hover:text-bone"}>
                {e.title}
              </Link>
            </li>
          ))}
        </ul>
        {bundle.href ? (
          <a href={bundle.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block border-b border-bone/40 pb-px font-mono text-[11px] uppercase tracking-[0.18em] hover:border-bone">
            Get the bundle ↗
          </a>
        ) : (
          <span className="mt-4 inline-block font-mono text-[11px] uppercase tracking-[0.18em] text-bone/40">Bundle · coming soon</span>
        )}
      </div>
    </div>
  );
}

export function BuyButton({ option, edition, compact = false }: { option: ResolvedOption; edition: Edition; compact?: boolean }) {
  const base = `group relative flex w-full items-center justify-between overflow-hidden font-mono uppercase tracking-[0.18em] ${
    compact ? "px-4 py-3 text-[11px]" : "mt-6 px-6 py-5 text-[12px]"
  }`;
  if (!option.href)
    return (
      <button type="button" disabled aria-disabled className={`${base} cursor-not-allowed border border-bone/20 text-bone/45`}>
        <span>Coming soon</span>
        <span className="tabular-nums">{money(option.price)}</span>
      </button>
    );
  return (
    <a
      href={option.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Buy ${edition.title}, ${option.label}, ${money(option.price)}, on ${option.via} (opens in a new tab)`}
      className={`${base} bg-bone text-ink`}
    >
      <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-tungsten transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-x-100" />
      <span className="relative">Buy on {option.via} ↗</span>
      <span className="relative tabular-nums">{money(option.price)}</span>
    </a>
  );
}
