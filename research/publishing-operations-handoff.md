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

- The Woman Before Mom: no exact book found. Needs owner legal review.
- The Man Before Dad: no exact book found. Needs owner legal review.
- Her Lifetime of Memories: no exact title found; very close to "A Lifetime of Memories"
  (Eric Tokajer, 2026) and others. Conflict risk — legal review / distinguishing subtitle.
- A Life Worth Remembering: CONFLICT FOUND — Beth Banning, WestBow Press, 2016,
  ISBN 9781512737431 / 9781512737448. Owner legal review / retitle / subtitle decision.
- The Stories That Connect Us: CONFLICT FOUND — Jack Ricchiuto, CreateSpace, 2009,
  ISBN 9781499381597. Owner legal review / retitle / subtitle decision.
- Your First Thousand Days: no exact book found; crowded concept (Thurow 2016;
  Srivastava 2026). Needs owner legal review.
- USPTO Trademark Search (https://tmsearch.uspto.gov/) is interactive and was not run
  in this check — owner must run wordmark searches for all six titles and for
  HanuMadeStudio. No federal trademark clearance obtained.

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
