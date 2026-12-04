/**
 * Where every edition sits on the reading-room wall.
 *
 * Pure data, computed once. The greybox, the Phase 2 meshes, the camera shots
 * and the Phase 3 HUD callouts all read positions from here, so moving a book
 * moves everything that points at it.
 *
 * Wall: 3 shelves × 2 bays, one category per bay, 5 editions per bay.
 * In each bay the first edition stands face-out on a ledge; the other four
 * stand spine-out, then a run of empty shelf for breathing room.
 */
import { EDITIONS, TRIM, type Category, type Edition } from "./catalogue";

export const WALL = {
  width: 5.8,
  height: 5.0,
  depth: 0.9,
  centerY: 0.3,
  backZ: -0.55,
  frontZ: 0.35,
  floorY: -2.6,
};

export const BAY_WIDTH = 2.6;
export const ROW_BASE_Y = [1.05, -0.45, -1.95];
export const BAY_X0 = [-2.75, 0.15];

/** Category → [row, bay]. */
export const BAY_OF: Record<Category, [number, number]> = {
  coloring: [0, 0],
  planners: [0, 1],
  journals: [1, 0],
  workbooks: [1, 1],
  spreadsheets: [2, 0],
  templates: [2, 1],
};

export type Placement = {
  edition: Edition;
  position: [number, number, number];
  rotation: [number, number, number];
  size: [number, number, number];
  faceOut: boolean;
  row: number;
  bay: number;
  slot: number;
};

export const PLACEMENTS: Placement[] = (() => {
  const out: Placement[] = [];
  const bySlot = new Map<Category, number>();
  for (const edition of EDITIONS) {
    const [row, bay] = BAY_OF[edition.category];
    const slot = bySlot.get(edition.category) ?? 0;
    bySlot.set(edition.category, slot + 1);
    const size = TRIM[edition.format];
    const [spine, h] = size;
    const base = ROW_BASE_Y[row];
    const x0 = BAY_X0[bay];

    if (slot === 0) {
      // Face-out on a ledge, leaning back a touch.
      out.push({
        edition, size, faceOut: true, row, bay, slot,
        position: [x0 + 0.62, base + h / 2 + 0.02, 0.0],
        rotation: [-0.09, -Math.PI / 2, 0],
      });
    } else {
      // Spines left-to-right from 1.25 into the bay.
      const prev = out.filter((p) => p.row === row && p.bay === bay && !p.faceOut);
      const x = prev.reduce((acc, p) => acc + p.size[0] + 0.016, x0 + 1.28) + spine / 2;
      out.push({
        edition, size, faceOut: false, row, bay, slot,
        position: [x, base + h / 2, -0.1],
        rotation: [0, 0, 0],
      });
    }
  }
  return out;
})();

/** The bay the macro beat dissects (planners: spiral bindings read best close up). */
export const MACRO_CATEGORY: Category = "planners";

/** Reading stand for the interactive climax, on a table right of the wall. */
export const STAND = {
  table: { position: [3.7, WALL.floorY + 0.74, 2.2] as [number, number, number], size: [2.2, 0.06, 1.2] as [number, number, number] },
  book: { position: [3.7, WALL.floorY + 1.3, 2.25] as [number, number, number], rotation: [-0.32, -Math.PI / 2, 0] as [number, number, number] },
  featuredId: "winter-hygge-nooks",
  /** Brass desk lamp: base on the table, shade hanging over the stand. */
  lamp: {
    base: [4.75, WALL.floorY + 0.77, 1.95] as [number, number, number],
    shade: [4.3, WALL.floorY + 2.2, 2.45] as [number, number, number],
  },
};

/** x of the bookend that closes each bay's spine run: [row][bay]. */
export const BOOKEND_X: number[][] = ROW_BASE_Y.map((_, row) =>
  BAY_X0.map((_, bay) => {
    const run = PLACEMENTS.filter((p) => p.row === row && p.bay === bay && !p.faceOut);
    const last = run[run.length - 1];
    return last.position[0] + last.size[0] / 2 + 0.03;
  }),
);
