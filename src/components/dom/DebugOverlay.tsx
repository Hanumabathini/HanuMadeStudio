"use client";

import { useEffect, useState } from "react";
import { DebugHud } from "./DebugHud";

/** The Phase 1 review HUD, now only with ?debug in the URL. */
export function DebugOverlay() {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(new URLSearchParams(window.location.search).has("debug")), []);
  return on ? <DebugHud /> : null;
}
