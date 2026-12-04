/**
 * Hanumade Studio — the 30 editions on the shelf wall (5 per category).
 *
 * The product mix (dated + academic planners, reading journal, pocket
 * notebooks, sticker book, tear-off pad, tablet and Notion planners) was
 * chosen after studying four established planner shops for product TYPES and
 * formats only; no names or designs are taken from them.
 *
 * `live: true` = an edition already on hanumabathini.github.io/HanuMadeStudio
 * (title, subtitle and "from" price copied from the live shop).
 * `live: false` = a CONCEPT title proposed for this build, with a placeholder
 * price in the same band as its category. The owner should approve or replace
 * every concept entry before launch.
 *
 * Format drives the procedural geometry: trim size, spine width, binding.
 */
export type Format = "paperback" | "spiral" | "hardcover" | "workbook" | "folio" | "notepad" | "pocket";

export type Category =
  | "coloring"
  | "planners"
  | "journals"
  | "workbooks"
  | "spreadsheets"
  | "templates";

export const CATEGORIES: Record<Category, string> = {
  coloring: "Cozy & Kids Coloring Books",
  planners: "Niche Planners",
  journals: "Guided & Fitness Journals",
  workbooks: "Puzzle & Preschool Workbooks",
  spreadsheets: "Spreadsheets & Calculators",
  templates: "Templates & AI Bots",
};

export type Edition = {
  id: string;
  title: string;
  subtitle: string;
  category: Category;
  format: Format;
  priceFrom: number;
  /** Cover cloth / board colour (used from Phase 2). */
  cover: string;
  live: boolean;
};

export const EDITIONS: Edition[] = [
  // ── Cozy & Kids Coloring Books
  { id: "cozy-autumn-corners", title: "Cozy Autumn Corners", subtitle: "Bold & Easy Hygge Coloring Book", category: "coloring", format: "paperback", priceFrom: 7, cover: "#B8643A", live: true },
  { id: "winter-hygge-nooks", title: "Winter Hygge Nooks", subtitle: "Bold & Easy Seasonal Coloring Edition", category: "coloring", format: "paperback", priceFrom: 7, cover: "#2E4A52", live: true },
  { id: "spring-window-gardens", title: "Spring Window Gardens", subtitle: "Bold & Easy Botanical Coloring", category: "coloring", format: "paperback", priceFrom: 7, cover: "#7D9471", live: false },
  { id: "little-bakery-mornings", title: "Little Bakery Mornings", subtitle: "Big-Shape Coloring for Ages 4–8", category: "coloring", format: "paperback", priceFrom: 7, cover: "#D9A86C", live: false },
  { id: "cozy-season-stickers", title: "Cozy Season Sticker Book", subtitle: "400 Matte Stickers for Planners & Journals", category: "coloring", format: "workbook", priceFrom: 9, cover: "#C98B6B", live: false },

  // ── Niche Planners
  { id: "adhd-payday-reset", title: "ADHD Payday Reset", subtitle: "Visual 1-Page Budget & Dopamine Planner", category: "planners", format: "spiral", priceFrom: 9, cover: "#C9A227", live: true },
  { id: "gig-driver-tax-mileage", title: "Gig Driver Tax & Mileage", subtitle: "Logbook for Delivery & Rideshare Drivers", category: "planners", format: "spiral", priceFrom: 9, cover: "#3C3F44", live: true },
  { id: "teachers-term-planner", title: "The Teacher's Term", subtitle: "Aug–Jul Academic Lesson & Grading Planner", category: "planners", format: "spiral", priceFrom: 22, cover: "#8C3B2E", live: false },
  { id: "weekly-edit-2027", title: "The Weekly Edit 2027", subtitle: "Dated Weekly Planner · Jan–Dec", category: "planners", format: "spiral", priceFrom: 24, cover: "#2F4A45", live: false },
  { id: "meal-and-market-pad", title: "Meal & Market", subtitle: "Tear-Off Weekly Menu & Grocery Pad", category: "planners", format: "notepad", priceFrom: 10, cover: "#9AAE8C", live: false },

  // ── Guided & Fitness Journals
  { id: "90-day-mindful-recovery", title: "90-Day Mindful Recovery", subtitle: "Postpartum & Gentle Fitness Journal", category: "journals", format: "hardcover", priceFrom: 8, cover: "#C7A99A", live: true },
  { id: "five-line-gratitude", title: "Five Lines a Day", subtitle: "A Three-Year Gratitude Journal", category: "journals", format: "hardcover", priceFrom: 16, cover: "#1F3B3F", live: false },
  { id: "walking-miles-log", title: "Walking Miles", subtitle: "A Year of Steps, Routes & Weather", category: "journals", format: "hardcover", priceFrom: 14, cover: "#6E7F80", live: false },
  { id: "reading-year-journal", title: "A Reading Year", subtitle: "Book Log, Ratings & Reading Challenges", category: "journals", format: "hardcover", priceFrom: 16, cover: "#7A3E3A", live: false },
  { id: "field-notes-pocket", title: "Pocket Field Notes", subtitle: "A6 Dot-Grid Notebooks · Set of Three", category: "journals", format: "pocket", priceFrom: 12, cover: "#D7C4A3", live: false },

  // ── Puzzle & Preschool Workbooks
  { id: "preschool-quiet-time", title: "Preschool Quiet-Time", subtitle: "Scissor Skills, Tracing & Travel Mazes", category: "workbooks", format: "workbook", priceFrom: 7, cover: "#E0B04F", live: true },
  { id: "first-letters-tracing", title: "First Letters", subtitle: "A–Z Tracing for Ages 3–5", category: "workbooks", format: "workbook", priceFrom: 7, cover: "#7FA3A1", live: false },
  { id: "large-print-word-search", title: "Large-Print Word Search", subtitle: "Volume One · 100 Calm Puzzles", category: "workbooks", format: "workbook", priceFrom: 8, cover: "#A34E3B", live: false },
  { id: "road-trip-puzzle-pack", title: "Road Trip Puzzle Pack", subtitle: "Mazes, Spot-It & Car Bingo", category: "workbooks", format: "workbook", priceFrom: 7, cover: "#4F7A8C", live: false },
  { id: "homeschool-week-by-week", title: "Homeschool Week by Week", subtitle: "Undated Lesson Planner for Parents", category: "workbooks", format: "spiral", priceFrom: 16, cover: "#B5894E", live: false },

  // ── Spreadsheets & Calculators
  { id: "rental-flip-profit-os", title: "Rental & Flip Profit OS", subtitle: "Real Estate Decision Spreadsheets", category: "spreadsheets", format: "folio", priceFrom: 19, cover: "#22393C", live: true },
  { id: "household-budget-dashboard", title: "Household Budget Dashboard", subtitle: "Monthly Cashflow in One Sheet", category: "spreadsheets", format: "folio", priceFrom: 15, cover: "#556B5A", live: false },
  { id: "wedding-budget-planner", title: "The Wedding Ledger", subtitle: "Budget, Guests & Vendor Tracker", category: "spreadsheets", format: "folio", priceFrom: 15, cover: "#BFA58A", live: false },
  { id: "freelancer-rate-calculator", title: "Freelancer Rate Calculator", subtitle: "Price Projects with Confidence", category: "spreadsheets", format: "folio", priceFrom: 12, cover: "#8A6F3E", live: false },
  { id: "debt-snowball-tracker", title: "Debt Snowball Tracker", subtitle: "Payoff Plan with Automatic Timeline", category: "spreadsheets", format: "folio", priceFrom: 9, cover: "#3E5560", live: false },

  // ── Templates & AI Bots
  { id: "creator-ai-workflow-kit", title: "Creator & AI Workflow Kit", subtitle: "Pitch Templates & Reusable AI Prompts", category: "templates", format: "folio", priceFrom: 19, cover: "#14262A", live: true },
  { id: "shop-listing-copy-kit", title: "Shop Listing Copy Kit", subtitle: "Titles, Tags & Descriptions That Read Well", category: "templates", format: "folio", priceFrom: 15, cover: "#9C5A3C", live: false },
  { id: "small-business-sops", title: "Small Business SOPs", subtitle: "30 Editable Process Templates", category: "templates", format: "folio", priceFrom: 19, cover: "#3F4A3C", live: false },
  { id: "tablet-planner-2027", title: "Tablet Planner 2027", subtitle: "Hyperlinked PDF for GoodNotes & Notability", category: "templates", format: "folio", priceFrom: 14, cover: "#5B6E73", live: false },
  { id: "notion-home-hub", title: "Notion Home Hub", subtitle: "Chores, Meals & Family Calendar Template", category: "templates", format: "folio", priceFrom: 12, cover: "#A88C6A", live: false },
];

/** Physical size per format in scene units (1 unit ≈ 25cm), [spine, height, depth]. */
export const TRIM: Record<Format, [number, number, number]> = {
  paperback: [0.09, 1.0, 0.78],
  spiral: [0.14, 1.02, 0.8],
  hardcover: [0.16, 0.86, 0.62],
  workbook: [0.07, 1.1, 0.85],
  folio: [0.17, 0.92, 0.7],
  notepad: [0.1, 0.9, 0.62],
  /** Three A6 notebooks banded together. */
  pocket: [0.13, 0.62, 0.44],
};

export const FORMAT_LABEL: Record<Format, string> = {
  paperback: "Paperback",
  spiral: "Spiral-bound",
  hardcover: "Cloth hardcover",
  workbook: "Workbook",
  folio: "Digital download",
  notepad: "Tear-off pad",
  pocket: "Pocket set of 3",
};

export const CATEGORY_SHORT: Record<Category, string> = {
  coloring: "Coloring",
  planners: "Planners",
  journals: "Journals",
  workbooks: "Workbooks",
  spreadsheets: "Sheets",
  templates: "Templates",
};
