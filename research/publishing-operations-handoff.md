# HanuMadeStudio/research/publishing-operations-handoff.md

## Publishing operations handoff

Status as of 2026-12-04: pre-release. Owner approval required before commercial launch.
Owner approved routine documentation updates on 2026-12-04 12:25 CT. Approval is still
required for: account creation requiring personal information, identity/tax/banking
verification, spending money, changing approved book titles or designs, production DNS
changes, final product publication, public marketing campaigns. This document does not
itself authorize spending, signing legal terms, or publication.

## Business rules (owner, Dec 4, 2026)

HanuMadeStudio is an independent publishing and digital product brand. No owned printing,
manufacturing, inventory or shipping infrastructure.

- Physical books: Amazon KDP and approved third-party print-on-demand providers only.
- Digital books, planners and journals: Etsy and Payhip only.
- Official storefront: https://hanumadestudio.com
- Business email: contact@hanumadestudio.com
- Third-party platforms handle payment processing, production, fulfillment and
  digital delivery.
- ISBN: do not purchase ISBNs at initial launch. Use free Amazon KDP ISBNs wherever
  eligible. Publish eligible low-content books without ISBNs. Digital printable PDFs
  sold through Etsy and Payhip do not require ISBNs. Verify ISBN eligibility
  individually for every product and format. Purchased ISBNs only when wider
  distribution becomes commercially justified and the owner approves the expense.
- Financial restrictions: no printing equipment, no inventory purchases, no warehouse,
  no bulk printing orders, no self-managed shipping, no unnecessary subscriptions,
  no paid ISBN purchases, no spending without owner approval. Third-party print
  proofs may be ordered only with owner approval for quality verification.
- Final objective: 6 collections, 36 product series, 100 distinct commercial products,
  zero owned manufacturing or inventory, third-party production and fulfillment,
  sustainable profit margins. Focus on product quality, compliance, customer
  satisfaction and profitable sales.

## Scope

HanuMadeStudio uses third-party print-on-demand and digital delivery, never self-printing,
stock or shipping. Current deployment: https://hanumabathini.github.io/HanuMadeStudio/ .
Intended canonical domain: https://hanumadestudio.com/ (purchased 2026-12-04; see
Custom domain cutover below). Source branch: site-source; deployed static export: main.
Preserve cinematic design and the existing 30 editions.

First release: Family Legacy (six titles, 152 pages each, 7 x 10 inches, 64 prompts each).
Working titles: The Woman Before Mom; The Man Before Dad; Her Lifetime of Memories;
A Life Worth Remembering; The Stories That Connect Us; Your First Thousand Days.
912 pages and 384 prompts checked internally, not independent approval. Covers resampled
to 300 PPI; hardcover wraps provisional. No confirmed marketplace sales or publication.
Do not change approved titles or designs without owner approval.

## Collection name — owner-approved Dec 4, 2026, 23:21 CT (CLEARANCE PENDING)

- Approved collection name: **"The Family Story Shelf by HanuMade Studio"**. This is the specific replacement name, superseding "Family Legacy Collection" as the collection name. Recorded Round 7, Dec 5, 2026.
- The six journal titles are UNCHANGED (01 The Woman Before Mom; 02 The Man Before Dad; 03 Her Lifetime of Memories; 04 A Life Worth Remembering; 05 The Stories That Connect Us; 06 Your First Thousand Days). The brand tagline is RETAINED: "Make space for the good things."
- **CLEARANCE PENDING — trademark clearance NOT complete.** Preliminary web check (Round 7, Dec 5, 2026) found concurrent commercial use of the exact phrase "The Family Story Shelf" by Spence Heritage Press (myyounglearners.com, Mount Vernon, NY) as the shelf label for two children's picture books sold via Amazon; no exact-phrase USPTO record surfaced in web-mirror searches, but the USPTO wordmark search itself is still BLOCKED (tmsearch.uspto.gov returns only the JavaScript-app shell — no search run in Rounds 3, 4, 6 or 7). Preliminary findings are NOT formal clearance. Do NOT use the name as a commercial mark, in any live listing, on any cover, or at checkout until formal clearance is recorded.
- Owner/counsel must run the live-browser USPTO wordmark search for "The Family Story Shelf" (exact phrase, then variants/sound-alikes, Class 16 + coordinated classes, live + dead marks) plus state and common-law checks if counsel advises, and give a written clearance decision. Add the name to checklist item B1.
- Until clearance is recorded: use the name only in internal organizational/promotional records, each marked "clearance pending". Front covers keep their existing approved design (which carries "THE FAMILY LEGACY COLLECTION"); no collection-name change on covers. Full sync of the new name into production manuscripts, PDF interiors, listing images, archive manifests, Payhip listings, KDP metadata, and the website collection page is HELD for post-clearance sync (see Round 7 collection-name records).
- "Family Legacy" as a series descriptor still appears in older lines of this handoff (first release, bundle pricing); those lines are NOT silently renamed — the full rename follows clearance.

## Account setup order

1. Owner confirmed purchase of hanumadestudio.com via Google Workspace on 2026-12-04,
   registered through Squarespace Domains, and creation of the business contact address
   contact@hanumadestudio.com. This replaces the proposed separate Gmail inbox for new
   business registrations. Email delivery, domain verification and MFA status are
   unverified — see Custom domain cutover. Owner completes security setup privately;
   never store recovery addresses, credentials, OTPs, recovery codes, tax IDs, identity
   documents or bank details in GitHub/Notion. Check existing seller accounts before
   changing any login email.
2. Check for an existing Amazon KDP account before opening one; do not create duplicates.
   https://kdp.amazon.com/ . Owner completes identity, legal name, tax interview and
   payout setup privately.
3. Payhip https://payhip.com/ : configure digital storefront, draft products, connect an
   eligible payment provider only with owner approval. Etsy https://www.etsy.com/sell :
   verify eligibility and any setup/listing fees; owner must approve any spend before
   opening paid listings.
4. Pinterest https://business.pinterest.com/ : establish brand profile and draft pins.
   Instagram/Facebook, Search Console and Analytics later as approved.
5. Keep account status (not started / owner action / configured / verified), public store
   URL, date checked, blockers and next step in Notion. Never label a registration
   complete without evidence.

## Custom domain cutover — status Dec 4, 2026, 12:22 CT

- Domain contact verification: NOT done as of Dec 4, 11:50 CT. Squarespace verification
  email (11:33 AM Dec 4) is in hanumabathini@gmail.com, subject "[Action Required] Verify
  your Squarespace domain contact". Must click Verify before Dec 19, 2026 (15 days from
  Dec 4) or Squarespace suspends the domain; suspension stops the site and contact@
  email. Workspace trial ends Dec 18, 2026; first billing Jan 1, 2027. Domain renews
  Dec 4, 2027; WHOIS Privacy On; Domain Lock On; 2FA enabled Dec 4. Recovery-phone
  change alert Dec 4, 11:37 CT not confirmed by owner as his action.
- Squarespace DNS verified saved: A @ to 185.199.108.153, 185.199.109.153, 185.199.110.153,
  185.199.111.153; CNAME www to hanumabathini.github.io. Squarespace Defaults preset
  removed. Mail records present: MX @ priority 1 smtp.google.com; TXT @
  v=spf1 include:_spf.google.com ~all; TXT google._domainkey v=DKIM1; k=rsa; p=...
  DMARC (_dmarc) not seen — pending check.
- GitHub Pages: custom domain hanumadestudio.com saved (main, / root), last deploy
  Dec 4, 12:05 CT. DNS Check in Progress; TLS certificate step 1 of 3 "Certificate
  Requested"; Enforce HTTPS disabled (GitHub: may take up to 15 min, allow 24 hrs).
  Re-check scheduled ~12:53 CT Dec 4.
- Live at 12:22 CT: http://hanumadestudio.com/ loaded the store ("Hanumade Studio —
  Reading Room"); https://hanumadestudio.com/ loaded Squarespace "Coming Soon" in the
  browser; https://www.hanumadestudio.com/ showed a privacy error. DNS propagation
  in progress.
- Verify domain ownership in GitHub Pages, inspect current DNS and preserve all Google
  Workspace mail-related records. Follow current GitHub Pages and Squarespace DNS
  instructions for apex and www; verify both resolve to the intended existing deployment
  and HTTPS works.
- Audit Next.js basePath, asset paths, canonical URLs and redirects for apex-domain
  hosting before switching production. Test the build on both applicable paths and
  preserve existing site design. Do not claim the custom domain is live until browser
  verification passes.
- Check Google Workspace MX, SPF, DKIM and DMARC and send/receive a test message.
  Owner handles admin/security actions. Do not modify mail routing blindly.

## Title / trademark checks — Dec 4, 2026 (web search; no legal clearance asserted)

> Superseded note (Round 6, Dec 4, 2026): all six titles are RETAINED by owner decision Dec 4, 2026 — the "retitle" / "alternative title" options in the findings below are NOT live options. Legal review is of the retained titles only (a distinguishing subtitle is still possible). The Dec 4 findings are preserved below as the dated record.

- The Woman Before Mom: no exact book found. Needs owner legal review.
- The Man Before Dad: no exact book found. Needs owner legal review.
- Her Lifetime of Memories: no exact title found; very close to "A Lifetime of Memories"
  (David Hough, Keep Track Books, 2019, ISBN 9781794591738) and others. Conflict risk — legal review / distinguishing subtitle. [Attribution corrected Round 7, Dec 5, 2026: Round 6 verified the close match is David Hough, Keep Track Books, 19 Mar 2019 — the handoff's "Eric Tokajer (2026)" is corroborated nowhere.]
- A Life Worth Remembering: CONFLICT FOUND — Beth Banning, WestBow Press, 2016,
  ISBN 9781512737431 / 9781512737448. Owner legal review of the retained title / subtitle decision. [Retitle option superseded — titles retained by owner decision Dec 4, 2026.]
- The Stories That Connect Us: CONFLICT FOUND — Jack Ricchiuto, CreateSpace, 2009,
  ISBN 9781499381597. Owner legal review of the retained title / subtitle decision. [Retitle option superseded — titles retained by owner decision Dec 4, 2026.]
- Your First Thousand Days: no exact book found; crowded concept (Thurow 2016;
  Srivastava 2026). Needs owner legal review.
- USPTO Trademark Search (https://tmsearch.uspto.gov/) is interactive and was not run
  in this check — owner must run wordmark searches for all six titles and for
  HanuMadeStudio. No federal trademark clearance obtained. Add to the run: "The Family Story Shelf" (approved collection name Dec 4, 2026, 23:21 CT — CLEARANCE PENDING; see Collection name section).

## KDP / Etsy / Payhip rules — verified Dec 4, 2026

- AI disclosure (KDP Content Guidelines, https://kdp.amazon.com/en_US/help/topic/G200672390):
  disclose AI-generated text, images or translations at publication/republication,
  including cover and interior art, even after substantial edits. AI-assisted content
  (human-created, AI only edited/refined/brainstormed) needs no disclosure. AI provenance
  is RESOLVED — owner confirmed Dec 4, 2026: manuscripts, cover illustrations and
  interior artwork for all six Family Legacy books were developed using generative AI.
  Therefore KDP AI disclosure is REQUIRED for each book at publication (AI-generated
  text, cover art, and interior art).
- ISBN (https://kdp.amazon.com/en_US/help/topic/GTJ8LBXL6Z4WV5QX and
  https://kdp.amazon.com/en_US/help/topic/GGE5T76TWKA85DJM): free KDP ISBN only for
  paperback/hardcover, imprint "Independently published", KDP-only. Low-content books
  are NOT eligible for free ISBNs and do not require an ISBN (publish without ISBN, or
  own purchased ISBN). Prompt journals are listed by KDP as low-content examples; the
  Low-content box must be ticked or the book is rejected. Low-content = no Expanded
  Distribution, no Series, no Release Date, no Look Inside without own ISBN, review
  3–4 weeks. ISBN choice cannot be changed after publishing. Digital PDFs need no ISBN.
- Classification is UNVERIFIED and decisive: a 152-page, 64-prompt fill-in book matches
  KDP's prompt-journal low-content example on its face. Plan on the low-content path
  unless an editor confirms per manuscript that it is non-low-content. Interior ink
  type is also UNVERIFIED.
- KDP limits (https://kdp.amazon.com/en_US/help/topic/G202172740): 2 new titles created
  and 2 submitted per format per week, reset Sunday 00:00 UTC. Six paperbacks need a
  minimum of 3 weeks to submit, plus up to 3–4 weeks low-content review each.
- Print / royalty (https://kdp.amazon.com/en_US/help/topic/G8BKPU9AGVZSF9QF): royalty =
  (rate × list price) − printing cost; 60% at $9.99+, 50% at $9.98 or below on
  Amazon.com. Printing cost = fixed + (pages × per-page). 7×10 in is LARGE trim.
  Black ink, 152 pages, Amazon.com: paperback print $3.58/copy ($1.00 + 152×$0.017);
  hardcover print $8.23/copy ($5.65 + 152×$0.017). If interior is colour, costs are
  materially higher — confirm ink before pricing.
- Etsy (https://www.etsy.com/sell/ ; https://help.etsy.com/hc/en-us/articles/115014483627-What-are-the-Fees-and-Taxes-for-Selling-on-Etsy):
  $0.20 listing (4 months), 6.5% transaction, 3% + $0.25 payment processing (US),
  Offsite Ads 15% (12% after $10,000/365 days) on attributed orders only. One-time
  shop set-up fee varies by location, shown at setup — owner approval required.
- Payhip (https://payhip.com/pricing — FAQ fetched; plan rates secondary-verified Nov 2026,
  re-verify at setup): Free $0/mo + 5%, Plus $29/mo + 2%, Pro $99/mo + 0%, all features
  on all plans. Stripe/PayPal standard rates still apply. Payhip collects EU/UK VAT
  and US/Canadian sales tax. Do not buy Plus/Pro at launch.

## Pricing — Family Legacy, per title (black ink, 152pp, 7×10, Amazon.com)

- Fixed launch prices (owner-confirmed Dec 4, 2026): Paperback $14.99; Hardcover
  $24.99; Digital PDF $9.99; ISBN budget $0.
- Paperback print $3.58. $12.99 → $4.21 royalty; $14.99 → $5.41 (fixed launch price);
  $16.99 → $6.61. $7.00 → −$0.08 (loss, below KDP minimum list $7.17) — do not use.
  $7.99 → $0.41. Existing store $7 paperbacks are below the $9.99 60% threshold —
  reprice to $9.99+ before any KDP launch (owner decision).
- Hardcover print $8.23. $12.99 → −$0.44; $14.99 → $0.76; $16.99 → $1.96;
  $19.99 → $3.76; $24.99 → $6.76 (fixed launch price). Minimum list $13.72. Defer hardcover until
  paperback + PDF prove; wraps are provisional.
- Digital PDF: $9.99 (fixed launch price). Etsy keeps $8.59 (fees $1.40); Payhip Free keeps
  $8.90 (fees $1.09, at 5% + 2.9% + $0.30). At $12.99: Etsy keeps $11.30, Payhip
  keeps $11.66.
- KDP goal daily planner (separate product, 120pp, 8.5×11, black ink): print $3.04;
  at $12.99 royalty $4.75. Low-content — no free ISBN.

### Build Your Own Bundle — pricing (approved, not proposed)

- Build Your Own Bundle — choose any 1–6 Family Legacy journals (digital PDF). One journal $9.99; 2 for $16.99; 3 for $23.99; 4 for $29.99; 5 for $34.99; 6 for $39.99.
- Savings vs $9.99 each: 2 journals save $2.99; 3 save $5.98; 4 save $9.97; 5 save $14.96; 6 save $19.95. 6 journals = 912 pages, 384 prompts. 6 journals $39.99 is the FEATURED premium digital offer.
- REPLACES the fixed bundles (owner-approved Dec 4, 2026 round 2): Parents' Legacy 01+02, Grandparents' Legacy 03+04, Generations & New Beginnings 05+06, Heritage Collection 01–04, Complete Family Legacy Library all 6 — all superseded; do not list fixed bundles.
- Bundles count SEPARATELY from the 100 original products.
- Design: original book covers unchanged; gold bundle badge ONLY on separate promotional artwork.
- Payhip = primary bundle platform (native bundles verified, 5 GB/file). Etsy packaging note (planning only, Etsy on hold): 5 files max, 20 MB/file; a 6-journal Build Your Own Bundle does NOT fit as 6 PDFs — needs 3 ZIPs of 2, each ≤20 MB. Actual PDF sizes NOT yet measured.
- No overlap warning needed: the buyer chooses each journal once; no fixed bundle contains another. Digital downloads non-refundable once downloaded.
- Bundle net (same verified formulas as before — Payhip Free 5% + 2.9% + $0.30; Etsy 6.5% + $0.20 + 3% + $0.25): 1 journal $9.99 — Payhip keeps $8.90 (Etsy $8.59); 2 journals $16.99 — Payhip keeps $15.35 (Etsy $14.93); 3 journals $23.99 — Payhip keeps $21.79 (Etsy $21.26); 4 journals $29.99 — Payhip keeps $27.32 (Etsy $26.69); 5 journals $34.99 — Payhip keeps $31.93 (Etsy $31.22); 6 journals $39.99 — Payhip keeps $36.53 (Etsy $35.74). Bundles earn less per buyer than individual sales; they pay only if they lift conversion / order value.
- Physical gift sets DEFERRED to Phase 2 (Lulu Direct, BookVault). Do NOT introduce Shopify / WooCommerce / Wix solely for physical bundles.

## Release gates

- Owner confirms commercial activity authorization, legal/tax eligibility and account
  ownership privately before sales.
- Check title/series/brand rights and record evidence, especially identical existing
  titles A Life Worth Remembering and The Stories That Connect Us; no legal clearance
  asserted. Check https://tmsearch.uspto.gov/ .
- AI provenance RESOLVED (owner confirmed Dec 4, 2026): manuscripts, cover illustrations
  and interior artwork for all six Family Legacy books were developed using generative AI;
  disclose AI-generated content to KDP accurately — KDP AI disclosure is REQUIRED for
  each book at publication (AI-generated text, cover art, and interior art).
- Confirm interior ink type and low-content classification per manuscript.
- Independent editorial review and reader testing; audit found one near-verbatim prompt
  pair in volume 06 (Your First Thousand Days) for human review.
- Determine KDP low-content classification, ISBN options, paper/trim/bleed and official
  templates per format. Disclose AI-generated text/art accurately. Verify platform
  rules at submission.
- Review digital print preview; owner approval required for paid physical proof orders
  and final publication. Third party prints and ships. Digital edition: A4/US Letter
  PDFs, usage license, test download, truthful listing.
- Publish only after gates/owner approval; no made-up ASINs, listing URLs, reviews or
  availability. Link actual approved marketplace URLs and test checkout.
- No public promotion without approval; first focus on Pinterest. Maintain existing
  zero-spend guardrail unless owner explicitly approves exception.

## Status table — Dec 4, 2026

| Item | Status | Owner action |
|---|---|---|
| Domain contact verification (deadline Dec 19, 2026) | Pending — urgent | Click Verify in Squarespace email in hanumabathini@gmail.com |
| Workspace email send/receive + DMARC | Pending — unverified | Owner/admin test after verification |
| GitHub Pages HTTPS (cert + Enforce HTTPS) | Pending — time-based | None now; re-check ~12:53 CT Dec 4 |
| Commercial activity authorisation | Pending | Owner confirms privately |
| Title legal review (#4, #5; USPTO all 6) | Pending | Owner / counsel |
| AI provenance per book | Resolved — owner confirmed Dec 4, 2026: manuscripts, cover illustrations and interior artwork for all six Family Legacy books were developed using generative AI; KDP AI disclosure REQUIRED for each book at publication | Owner/editor discloses at KDP publication |
| Interior ink + low-content classification | Blocked — unknown | Owner/editor confirms per manuscript |
| Editorial review; vol. 06 prompt pair | Pending | Owner/editor fixes |
| Hardcover wraps | Pending — provisional | Owner/designer finalises |
| KDP account (identity/tax/bank/2SV) | Not started — owner-only | Owner |
| Etsy shop (bank/card/Persona ID/set-up fee) | Not started — owner-only | Owner |
| Payhip store (Stripe/PayPal, 2FA) | Not started — owner-only | Owner |
| Draft listings / descriptions / keywords | Ready to draft | Agent, after ink/classification answers |
| Proof copies | Blocked — spend | Owner approves spend |
| Publication (any format/title) | Blocked — gates above | Owner approval only |

## File handoff

Private master archive (134 files) and separate public asset ZIP are stored in the owner's
ChatGPT Library HanuMadeStudio folder. Owner/Muse with authorized access can retrieve
them; do not expose paid manuscripts publicly. Master SHA256:
3dfe6bd7d22cfdb32915ae76a4dbb465ae54f678fd83986d6663b78692b49b55. Public asset
ZIP SHA256: 07e0317c152a8a9f792f6324a0b6781bf259e9bfe8f49ad502a156841c5af702.

Copy only public/family-legacy from the public kit to site-source. Expect 6 covers,
18 page previews, 6 eight-page sample PDFs. Run npm run typecheck and npm run build;
verify actual export, mobile/desktop and asset URLs, then deploy via existing Pages
process. Source route exists at /family-legacy/; asset transfer/build/live verification
pending. Do not publish full print interiors or source manuscripts.

## Roadmap reconciliation

Existing Bookstore Notion plan: 10 shelves, 30 series, 100 books, 14-stage workflow and
zero-spend policy. New HanuMadeStudio proposal: six collections, 36 series, eventually
100 distinct products. Preserve old plan and database until owner confirms mapping; do
not count format variants as distinct books. Existing plan prioritizes KDP/Payhip and
defers paid Etsy; newer discussion proposes digital-first launch. Resolve sequencing
with owner before any fees or publication. Note: low-content titles cannot use KDP
Series, which affects the 36-series objective for this collection.

## Final consolidation — Dec 4, 2026 (owner-approved strategy)

Owner decisions Dec 4, 2026, 12:35 CT — supersede earlier multi-channel plans.

### Commercial strategy (approved)

1. Payhip = PRIMARY digital marketplace for individual products AND bundles, subject to final eligibility verification. No Payhip listing until verified.
2. Amazon KDP = PRIMARY print-on-demand provider. Paperback launch format; hardcover deferred.
3. Etsy ON HOLD until guided journals are confirmed eligible under its updated AI-content policies. No Etsy shop or listing until then. Etsy figures below are planning only.
4. hanumadestudio.com = official brand and product discovery website.
5. ISBN budget $0. Publish without ISBN where eligible (low-content: no free KDP ISBN). Purchased ISBNs only if commercially justified + owner approves.
6. Approved prices + Build Your Own Bundle: PB $14.99 / HC $24.99 deferred / PDF $9.99; Build Your Own Bundle 1–6 journals $9.99 / $16.99 / $23.99 / $29.99 / $34.99 / $39.99 (replaces the 5 fixed bundles, owner-approved Dec 4, 2026 round 2).
7. KDP submission calendar respects 2 titles/format/week (see below).
8. Draft licence, privacy policy, terms, refund policy + support process prepared — DRAFTS, not legal advice, owner approval required. Full drafts are in the Dec 4 consolidation pack.
9. AI provenance register created — tool(s), version, human contributions and commercial rights are UNKNOWN until the owner records them. Nothing invented.
10. Do NOT assume immigration eligibility, tax residency, or universal international tax compliance — owner-only private confirmations only.

### Build Your Own Bundle — pricing (approved, not proposed)

- Build Your Own Bundle — choose any 1–6 Family Legacy journals (digital PDF). One journal $9.99; 2 for $16.99; 3 for $23.99; 4 for $29.99; 5 for $34.99; 6 for $39.99.
- Savings vs $9.99 each: 2 journals save $2.99; 3 save $5.98; 4 save $9.97; 5 save $14.96; 6 save $19.95. 6 journals = 912 pages, 384 prompts. 6 journals $39.99 is the FEATURED premium digital offer.
- REPLACES the fixed bundles (owner-approved Dec 4, 2026 round 2): Parents' Legacy 01+02, Grandparents' Legacy 03+04, Generations & New Beginnings 05+06, Heritage Collection 01–04, Complete Family Legacy Library all 6 — all superseded; do not list fixed bundles.
- Bundles count SEPARATELY from the 100 original products.
- Design: original book covers unchanged; gold bundle badge ONLY on separate promotional artwork.
- Payhip = primary bundle platform (native bundles verified, 5 GB/file). Etsy packaging note (planning only, Etsy on hold): 5 files max, 20 MB/file; a 6-journal Build Your Own Bundle does NOT fit as 6 PDFs — needs 3 ZIPs of 2, each ≤20 MB. Actual PDF sizes NOT yet measured.
- No overlap warning needed: the buyer chooses each journal once; no fixed bundle contains another. Digital downloads non-refundable once downloaded.
- Bundle net (same verified formulas as before — Payhip Free 5% + 2.9% + $0.30; Etsy 6.5% + $0.20 + 3% + $0.25): 1 journal $9.99 — Payhip keeps $8.90 (Etsy $8.59); 2 journals $16.99 — Payhip keeps $15.35 (Etsy $14.93); 3 journals $23.99 — Payhip keeps $21.79 (Etsy $21.26); 4 journals $29.99 — Payhip keeps $27.32 (Etsy $26.69); 5 journals $34.99 — Payhip keeps $31.93 (Etsy $31.22); 6 journals $39.99 — Payhip keeps $36.53 (Etsy $35.74). Bundles earn less per buyer than individual sales; they pay only if they lift conversion / order value.
- Physical gift sets DEFERRED to Phase 2 (Lulu Direct, BookVault). Do NOT introduce Shopify / WooCommerce / Wix solely for physical bundles.

### KDP submission calendar — relative weeks

- Limit 2 new titles/format/week, reset Sunday 00:00 UTC. Low-content review 3–4 weeks. Payout ~60 days after month-end.
- Week 1: 01 + 02 paperback (no exact title conflicts). Gates: ink type, low-content classification, editorial, AI provenance recorded, KDP account, commercial eligibility confirmed privately.
- Week 2: 06 (after prompt-pair fix) + 03 (after owner/counsel legal review of the retained title). Titles retained by owner decision Dec 4, 2026 — no rename.
- Week 3 (earliest): 04 + 05 only after owner/counsel legal review of the retained titles. 04 CONFLICT (Beth Banning, 2016) — do not submit bare. 05 CONFLICT (Jack Ricchiuto, 2009) — do not submit bare. Titles retained by owner decision Dec 4, 2026; the proposed alternative titles are REJECTED — do not use.
- Hardcover deferred. No proof copy without owner approval (spend).
- Payhip PDFs in parallel once file / licence / test download confirmed; not subject to KDP 2/week limit. Do not list 04/05 PDFs before owner/counsel legal review of the retained titles.

### Fees (verified, Amazon.com, US, 152pp, 7x10, black ink)

- Paperback $14.99: print $3.58, royalty $5.41, min $7.17.
- Hardcover $24.99 deferred: print $8.23, royalty $6.76, min $13.72.
- PDF $9.99: Payhip Free keeps $8.90; Etsy keeps $8.59 (planning only).
- Colour warning: if interiors are colour, prices break — premium colour paperback royalty −$4.16 at $14.99. Confirm black ink per manuscript.
- Low-content: no free KDP ISBN, tick Low-content box or rejected, no Expanded Distribution / Series / Look Inside without own ISBN.

### Title alternatives — options only, no title changed

- (a) Her Lifetime of Memories: The Memories She Kept; Her Years, Her Voice; Her Story, Kept for Generations; The Life She Lived, Remembered; A Lifetime in Her Words. Not adopted — title retained by owner decision Dec 4, 2026; do not rename.
- (b) A Life Worth Remembering (CONFLICT): A Life Worth Honoring; The Life We Remember Together; A Life, Remembered Together; Lives Worth Remembering; Worth Remembering. REJECTED by owner Dec 4, 2026 — do not use.
- (c) The Stories That Connect Us (CONFLICT): The Stories That Hold Us Together; Connected by Story; Our Stories, Our Connection; Stories We Share, Lives We Keep; The Ties That Tell Us. REJECTED by owner Dec 4, 2026 — do not use.
- Exact-phrase web searches only — NOT trademark clearance. USPTO tmsearch still pending for all titles + HanuMadeStudio + "The Family Story Shelf" (collection name).

### AI disclosure + provenance

- KDP: disclosure REQUIRED for all 6 (text + images, not translations).
- Payhip: no AI-specific rule found (re-verify at setup); disclose in product description as practice.
- Etsy: disclosure required in listing + real unedited photo; functional instructions grey area — Etsy ON HOLD pending eligibility confirmation.
- Provenance register: tool(s), version/date, human contributions, commercial rights — all UNKNOWN until owner records them. Do not claim copyright in AI-generated material; do not list AI as author.
- AI provenance owner-confirmed Dec 4: all six manuscripts, covers and interior artwork were developed using generative AI.

### Policies (drafts — full text in consolidation pack)

- Licence: Personal Use Only — print at home / local shop for own household and the family member the book is about; no sharing, resale, redistribution, commercial use, or AI training; no PLR/MRR; non-refundable once downloaded.
- Privacy: no checkout / payment storage on hanumadestudio.com; marketplaces process orders under their own policies; support mail only.
- Terms: storefront = discovery; KDP print + Payhip digital; prices as listed at purchase; AI disclosure; titles 04/05 under known conflicts.
- Refund: digital non-refundable once downloaded; defective file = replacement; print refunds via Amazon.
- Support: contact@hanumadestudio.com, single route; draft target acknowledge 2 business days, resolve/update 5 business days (owner to confirm).

### Consolidated owner-action checklist (exact owner actions only)

- Domain/Workspace: A1 verify domain by Dec 19, 2026 (link in hanumabathini@gmail.com); A2 confirm Dec 4 recovery-phone change; A3 Workspace keep/cancel — trial ends Dec 18, 2026, first billing Jan 1, 2027; A4 approve/decline DMARC (production DNS change); A5 send/receive test; A6 note HTTPS re-check result.
- Titles/legal: B1 USPTO tmsearch all 6 + HanuMadeStudio + "The Family Story Shelf" (collection name, clearance pending); B2 03 legal review of retained title / subtitle; B3 04 legal review of retained title / subtitle; B4 05 legal review of retained title / subtitle; B5 clear 01/02/06. (Retitle/alternative options superseded — all six titles retained by owner decision Dec 4, 2026.)
- AI provenance: C1–C3 record tool(s), human contributions, commercial rights per book + bundle-level work.
- Ink/classification: D1 confirm black ink per manuscript; D2 confirm low-content classification per manuscript.
- Editorial: E1 fix vol. 06 prompt pair; E2 editorial / reader test all 6; E3 hardcover wraps (deferred).
- Accounts: F1 KDP sign-in / setup (owner-only); F2 Payhip sign-in / setup + eligibility verification; F3 Etsy ON HOLD; F4 commercial eligibility (private); F5 tax residency / international compliance (private).
- Files/pricing: G1 measure PDF sizes; G2 confirm files / licence / test download; G3 approve bundle descriptions + badge artwork; G4 approve proof spend; G5 approve Etsy set-up fee if ever charged.
- Policies: H1–H5 approve licence, privacy, terms, refund, support process.
- Launch: I1 authorise Week 1 (01+02); I2 Week 2 (06+03); I3 Week 3 (04+05); I4 authorise Payhip digital launch; I5 decide Etsy eligibility timing.

No spending, production DNS changes, or publication without approval. Research phase concluded. Next: account setup readiness and launch execution.
