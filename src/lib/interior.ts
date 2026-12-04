/**
 * Interior pages — what you see when a book is opened.
 *
 * The eight finished editions use their real preview pages (exported from the
 * original storefront into /public/previews/<id>/pNN.webp). Concept editions
 * get typeset sample layouts per shelf, clearly marked as samples.
 *
 * Every page is drawn onto a canvas at the book's own face proportions with a
 * paper margin, so the same canvases texture the 3D page planes and become the
 * 2D thumbnails.
 */
import { TRIM, type Category, type Edition } from "./catalogue";
import { fonts, inkFor, makeCanvas, motif, wrapLines } from "./textures";

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Real preview pages per finished edition (page numbers in the printed book). */
export const REAL_PAGES: Record<string, number[]> = {
  "cozy-autumn-corners": [3, 5, 7, 9, 11, 13],
  "winter-hygge-nooks": [3, 5, 7, 9, 11, 13],
  "adhd-payday-reset": [3, 4, 5, 6, 7, 8],
  "gig-driver-tax-mileage": [3, 4, 5, 6, 7, 8],
  "90-day-mindful-recovery": [3, 4, 5, 6, 7, 8],
  "preschool-quiet-time": [3, 5, 7, 9, 11, 13],
  "creator-ai-workflow-kit": [3, 4, 5, 6, 7, 8],
  "rental-flip-profit-os": [3, 4, 5, 6, 7, 8],
};

export const isSample = (ed: Edition) => !REAL_PAGES[ed.id];
export const pageCount = (ed: Edition) => REAL_PAGES[ed.id]?.length ?? 4;

const PAGE_W = 760;
const PAPER_BG = "#fbf8f2";
const LINE = "#2a2a2a";

function faceAspect(ed: Edition) {
  const [, H, D] = TRIM[ed.format];
  return H / D;
}

function blankPage(ed: Edition) {
  const W = PAGE_W;
  const H = Math.round(W * faceAspect(ed));
  const [c, ctx] = makeCanvas(W, H);
  ctx.fillStyle = PAPER_BG;
  ctx.fillRect(0, 0, W, H);
  // Faint gutter shadow on the binding edge, so a spread reads as paper.
  return { c, ctx, W, H };
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((res, rej) => {
    const im = new Image();
    im.decoding = "async";
    im.onload = () => res(im);
    im.onerror = rej;
    im.src = src;
  });
}

/** Draw an image "contain"-fitted with a paper margin. */
async function realPage(ed: Edition, n: number) {
  const { c, ctx, W, H } = blankPage(ed);
  const im = await loadImage(`${BASE_PATH}/previews/${ed.id}/p${String(n).padStart(2, "0")}.webp`);
  const m = W * 0.035;
  const s = Math.min((W - 2 * m) / im.width, (H - 2 * m) / im.height);
  const w = im.width * s;
  const h = im.height * s;
  ctx.drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
  return c;
}

function header(ctx: CanvasRenderingContext2D, W: number, H: number, title: string, n: number) {
  const { serif, mono } = fonts();
  const m = W * 0.08;
  ctx.fillStyle = LINE;
  ctx.textBaseline = "top";
  ctx.font = `500 ${Math.round(W * 0.018)}px ${mono}`;
  ctx.letterSpacing = `${Math.round(W * 0.004)}px`;
  ctx.fillText("HANUMADE STUDIO", m, m * 0.7);
  ctx.textAlign = "right";
  ctx.fillText(String(n).padStart(2, "0"), W - m, m * 0.7);
  ctx.textAlign = "left";
  ctx.strokeStyle = "rgba(0,0,0,.25)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(m, m * 0.7 + W * 0.032);
  ctx.lineTo(W - m, m * 0.7 + W * 0.032);
  ctx.stroke();
  ctx.letterSpacing = "0px";
  ctx.font = `400 ${Math.round(W * 0.062)}px ${serif}`;
  ctx.fillText(title, m, m * 0.7 + W * 0.06);
  // Footer: these are layouts, not the finished interior.
  ctx.font = `500 ${Math.round(W * 0.015)}px ${mono}`;
  ctx.letterSpacing = `${Math.round(W * 0.003)}px`;
  ctx.globalAlpha = 0.5;
  ctx.fillText("SAMPLE LAYOUT · CONCEPT EDITION", m, H - m * 0.75);
  ctx.globalAlpha = 1;
  ctx.letterSpacing = "0px";
  return { m, top: m * 0.7 + W * 0.15 };
}

function rules(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, bottom: number, gap: number) {
  ctx.strokeStyle = "rgba(0,0,0,.18)";
  ctx.lineWidth = 1.2;
  for (let yy = y; yy < bottom; yy += gap) {
    ctx.beginPath();
    ctx.moveTo(x, yy);
    ctx.lineTo(x + w, yy);
    ctx.stroke();
  }
}

function box(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r = 10) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.stroke();
}

const PROMPTS = [
  "What made today feel a little lighter?",
  "Three small things I'm grateful for",
  "Where did my energy go this week?",
  "A moment I want to remember",
];
const SHEET_COLS: Record<string, string[]> = {
  spreadsheets: ["Item", "Category", "Planned", "Actual", "Δ"],
  templates: ["Step", "Owner", "Tool", "Notes"],
};

function samplePage(ed: Edition, i: number) {
  const { c, ctx, W, H } = blankPage(ed);
  const cat: Category = ed.category;
  const { serif, mono } = fonts();
  const titles: Record<Category, string[]> = {
    coloring: ["The window seat", "Morning loaf", "Teapot & steam", "Sunday garden"],
    planners: ["Week at a glance", "Monthly view", "Plan & priorities", "Notes & lists"],
    journals: ["Today", "This week", "Looking back", "Free page"],
    workbooks: ["Trace & say", "Find the path", "Word search", "Draw it here"],
    spreadsheets: ["Dashboard", "Monthly tracker", "Summary", "How to use"],
    templates: ["Overview", "Checklist", "Process", "Worksheet"],
  };
  const { m, top } = header(ctx, W, H, titles[cat][i % 4], i + 3);
  const w = W - 2 * m;
  const bottom = H - m * 1.3;
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;

  switch (cat) {
    case "coloring": {
      box(ctx, m, top, w, bottom - top, 18);
      ctx.save();
      motif(ctx, i % 2 ? "journals" : "coloring", m + w * 0.1, top + (bottom - top) * 0.1, w * 0.8, (bottom - top) * 0.7, LINE);
      ctx.restore();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = LINE;
      for (let k = 0; k < 3; k++) {
        const cx = m + w * (0.2 + k * 0.3);
        const cy = bottom - (bottom - top) * 0.1;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.05, 0, Math.PI * 2);
        ctx.stroke();
      }
      break;
    }
    case "planners": {
      if (i % 2 === 0) {
        const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
        const rowH = (bottom - top) / 7;
        ctx.font = `500 ${Math.round(W * 0.02)}px ${mono}`;
        days.forEach((d, k) => {
          const y = top + k * rowH;
          ctx.strokeStyle = "rgba(0,0,0,.35)";
          box(ctx, m, y + 4, w, rowH - 8, 8);
          ctx.fillStyle = LINE;
          ctx.fillText(d.toUpperCase(), m + 14, y + 16);
          rules(ctx, m + w * 0.18, y + rowH * 0.42, w * 0.78, y + rowH - 10, rowH * 0.24);
        });
      } else {
        const cols = 7;
        const rows = 5;
        const cw = w / cols;
        const ch = (bottom - top) / rows;
        ctx.strokeStyle = "rgba(0,0,0,.35)";
        for (let r = 0; r <= rows; r++) {
          ctx.beginPath();
          ctx.moveTo(m, top + r * ch);
          ctx.lineTo(m + w, top + r * ch);
          ctx.stroke();
        }
        for (let k = 0; k <= cols; k++) {
          ctx.beginPath();
          ctx.moveTo(m + k * cw, top);
          ctx.lineTo(m + k * cw, bottom);
          ctx.stroke();
        }
        ctx.fillStyle = LINE;
        ctx.font = `500 ${Math.round(W * 0.018)}px ${mono}`;
        for (let d = 0; d < 31; d++) ctx.fillText(String(d + 1), m + (d % 7) * cw + 8, top + Math.floor(d / 7) * ch + 8);
      }
      break;
    }
    case "journals": {
      ctx.fillStyle = LINE;
      ctx.font = `500 ${Math.round(W * 0.02)}px ${mono}`;
      ctx.fillText("DATE  ____ / ____ / ________", m, top);
      ctx.font = `italic 400 ${Math.round(W * 0.05)}px ${serif}`;
      const lines = wrapLines(ctx, PROMPTS[i % 4], w);
      lines.forEach((l, k) => ctx.fillText(l, m, top + W * 0.06 + k * W * 0.06));
      rules(ctx, m, top + W * 0.08 + lines.length * W * 0.06 + W * 0.04, w, bottom, W * 0.055);
      break;
    }
    case "workbooks": {
      if (i % 2 === 0) {
        const letters = ["A a", "B b", "C c", "D d"];
        const rowH = (bottom - top) / 4;
        letters.forEach((L, k) => {
          const y = top + k * rowH;
          rules(ctx, m, y + rowH * 0.25, w, y + rowH * 0.9, rowH * 0.3);
          ctx.font = `400 ${Math.round(rowH * 0.55)}px ${serif}`;
          ctx.setLineDash([6, 6]);
          ctx.strokeStyle = "rgba(0,0,0,.55)";
          ctx.lineWidth = 2;
          for (let r = 0; r < 3; r++) ctx.strokeText(L, m + r * w * 0.33, y + rowH * 0.22);
          ctx.setLineDash([]);
        });
      } else {
        // Simple maze: a deterministic grid of walls.
        const n = 9;
        const cell = Math.min(w, bottom - top) / n;
        const ox = m + (w - cell * n) / 2;
        ctx.strokeStyle = LINE;
        ctx.lineWidth = 3;
        ctx.strokeRect(ox, top, cell * n, cell * n);
        let seed = 7 + ed.id.length;
        const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
        for (let a = 0; a < n; a++)
          for (let b = 0; b < n; b++) {
            ctx.beginPath();
            if (rnd() > 0.5) {
              ctx.moveTo(ox + a * cell, top + b * cell);
              ctx.lineTo(ox + (a + 1) * cell, top + b * cell);
            } else {
              ctx.moveTo(ox + a * cell, top + b * cell);
              ctx.lineTo(ox + a * cell, top + (b + 1) * cell);
            }
            ctx.stroke();
          }
      }
      break;
    }
    case "spreadsheets":
    case "templates": {
      const cols = SHEET_COLS[cat];
      const rowH = W * 0.05;
      const cw = w / cols.length;
      ctx.fillStyle = "rgba(0,0,0,.06)";
      ctx.fillRect(m, top, w, rowH);
      ctx.fillStyle = LINE;
      ctx.font = `600 ${Math.round(W * 0.02)}px ${mono}`;
      cols.forEach((h, k) => ctx.fillText(h, m + k * cw + 10, top + rowH * 0.32));
      ctx.strokeStyle = "rgba(0,0,0,.25)";
      ctx.lineWidth = 1.2;
      const rows = Math.floor((bottom - top - rowH) / rowH);
      for (let r = 0; r <= rows; r++) {
        ctx.beginPath();
        ctx.moveTo(m, top + rowH * (r + 1));
        ctx.lineTo(m + w, top + rowH * (r + 1));
        ctx.stroke();
      }
      for (let k = 0; k <= cols.length; k++) {
        ctx.beginPath();
        ctx.moveTo(m + k * cw, top);
        ctx.lineTo(m + k * cw, top + rowH * (rows + 1));
        ctx.stroke();
      }
      if (cat === "spreadsheets") {
        ctx.font = `400 ${Math.round(W * 0.019)}px ${mono}`;
        ctx.fillStyle = "rgba(0,0,0,.55)";
        for (let r = 0; r < Math.min(rows, 6); r++) {
          ctx.fillText(`$${(120 + r * 37 + i * 11).toFixed(2)}`, m + 2 * cw + 10, top + rowH * (r + 1) + rowH * 0.32);
          ctx.fillText(`$${(110 + r * 41 + i * 7).toFixed(2)}`, m + 3 * cw + 10, top + rowH * (r + 1) + rowH * 0.32);
        }
      }
      break;
    }
  }
  return c;
}

/** Endpaper (inside of the cover): the edition's colour with a quiet repeat. */
export function endpaper(ed: Edition) {
  const W = PAGE_W;
  const H = Math.round(W * faceAspect(ed));
  const [c, ctx] = makeCanvas(W, H);
  ctx.fillStyle = ed.cover;
  ctx.fillRect(0, 0, W, H);
  const fg = inkFor(ed.cover);
  const { serif } = fonts();
  ctx.globalAlpha = 0.12;
  ctx.fillStyle = fg;
  ctx.font = `italic 400 ${Math.round(W * 0.06)}px ${serif}`;
  for (let y = 40; y < H; y += W * 0.12)
    for (let x = ((y / (W * 0.12)) % 2) * W * 0.12; x < W; x += W * 0.24) ctx.fillText("h", x, y);
  ctx.globalAlpha = 1;
  return c;
}

/** Last page of the preview. */
export function endPage(ed: Edition) {
  const { c, ctx, W, H } = blankPage(ed);
  const { serif, mono } = fonts();
  ctx.fillStyle = LINE;
  ctx.textAlign = "center";
  ctx.font = `italic 400 ${Math.round(W * 0.07)}px ${serif}`;
  ctx.fillText("End of preview", W / 2, H * 0.44);
  ctx.font = `500 ${Math.round(W * 0.02)}px ${mono}`;
  ctx.globalAlpha = 0.6;
  ctx.fillText(ed.title.toUpperCase(), W / 2, H * 0.52);
  ctx.globalAlpha = 1;
  return c;
}

const cache = new Map<string, Promise<HTMLCanvasElement[]>>();

/** All preview pages for an edition, in reading order. */
export function interiorPages(ed: Edition): Promise<HTMLCanvasElement[]> {
  let p = cache.get(ed.id);
  if (!p) {
    const real = REAL_PAGES[ed.id];
    p = real ? Promise.all(real.map((n) => realPage(ed, n))) : Promise.resolve([0, 1, 2, 3].map((i) => samplePage(ed, i)));
    p = p.catch(() => [0, 1, 2, 3].map((i) => samplePage(ed, i)));
    cache.set(ed.id, p);
  }
  return p;
}

/**
 * Spreads: [left, right] canvases. Spread 0 = endpaper | first page; the last
 * spread closes with the "End of preview" page.
 */
export function spreadsOf(ed: Edition, pages: HTMLCanvasElement[]) {
  const seq = [endpaper(ed), ...pages];
  if (seq.length % 2) seq.push(endPage(ed));
  const out: [HTMLCanvasElement, HTMLCanvasElement][] = [];
  for (let k = 0; k < seq.length; k += 2) out.push([seq[k], seq[k + 1]]);
  return out;
}
