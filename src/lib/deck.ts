/**
 * The deck's table of contents.
 *
 * Every slide is declared here once. Slides look their own metadata up by `id`,
 * the contents page renders from the same array, and the running heads and page
 * numbers are derived rather than typed — so a slide cannot end up numbered one
 * way in the margin and another way in the contents.
 */

export type Part = {
  numeral: string;
  title: string;
  blurb: string;
};

export type SlideMeta = {
  id: string;
  /** Part numeral, or null for front matter. */
  part: string | null;
  /** The running head shown top-left. */
  head: string;
  /** Sectional number: "2.4". Front matter has none. */
  section: string | null;
  /** Contents-page title. */
  title: string;
};

export const PARTS: Part[] = [
  {
    numeral: "I",
    title: "Context",
    blurb:
      "The forecast is the unit of every decision that matters, and nobody keeps the receipts.",
  },
  {
    numeral: "II",
    title: "The Product",
    blurb:
      "What Consensus actually is, screen by screen, mechanism by mechanism.",
  },
  {
    numeral: "III",
    title: "The Market",
    blurb:
      "Who has tried to measure belief, why each attempt is structurally capped, and how large the gap is.",
  },
  {
    numeral: "IV",
    title: "The Thesis",
    blurb:
      "The app is the sensor. The dataset is the business. What compounds, and why it cannot be back-filled.",
  },
  {
    numeral: "V",
    title: "The Engine",
    blurb:
      "Why a currency that is bought and never sold is the most durable consumer economy we could have chosen.",
  },
  {
    numeral: "VI",
    title: "The Business",
    blurb: "Three layers, sequenced. What each one sells and to whom.",
  },
  {
    numeral: "VII",
    title: "The Ask",
    blurb: "The moat, the risks stated plainly, the round, and what it buys.",
  },
];

export const SLIDES: SlideMeta[] = [
  // ── Front matter ──────────────────────────────────────────────────────
  { id: "cover", part: null, head: "Consensus", section: null, title: "Title" },
  { id: "abstract", part: null, head: "Abstract", section: null, title: "Abstract" },
  { id: "contents", part: null, head: "Contents", section: null, title: "Contents" },

  // ── Part I — Context ──────────────────────────────────────────────────
  { id: "part-i", part: "I", head: "Part I", section: null, title: "Part I — Context" },
  { id: "thesis", part: "I", head: "Context", section: "1.1", title: "The thesis, in one paragraph" },
  { id: "forecasts", part: "I", head: "Context", section: "1.2", title: "Every decision is a forecast" },
  { id: "unrecorded", part: "I", head: "Context", section: "1.3", title: "None of them are recorded" },
  { id: "landscape", part: "I", head: "Context", section: "1.4", title: "What the world has instead" },

  // ── Part II — The Product ─────────────────────────────────────────────
  { id: "part-ii", part: "II", head: "Part II", section: null, title: "Part II — The Product" },
  { id: "what-is", part: "II", head: "The Product", section: "2.1", title: "What Consensus is" },
  { id: "anatomy", part: "II", head: "The Product", section: "2.2", title: "Anatomy of a market" },
  { id: "demo-feed", part: "II", head: "The Product", section: "2.3", title: "Demo — the feed" },
  { id: "demo-market", part: "II", head: "The Product", section: "2.4", title: "Demo — taking a position" },
  { id: "credits", part: "II", head: "The Product", section: "2.5", title: "Credits: bought, never sold" },
  { id: "resolution", part: "II", head: "The Product", section: "2.6", title: "Resolution, and who is allowed to decide" },
  { id: "demo-contest", part: "II", head: "The Product", section: "2.7", title: "Demo — the contest window" },
  { id: "social", part: "II", head: "The Product", section: "2.8", title: "The social graph" },
  { id: "built", part: "II", head: "The Product", section: "2.9", title: "What is already built" },

  // ── Part III — The Market ─────────────────────────────────────────────
  { id: "part-iii", part: "III", head: "Part III", section: null, title: "Part III — The Market" },
  { id: "surveys", part: "III", head: "The Market", section: "3.1", title: "Why surveys cannot get there" },
  { id: "exchanges", part: "III", head: "The Market", section: "3.2", title: "Why exchanges cannot get there" },
  { id: "matrix", part: "III", head: "The Market", section: "3.3", title: "The intersection nobody occupies" },
  { id: "tam", part: "III", head: "The Market", section: "3.4", title: "How large the gap is" },

  // ── Part IV — The Thesis ──────────────────────────────────────────────
  { id: "part-iv", part: "IV", head: "Part IV", section: null, title: "Part IV — The Thesis" },
  { id: "sensor", part: "IV", head: "The Thesis", section: "4.1", title: "The app is the sensor" },
  { id: "record", part: "IV", head: "The Thesis", section: "4.2", title: "Anatomy of one resolved market" },
  { id: "layers", part: "IV", head: "The Thesis", section: "4.3", title: "Six layers of signal" },
  { id: "compounding", part: "IV", head: "The Thesis", section: "4.4", title: "The corpus compounds" },
  { id: "calibration", part: "IV", head: "The Thesis", section: "4.5", title: "Calibration is the asset" },
  { id: "unscrapable", part: "IV", head: "The Thesis", section: "4.6", title: "Why it cannot be back-filled" },

  // ── Part V — The Engine ───────────────────────────────────────────────
  { id: "part-v", part: "V", head: "Part V", section: null, title: "Part V — The Engine" },
  { id: "zero-sum", part: "V", head: "The Engine", section: "5.1", title: "Every market is zero-sum" },
  { id: "economics", part: "V", head: "The Engine", section: "5.2", title: "The repurchase model" },
  { id: "unit", part: "V", head: "The Engine", section: "5.3", title: "Unit economics" },
  { id: "cohorts", part: "V", head: "The Engine", section: "5.4", title: "Retention, cohort by cohort" },

  // ── Part VI — The Business ────────────────────────────────────────────
  { id: "part-vi", part: "VI", head: "Part VI", section: null, title: "Part VI — The Business" },
  { id: "three-layers", part: "VI", head: "The Business", section: "6.1", title: "Three layers, sequenced" },
  { id: "demo-enterprise", part: "VI", head: "The Business", section: "6.2", title: "Layer 2 — demo of a private market" },
  { id: "demo-index", part: "VI", head: "The Business", section: "6.3", title: "Layer 3 — demo of the index" },
  { id: "ramp", part: "VI", head: "The Business", section: "6.4", title: "The revenue ramp" },

  // ── Part VII — The Ask ────────────────────────────────────────────────
  { id: "part-vii", part: "VII", head: "Part VII", section: null, title: "Part VII — The Ask" },
  { id: "why-now", part: "VII", head: "The Ask", section: "7.1", title: "Why now" },
  { id: "moat", part: "VII", head: "The Ask", section: "7.2", title: "Defensibility" },
  { id: "risks", part: "VII", head: "The Ask", section: "7.3", title: "The honest section" },
  { id: "roadmap", part: "VII", head: "The Ask", section: "7.4", title: "Eighteen months, stated as milestones" },
  { id: "ask", part: "VII", head: "The Ask", section: "7.5", title: "The round" },
  { id: "close", part: "VII", head: "Consensus", section: null, title: "Close" },
];

export const SLIDE_COUNT = SLIDES.length;

const INDEX = new Map(SLIDES.map((s, i) => [s.id, { ...s, page: i + 1 }]));

export function slideMeta(id: string) {
  const meta = INDEX.get(id);
  if (!meta) throw new Error(`Unknown slide id: ${id}`);
  return meta;
}

/** Contents-page entries, grouped by part, front matter excluded. */
export function contents() {
  return PARTS.map((part) => ({
    part,
    entries: SLIDES.filter((s) => s.part === part.numeral && s.section !== null).map(
      (s) => ({ ...s, page: SLIDES.findIndex((x) => x.id === s.id) + 1 }),
    ),
  }));
}
