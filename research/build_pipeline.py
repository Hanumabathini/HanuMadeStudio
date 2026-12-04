"""
Builds the Hanumade Studio product pipeline from one source of truth.

Outputs (next to this file):
  product-pipeline.csv  — opens in Excel / Google Sheets, one row per product
  product-pipeline.md   — the same list, grouped by type, with the market notes

Every title below is an ORIGINAL concept written for Hanumade Studio, shaped by
public market research (Dec 2026). None is copied from an existing listing;
still run each title through an Amazon/Etsy search and a trademark search
before publishing.

Run:  python research/build_pipeline.py
"""
import csv
from pathlib import Path

HERE = Path(__file__).parent

# (type key, display name, channel default, market note)
TYPES = [
    ("adult-coloring", "Adult coloring books", "Amazon KDP paperback",
     "8.5x11, 50–80 single-sided black-ink pages, $10.99–14.99. Broad animals/mandalas and rushed AI books are "
     "saturated; large-print bold-line books for seniors and tightly themed books are underserved. Publish by early "
     "October for Q4 gifting and by February for Mother's Day."),
    ("kids-coloring", "Kids coloring & activity books", "Amazon KDP paperback",
     "8.5x11, 40–60 pages, black ink. Price at $9.99+ to get the 60% royalty tier. Princess/generic learning books "
     "are saturated; road-trip activity (peaks May–Aug) and toddler fact-based themes are open. Halloween titles out "
     "in September."),
    ("journals", "Guided journals", "Amazon KDP paperback",
     "6x9, 100–160 pages, cream paper, $8.99–14.99. Generic gratitude/manifestation journals are saturated; life-event "
     "journals (pet loss, menopause, divorce, adoption, retirement, faith 50+) are underserved. Peaks: New Year, "
     "Jan–Mar, Mother's/Father's Day, Christmas, Easter."),
    ("planners-logbooks", "Planners & logbooks", "Amazon KDP paperback",
     "8.5x11 or 6x9, 120–200 pages. Generic dated planners/notebooks are saturated; undated, single-job logbooks win "
     "and never need a yearly re-release. Low-content: tick the low-content box; no free ISBN, so use A+ Content for "
     "previews."),
    ("habits", "Habit trackers & habit workbooks", "KDP paperback + Etsy printable",
     "KDP: 8.5x11, 160–200 pages; Etsy printables $3–6. Generic trackers are saturated; ADHD-friendly 'restart' "
     "layouts, 30-day challenge books and health trackers (medication, symptoms) are growing. Peak in January."),
    ("story-books", "Children's story & picture books", "Amazon KDP premium-color paperback",
     "8.5x8.5 or 8x10, 24–40 pages (multiples of 4), premium colour only, ~$4.20 print cost, so list at $12.99+. "
     "'Emotions' is held by big publishers; bilingual toddler books and specific life-situation bedtime stories are "
     "open. Illustrations are the biggest cost — budget for a human illustrator or disclose AI art to KDP."),
    ("puzzles", "Puzzle books", "Amazon KDP paperback",
     "8.5x11 large print, 100–120 pages, $9.99. Adult sudoku and generic word search are saturated; large-print themed "
     "books for seniors (caregivers buy in multiples) and nostalgia/faith themes are open. Series (Vol. 1, 2, 3) "
     "compound sales."),
    ("preschool", "Preschool & kindergarten workbooks", "Amazon KDP paperback",
     "8.5x11, 60–120 pages, ~$6.99–9.99, buyers compare ~30 listings. Generic letter tracing is saturated; themed "
     "scissor skills, narrow age bands, game-based phonics and money workbooks are open. Publish by July for back to "
     "school."),
    ("printables", "Printables & digital planners", "Etsy digital download + own site",
     "Inserts $3–8, full PDF planners $5–12, GoodNotes planners $7–12 (multi-year bundles $25–35), kids printables "
     "$3–5. Generic 600-page 'all-in-one' planners are saturated; specific jobs and lives (shift work, caregivers, "
     "irregular income, co-parenting, exam revision, low-stimulation ADHD) are open. Etsy requires preview images of "
     "what's delivered; launch New-Year products by November."),
    ("templates", "Templates (Sheets, Notion, Canva)", "Etsy + own site",
     "Sheets/Excel ~$9–15 (monthly budgets race to $1–2), Notion ~$13 on Etsy and up to $49–99 on your own site, Canva "
     "~$12 social / ~$25 wedding. Narrow, job-specific systems beat generic 'life OS' dashboards. Canva Pro elements "
     "may only be sold as Canva template links. AI prompt packs are banned on Etsy — sell those only on your own site."),
]

# type, title, format/spec, price (USD), audience, why it can win, best launch window
P = [
    # ── Adult coloring
    ("adult-coloring", "Big & Bold Cottage Kitchens", "8.5x11 · 50 single-sided pages · thick-line", 11.99, "Adults 55+, low vision", "Large-print bold-line is flagged as underserved; cozy interiors trend", "Oct (Q4 gifts)"),
    ("adult-coloring", "Backyard Birds, Up Close", "8.5x11 · 40 species with a short fact under each", 12.99, "Birdwatchers, retirees", "Specific hobby + facts beats generic 'animals'", "Feb (spring migration)"),
    ("adult-coloring", "Mushroom Hollow", "8.5x11 · 50 cottagecore forest scenes", 11.99, "Cottagecore fans 20–40", "Mushroom/cottagecore listed as a strong sub-niche", "Sep–Oct"),
    ("adult-coloring", "Stained-Glass Seasons", "8.5x11 · 52 panels, one per week", 12.99, "Mindful colorists", "Stained-glass pattern niche + a weekly ritual hook", "Dec–Jan"),
    ("adult-coloring", "Simple Mandalas in Large Print", "8.5x11 · 60 low-detail mandalas, 3mm lines", 10.99, "Seniors, arthritis, beginners", "Mandalas saturated, but LARGE-PRINT mandalas are not", "Year-round"),
    ("adult-coloring", "Bookshop Corners", "8.5x11 · 50 cozy reading nooks & shelves", 11.99, "Readers, BookTok audience", "Matches your brand; reading-themed products are trending", "Oct–Nov"),
    ("adult-coloring", "Garden Shed Afternoons", "8.5x11 · 50 potting-bench & greenhouse scenes", 11.99, "Gardeners", "Hobby-specific cozy theme with gift appeal", "Mar–May (Mother's Day)"),
    ("adult-coloring", "Tea Time Around the World", "8.5x11 · 40 tea rituals from different cultures", 12.99, "Tea lovers, gift buyers", "Theme + light learning angle, low competition", "Nov–Dec"),
    ("adult-coloring", "Quiet Harbors", "8.5x11 · 50 coastal villages and boats", 11.99, "Coastal-decor fans, men 50+", "Under-served male/retiree audience for coloring", "May–Jun (Father's Day)"),
    ("adult-coloring", "Holiday Windows", "8.5x11 · 40 decorated shop windows", 10.99, "Holiday gift buyers", "Seasonal series starter; repeatable every Q4", "Early Oct"),

    # ── Kids coloring & activity
    ("kids-coloring", "Ocean Babies: Color & Learn", "8.5x11 · 40 big-shape sea animals + one fact each", 9.99, "Toddlers 2–4", "Toddler ocean-facts called out as underserved", "Apr–Jun"),
    ("kids-coloring", "Are We There Yet? Road-Trip Activity Book", "8.5x11 · 60 pages: mazes, license-plate bingo, I-spy", 9.99, "Kids 5–9, parents", "Road-trip activity peaks May–Aug with open competition", "Apr"),
    ("kids-coloring", "Thick-Path Mazes for Little Hands", "8.5x11 · 50 mazes with extra-wide paths", 9.99, "Ages 3–5", "Fine-motor friendly twist on mazes", "Jul (back to school)"),
    ("kids-coloring", "Sudoku Starters for Kids", "8.5x11 · 4x4 to 6x6 picture sudoku", 9.99, "Ages 8–12", "Kids sudoku named as an open angle", "Year-round"),
    ("kids-coloring", "Little Bakery Mornings", "8.5x11 · 40 big-shape bakery scenes", 9.99, "Ages 4–8", "Already a concept on your shelf — make it real first", "Sep–Nov"),
    ("kids-coloring", "Construction Site Coloring", "8.5x11 · 45 diggers, cranes, trucks", 9.99, "Ages 3–6", "Evergreen vehicle theme, simple to execute", "Year-round"),
    ("kids-coloring", "Spooky-Cute Halloween Activity Book", "8.5x11 · 50 not-scary pages for preschoolers", 9.99, "Ages 3–6", "Seasonal; 'not scary' angle for young kids", "September"),
    ("kids-coloring", "Snow Day Doodles & Dot-to-Dots", "8.5x11 · 40 winter scenes + dot-to-dots", 9.99, "Ages 4–7", "Winter-break boredom buster", "Nov"),
    ("kids-coloring", "Dinosaur Dig Puzzle & Color", "8.5x11 · 50 pages mixing coloring, mazes, spot-the-difference", 9.99, "Ages 5–8", "Hybrid books outsell single-activity books", "Year-round"),
    ("kids-coloring", "Kindness Coloring Cards", "8.5x11 · 24 cut-out cards to color and give", 9.99, "Ages 5–10, teachers", "Social-emotional angle teachers buy in sets", "Jan–Feb (Valentine's)"),

    # ── Guided journals
    ("journals", "Still Here With Me: A Pet Loss Journal", "6x9 · 120 pages, gentle prompts + photo pages", 12.99, "Grieving pet owners", "Pet-loss grief named as underserved", "Year-round"),
    ("journals", "The Change, Kindly: A Menopause Journal", "6x9 · 140 pages: symptoms, sleep, mood, notes for the doctor", 13.99, "Women 45–60", "Menopause journals underserved; doctor-visit pages add utility", "Jan"),
    ("journals", "Starting Over: A Journal After Divorce", "6x9 · 150 pages, 12-week guided structure", 13.99, "Adults post-divorce", "Divorce recovery underserved; Jan–Mar peak", "Jan–Mar"),
    ("journals", "Grace in the Second Half", "6x9 large print · 160 pages · faith prompts", 12.99, "Christian women 50+", "Faith journals skew young; 50+ large print is open", "Mar–Apr (Easter), Nov"),
    ("journals", "Our Adoption Story", "8x10 · 100 pages keepsake + prompts", 14.99, "Adoptive parents", "Adoption journals called out as underserved", "Nov (Adoption Month)"),
    ("journals", "What Comes Next: A Retirement Journal", "6x9 · 140 pages: purpose, routines, travel lists", 12.99, "New retirees", "Retirement transition underserved; strong gift angle", "May–Jun"),
    ("journals", "Book Club Companion", "6x9 · 120 pages: reading log + discussion questions", 10.99, "Book clubs", "Clubs buy in multiples; reading trend", "Aug–Sep"),
    ("journals", "Steady: An Anger Reset Journal for Men", "6x9 · 120 pages, CBT-informed prompts", 12.99, "Men 25–55", "Anger-management for men named as underserved", "Jan, Jun"),
    ("journals", "Safe Travels: A Travel Journal with Safety Pages", "6x9 · 140 pages: itinerary, contacts, journaling", 11.99, "Solo & family travelers", "Safety-page twist differentiates a crowded niche", "Mar–Jun"),
    ("journals", "Five Lines a Day", "6x9 hardcover-feel · 3-year gratitude", 14.99, "Busy adults", "Already on your shelf; short-form beats generic gratitude", "Dec–Jan"),

    # ── Planners & logbooks
    ("planners-logbooks", "Blood Pressure & Medication Log — Large Print", "8.5x11 · 120 pages, 2 readings/day", 9.99, "Seniors, caregivers", "Large-print health logs are repeat purchases", "Year-round"),
    ("planners-logbooks", "Paws & Records: Pet Health Log", "6x9 · 120 pages: vet visits, meds, weight, vaccines", 9.99, "Pet owners", "Underserved single-job logbook", "Year-round"),
    ("planners-logbooks", "Gig Driver Tax & Mileage (KDP edition)", "6x9 · 160 pages", 9.99, "Rideshare & delivery drivers", "You already sell this digitally — add a paperback", "Jan–Apr (tax season)"),
    ("planners-logbooks", "Password Keeper in Large Print", "6x9 · 110 pages A–Z tabs", 9.99, "Seniors", "Evergreen low-content seller; large print angle", "Nov–Dec"),
    ("planners-logbooks", "The First-Year Teacher Planner", "8.5x11 undated · 180 pages", 14.99, "New teachers", "First-year teacher planners flagged as underserved", "Jul–Sep"),
    ("planners-logbooks", "Raised-Bed Garden Planner", "8.5x11 · 120 pages: bed maps, sowing calendar, harvest log", 12.99, "Home gardeners", "Raised-bed angle underserved; Feb–Apr peak", "Feb"),
    ("planners-logbooks", "Solo Business Planner with Tax Pages", "8.5x11 undated · 200 pages", 14.99, "Solopreneurs, makers", "Solopreneur + tax pages underserved", "Dec–Jan"),
    ("planners-logbooks", "Family Meal Prep Planner", "8.5x11 · 52 weeks: menus, prep lists, grocery", 11.99, "Parents", "Family meal-prep specifically is open", "Jan, Aug"),
    ("planners-logbooks", "Symptom & Pain Tracker for Doctor Visits", "6x9 · 140 pages", 10.99, "Chronic illness patients", "Chronic-pain trackers underserved", "Year-round"),
    ("planners-logbooks", "Home Maintenance Log", "8.5x11 · 120 pages: appliances, service dates, warranties", 10.99, "New homeowners", "Practical single-job log with a gift angle", "Apr–Jun"),

    # ── Habits
    ("habits", "Restart Days: An ADHD Habit Tracker", "8.5x11 · 180 pages, no-dates 'restart anytime' layout", 13.99, "Adults with ADHD", "ADHD 'restart' trackers named as underserved", "Jan, Sep"),
    ("habits", "30 Days, One Habit", "8.5x11 · twelve 30-day challenges with reflections", 12.99, "Self-improvement buyers", "Gamified 30-day challenge books are growing", "Jan"),
    ("habits", "Stronger After 40: Fitness & Habit Tracker", "8.5x11 · 160 pages: workouts, steps, sleep", 12.99, "Women 40+", "Fitness for women over 40 named as open", "Jan, Sep"),
    ("habits", "Calm Tools: CBT Anxiety Worksheets", "8.5x11 · 120 worksheet pages", 13.99, "Adults with anxiety", "CBT worksheets listed as an underserved angle (not medical advice)", "Year-round"),
    ("habits", "Medication & Symptom Tracker — Printable", "Etsy PDF · A4 + Letter · weekly & monthly", 4.99, "Patients, caregivers", "Health trackers flagged as open on Etsy", "Year-round"),
    ("habits", "Reading Challenge Wall Poster", "Etsy PDF · 18x24 + 11x17 · 52-book grid", 5.99, "Readers, BookTok", "Reading trackers trending with BookTok", "Dec–Jan"),
    ("habits", "Sober Days Milestone Chart", "Etsy PDF · 365-day + 90-day versions", 4.99, "People in recovery", "Recovery-milestone charts underserved", "Year-round"),
    ("habits", "Tiny Habits Wall Chart for Kids", "Etsy PDF · picture-based morning/evening routine", 3.99, "Parents of 3–8s", "Visual kids routines sell steadily", "Aug–Sep"),
    ("habits", "Hydration & Steps Tracker", "Etsy PDF · monthly sheets, minimal style", 3.49, "General wellness", "Low-cost add-on for bundles", "Jan"),
    ("habits", "The Habit Ledger (Sheets)", "Google Sheets · auto streaks + yearly heatmap", 9.99, "Data-minded planners", "Template version of habits sells on your own site and Etsy", "Jan"),

    # ── Story books
    ("story-books", "My First Words / Mis Primeras Palabras", "8.5x8.5 · 32 pages premium colour, English–Spanish", 12.99, "Toddlers 1–3, bilingual families", "Bilingual toddler books: medium competition, year-round sales", "Year-round"),
    ("story-books", "Daddy's Ship Comes Home", "8.5x8.5 · 32 pages · deployed-parent bedtime story", 12.99, "Military families", "Specific-situation bedtime stories are open", "Year-round, Nov (Veterans Day)"),
    ("story-books", "Room for One More", "8.5x8.5 · 32 pages · new-sibling story", 12.99, "Ages 2–5, expecting parents", "New-sibling situation angle", "Year-round"),
    ("story-books", "The Night the Lamp Stayed On", "8x10 · 32 pages · fear-of-the-dark bedtime story", 12.99, "Ages 3–6", "Ties to your reading-room lamp motif", "Oct–Nov"),
    ("story-books", "Grandpa's Garden Shed", "8x10 · 32 pages · intergenerational story", 12.99, "Grandparents gifting", "Grandparent gift market; pairs with garden coloring book", "Sep (Grandparents Day)"),
    ("story-books", "Two Homes, One Me", "8.5x8.5 · 32 pages · co-parenting story", 12.99, "Children of separated parents", "Pairs with co-parenting printables; sensitive, underserved", "Aug"),
    ("story-books", "Mi Abuela Cooks with Me (bilingual)", "8.5x8.5 · 32 pages, English–Spanish", 12.99, "Ages 3–7", "Bilingual + family cooking theme", "Nov–Dec"),
    ("story-books", "The Quiet Library Mouse", "8x10 · 32 pages · introvert-friendly story", 12.99, "Ages 4–7", "Gentle character with a series path", "Year-round"),
    ("story-books", "First Day, Big Feelings", "8.5x8.5 · 32 pages · first day of preschool", 12.99, "Ages 3–5", "Situation-specific (not generic 'emotions')", "Jul–Aug"),
    ("story-books", "Paws Says Goodbye", "8.5x8.5 · 32 pages · helping kids through pet loss", 12.99, "Ages 4–8", "Companion to the pet-loss journal", "Year-round"),

    # ── Puzzles
    ("puzzles", "Large-Print Word Search for Seniors · Vol. 1", "8.5x11 · 100 puzzles, 20pt type", 9.99, "Seniors, caregivers", "Caregivers buy multiples; series-friendly", "Year-round"),
    ("puzzles", "Verses to Find: Bible Word Search", "8.5x11 large print · 100 puzzles", 9.99, "Church groups, seniors", "Bible-verse word search named as underserved", "Mar–Apr, Nov–Dec"),
    ("puzzles", "Number Search in Large Print", "8.5x11 · 100 puzzles", 9.99, "Seniors", "Number search for seniors underserved", "Year-round"),
    ("puzzles", "Word Scramble Workout for Seniors", "8.5x11 · 120 puzzles, themed by decade", 9.99, "Seniors", "Word scramble for seniors underserved", "Year-round"),
    ("puzzles", "Totally 90s Crosswords", "8.5x11 · 80 crosswords on 90s pop culture (no trademarks in title)", 9.99, "Millennials", "90s nostalgia flagged as open", "Nov–Dec"),
    ("puzzles", "Game Day Crosswords", "8.5x11 · 80 sports-history crosswords", 9.99, "Sports fans, men 40+", "Sports/history crosswords open", "Sep–Feb"),
    ("puzzles", "Garden Word Search in Large Print", "8.5x11 · 100 puzzles", 9.99, "Gardeners 55+", "Cross-sells with garden coloring & planner", "Mar–May"),
    ("puzzles", "Cozy Mystery Logic Puzzles", "6x9 · 60 grid logic puzzles with a story thread", 9.99, "Cozy-mystery readers", "Story-driven puzzles stand out from generic sudoku", "Oct–Dec"),
    ("puzzles", "Holiday Puzzle Pack for the Whole Family", "8.5x11 · 90 mixed puzzles, easy→hard", 9.99, "Families", "Seasonal gift bundle", "Nov"),
    ("puzzles", "Large-Print Word Search for Seniors · Vol. 2", "8.5x11 · 100 new puzzles", 9.99, "Returning Vol. 1 buyers", "Series compounding — plan it on day one", "3 months after Vol. 1"),

    # ── Preschool
    ("preschool", "Snip & Learn: Seasons Scissor Skills", "8.5x11 · 60 cut-and-paste pages by season", 9.99, "Ages 3–5", "Themed scissor skills listed as open", "Jul"),
    ("preschool", "Trace the Ocean", "8.5x11 · 80 pages tracing tied to one theme", 9.99, "Ages 3–5", "Single-theme tracing beats generic letters", "Jul"),
    ("preschool", "Phonics Games for Kindergarten", "8.5x11 · 100 pages game-based phonics", 9.99, "Ages 5–6", "Game-based phonics open", "Jun–Aug"),
    ("preschool", "Coins & Counting: My First Money Workbook", "8.5x11 · 70 pages", 9.99, "Ages 5–7", "Kids money workbooks open", "Jan, Jul"),
    ("preschool", "Ready for Pre-K (Age 4 Only)", "8.5x11 · 90 pages for one age band", 9.99, "Age 4", "Narrow age band angle", "Jun–Jul"),
    ("preschool", "Shapes & Colors: My First Workbook", "8.5x11 · 60 pages", 8.99, "Ages 2–4", "Youngest band, simple to produce", "Year-round"),
    ("preschool", "Sight Words in 30 Days", "8.5x11 · 30 daily lessons", 9.99, "Ages 5–6", "Moderate competition; structured daily format", "Jul–Aug"),
    ("preschool", "Kindergarten Math Adventures", "8.5x11 · 100 pages story-led math", 9.99, "Ages 5–6", "Story wrapper differentiates K-math", "Jul–Aug"),
    ("preschool", "First Letters", "8.5x11 · A–Z tracing", 7.99, "Ages 3–5", "Already on your shelf — keep as a low-price entry", "Jul"),
    ("preschool", "Preschool Quiet-Time Vol. 2", "8.5x11 · 80 new pages", 9.99, "Existing buyers", "Sequel to your live title; easiest sale", "Next back-to-school"),

    # ── Printables & digital planners
    ("printables", "Shift Work Planner (Rotating Schedules)", "PDF · A4/Letter/A5 · 2-2-3, 4-on-4-off, 12-hr layouts", 7.99, "Nurses, first responders", "Rotating shift-work named as underserved", "Nov–Jan"),
    ("printables", "The Caregiver's Binder", "PDF · 40 pages: meds, appointments, contacts, care log", 9.99, "Adult children caring for a parent", "Caregiver planners underserved", "Year-round"),
    ("printables", "Variable Income Budget Planner", "PDF + fillable · monthly & per-paycheck", 6.99, "Freelancers, gig workers", "Irregular-income budgeting underserved", "Jan"),
    ("printables", "Grad School Academic Planner", "PDF · Aug–Jul · thesis milestones, lit-review tracker", 7.99, "Master's & PhD students", "Grad/PhD academic planners underserved", "Jul–Aug"),
    ("printables", "Bar Exam Study Planner — Digital", "GoodNotes hyperlinked PDF · 16-week plan", 11.99, "Law grads", "Single-exam revision planners are open", "Dec, May"),
    ("printables", "Low-Stimulation Digital Planner", "GoodNotes PDF · plain, low-contrast, undated", 9.99, "Neurodivergent adults", "Low-stimulation ADHD layouts underserved", "Aug–Sep, Jan"),
    ("printables", "Co-Parenting Calendar & Handoff Log", "GoodNotes + printable PDF", 8.99, "Separated parents", "Co-parenting schedules underserved", "Aug"),
    ("printables", "Burnout Recovery Planner", "GoodNotes PDF · 12-week gentle routine", 9.99, "Working adults", "Burnout-recovery routine named as an angle", "Jan"),
    ("printables", "Two-Home Chore & Reward Chart", "PDF · editable names · two-house layout", 4.99, "Co-parenting families", "Two-home chore charts open", "Year-round"),
    ("printables", "Visual Routine Cards for Autistic Kids", "PDF · 120 picture cards + strip", 6.99, "Parents, SEN teachers", "Visual routine cards named as underserved", "Aug"),

    # ── Templates
    ("templates", "Small Landlord Portfolio (Schedule E totals)", "Google Sheets + Excel · per-property P&L", 19.99, "1–10 unit landlords", "Rental/small-business sheets less crowded than budgets", "Jan–Apr"),
    ("templates", "Two-Family Wedding Budget Splitter", "Google Sheets + Excel", 14.99, "Couples & parents", "Cost-splitting twist on wedding budgets", "Jan (engagement season)"),
    ("templates", "Maker Sales-Tax & Profit Sheet", "Google Sheets · per-product margin, fees, tax", 14.99, "Etsy & craft sellers", "Sales tax + profit for crafters named as open", "Jan, Oct"),
    ("templates", "Two-Income Debt Payoff Planner", "Google Sheets · snowball/avalanche for couples", 12.99, "Couples with debt", "Differentiates the saturated single-person debt snowball", "Jan"),
    ("templates", "Wedding Photographer Client OS", "Notion · leads → contracts → galleries", 29.00, "Wedding photographers", "Trade-specific Notion systems beat generic life OS", "Nov–Jan"),
    ("templates", "Grant Application Tracker", "Notion · deadlines, funders, reports", 24.00, "Small nonprofits", "Grant tracker named as an open Notion angle", "Year-round"),
    ("templates", "Etsy Shop Operations Hub", "Notion · listings, orders, materials, launches", 24.00, "Etsy sellers", "Etsy-shop ops system named as an open angle", "Sep–Oct"),
    ("templates", "Therapist Social Media Kit", "Canva template link · 60 posts, compliance-safe wording", 24.00, "Therapists, counselors", "Regulated-trade Canva kits underserved", "Jan"),
    ("templates", "Nursing Resume Template Set", "Canva template link · resume + cover letter", 12.00, "Nurses", "Industry-specific resumes open", "Apr–Jun"),
    ("templates", "AI Prompt Pack: Meal Planning & Grocery", "PDF · own site ONLY (banned on Etsy)", 9.00, "Busy families", "Etsy bans prompt packs — sell on hanumadestudio site", "Jan"),
]

FIELDS = ["type", "title", "format_spec", "price_usd", "audience", "why_it_can_win", "launch_window", "channel"]


def main():
    type_meta = {t[0]: t for t in TYPES}
    rows = []
    for t, title, spec, price, aud, why, when in P:
        rows.append({
            "type": type_meta[t][1], "title": title, "format_spec": spec, "price_usd": f"{price:.2f}",
            "audience": aud, "why_it_can_win": why, "launch_window": when,
            "channel": ("Own site only" if "own site ONLY" in spec
                        else "Etsy digital download" if spec.startswith(("PDF", "GoodNotes", "Etsy PDF"))
                        else "Etsy + own site" if spec.startswith(("Google Sheets", "Notion", "Canva"))
                        else type_meta[t][2]),
        })
    with open(HERE / "product-pipeline.csv", "w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=FIELDS)
        w.writeheader()
        w.writerows(rows)

    md = [
        "# Hanumade Studio — Product Pipeline (Dec 2026)",
        "",
        f"**{len(rows)} original product concepts across {len(TYPES)} types**, at least 10 per type. Each is shaped by "
        "public market research on Amazon KDP and Etsy demand (see *Sources*). Nothing is copied from an existing listing; "
        "search each title on Amazon/Etsy and run a trademark check before you publish. Prices are starting suggestions.",
        "",
        "Also in this folder: `product-pipeline.csv` (open in Excel or Google Sheets to sort and filter).",
        "",
        "## Rules that change how you build these",
        "",
        "- **KDP royalty threshold:** paperbacks earn 60% minus print cost only at **$9.99 and above** (50% below). Price at $9.99+ wherever you can.",
        "- **KDP AI disclosure:** AI-generated text, cover art, interior art or translations must be disclosed at publishing; editing afterwards doesn't remove that. AI used only to brainstorm or edit your own work needs no disclosure.",
        "- **KDP low-content books** (logbooks, trackers, puzzle grids): tick the low-content box; there is no free KDP ISBN for them, so there's no Look Inside and no series linking — use A+ Content to show interiors.",
        "- **KDP print:** bleed is 0.125\"; minimum 24 pages; colour picture books under 72 pages must use premium colour (about $4.20 per copy for 24–40 pages), so list them at $12.99 or more.",
        "- **Etsy previews:** digital listings must show previews of what's delivered, and proactive enforcement starts early 2027.",
        "- **Etsy original work:** items must be your original design; reselling resale-licence (PLR) mega-bundles isn't allowed. Fully automated AI listings are banned; disclose AI where it made the product.",
        "- **Etsy AI prompt packs are banned:** sell them on your own site only.",
        "- **Canva:** templates containing Canva Pro elements may be sold only as Canva template links. Check font and graphic licences for PDF products.",
        "- **VAT:** Etsy collects EU/UK VAT on digital items for you; your own site needs a merchant-of-record checkout (e.g. Lemon Squeezy, Paddle, Gumroad) or your own VAT registration.",
        "",
    ]
    for key, name, channel, note in TYPES:
        items = [r for r in rows if r["type"] == name]
        md += [f"## {name} ({len(items)})", "", f"*{channel}.* {note}", "",
               "| # | Title | Format / spec | Price | Audience | Why it can win | Launch |",
               "|---|---|---|---|---|---|---|"]
        for i, r in enumerate(items, 1):
            md.append(f"| {i} | **{r['title']}** | {r['format_spec']} | ${r['price_usd']} | {r['audience']} | "
                      f"{r['why_it_can_win']} | {r['launch_window']} |")
        md.append("")
    md += [
        "## Suggested first wave (10 products)",
        "",
        "These have the clearest demand signal and are quick to make:",
        "",
        "1. Large-Print Word Search for Seniors · Vol. 1 — low design cost, and it starts a series.",
        "2. Blood Pressure & Medication Log — Large Print — evergreen repeat purchase.",
        "3. Gig Driver Tax & Mileage (KDP edition) — you already have the content.",
        "4. Big & Bold Cottage Kitchens — on-brand coloring with an underserved large-print angle.",
        "5. Are We There Yet? Road-Trip Activity Book — publish by April for the summer peak.",
        "6. Still Here With Me: A Pet Loss Journal — underserved, with high emotional value.",
        "7. Shift Work Planner (PDF) — Etsy, underserved, launch by November.",
        "8. Variable Income Budget Planner (PDF) — matches your ADHD Payday audience.",
        "9. Small Landlord Portfolio (Sheets) — pairs with your live Rental & Flip Profit OS.",
        "10. Preschool Quiet-Time Vol. 2 — a sequel to a live title.",
        "",
        "## Sources",
        "",
        "Read in full: naomijane.substack.com (low/medium-content books), inkfluenceai.com (coloring niches 2026; children's books 2026), "
        "kdpbuilder.com niche pages (puzzles, workbooks, coloring, journals, planners), vappingo.com, "
        "kdp.amazon.com help G200672390 (AI content), valueaddedresource.net (Etsy AI patterns ban), listadum.com "
        "(digital products on Etsy), printify.com (Etsy trends 2026), help.etsy.com (VAT on digital items).",
        "",
        "Search-result snippets only: KDP help pages on low-content, print options and print cost; techcrunch.com and "
        "digitalcommerce360.com (Etsy AI policy); rankhero.com; findniche.com; sendowl.com and dev.to (Notion); "
        "canva.com and bluehost.com (Canva licensing).",
        "",
        "Limits: Amazon's Best Sellers pages and Etsy's policy pages blocked automated reading, and no marketplace publishes "
        "sales volumes, so the saturated/underserved calls come from industry blogs and tool vendors. Check each "
        "angle with a quick Amazon/Etsy search (number of results, review counts of the top 10) before you commit.",
        "",
    ]
    (HERE / "product-pipeline.md").write_text("\n".join(md), encoding="utf-8")
    counts = {}
    for r in rows:
        counts[r["type"]] = counts.get(r["type"], 0) + 1
    print(len(rows), "products;", counts)


if __name__ == "__main__":
    main()
