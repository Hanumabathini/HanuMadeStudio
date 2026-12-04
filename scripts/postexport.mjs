// GitHub Pages post-export step.
// 1. Next 16 writes per-segment RSC payloads as nested folders
//    (shop/__next.shop/__PAGE__.txt) but the client requests the flat name
//    (shop/__next.shop.__PAGE__.txt). Static hosts don't rewrite, so copy
//    each nested payload to its flat name; otherwise client-side navigation
//    falls back to full page loads.
// 2. Add .nojekyll so Pages serves the _next/ folder.
import { cpSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
let copied = 0;

function files(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? files(p) : [p];
  });
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory() || name === "_next") continue;
    if (name.startsWith("__next.")) {
      for (const f of files(p)) {
        const flat = name + "." + relative(p, f).split(sep).join(".");
        cpSync(f, join(dir, flat));
        copied++;
      }
    } else walk(p);
  }
}

walk(OUT);
writeFileSync(join(OUT, ".nojekyll"), "");
console.log(`postexport: flattened ${copied} RSC payloads, wrote .nojekyll`);
