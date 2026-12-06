import type { Metadata } from "next";
import Link from "next/link";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { SiteHeader, SiteFooter } from "@/components/site/SiteChrome";
import { FAMILY_LEGACY, FAMILY_LEGACY_LINKS } from "@/lib/family-legacy";
export const metadata: Metadata = { title:"Family Legacy — HanuMade Studio", description:"Six upcoming illustrated journals for preserving family stories.", alternates:{canonical:"/family-legacy/"}, openGraph:{title:"Family Legacy — HanuMade Studio", description:"Six upcoming illustrated journals for preserving family stories.", url:"/family-legacy/", images:[{url:"/family-legacy/the-woman-before-mom/cover.webp",width:700,height:1000}]} };
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "/HanuMadeStudio";
function asset(id:string,name:string){ return existsSync(join(process.cwd(),"public","family-legacy",id,name)); }
function listing(value?:string){if(!value)return null;try{const u=new URL(value);return u.protocol==="https:"&&["amazon.com","www.amazon.com","etsy.com","www.etsy.com"].includes(u.hostname)?u.href:null;}catch{return null;}}

function payhipLink(value?:string){if(!value)return null;try{const u=new URL(value);return u.protocol==="https:"&&["payhip.com","www.payhip.com"].includes(u.hostname)&&!u.username&&!u.password?u.href:null;}catch{return null;}}

// Build Your Own Bundle (owner-approved Dec 4, 2026): any 1–6 journals, tiered price.
// The interactive preview is a static page in public/family-legacy; checkout stays disabled
// until a verified Payhip URL exists.
function BundleOffers(){return <section id="bundles" aria-labelledby="bundles-heading" className="mt-24 border-t border-bone/15 pt-14 scroll-mt-28">
<p className="font-mono text-xs uppercase tracking-[.2em] text-tungsten">Family Legacy · Digital editions</p>
<h2 id="bundles-heading" className="font-serif text-[clamp(36px,6vw,80px)] leading-none mt-4">Build Your Own Bundle</h2>
<p className="mt-4 text-bone/70 max-w-2xl">Choose any of the six Family Legacy journals. No preset combinations. Preview your total before launch; checkout is disabled.</p>
<iframe src={BASE+"/family-legacy/bundle-preview.html"} title="Family Legacy bundle price preview" loading="lazy" style={{display:"block",width:"100%",height:"850px",border:"0",marginTop:"24px"}}/>
<a href={BASE+"/family-legacy/bundle-preview.html"} className="inline-block mt-4 border-b border-bone/40">Open the standalone bundle preview</a></section>}

export default function FamilyLegacyPage(){
return <><SiteHeader/><main className="px-[6vw] pt-32 pb-24 text-bone max-md:px-5">
<header className="mb-16 max-w-4xl"><p className="font-mono text-xs uppercase tracking-[.2em] text-tungsten">Collection 01 · Six upcoming editions</p><h1 className="font-serif text-[clamp(48px,8vw,116px)] leading-[.95] mt-5">Family <em className="text-tungsten">Legacy.</em></h1><p className="mt-6 max-w-2xl text-lg text-bone/80">A place for the stories only your family can tell. Six illustrated keepsake journals with generous handwriting space and thoughtful, optional prompts.</p><p className="mt-4 text-sm text-bone/60">In production review. Publication and final cover approval pending. Prices shown are proposed launch prices.</p><Link href="/shop" className="inline-block mt-6 border-b border-bone/40">Explore the other shelves</Link><a href="#bundles" className="inline-block mt-6 ml-5 border-b border-tungsten text-tungsten">Build Your Own Bundle</a></header>
<div className="grid gap-16">{FAMILY_LEGACY.map(ed=>{const a=BASE+"/family-legacy/"+ed.id;const links=FAMILY_LEGACY_LINKS[ed.id]||{};return <article key={ed.id} id={ed.id} className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] border-t border-bone/15 pt-12 scroll-mt-28">
<div className="[perspective:1100px]">{asset(ed.id,"cover.webp")?<img src={a+"/cover.webp"} alt={ed.title+" cover artwork"} width={700} height={1000} loading="lazy" className="w-full max-w-[360px] mx-auto shadow-2xl transition-transform duration-700 motion-safe:hover:[transform:rotateY(-10deg)]"/>:<div className="mx-auto flex min-h-[300px] max-w-[300px] flex-col justify-center border border-tungsten/60 p-8 text-center shadow-2xl" style={{background:ed.color,aspectRatio:"7 / 10"}}><p className="font-mono text-xs tracking-widest text-bone">HANUMADE STUDIO</p><h2 className="font-serif mt-8 text-4xl">{ed.title}</h2><p className="mt-8 text-xs uppercase tracking-widest">Cover artwork pending asset transfer</p></div>}</div>
<div><p className="font-mono text-xs uppercase text-tungsten">Volume {String(ed.volume).padStart(2,"0")} · {ed.audience}</p><h2 className="font-serif text-4xl md:text-6xl mt-3">{ed.title}</h2><p className="mt-4 text-bone/75">{ed.description}</p><p className="mt-5 font-mono text-xs text-bone/60">152 pages · 64 guided prompts · 7 × 10 in</p>
<div className="grid grid-cols-3 gap-2 mt-6">{[2,3,4].filter(n=>asset(ed.id,"page-"+n+".webp")).map(n=><img key={n} src={a+"/page-"+n+".webp"} alt={"Sample interior page "+n+" of "+ed.title} width={605} height={864} loading="lazy" className="w-full border border-bone/15"/>)}</div>
{asset(ed.id,"sample.pdf")?<a className="inline-block mt-5 border border-bone/40 px-4 py-3" href={a+"/sample.pdf"} target="_blank" rel="noopener noreferrer">Read 8-page sample (PDF) ↗</a>:<p className="mt-5 text-sm text-bone/60">Sample preview coming soon.</p>}
<div className="mt-6 grid gap-2">{([["paperback","Paperback · Amazon"],["hardcover","Hardcover · Amazon"],["digital","Printable PDF · Payhip"]] as const).map(([key,label])=>{const href=key==="digital"?payhipLink(links[key]):listing(links[key]);return <div key={key} className="flex justify-between items-center gap-3 border-t border-bone/15 py-3"><span>{label} <span className="text-bone/60 text-sm">· {key==="paperback"?"$14.99":key==="hardcover"?"$24.99":"$9.99"}</span></span>{href?<a href={href} target="_blank" rel="noopener noreferrer" className="text-tungsten underline">Buy ↗</a>:<span className="text-sm text-bone/60">Coming soon</span>}</div>})}</div></div></article>})}</div><BundleOffers/></main><SiteFooter/></>;}
