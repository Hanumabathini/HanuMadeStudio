import type { Metadata } from "next";
import { SmoothScroll } from "@/providers/SmoothScroll";
import { ExperienceLoader } from "@/components/canvas/ExperienceLoader";
import { Preloader } from "@/components/dom/Preloader";
import { Hud } from "@/components/dom/Hud";
import { Story } from "@/components/dom/Story";
import { Callouts } from "@/components/dom/Callouts";
import { ScrollTrack } from "@/components/dom/ScrollTrack";
import { DebugOverlay } from "@/components/dom/DebugOverlay";
import { CutToInk } from "@/components/dom/CutToInk";

export const metadata: Metadata = { alternates: { canonical: "/" }, openGraph: { url: "/" } };

/**
 * Layer stack, back to front:
 *   canvas (z-0) → callouts (z-10) → editorial story (z-20) → HUD (z-30) → preloader (z-50).
 * The only thing in document flow is the scroll track, whose height is the
 * film's length; everything visible is fixed and driven by the master clock.
 */
export default function Page() {
  return (
    <SmoothScroll>
      <ExperienceLoader />
      <Callouts />
      <CutToInk />
      <Story />
      <Hud />
      <DebugOverlay />
      <Preloader />
      <ScrollTrack />
    </SmoothScroll>
  );
}
