import { CATEGORIES, EDITIONS, type Category, type Edition } from "./catalogue";
import { STORE_LINKS } from "./store-links";

/**
 * Purchase options per edition.
 *
 * Each edition gets two or three buyable formats, derived from its physical
 * format so the offer always matches the object on screen, plus the bundle
 * for its shelf. Checkout always happens on the channel (Amazon, Etsy, a
 * direct-download store or a print partner); this site never takes payment.
 */
export type Channel = "Amazon" | "Etsy" | "Direct download" | "Print partner";

export type PurchaseOption = {
  id: string;
  label: string;
  detail: string;
  channel: Channel;
  price: number;
  digital: boolean;
};

export type ResolvedOption = PurchaseOption & {
  /** Where the button goes; null = not on sale yet. */
  href: string | null;
  /** Who handles checkout for that href. */
  via: Channel | null;
};

const pdf = (price: number, label = "Printable PDF"): PurchaseOption => ({
  id: "pdf",
  label,
  detail: "Instant download · print at home, US Letter & A4",
  channel: "Etsy",
  price,
  digital: true,
});

const amazonPaperback = (price: number, trim = "8.5 × 11 in"): PurchaseOption => ({
  id: "paperback",
  label: "Paperback",
  detail: `${trim} · printed and shipped by Amazon`,
  channel: "Amazon",
  price,
  digital: false,
});

export function optionsFor(ed: Edition): PurchaseOption[] {
  const p = ed.priceFrom;
  switch (ed.format) {
    case "paperback":
    case "workbook":
      return [amazonPaperback(p), pdf(Math.max(4, p - 3))];
    case "spiral":
      return [
        { id: "spiral", label: "Spiral-bound", detail: "Lays flat · brass coil · printed to order", channel: "Print partner", price: p + 8, digital: false },
        amazonPaperback(p),
        pdf(Math.max(4, p - 3)),
      ];
    case "hardcover":
      return [
        { id: "hardcover", label: "Cloth hardcover", detail: "Case-laminate · 6 × 9 in · Amazon", channel: "Amazon", price: p + 9, digital: false },
        amazonPaperback(p, "6 × 9 in"),
        pdf(Math.max(4, p - 4), "Printable inserts (PDF)"),
      ];
    case "notepad":
      return [
        { id: "pad", label: "Tear-off pad", detail: "50 sheets · chipboard back · printed to order", channel: "Print partner", price: p, digital: false },
        pdf(Math.max(4, p - 5)),
      ];
    case "pocket":
      return [
        { id: "pocket", label: "Pocket set of three", detail: "A6 dot-grid · banded · printed to order", channel: "Print partner", price: p, digital: false },
        pdf(5, "Printable inserts (PDF)"),
      ];
    case "folio":
      return [
        { id: "download", label: "Digital download", detail: "Instant access · free updates", channel: "Etsy", price: p, digital: true },
        { id: "direct", label: "Buy direct", detail: "Same files, delivered by email", channel: "Direct download", price: p, digital: true },
      ];
  }
}

function resolve(ed: Edition, o: PurchaseOption): ResolvedOption {
  const url = STORE_LINKS[`${ed.id}/${o.id}`];
  return url ? { ...o, href: url, via: o.channel } : { ...o, href: null, via: null };
}

function resolvedOptions(ed: Edition): ResolvedOption[] {
  return optionsFor(ed).map((o) => resolve(ed, o));
}

/** The "from" price shown on cards: cheapest format you can buy today, else cheapest planned. */
export function fromPrice(ed: Edition) {
  const options = resolvedOptions(ed);
  const buyable = options.filter((o) => o.href);
  return Math.min(...(buyable.length ? buyable : options).map((o) => o.price));
}

export function purchaseFor(ed: Edition) {
  const options = resolvedOptions(ed);
  return { options, onSale: options.some((o) => o.href), from: fromPrice(ed), bundle: bundleFor(ed.category) };
}

export type Bundle = {
  category: Category;
  title: string;
  editions: Edition[];
  price: number;
  full: number;
  href: string | null;
};

export function bundleFor(category: Category): Bundle {
  const editions = EDITIONS.filter((e) => e.category === category);
  const full = editions.reduce((s, e) => s + fromPrice(e), 0);
  return {
    category,
    title: `The ${CATEGORIES[category]} shelf`,
    editions,
    full,
    price: Math.floor(full * 0.75),
    href: STORE_LINKS[`bundle/${category}`] ?? null,
  };
}

/** Short, honest "what you get" lines per shelf. Owner should confirm before launch. */
export const SHELF_NOTES: Record<Category, string[]> = {
  coloring: ["Bold, easy line art made for markers and pencils", "One illustration per spread, so nothing bleeds through", "Calm, cozy scenes — no tiny fiddly detail"],
  planners: ["Built around one real routine, not a generic calendar", "Undated pages unless the title says otherwise", "Room to write: generous boxes and quiet grids"],
  journals: ["Short daily prompts you can finish in minutes", "Progress pages to look back on", "Sized to live on a nightstand or in a bag"],
  workbooks: ["Activities that build one skill at a time", "Large, clear pages for small hands or tired eyes", "Answer keys where puzzles need them"],
  spreadsheets: ["Works in Google Sheets and Excel", "Formulas locked, inputs highlighted", "Instructions tab built into every file"],
  templates: ["Editable files — use them as many times as you like", "Plain-language setup guide included", "Personal and small-business use"],
};

export const money = (n: number) => `$${n}`;
