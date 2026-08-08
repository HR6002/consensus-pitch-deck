# Consensus — investor deck

The seed-round deck for [Consensus](https://v2.consensus.solar), deployed to
**[invest.consensus.solar](https://invest.consensus.solar)**.

It is a Next.js application rather than a slide file, because half of it is not
slides. Five of the forty-seven pages are working replicas of the product —
driveable in the room, running the same parimutuel arithmetic the live app runs —
and the financial model is a set of sliders rather than a screenshot of a
spreadsheet.

## Reading it

| | |
|---|---|
| `→` `↓` `space` `PgDn` | next page |
| `←` `↑` `PgUp` | previous page |
| `c` | contents overlay |
| `Home` / `End` | cover / close |
| Print to PDF | one page per sheet, animations frozen |

The tick rail on the right edge is clickable; long marks are part dividers.

## House style

A typeset paper rendered on black. STIX Two Text for anything argued, Geist Mono
for anything measured, hairline rules instead of boxes, and no hue anywhere —
the same restraint the product itself follows, so the deck and the app read as
one object. Numbering is real: figures, sections and folios all derive from a
single manifest, so a slide cannot be numbered one way in the margin and another
way in the contents.

## Layout

```
src/
  lib/deck.ts             The table of contents. Every slide declared once;
                          running heads, folios and the contents page derive
                          from it.
  app/
    page.tsx              Composes the parts
    globals.css           Design system, motion, print rules
  components/
    deck/                 Slide, headings, Figure, Claim, DefList, Matrix, Nav
    viz/                  Hand-rolled SVG — belief curves, calibration plots,
                          the zero-sum loop, the resolution state machine,
                          the credit flow, cohort grids, revenue ramp
    demo/                 Working product replicas: feed, market with live
                          staking, contest window, enterprise dashboard,
                          licensed index terminal, and the economics model
  sections/               The narrative, one file per part
legacy/index.html         The original single-file deck this replaced
index.html                Redirect, so the old GitHub Pages URL still lands
```

There is no charting library. Every figure is SVG written by hand, which is
faster than arguing a library out of its defaults when the defaults are all
wrong for this palette.

## Numbers

Everything in Parts V and VI is an **illustrative model with stated
assumptions**, not a forecast. §5.2 exposes the assumptions as sliders on
purpose: the model is meant to be pushed on live rather than defended.

Everything in §2.9 is a factual claim about what is deployed today, and each
line corresponds to something in the `consensus-v2` repository.

## Development

```bash
npm install
npm run dev
```

```bash
npm run build
```

Deployed on merge to `main` via the Vercel project `consensus-pitch-deck`.
