"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { reducedMotion } from "@/lib/stores";

gsap.registerPlugin(ScrollTrigger);

/** Header for the editorial pages: wordmark, page nav, external bookstore. */
export function SiteHeader() {
  const path = usePathname();
  const item = (href: string, label: string) => {
    const on = href === "/" ? path === "/" : path.startsWith(href);
    return (
      <Link href={href} className={`group relative py-1 ${on ? "text-bone" : "text-bone/60 hover:text-bone"}`} aria-current={on ? "page" : undefined}>
        {label}
        <span
          className={`absolute inset-x-0 -bottom-px h-px bg-bone transition-transform duration-500 ease-out ${
            on ? "scale-x-100" : "origin-right scale-x-0 group-hover:origin-left group-hover:scale-x-100"
          }`}
        />
      </Link>
    );
  };
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-start justify-between px-[3vw] pt-[3.5vh] text-bone max-md:px-5">
      <div aria-hidden className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-obsidian via-obsidian/75 to-transparent" />
      <Link href="/" className="pointer-events-auto relative flex items-center gap-3" aria-label="Hanumade Studio — reading room">
        <span className="grid h-8 w-8 place-items-center border border-bone/70 font-serif text-[15px] leading-none">HS</span>
        <span className="font-serif text-[21px] leading-none tracking-[-0.005em] max-md:hidden">Hanumade Studio</span>
      </Link>
      <nav className="pointer-events-auto relative flex items-center gap-7 font-mono text-[11px] uppercase tracking-[0.2em] max-md:gap-3">
        {item("/", "Reading room")}
        {item("/shop", "Shop")}
        {item("/family-legacy", "Legacy")}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative border-t border-bone/15 px-[6vw] pb-10 pt-16 text-bone max-md:px-5">
      <div className="flex flex-wrap items-end justify-between gap-10">
        <div className="font-serif text-[clamp(34px,5vw,80px)] leading-[0.95] tracking-[-0.015em]">
          Thoughtful paper
          <br />
          <em className="italic text-tungsten">for useful days.</em>
        </div>
        <div className="flex gap-10 font-mono text-[11px] uppercase tracking-[0.2em] text-bone/60">
          <div className="flex flex-col gap-3">
            <Link href="/" className="hover:text-bone">Reading room</Link>
            <Link href="/shop" className="hover:text-bone">Shop all editions</Link>
          </div>
          <div className="flex flex-col gap-3">
            <Link href="/shop#planners" className="hover:text-bone">Planners</Link>
            <Link href="/shop#coloring" className="hover:text-bone">Coloring books</Link>
          </div>
        </div>
      </div>
      <div className="mt-14 flex flex-wrap justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/40">
        <span>© {new Date().getFullYear()} Hanumade Studio</span>
        <span>Checkout is handled by Amazon, Etsy or our download store — we never see your card.</span>
      </div>
    </footer>
  );
}

/** Ink curtain that lifts off each page on arrival — the cut between scenes. */
export function Curtain({ label }: { label: string }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current!;
    const hide = () => el.style.setProperty("display", "none");
    const ctx = gsap.context(() => {
      if (reducedMotion.get()) {
        gsap.to(el, { autoAlpha: 0, duration: 0.4, onComplete: hide });
        return;
      }
      gsap
        .timeline({ onComplete: hide })
        .from("[data-cl]", { yPercent: 110, duration: 0.6, ease: "expo.out" })
        .to("[data-cl]", { yPercent: -110, duration: 0.45, ease: "power3.in" }, 0.55)
        .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.0, ease: "expo.inOut" }, 0.7);
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={root} aria-hidden className="fixed inset-0 z-50 grid place-items-center bg-obsidian" style={{ clipPath: "inset(0% 0% 0% 0%)" }}>
      <span className="block overflow-hidden">
        <span data-cl className="block font-serif text-[clamp(34px,5vw,72px)] italic text-tungsten">
          {label}
        </span>
      </span>
    </div>
  );
}

/**
 * Scroll reveals for a container: every [data-reveal] child rises and fades
 * in as it enters, in small batches. Reduced motion: plain fade.
 */
export function useReveal(root: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduce = reducedMotion.get();
    gsap.set(items, { autoAlpha: 0, y: reduce ? 0 : 36 });
    const triggers = ScrollTrigger.batch(items, {
      start: "top 92%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { autoAlpha: 1, y: 0, duration: reduce ? 0.5 : 1.1, ease: "expo.out", stagger: reduce ? 0 : 0.07, overwrite: true }),
    });
    return () => {
      triggers.forEach((t) => t.kill());
      gsap.set(items, { clearProps: "all" });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
