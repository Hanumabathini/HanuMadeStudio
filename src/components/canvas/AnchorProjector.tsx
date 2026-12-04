"use client";

import { useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Vector3 } from "three";
import { range, scroll } from "@/lib/scroll-store";
import { anchorElements, anchorObjects } from "@/lib/stores";

/**
 * Pins DOM callouts to 3D objects. Each frame, for every id registered on
 * both sides, it projects the object's anchor point to the viewport and
 * writes translate3d + opacity straight onto the element. Visibility is a
 * window on the master clock (the macro beat, once the planners have fanned).
 */
export function AnchorProjector() {
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const v = useMemo(() => new Vector3(), []);

  useFrame(() => {
    const p = scroll.progress;
    const show = range(p, 0.55, 0.6) * (1 - range(p, 0.67, 0.7));
    anchorObjects.forEach((a, id) => {
      const el = anchorElements.get(id);
      if (!el) return;
      v.copy(a.offset);
      a.object.localToWorld(v);
      v.project(camera);
      const behind = v.z > 1;
      const x = (v.x * 0.5 + 0.5) * size.width;
      const y = (-v.y * 0.5 + 0.5) * size.height;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      el.style.opacity = behind ? "0" : show.toFixed(3);
      el.style.visibility = show > 0.001 && !behind ? "visible" : "hidden";
    });
  });

  return null;
}
