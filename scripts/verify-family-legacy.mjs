// Fail-closed preflight for Family Legacy public assets, before publishing.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
const ids = ["the-woman-before-mom","the-man-before-dad","her-lifetime-of-memories","a-life-worth-remembering","the-stories-that-connect-us","your-first-thousand-days"];
const names = ["cover.webp","page-2.webp","page-3.webp","page-4.webp","sample.pdf"];
const root = process.argv.includes("--export") ? "out" : "public";
const dir = join(root,"family-legacy");
const errors = [];
const expected = new Set(ids);
if (!existsSync(dir)) errors.push("Missing "+dir);
else for (const e of readdirSync(dir,{withFileTypes:true})) if(!expected.has(e.name)&&!/^bundle-preview\.(html|js)$/.test(e.name)&&!(root==="out"&&/^(index\.html|index\.txt|__next.*)$/.test(e.name)))errors.push("Unexpected entry "+e.name);
let count=0;
for(const id of ids){
 const folder=join(dir,id);
 if(!existsSync(folder)){errors.push("Missing "+folder);continue;}
 for(const name of readdirSync(folder)) if(!names.includes(name))errors.push("Unexpected public file "+join(folder,name));
 for(const name of names){
  const p=join(folder,name);
  if(!existsSync(p)){errors.push("Missing "+p);continue;}
  const b=readFileSync(p);
  const ok=name.endsWith(".webp") ? b.subarray(0,4).toString()==="RIFF"&&b.subarray(8,12).toString()==="WEBP" : b.subarray(0,5).toString()==="%PDF-"&&b.length<2_000_000;
  if(!ok)errors.push("Bad or oversized asset "+p);else count++;
 }
}
if(root==="out"&&!existsSync(join(dir,"index.html")))errors.push("Missing exported collection page");
if(errors.length){console.error(errors.join("\n"));process.exit(1);}
console.log("Verified "+count+"/30 expected public asset headers and paths in "+root+". PDF page counts require separate PDF audit.");
