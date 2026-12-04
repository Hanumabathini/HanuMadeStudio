// Serve the static export at its configured path and test its real rendered collection.
import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
const base = process.env.HMS_DOMAIN_BUILD==="1"?"":"/HanuMadeStudio";
const root=resolve("out");
const mime={".html":"text/html; charset=utf-8",".js":"text/javascript",".css":"text/css",".webp":"image/webp",".pdf":"application/pdf",".txt":"text/plain",".woff2":"font/woff2",".png":"image/png",".svg":"image/svg+xml"};
const server=createServer(async(req,res)=>{
 try{
  const path=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
  if(base&&path!==base&&!path.startsWith(base+"/")){res.writeHead(404).end();return;}
  let file=resolve(root,"."+path.slice(base.length));
  if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403).end();return;}
  if((await stat(file)).isDirectory())file=resolve(file,"index.html");
  const bytes=await readFile(file);res.writeHead(200,{"content-type":mime[extname(file)]||"application/octet-stream"});res.end(bytes);
 }catch{res.writeHead(404).end();}
});
await new Promise(ok=>server.listen(0,"127.0.0.1",ok));
const origin="http://127.0.0.1:"+server.address().port;
let browser;
try{
 browser=await chromium.launch({headless:true});
 const widths=[390,768,1440];
 for(const width of widths){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.on("response",r=>{if(r.status()>=400&&r.url().startsWith(origin))errors.push(r.status()+" "+r.url())});
  const r=await page.goto(origin+base+"/family-legacy/",{waitUntil:"networkidle"});
  if(!r||!r.ok())throw Error("Collection route failed");
  if(await page.locator("main article").count()!==11)throw Error("Expected six books and five bundles");
  if(await page.locator("#bundles article").count()!==5)throw Error("Expected five bundles");
  if(!(await page.locator("#bundles").innerText()).includes("$39.99"))throw Error("Missing featured price");
  const imgs=page.locator("main img");if(await imgs.count()!==40)throw Error("Expected 24 book images and 16 bundle covers");
  // Force lazy images to load before evaluating dimensions.
  await imgs.evaluateAll(els=>els.forEach(img=>img.loading="eager"));
  await page.waitForFunction(()=>[...document.querySelectorAll("main img")].every(i=>i.complete&&i.naturalWidth>0));
  const pdfs=await page.locator("main a[href$='.pdf']").evaluateAll(as=>as.map(a=>a.href));
  if(pdfs.length!==6)throw Error("Expected six PDF sample links");
  for(const url of pdfs){const p=await page.request.get(url);if(!p.ok()||!(await p.body()).subarray(0,5).equals(Buffer.from("%PDF-")))throw Error("Broken sample "+url);}
  if(await page.locator("main a[href*='payhip.com'],main a[href*='amazon.com'],main a[href*='etsy.com']").count())throw Error("Unexpected live checkout in pre-release");
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
  if(overflow)throw Error("Horizontal overflow at "+width);
  if(errors.length)throw Error(errors.join("\n"));
  await page.close();console.log("Passed collection at "+width+"px; 11 offers, 40 loaded images, 6 PDFs; no active checkout.");
 }
}finally{if(browser)await browser.close();await new Promise(ok=>server.close(ok));}
