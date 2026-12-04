/**
 * Procedural textures, drawn once on 2D canvases at load time.
 *
 * No image assets: every cover and spine is typeset from catalogue data, so
 * adding an edition to catalogue.ts is enough to put a finished book on the
 * shelf. Covers use the brand's serif + mono pairing (resolved from the
 * next/font CSS variables, so canvas and DOM type are the same faces).
 */
import { CanvasTexture, NoColorSpace, RepeatWrapping, SRGBColorSpace } from "three";
import { CATEGORIES, type Category, type Edition } from "./catalogue";

export const INK = "#162C30";
export const PAPER = "#F6F2EA";

export function makeCanvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")!] as const;
}

let noiseCache: HTMLCanvasElement | null = null;
function noise() {
  if (noiseCache) return noiseCache;
  const [c, ctx] = makeCanvas(256, 256);
  const img = ctx.createImageData(256, 256);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() * 255;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  noiseCache = c;
  return c;
}

function grain(ctx: CanvasRenderingContext2D, w: number, h: number, alpha: number) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.globalCompositeOperation = "overlay";
  ctx.fillStyle = ctx.createPattern(noise(), "repeat")!;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

function luminance(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const lin = (v: number) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
}

/** Ink on light covers, paper on dark ones (WCAG-style relative luminance split). */
export function inkFor(hex: string) {
  return luminance(hex) > 0.28 ? INK : PAPER;
}

export function fonts() {
  const cs = getComputedStyle(document.documentElement);
  return {
    serif: cs.getPropertyValue("--font-instrument-serif").trim() || "Georgia, serif",
    mono: cs.getPropertyValue("--font-jetbrains-mono").trim() || "monospace",
  };
}

export function colorTexture(c: HTMLCanvasElement) {
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxW: number) {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

/** One line-art motif per category: the shelf reads as a system, not 24 one-offs. */
export function motif(ctx: CanvasRenderingContext2D, cat: Category, x: number, y: number, w: number, h: number, fg: string) {
  ctx.save();
  ctx.strokeStyle = fg;
  ctx.fillStyle = fg;
  ctx.lineWidth = Math.max(2, w * 0.006);
  ctx.globalAlpha = 0.8;
  const cx = x + w / 2;
  const s = Math.min(w, h);
  switch (cat) {
    case "coloring": {
      // Arched window with mullions and a potted sprig on the sill.
      const aw = s * 0.62;
      const ah = s * 0.86;
      const l = cx - aw / 2;
      const t = y + (h - ah) / 2;
      ctx.beginPath();
      ctx.moveTo(l, t + ah);
      ctx.lineTo(l, t + aw / 2);
      ctx.arc(cx, t + aw / 2, aw / 2, Math.PI, 0);
      ctx.lineTo(l + aw, t + ah);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, t);
      ctx.lineTo(cx, t + ah);
      ctx.moveTo(l, t + ah * 0.58);
      ctx.lineTo(l + aw, t + ah * 0.58);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - aw * 0.12, t + ah);
      ctx.lineTo(cx - aw * 0.09, t + ah - aw * 0.16);
      ctx.lineTo(cx + aw * 0.09, t + ah - aw * 0.16);
      ctx.lineTo(cx + aw * 0.12, t + ah);
      ctx.stroke();
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + (i - 2) * 0.45;
        ctx.beginPath();
        ctx.ellipse(
          cx + Math.cos(a) * aw * 0.13,
          t + ah - aw * 0.22 + Math.sin(a) * aw * 0.13,
          aw * 0.05,
          aw * 0.025,
          a,
          0,
          Math.PI * 2,
        );
        ctx.stroke();
      }
      break;
    }
    case "planners": {
      // A month grid with one day circled.
      const cols = 7;
      const rows = 5;
      const gw = w * 0.78;
      const cell = gw / cols;
      const gl = cx - gw / 2;
      const gt = y + (h - cell * rows) / 2;
      for (let r = 0; r <= rows; r++) {
        ctx.beginPath();
        ctx.moveTo(gl, gt + r * cell);
        ctx.lineTo(gl + gw, gt + r * cell);
        ctx.stroke();
      }
      for (let c = 0; c <= cols; c++) {
        ctx.beginPath();
        ctx.moveTo(gl + c * cell, gt);
        ctx.lineTo(gl + c * cell, gt + rows * cell);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(gl + cell * 4.5, gt + cell * 2.5, cell * 0.34, 0, Math.PI * 2);
      ctx.lineWidth *= 1.6;
      ctx.stroke();
      break;
    }
    case "journals": {
      // Sun over a horizon of ruled lines.
      const r = s * 0.24;
      const hy = y + h * 0.58;
      ctx.beginPath();
      ctx.arc(cx, hy, r, Math.PI, 0);
      ctx.stroke();
      for (let i = 0; i < 5; i++) {
        const lw = w * (0.8 - i * 0.12);
        ctx.globalAlpha = 0.8 - i * 0.12;
        ctx.beginPath();
        ctx.moveTo(cx - lw / 2, hy + i * s * 0.07);
        ctx.lineTo(cx + lw / 2, hy + i * s * 0.07);
        ctx.stroke();
      }
      break;
    }
    case "workbooks": {
      // Square maze spiral with a dotted trace line.
      const m = s * 0.8;
      const step = m / 10;
      let l = cx - m / 2;
      let t = y + (h - m) / 2;
      let size = m;
      ctx.beginPath();
      ctx.moveTo(l + step, t);
      while (size > step * 2) {
        ctx.lineTo(l + size, t);
        ctx.lineTo(l + size, t + size);
        ctx.lineTo(l, t + size);
        ctx.lineTo(l, t + step);
        l += step;
        t += step;
        size -= step * 2;
        ctx.lineTo(l, t);
      }
      ctx.stroke();
      ctx.setLineDash([step * 0.15, step * 0.25]);
      ctx.beginPath();
      ctx.moveTo(cx - m / 2 + step * 0.5, y + (h - m) / 2 - step * 0.6);
      ctx.lineTo(cx - m / 2 + step * 0.5, y + (h - m) / 2 + m - step * 0.5);
      ctx.stroke();
      break;
    }
    case "spreadsheets": {
      // Ledger table with one highlighted column and a rising bar strip.
      const tw = w * 0.8;
      const rows = 6;
      const cols = 4;
      const rh = (h * 0.62) / rows;
      const tl = cx - tw / 2;
      const tt = y + h * 0.08;
      ctx.globalAlpha = 0.22;
      ctx.fillRect(tl + (tw / cols) * 2, tt, tw / cols, rh * rows);
      ctx.globalAlpha = 0.8;
      for (let r = 0; r <= rows; r++) {
        ctx.beginPath();
        ctx.moveTo(tl, tt + r * rh);
        ctx.lineTo(tl + tw, tt + r * rh);
        ctx.stroke();
      }
      for (let c = 1; c < cols; c++) {
        ctx.beginPath();
        ctx.moveTo(tl + (tw / cols) * c, tt);
        ctx.lineTo(tl + (tw / cols) * c, tt + rh * rows);
        ctx.stroke();
      }
      const bars = [0.3, 0.45, 0.4, 0.62, 0.78, 0.92];
      const bw = tw / (bars.length * 2);
      bars.forEach((b, i) => ctx.fillRect(tl + i * bw * 2, y + h * 0.98 - b * h * 0.22, bw, b * h * 0.22));
      break;
    }
    case "templates": {
      // Three offset cards with a cursor bracket.
      const cw = w * 0.5;
      const ch = cw * 0.62;
      for (let i = 2; i >= 0; i--) {
        const l = cx - cw / 2 + (i - 1) * cw * 0.16;
        const t = y + h / 2 - ch / 2 + (i - 1) * ch * 0.22;
        ctx.clearRect(0, 0, 0, 0);
        ctx.globalAlpha = 0.25 + (2 - i) * 0.25;
        ctx.strokeRect(l, t, cw, ch);
      }
      ctx.globalAlpha = 0.9;
      const bx = cx - cw * 0.3;
      const by = y + h / 2 - ch * 0.05;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + cw * 0.12, by + ch * 0.12);
      ctx.lineTo(bx, by + ch * 0.24);
      ctx.moveTo(bx + cw * 0.18, by + ch * 0.26);
      ctx.lineTo(bx + cw * 0.45, by + ch * 0.26);
      ctx.stroke();
      break;
    }
  }
  ctx.restore();
}

/** Front cover. `aspect` = physical height / width of the cover face. */
export function coverTexture(ed: Edition, aspect: number) {
  const W = 768;
  const H = Math.round(W * aspect);
  const [c, ctx] = makeCanvas(W, H);
  const { serif, mono } = fonts();
  const fg = inkFor(ed.cover);

  ctx.fillStyle = ed.cover;
  ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(W * 0.42, H * 0.35, W * 0.1, W * 0.5, H * 0.5, W * 0.95);
  g.addColorStop(0, "rgba(255,255,255,0.07)");
  g.addColorStop(1, "rgba(0,0,0,0.2)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  grain(ctx, W, H, 0.14);

  const m = W * 0.075;
  ctx.strokeStyle = fg;
  ctx.globalAlpha = 0.32;
  ctx.lineWidth = 2;
  ctx.strokeRect(m, m, W - 2 * m, H - 2 * m);
  ctx.globalAlpha = 1;

  const pad = m * 1.7;
  ctx.fillStyle = fg;
  ctx.textBaseline = "top";
  ctx.font = `500 ${Math.round(W * 0.024)}px ${mono}`;
  ctx.letterSpacing = `${Math.round(W * 0.008)}px`;
  ctx.fillText("HANUMADE STUDIO", pad, pad);
  ctx.textAlign = "right";
  ctx.fillText(ed.format === "folio" ? "DIGITAL" : "EDITION", W - pad, pad);
  ctx.textAlign = "left";

  motif(ctx, ed.category, pad, H * 0.15, W - pad * 2, H * 0.38, fg);

  // Title block, set from the bottom up so long titles grow upward.
  let size = W * 0.115;
  ctx.letterSpacing = "0px";
  let lines: string[];
  do {
    ctx.font = `400 ${Math.round(size)}px ${serif}`;
    lines = wrapLines(ctx, ed.title, W - pad * 2);
    size *= 0.94;
  } while (lines.length > 3);
  const lh = size * 1.02;
  ctx.font = `500 ${Math.round(W * 0.022)}px ${mono}`;
  ctx.letterSpacing = `${Math.round(W * 0.004)}px`;
  const sub = wrapLines(ctx, ed.subtitle.toUpperCase(), W - pad * 2);
  const subLh = W * 0.034;
  const footY = H - pad - W * 0.022;
  let cursor = footY - W * 0.07 - sub.length * subLh;
  sub.forEach((l, i) => ctx.fillText(l, pad, cursor + i * subLh));
  cursor -= W * 0.04 + lines.length * lh;
  ctx.font = `400 ${Math.round(size / 0.94)}px ${serif}`;
  ctx.letterSpacing = "0px";
  lines.forEach((l, i) => ctx.fillText(l, pad, cursor + i * lh));

  ctx.globalAlpha = 0.6;
  ctx.font = `500 ${Math.round(W * 0.018)}px ${mono}`;
  ctx.letterSpacing = `${Math.round(W * 0.005)}px`;
  ctx.fillText(CATEGORIES[ed.category].toUpperCase(), pad, footY);
  return colorTexture(c);
}

/** Spine, title running top-to-bottom. `ratio` = physical height / spine width. */
export function spineTexture(ed: Edition, ratio: number) {
  const W = 128;
  const ideal = W * ratio;
  const H = Math.min(2048, Math.round(ideal));
  const squash = H / ideal; // <1 when capped; text is pre-compressed to compensate
  const [c, ctx] = makeCanvas(W, H);
  const { serif, mono } = fonts();
  const fg = inkFor(ed.cover);

  ctx.fillStyle = ed.cover;
  ctx.fillRect(0, 0, W, H);
  grain(ctx, W, H, 0.14);

  ctx.save();
  ctx.translate(W / 2, 0);
  ctx.rotate(Math.PI / 2);
  ctx.scale(squash, 1);
  ctx.fillStyle = fg;
  ctx.textBaseline = "middle";
  const len = H / squash;
  let size = W * 0.5;
  ctx.font = `400 ${size}px ${serif}`;
  while (ctx.measureText(ed.title).width > len * 0.68) {
    size *= 0.95;
    ctx.font = `400 ${size}px ${serif}`;
  }
  ctx.fillText(ed.title, len * 0.07, W * 0.02);
  ctx.font = `500 ${W * 0.16}px ${mono}`;
  ctx.globalAlpha = 0.65;
  ctx.textAlign = "right";
  ctx.fillText("HS", len * 0.95, 0);
  ctx.restore();

  ctx.strokeStyle = fg;
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 2;
  [0.035, 0.965].forEach((f) => {
    ctx.beginPath();
    ctx.moveTo(W * 0.12, H * f);
    ctx.lineTo(W * 0.88, H * f);
    ctx.stroke();
  });
  return colorTexture(c);
}

/** Page edges: fine stacked-sheet striations along U. */
export function paperEdgeTexture() {
  const [c, ctx] = makeCanvas(512, 32);
  ctx.fillStyle = "#EDE5D5";
  ctx.fillRect(0, 0, 512, 32);
  for (let x = 0; x < 512; x += 1 + Math.random() * 2) {
    ctx.fillStyle = `rgba(90,70,45,${0.04 + Math.random() * 0.12})`;
    ctx.fillRect(x, 0, 1, 32);
  }
  const t = colorTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  return t;
}

/** Bookcloth weave, used as a bump map (non-colour data). */
export function weaveTexture() {
  const S = 256;
  const [c, ctx] = makeCanvas(S, S);
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < S; i += 4) {
    ctx.fillStyle = `rgba(255,255,255,${0.12 + Math.random() * 0.1})`;
    ctx.fillRect(0, i, S, 2);
    ctx.fillStyle = `rgba(0,0,0,${0.12 + Math.random() * 0.1})`;
    ctx.fillRect(i, 0, 2, S);
  }
  grain(ctx, S, S, 0.35);
  const t = new CanvasTexture(c);
  t.colorSpace = NoColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  t.repeat.set(5, 5);
  return t;
}

/** Quarter-sawn walnut: long wavy grain lines over a warm base. */
export function walnutTexture(vertical = false) {
  const W = 1024;
  const H = 256;
  const [c, ctx] = makeCanvas(W, H);
  const base = ctx.createLinearGradient(0, 0, 0, H);
  base.addColorStop(0, "#4b3122");
  base.addColorStop(0.5, "#57392713");
  base.addColorStop(1, "#43291c");
  ctx.fillStyle = "#4e3324";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 140; i++) {
    const y0 = Math.random() * H;
    const amp = 2 + Math.random() * 6;
    const freq = 0.002 + Math.random() * 0.006;
    const phase = Math.random() * 10;
    const dark = Math.random() < 0.6;
    ctx.strokeStyle = dark ? `rgba(25,14,8,${0.08 + Math.random() * 0.2})` : `rgba(140,98,66,${0.05 + Math.random() * 0.12})`;
    ctx.lineWidth = 0.6 + Math.random() * 1.8;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 8) {
      const y = y0 + Math.sin(x * freq + phase) * amp + Math.sin(x * freq * 3.1 + phase) * amp * 0.3;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  grain(ctx, W, H, 0.18);
  const t = colorTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  if (vertical) {
    t.center.set(0.5, 0.5);
    t.rotation = Math.PI / 2;
  }
  return t;
}
