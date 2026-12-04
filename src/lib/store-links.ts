/**
 * REAL LISTING URLS — the only file the owner needs to edit to make a buy
 * button go live.
 *
 * Key: `${editionId}/${optionId}` for a single format, or `bundle/${category}`
 * for a shelf bundle. Option ids come from src/lib/purchase.ts:
 *   paperback · hardcover · spiral · pad · pocket · pdf · download · direct
 *
 * What the buttons do:
 *  • a URL here → the button links straight to that listing;
 *  • no URL → the button reads "Coming soon" and is disabled.
 *    Nothing ever links to a dead page.
 *
 * Examples (replace with your real listings):
 *   "cozy-autumn-corners/paperback": "https://www.amazon.com/dp/XXXXXXXXXX",
 *   "cozy-autumn-corners/pdf": "https://www.etsy.com/listing/000000000/...",
 *   "bundle/coloring": "https://yourstore.example/cozy-coloring-bundle",
 */
export const STORE_LINKS: Record<string, string> = {};
