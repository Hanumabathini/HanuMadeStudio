# Folio — multi-page interactive storefront prototype

30 HTML routes: 15 main pages and 15 individual product pages. The original five-beat WebGL cinematic homepage is preserved. Catalog, comparison, planner personalization, quiz, cart, coupon, checkout simulation, orders, tracking, returns, downloadable sample templates, newsletter and gifting inquiry forms are interactive. Browser localStorage persists sample data across pages on the same origin.

## Run locally (Windows / macOS / Linux)

Extract the ZIP, open a terminal in the `folio-store` folder, then run:

```sh
python -m http.server 8080
```

On Windows, `py -m http.server 8080` also works. Open http://localhost:8080/. To go directly to the shop, open http://localhost:8080/shop.html. No npm install is required. Use the local HTTP server, not `file://`, for shared browser storage. Try coupon `FOLIO10`. Use only sample information. To reset demo data, clear local storage for localhost:8080.

## Scope and limitations

The ten wellness books are original guided-book concepts with illustrative covers, descriptions, prices and stock, not completed manuscripts or published inventory. No medical claims are made. Three original printable sample worksheets are included. The cover configurator is interactive CSS 3D, not a physically accurate WebGL model. Checkout, payments, tax/shipping, inventory, returns, email, corporate inquiries, analytics and order tracking are browser-local simulations; no payment details are collected, no emails are sent and no real orders or refunds occur. Digital sample files are public, not access-controlled. Verified reviews are intentionally empty. SEO metadata exists; demo pages are noindex. Interactive page-turn previews are excluded as requested. Production needs a backend, authentication, real catalog/content, payment processor, verified tax/shipping, access-controlled downloads, privacy/security controls, verified review service, live analytics, and browser/device QA. The existing Next.js phase 1 scaffold remains separate. Chromium browser verification in the build environment was blocked by administrator policy; automated logic/static checks do not establish visual or end-to-end browser success.
