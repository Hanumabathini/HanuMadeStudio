"use client";

import { useEffect, useState } from "react";

let ready = false;
let pending: Promise<void> | null = null;

/** Resolves once the brand faces (next/font CSS variables) can be drawn on a canvas. */
export function brandFonts(): Promise<void> {
  if (ready) return Promise.resolve();
  if (!pending) {
    const cs = getComputedStyle(document.documentElement);
    const serif = cs.getPropertyValue("--font-instrument-serif").trim();
    const mono = cs.getPropertyValue("--font-jetbrains-mono").trim();
    pending = Promise.all([document.fonts.load(`48px ${serif}`), document.fonts.load(`500 24px ${mono}`)])
      .catch(() => undefined)
      .then(() => document.fonts.ready)
      .then(() => {
        ready = true;
      });
  }
  return pending;
}

export function useFontsReady() {
  const [ok, setOk] = useState(ready);
  useEffect(() => {
    let live = true;
    brandFonts().then(() => live && setOk(true));
    return () => {
      live = false;
    };
  }, []);
  return ok;
}
