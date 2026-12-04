"use client";

import { FORMAT_LABEL } from "@/lib/catalogue";
import { fromPrice } from "@/lib/purchase";
import { MACRO_CATEGORY, PLACEMENTS } from "@/lib/shelf-layout";
import { anchorElements } from "@/lib/stores";

/**
 * Beat 03 HUD callouts: a hairline leader and a mono label riding on top of
 * each fanned planner. Labels are pure catalogue data (title, format, price,
 * concept flag) — no invented specs. Positions are written by the canvas-side
 * <AnchorProjector/>; labels alternate between two leader heights and
 * all open leftward, so neighbours never collide.
 */
const MACRO = PLACEMENTS.filter((p) => p.edition.category === MACRO_CATEGORY && !p.faceOut);

export function Callouts() {
  return (
    <div className="pointer-events-none fixed inset-0 z-10 max-md:hidden" aria-hidden>
      {MACRO.map((p, i) => {
        const e = p.edition;
        // Alternate two leader heights; every label opens to the left (towards the
        // copy column) so the fan's right edge and the progress rail stay clear.
        const lift = [40, 112, 40, 160][i] ?? 40;
        return (
          <div
            key={e.id}
            ref={(el) => {
              const id = `macro-${i}`;
              if (el) anchorElements.set(id, el);
              else anchorElements.delete(id);
            }}
            className="absolute left-0 top-0"
            style={{ visibility: "hidden", opacity: 0, willChange: "transform, opacity" }}
          >
            <span className="absolute -left-[3px] -top-[3px] h-[6px] w-[6px] rounded-full bg-bone shadow-[0_0_0_3px_rgba(12,21,23,0.45)]" />
            <span className="absolute left-0 w-px bg-bone/60" style={{ height: lift, top: -lift }} />
            <div
              className={`absolute whitespace-nowrap right-0 translate-x-[1px] border border-bone/25 bg-[rgba(12,21,23,0.72)] px-3 py-2 font-mono text-[10px] uppercase leading-[1.55] tracking-[0.16em] text-bone backdrop-blur-[2px]`}
              style={{ bottom: lift }}
            >
              <div className="text-bone/45">{String(i + 1).padStart(2, "0")} / Planners</div>
              <div>{e.title}</div>
              <div className="text-bone/60">
                {FORMAT_LABEL[e.format]} · From ${fromPrice(e)}
                {!e.live && <span className="ml-2 text-tungsten">Concept</span>}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
