# Publishing operations handoff

Status as of 2026-12-04: pre-release. Owner approval required before commercial launch. Muse is requested to coordinate account setup and keep a dated evidence log; this document does not itself authorize spending, signing legal terms, or publication.

## Scope
HanuMadeStudio uses third-party print-on-demand and digital delivery, never self-printing, stock or shipping. Current deployment: https://hanumabathini.github.io/HanuMadeStudio/ . Intended canonical domain: https://hanumadestudio.com/ (purchased 2026-12-04; owner confirmed; DNS, HTTPS and deployment not verified). Source branch: site-source; deployed static export: main. Preserve cinematic design and the existing 30 editions.
First release: Family Legacy (six titles, 152 pages each, 7 x 10 inches, 64 prompts each). Working titles: The Woman Before Mom; The Man Before Dad; Her Lifetime of Memories; A Life Worth Remembering; The Stories That Connect Us; Your First Thousand Days. 912 pages and 384 prompts checked internally, not independent approval. Covers resampled to 300 PPI; hardcover wraps provisional. No confirmed marketplace sales or publication.

## Account setup order
1. Owner confirmed purchase of hanumadestudio.com via Google Workspace on 2026-12-04, registered through Squarespace Domains, and creation of the business contact address contact@hanumadestudio.com. This replaces the proposed separate Gmail inbox for new business registrations. Email delivery, domain verification and MFA status are unverified. Owner completes security setup privately; never store recovery addresses, credentials, OTPs, recovery codes, tax IDs, identity documents or bank details in GitHub/Notion. Check existing seller accounts before changing any login email.
2. Check for an existing Amazon KDP account before opening one; do not create duplicates. https://kdp.amazon.com/ . Owner completes identity, legal name, tax interview and payout setup privately.
3. Payhip https://payhip.com/ : configure digital storefront, draft products, connect an eligible payment provider only with owner approval. Etsy https://www.etsy.com/sell : verify eligibility and any setup/listing fees; owner must approve any spend before opening paid listings.
4. Pinterest https://business.pinterest.com/ : establish brand profile and draft pins. Instagram/Facebook, Search Console and Analytics later as approved.
5. Keep account status (not started / owner action / configured / verified), public store URL, date checked, blockers and next step in Notion. Never label a registration complete without evidence.

## Custom domain cutover
- Verify domain ownership in GitHub Pages, inspect current DNS and preserve all Google Workspace mail-related records. Follow current GitHub Pages and Squarespace DNS instructions for apex and www; verify both resolve to the intended existing deployment and HTTPS works.
- Audit Next.js basePath, asset paths, canonical URLs and redirects for apex-domain hosting before switching production. Test the build on both applicable paths and preserve existing site design. Do not claim the custom domain is live until browser verification passes.
- Check Google Workspace MX, SPF, DKIM and DMARC and send/receive a test message. Owner handles admin/security actions. Do not modify mail routing blindly.

## Release gates
- Owner confirms commercial activity authorization, legal/tax eligibility and account ownership privately before sales. 
- Check title/series/brand rights and record evidence, especially identical existing titles A Life Worth Remembering and The Stories That Connect Us; no legal clearance asserted. Check https://tmsearch.uspto.gov/ .
- Independent editorial review and reader testing; audit found one near-verbatim prompt pair in volume 06 for human review.
- Determine KDP low-content classification, ISBN options, paper/trim/bleed and official templates per format. Disclose AI-generated text/art accurately. Verify platform rules at submission.
- Review digital print preview; owner approval required for paid physical proof orders and final publication. Third party prints and ships. Digital edition: A4/US Letter PDFs, usage license, test download, truthful listing. 
- Publish only after gates/owner approval; no made-up ASINs, listing URLs, reviews or availability. Link actual approved marketplace URLs and test checkout.
- No public promotion without approval; first focus on Pinterest. Maintain existing zero-spend guardrail unless owner explicitly approves exception.

## File handoff
Private master archive (134 files) and separate public asset ZIP are stored in the owner's ChatGPT Library HanuMadeStudio folder. Owner/Muse with authorized access can retrieve them; do not expose paid manuscripts publicly. Master SHA256: 3dfe6bd7d22cfdb32915ae76a4dbb465ae54f678fd83986d6663b78692b49b55. Public asset ZIP SHA256: 07e0317c152a8a9f792f6324a0b6781bf259e9bfe8f49ad502a156841c5af702.
Copy only public/family-legacy from the public kit to site-source. Expect 6 covers, 18 page previews, 6 eight-page sample PDFs. Run npm run typecheck and npm run build; verify actual export, mobile/desktop and asset URLs, then deploy via existing Pages process. Source route exists at /family-legacy/; asset transfer/build/live verification pending. Do not publish full print interiors or source manuscripts.

## Roadmap reconciliation
Existing Bookstore Notion plan: 10 shelves, 30 series, 100 books, 14-stage workflow and zero-spend policy. New HanuMadeStudio proposal: six collections, 36 series, eventually 100 distinct products. Preserve old plan and database until owner confirms mapping; do not count format variants as distinct books. Existing plan prioritizes KDP/Payhip and defers paid Etsy; newer discussion proposes digital-first launch. Resolve sequencing with owner before any fees or publication. 
