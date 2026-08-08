import {
  AxisLabel,
  Canvas,
  Frame,
  SeriesLabel,
  noise,
  pathLength,
  smoothPath,
  type Pt,
} from "./primitives";

/* ──────────────────────────────────────────────────────────────────────────
   4.x — The belief curve

   The single most important picture in the deck: a survey returns the dot, and
   Consensus returns the line the dot was sampled from.
   ────────────────────────────────────────────────────────────────────────── */

const W = 760;
const H = 300;
const PAD_L = 46;
const PAD_R = 118;
const PAD_T = 18;
const PAD_B = 30;

type Series = { name: string; end: number; shape: (t: number) => number };

const BELIEF_SERIES: Series[] = [
  {
    name: "Ships in Q3",
    end: 0.62,
    shape: (t) => 0.34 + 0.3 * t + 0.12 * Math.sin(t * 7),
  },
  {
    name: "Slips to Q4",
    end: 0.27,
    shape: (t) => 0.42 - 0.16 * t - 0.09 * Math.sin(t * 6.2),
  },
  {
    name: "Cancelled",
    end: 0.11,
    shape: (t) => 0.24 - 0.12 * t + 0.04 * Math.cos(t * 5),
  },
];

function beliefPoints(s: Series, n = 46): Pt[] {
  const plotW = W - PAD_L - PAD_R;
  const plotH = H - PAD_T - PAD_B;
  return Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1);
    const v = Math.max(0.03, Math.min(0.95, s.shape(t) + noise(i * 3.7 + s.end * 10) * 0.05));
    return { x: PAD_L + t * plotW, y: PAD_T + (1 - v) * plotH };
  });
}

export function BeliefCurve({ showSurveyDot = true }: { showSurveyDot?: boolean }) {
  const plotW = W - PAD_L - PAD_R;
  const plotH = H - PAD_T - PAD_B;

  return (
    <Canvas w={W} h={H}>
      <Frame x={PAD_L} y={PAD_T} w={plotW} h={plotH} rows={4} />

      {[0, 25, 50, 75, 100].map((p, i) => (
        <AxisLabel key={p} x={PAD_L - 10} y={PAD_T + plotH - (plotH / 4) * i + 3.5} anchor="end">
          {p}%
        </AxisLabel>
      ))}

      {["Mar", "Apr", "May", "Jun", "Jul"].map((m, i) => (
        <AxisLabel key={m} x={PAD_L + (plotW / 4) * i} y={H - 10} anchor="middle">
          {m}
        </AxisLabel>
      ))}

      {/* A news event: the moment new information lands and the crowd re-prices. */}
      <line
        x1={PAD_L + plotW * 0.58}
        x2={PAD_L + plotW * 0.58}
        y1={PAD_T}
        y2={PAD_T + plotH}
        stroke="var(--color-line-3)"
        strokeWidth={1}
        strokeDasharray="3 4"
      />
      <text
        x={PAD_L + plotW * 0.58 + 6}
        y={PAD_T + 12}
        fontSize={9.5}
        className="tabular"
        fill="var(--color-faint)"
      >
        NEW INFORMATION
      </text>

      {BELIEF_SERIES.map((s, i) => {
        const pts = beliefPoints(s);
        const d = smoothPath(pts);
        const len = pathLength(pts);
        const last = pts[pts.length - 1];
        const bright = i === 0;
        return (
          <g key={s.name}>
            <path
              className="draw"
              style={{ ["--len" as string]: len, animationDelay: `${i * 0.18}s` }}
              d={d}
              fill="none"
              stroke={bright ? "var(--color-fg)" : i === 1 ? "var(--color-muted)" : "var(--color-ghost)"}
              strokeWidth={bright ? 1.8 : 1.2}
              strokeLinecap="round"
            />
            <circle cx={last.x} cy={last.y} r={bright ? 3 : 2.2} fill={bright ? "var(--color-fg)" : "var(--color-muted)"} />
            <SeriesLabel x={last.x + 10} y={last.y + 4} bright={bright}>
              {s.name}
            </SeriesLabel>
            <text
              x={last.x + 10}
              y={last.y + 18}
              className="tabular"
              fontSize={10}
              fill="var(--color-faint)"
            >
              {Math.round(s.end * 100)}%
            </text>
          </g>
        );
      })}

      {showSurveyDot ? (
        <g>
          <circle
            cx={PAD_L + plotW * 0.5}
            cy={PAD_T + plotH * 0.48}
            r={4.5}
            fill="none"
            stroke="var(--color-fg)"
            strokeWidth={1.2}
          />
          <line
            x1={PAD_L + plotW * 0.5}
            x2={PAD_L + plotW * 0.5 - 60}
            y1={PAD_T + plotH * 0.48}
            y2={PAD_T + plotH * 0.48 - 34}
            stroke="var(--color-line-3)"
            strokeWidth={1}
          />
          <text
            x={PAD_L + plotW * 0.5 - 62}
            y={PAD_T + plotH * 0.48 - 38}
            textAnchor="end"
            fontSize={10.5}
            fontFamily="var(--font-serif)"
            fill="var(--color-muted)"
          >
            what a survey returns
          </text>
        </g>
      ) : null}
    </Canvas>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   4.4 — The corpus compounds
   ────────────────────────────────────────────────────────────────────────── */

export function CompoundingCurve() {
  const w = 760;
  const h = 290;
  const padL = 58;
  const padR = 24;
  const padT = 18;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  // Resolved markets per month, compounding at ~24% as the population grows.
  const months = 36;
  const pts: Pt[] = [];
  let cum = 0;
  const series: number[] = [];
  for (let i = 0; i < months; i++) {
    cum += 1800 * Math.pow(1.235, i / 3);
    series.push(cum);
  }
  const max = series[series.length - 1];
  series.forEach((v, i) => {
    pts.push({
      x: padL + (i / (months - 1)) * plotW,
      // sqrt keeps the early months legible without lying about the shape
      y: padT + (1 - Math.pow(v / max, 0.62)) * plotH,
    });
  });

  const d = smoothPath(pts);
  const area = `${d} L ${pts[pts.length - 1].x} ${padT + plotH} L ${padL} ${padT + plotH} Z`;

  const marks = [
    { i: 8, label: "Calibration becomes\nstatistically meaningful" },
    { i: 20, label: "Enterprise pilots\npre-weighted" },
    { i: 33, label: "Index licensable" },
  ];

  return (
    <Canvas w={w} h={h}>
      <Frame x={padL} y={padT} w={plotW} h={plotH} rows={4} />
      <defs>
        <linearGradient id="corpusFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-fg)" stopOpacity="0.13" />
          <stop offset="100%" stopColor="var(--color-fg)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#corpusFill)" />
      <path
        className="draw"
        style={{ ["--len" as string]: pathLength(pts) }}
        d={d}
        fill="none"
        stroke="var(--color-fg)"
        strokeWidth={1.9}
        strokeLinecap="round"
      />

      {["0", "250k", "1M", "2.4M", "5M"].map((t, i) => (
        <AxisLabel key={t} x={padL - 10} y={padT + plotH - (plotH / 4) * i + 3.5} anchor="end">
          {t}
        </AxisLabel>
      ))}
      {["M0", "M9", "M18", "M27", "M36"].map((t, i) => (
        <AxisLabel key={t} x={padL + (plotW / 4) * i} y={h - 12} anchor="middle">
          {t}
        </AxisLabel>
      ))}

      {marks.map((m) => {
        const p = pts[m.i];
        return (
          <g key={m.i}>
            <line
              x1={p.x}
              x2={p.x}
              y1={p.y}
              y2={padT + plotH}
              stroke="var(--color-line-2)"
              strokeWidth={1}
              strokeDasharray="2 4"
            />
            <circle cx={p.x} cy={p.y} r={3} fill="var(--color-bg)" stroke="var(--color-fg)" strokeWidth={1.4} />
            {m.label.split("\n").map((line, k) => (
              <text
                key={k}
                x={p.x + 8}
                y={p.y - 12 + k * 12}
                fontSize={10}
                fontFamily="var(--font-serif)"
                fill="var(--color-muted)"
              >
                {line}
              </text>
            ))}
          </g>
        );
      })}
      <text x={padL} y={12} className="tabular" fontSize={9.5} fill="var(--color-faint)">
        CUMULATIVE RESOLVED MARKETS — MODELLED
      </text>
    </Canvas>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   4.5 — Calibration
   ────────────────────────────────────────────────────────────────────────── */

export function CalibrationPlot() {
  const s = 340;
  const pad = 44;
  const plot = s - pad * 2;
  const toX = (p: number) => pad + p * plot;
  const toY = (p: number) => pad + (1 - p) * plot;

  const bins = [0.05, 0.15, 0.25, 0.35, 0.45, 0.55, 0.65, 0.75, 0.85, 0.95];
  // The raw crowd is over-confident at both ends: it says 5% for things that
  // happen 18% of the time, and 95% for things that happen 82% of the time.
  const crowd = bins.map((b) => ({ x: toX(b), y: toY(b + (0.5 - b) * 0.46) }));
  const skilled = bins.map((b, i) => ({
    x: toX(b),
    y: toY(Math.max(0.02, Math.min(0.98, b + noise(i * 5.1) * 0.045))),
  }));

  return (
    <Canvas w={s} h={s}>
      {[0, 0.25, 0.5, 0.75, 1].map((g) => (
        <g key={g}>
          <line x1={pad} x2={pad + plot} y1={toY(g)} y2={toY(g)} stroke="var(--color-line)" />
          <line x1={toX(g)} x2={toX(g)} y1={pad} y2={pad + plot} stroke="var(--color-line)" />
        </g>
      ))}

      <line
        x1={toX(0)}
        y1={toY(0)}
        x2={toX(1)}
        y2={toY(1)}
        stroke="var(--color-line-3)"
        strokeWidth={1}
        strokeDasharray="3 4"
      />
      <text
        x={toX(0.72)}
        y={toY(0.66)}
        fontSize={9}
        className="tabular"
        fill="var(--color-faint)"
        transform={`rotate(-45 ${toX(0.72)} ${toY(0.66)})`}
      >
        PERFECTLY CALIBRATED
      </text>

      <path
        className="draw"
        style={{ ["--len" as string]: pathLength(crowd) }}
        d={smoothPath(crowd)}
        fill="none"
        stroke="var(--color-muted)"
        strokeWidth={1.4}
        strokeDasharray="4 3"
      />
      <path
        className="draw"
        style={{ ["--len" as string]: pathLength(skilled), animationDelay: "0.25s" }}
        d={smoothPath(skilled)}
        fill="none"
        stroke="var(--color-fg)"
        strokeWidth={1.9}
      />
      {skilled.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={2} fill="var(--color-fg)" />
      ))}

      <g>
        <line x1={toX(0.05)} x2={toX(0.13)} y1={toY(0.86)} y2={toY(0.86)} stroke="var(--color-fg)" strokeWidth={1.8} />
        <text x={toX(0.16)} y={toY(0.86) + 3.5} fontSize={9.5} fontFamily="var(--font-serif)" fill="var(--color-fg)">
          weighted by track record
        </text>
        <line x1={toX(0.05)} x2={toX(0.13)} y1={toY(0.78)} y2={toY(0.78)} stroke="var(--color-muted)" strokeWidth={1.4} strokeDasharray="4 3" />
        <text x={toX(0.16)} y={toY(0.78) + 3.5} fontSize={9.5} fontFamily="var(--font-serif)" fill="var(--color-muted)">
          raw crowd average
        </text>
      </g>

      <AxisLabel x={pad} y={s - 14}>
        0%
      </AxisLabel>
      <AxisLabel x={pad + plot} y={s - 14} anchor="end">
        100%
      </AxisLabel>
      <text
        x={pad + plot / 2}
        y={s - 14}
        textAnchor="middle"
        fontSize={9.5}
        className="tabular"
        fill="var(--color-faint)"
      >
        STATED PROBABILITY
      </text>
      <text
        x={12}
        y={pad + plot / 2}
        textAnchor="middle"
        fontSize={9.5}
        className="tabular"
        fill="var(--color-faint)"
        transform={`rotate(-90 12 ${pad + plot / 2})`}
      >
        OBSERVED FREQUENCY
      </text>
    </Canvas>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   3.2 — Breadth against depth
   ────────────────────────────────────────────────────────────────────────── */

export function BreadthDepth() {
  const w = 700;
  const h = 340;
  const pad = 52;
  const plotW = w - pad - 40;
  const plotH = h - pad - 40;

  const pts = [
    { x: 0.12, y: 0.9, label: "Polymarket / Kalshi", note: "deep, narrow, anonymous" },
    { x: 0.2, y: 0.6, label: "Metaculus", note: "reasoned, tiny population" },
    { x: 0.86, y: 0.12, label: "Surveys / panels", note: "broad, unincentivised, static" },
    { x: 0.34, y: 0.24, label: "Internal tools", note: "no track record on day one" },
    { x: 0.82, y: 0.78, label: "Consensus", note: "breadth × stake × social graph", hero: true },
  ];

  return (
    <Canvas w={w} h={h}>
      <rect x={pad} y={22} width={plotW} height={plotH} fill="none" stroke="var(--color-line)" />
      <line x1={pad} x2={pad + plotW} y1={22 + plotH / 2} y2={22 + plotH / 2} stroke="var(--color-line)" strokeDasharray="2 5" />
      <line x1={pad + plotW / 2} x2={pad + plotW / 2} y1={22} y2={22 + plotH} stroke="var(--color-line)" strokeDasharray="2 5" />

      {pts.map((p) => {
        const cx = pad + p.x * plotW;
        const cy = 22 + (1 - p.y) * plotH;
        return (
          <g key={p.label}>
            {p.hero ? (
              <circle cx={cx} cy={cy} r={17} fill="none" stroke="var(--color-line-3)" strokeDasharray="2 3" />
            ) : null}
            <circle
              cx={cx}
              cy={cy}
              r={p.hero ? 5.5 : 3.5}
              fill={p.hero ? "var(--color-fg)" : "var(--color-ghost)"}
            />
            <text
              x={cx}
              y={cy - (p.hero ? 26 : 14)}
              textAnchor="middle"
              fontSize={p.hero ? 13 : 11.5}
              fontFamily="var(--font-serif)"
              fontWeight={p.hero ? 600 : 400}
              fill={p.hero ? "var(--color-fg)" : "var(--color-muted)"}
            >
              {p.label}
            </text>
            <text
              x={cx}
              y={cy - (p.hero ? 13 : 3)}
              textAnchor="middle"
              fontSize={9.5}
              className="tabular"
              fill="var(--color-faint)"
            >
              {p.note}
            </text>
          </g>
        );
      })}

      <text x={pad} y={h - 14} fontSize={9.5} className="tabular" fill="var(--color-faint)">
        NARROW
      </text>
      <text x={pad + plotW} y={h - 14} textAnchor="end" fontSize={9.5} className="tabular" fill="var(--color-faint)">
        BROAD — QUESTIONS ASKED
      </text>
      <text
        x={16}
        y={22 + plotH / 2}
        textAnchor="middle"
        fontSize={9.5}
        className="tabular"
        fill="var(--color-faint)"
        transform={`rotate(-90 16 ${22 + plotH / 2})`}
      >
        SKIN IN THE GAME
      </text>
    </Canvas>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   3.4 — Market size
   ────────────────────────────────────────────────────────────────────────── */

export function TamNest() {
  const w = 560;
  const h = 320;
  const boxes = [
    { label: "TAM", value: "$118B", note: "Market research, forecasting & decision intelligence, worldwide", inset: 0 },
    { label: "SAM", value: "$14B", note: "Attitudinal / predictive research budgets reachable as software", inset: 0.24 },
    { label: "SOM", value: "$420M", note: "Consumer subscriptions, private markets & index licensing, 5-yr", inset: 0.52 },
  ];

  return (
    <Canvas w={w} h={h}>
      {boxes.map((b, i) => {
        const inset = b.inset;
        const x = 12 + inset * (w - 24) * 0.5;
        const y = 12 + inset * (h - 24) * 0.5;
        const bw = (w - 24) * (1 - inset);
        const bh = (h - 24) * (1 - inset);
        return (
          <g key={b.label}>
            <rect
              x={x}
              y={y}
              width={bw}
              height={bh}
              fill={i === 2 ? "var(--color-surface-2)" : "none"}
              stroke={i === 2 ? "var(--color-line-3)" : "var(--color-line-2)"}
              strokeWidth={1}
            />
            <text x={x + 14} y={y + 22} fontSize={9.5} className="tabular" fill="var(--color-faint)">
              {b.label}
            </text>
            <text
              x={x + 14}
              y={y + 48}
              fontSize={i === 2 ? 24 : 20}
              className="tabular"
              fontWeight={600}
              fill={i === 2 ? "var(--color-fg)" : "var(--color-muted)"}
            >
              {b.value}
            </text>
          </g>
        );
      })}
    </Canvas>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   5.4 — Cohort retention
   ────────────────────────────────────────────────────────────────────────── */

export function CohortGrid() {
  const cohorts = 8;
  const months = 9;
  const cell = 46;
  const gap = 3;
  const padL = 74;
  const padT = 30;
  const w = padL + months * (cell + gap);
  const h = padT + cohorts * (cell * 0.62 + gap) + 18;
  const rowH = cell * 0.62;

  // Later cohorts retain better: the social loop is denser once friend graphs
  // are already inside the product.
  const value = (c: number, m: number) => {
    if (m === 0) return 1;
    const floor = 0.3 + c * 0.028;
    const decay = Math.exp(-m / (2.1 + c * 0.34));
    return Math.max(floor, floor + (1 - floor) * decay);
  };

  return (
    <Canvas w={w} h={h}>
      {Array.from({ length: months }, (_, m) => (
        <text
          key={m}
          x={padL + m * (cell + gap) + cell / 2}
          y={padT - 10}
          textAnchor="middle"
          fontSize={9}
          className="tabular"
          fill="var(--color-faint)"
        >
          M{m}
        </text>
      ))}
      {Array.from({ length: cohorts }, (_, c) => (
        <g key={c}>
          <text
            x={padL - 12}
            y={padT + c * (rowH + gap) + rowH / 2 + 3.5}
            textAnchor="end"
            fontSize={9}
            className="tabular"
            fill="var(--color-faint)"
          >
            C{String(c + 1).padStart(2, "0")}
          </text>
          {Array.from({ length: months }, (_, m) => {
            const v = value(c, m);
            return (
              <g key={m}>
                <rect
                  x={padL + m * (cell + gap)}
                  y={padT + c * (rowH + gap)}
                  width={cell}
                  height={rowH}
                  fill="var(--color-fg)"
                  fillOpacity={0.06 + v * 0.62}
                />
                <text
                  x={padL + m * (cell + gap) + cell / 2}
                  y={padT + c * (rowH + gap) + rowH / 2 + 3.5}
                  textAnchor="middle"
                  fontSize={9}
                  className="tabular"
                  fill={v > 0.55 ? "#000" : "var(--color-muted)"}
                >
                  {Math.round(v * 100)}
                </text>
              </g>
            );
          })}
        </g>
      ))}
    </Canvas>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   6.4 — Revenue ramp
   ────────────────────────────────────────────────────────────────────────── */

const RAMP = {
  years: ["Y1", "Y2", "Y3", "Y4", "Y5"],
  // £m, illustrative model
  consumer: [0.4, 2.6, 8.1, 17.4, 29.0],
  enterprise: [0, 1.1, 6.4, 19.8, 41.5],
  data: [0, 0, 1.2, 7.6, 24.0],
};

export function RevenueRamp() {
  const w = 760;
  const h = 320;
  const padL = 54;
  const padR = 132;
  const padT = 20;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const totals = RAMP.years.map(
    (_, i) => RAMP.consumer[i] + RAMP.enterprise[i] + RAMP.data[i],
  );
  const max = 100;
  const x = (i: number) => padL + (i / (RAMP.years.length - 1)) * plotW;
  const y = (v: number) => padT + (1 - v / max) * plotH;

  const bands = [
    { key: "consumer" as const, name: "Layer 1 — Consumer", opacity: 0.5 },
    { key: "enterprise" as const, name: "Layer 2 — Enterprise", opacity: 0.3 },
    { key: "data" as const, name: "Layer 3 — Data", opacity: 0.14 },
  ];

  let running = RAMP.years.map(() => 0);

  return (
    <Canvas w={w} h={h}>
      <Frame x={padL} y={padT} w={plotW} h={plotH} rows={4} />
      {[0, 25, 50, 75, 100].map((v, i) => (
        <AxisLabel key={v} x={padL - 10} y={padT + plotH - (plotH / 4) * i + 3.5} anchor="end">
          £{v}m
        </AxisLabel>
      ))}
      {RAMP.years.map((yr, i) => (
        <AxisLabel key={yr} x={x(i)} y={h - 12} anchor="middle">
          {yr}
        </AxisLabel>
      ))}

      {bands.map((band, bi) => {
        const lower = [...running];
        running = running.map((v, i) => v + RAMP[band.key][i]);
        const upper = [...running];
        const top = upper.map((v, i) => ({ x: x(i), y: y(v) }));
        const bottom = lower.map((v, i) => ({ x: x(i), y: y(v) })).reverse();
        const d = `${smoothPath(top)} L ${bottom[0].x} ${bottom[0].y} ${smoothPath(bottom).slice(1)} Z`;
        const labelY = y((upper[4] + lower[4]) / 2);
        return (
          <g key={band.key}>
            <path d={d} fill="var(--color-fg)" fillOpacity={band.opacity} />
            <path
              className="draw"
              style={{ ["--len" as string]: pathLength(top), animationDelay: `${bi * 0.15}s` }}
              d={smoothPath(top)}
              fill="none"
              stroke="var(--color-fg)"
              strokeWidth={1.2}
            />
            <SeriesLabel x={padL + plotW + 12} y={labelY + 4} bright={bi === 1}>
              {band.name}
            </SeriesLabel>
          </g>
        );
      })}

      <text
        x={x(4)}
        y={y(totals[4]) - 12}
        textAnchor="end"
        className="tabular"
        fontSize={13}
        fontWeight={600}
        fill="var(--color-fg)"
      >
        £{totals[4].toFixed(1)}m ARR
      </text>
    </Canvas>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   7.5 — Use of funds
   ────────────────────────────────────────────────────────────────────────── */

export function UseOfFunds() {
  const rows = [
    { label: "Engineering — 4 hires", pct: 38, note: "iOS, realtime, data platform" },
    { label: "Growth — paid & creator", pct: 26, note: "friend-graph acquisition loops" },
    { label: "Enterprise GTM", pct: 18, note: "first 12 design partners" },
    { label: "Data & research", pct: 12, note: "calibration scoring, index method" },
    { label: "Compliance & legal", pct: 6, note: "no-payout structure, per market" },
  ];
  const w = 720;
  const rowH = 46;
  const h = rows.length * rowH + 16;
  const padL = 210;
  const barW = w - padL - 78;

  return (
    <Canvas w={w} h={h}>
      {rows.map((r, i) => {
        const y = i * rowH + 20;
        return (
          <g key={r.label}>
            <line x1={0} x2={w} y1={y - 14} y2={y - 14} stroke="var(--color-line)" />
            <text x={0} y={y + 2} fontSize={12.5} fontFamily="var(--font-serif)" fill="var(--color-fg)">
              {r.label}
            </text>
            <text x={0} y={y + 17} fontSize={9.5} className="tabular" fill="var(--color-faint)">
              {r.note}
            </text>
            <rect x={padL} y={y - 8} width={barW} height={12} fill="var(--color-surface-2)" />
            <rect
              x={padL}
              y={y - 8}
              width={(barW * r.pct) / 100}
              height={12}
              fill="var(--color-fg)"
              fillOpacity={0.9 - i * 0.14}
            />
            <text x={w} y={y + 2} textAnchor="end" className="tabular" fontSize={12} fill="var(--color-fg)">
              {r.pct}%
            </text>
          </g>
        );
      })}
      <line x1={0} x2={w} y1={rows.length * rowH + 6} y2={rows.length * rowH + 6} stroke="var(--color-line)" />
    </Canvas>
  );
}
