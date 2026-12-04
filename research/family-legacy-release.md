# Family Legacy source integration

Six upcoming books are now defined at /family-legacy/. The existing cinematic reading room and thirty-edition catalogue are unchanged. Purchase links are empty. The route checks for public assets during static export and uses labelled fallback cards if absent.

Before deploying: copy ONLY public/family-legacy from the supplied website integration package into the source checkout. Verify six cover.webp, eighteen page-*.webp, six eight-page sample.pdf files. Do not upload full paid interiors. Run npm run typecheck and npm run build, inspect the output at the configured base path, then publish using the existing GitHub Pages process. No seller listings or publication approval yet. Full-size print cover artwork remains resampled; check physical proofs before sale.
