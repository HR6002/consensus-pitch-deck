import { Canvas } from "./primitives";

/**
 * Mechanism diagrams.
 *
 * Each one draws a thing the deck asserts, so that the assertion can be checked
 * by looking rather than taken on trust: where the money goes, who is allowed
 * to decide an outcome, and what the loop actually is.
 */

function Arrow({
  x1,
  y1,
  x2,
  y2,
  dashed = false,
  marching = false,
  faint = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  dashed?: boolean;
  marching?: boolean;
  faint?: boolean;
}) {
  const stroke = faint ? "var(--color-line-3)" : "var(--color-line-3)";
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={stroke}
        strokeWidth={1}
        strokeDasharray={dashed || marching ? "3 4" : undefined}
        className={marching ? "march" : undefined}
        markerEnd="url(#tip)"
      />
    </g>
  );
}

function Defs() {
  return (
    <defs>
      <marker
        id="tip"
        viewBox="0 0 8 8"
        refX="7"
        refY="4"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path d="M 0 1 L 7 4 L 0 7" fill="none" stroke="var(--color-line-3)" strokeWidth={1} />
      </marker>
    </defs>
  );
}

function Box({
  x,
  y,
  w,
  h,
  title,
  sub,
  hero = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  hero?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={4}
        fill={hero ? "var(--color-surface-2)" : "var(--color-surface)"}
        stroke={hero ? "var(--color-line-3)" : "var(--color-line-2)"}
      />
      <text
        x={x + w / 2}
        y={sub ? y + h / 2 - 4 : y + h / 2 + 4}
        textAnchor="middle"
        fontSize={12.5}
        fontFamily="var(--font-serif)"
        fontWeight={hero ? 600 : 400}
        fill="var(--color-fg)"
      >
        {title}
      </text>
      {sub ? (
        <text
          x={x + w / 2}
          y={y + h / 2 + 13}
          textAnchor="middle"
          fontSize={9.5}
          className="tabular"
          fill="var(--color-faint)"
        >
          {sub}
        </text>
      ) : null}
    </g>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   2.5 — Credits: money in, nothing out
   ────────────────────────────────────────────────────────────────────────── */

export function CreditFlow() {
  const w = 760;
  const h = 260;
  return (
    <Canvas w={w} h={h}>
      <Defs />
      <Box x={10} y={100} w={130} h={58} title="Cash in" sub="STRIPE" />
      <Arrow x1={144} y1={129} x2={196} y2={129} marching />
      <Box x={200} y={92} w={150} h={74} title="Credits minted" sub="UNLIMITED SUPPLY" hero />
      <Arrow x1={354} y1={129} x2={406} y2={129} marching />
      <Box x={410} y={92} w={150} h={74} title="Staked in markets" sub="ZERO-SUM POOLS" hero />

      {/* redistribution loop back into the pool */}
      <path
        d="M 485 170 C 485 220, 340 220, 340 172"
        fill="none"
        stroke="var(--color-line-3)"
        strokeWidth={1}
        strokeDasharray="3 4"
        className="march"
        markerEnd="url(#tip)"
      />
      <text x={412} y={236} textAnchor="middle" fontSize={10.5} fontFamily="var(--font-serif)" fill="var(--color-muted)">
        redistributed between players — never destroyed, never withdrawn
      </text>

      {/* the closed exit */}
      <Arrow x1={564} y1={129} x2={618} y2={129} />
      <g>
        <rect x={622} y={92} width={128} height={74} rx={4} fill="none" stroke="var(--color-line-2)" strokeDasharray="4 4" />
        <text x={686} y={124} textAnchor="middle" fontSize={12.5} fontFamily="var(--font-serif)" fill="var(--color-ghost)">
          Cash out
        </text>
        <text x={686} y={141} textAnchor="middle" fontSize={9.5} className="tabular" fill="var(--color-ghost)">
          DOES NOT EXIST
        </text>
        <line x1={630} y1={160} x2={742} y2={98} stroke="var(--color-line-3)" strokeWidth={1} />
      </g>

      <text x={10} y={40} fontSize={9.5} className="tabular" fill="var(--color-faint)">
        THE WHOLE MONETARY SYSTEM, ON ONE LINE
      </text>
      <text x={10} y={62} fontSize={12} fontFamily="var(--font-serif)" fill="var(--color-muted)">
        No order book. No treasury. No backing ratio. No withdrawal rail to regulate.
      </text>
    </Canvas>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   2.6 — Resolution state machine
   ────────────────────────────────────────────────────────────────────────── */

export function ResolutionMachine() {
  const w = 780;
  const h = 250;
  const y = 60;
  const bw = 132;
  const bh = 60;
  const gap = 32;
  const xs = [8, 8 + bw + gap, 8 + (bw + gap) * 2, 8 + (bw + gap) * 3];

  return (
    <Canvas w={w} h={h}>
      <Defs />
      <Box x={xs[0]} y={y} w={bw} h={bh} title="open" sub="STAKES ACCEPTED" />
      <Arrow x1={xs[0] + bw} y1={y + bh / 2} x2={xs[1] - 4} y2={y + bh / 2} />
      <text x={xs[0] + bw + gap / 2} y={y + bh / 2 - 10} textAnchor="middle" fontSize={9} className="tabular" fill="var(--color-faint)">
        CLOSES_AT
      </text>

      <Box x={xs[1]} y={y} w={bw} h={bh} title="closed" sub="AWAITING CREATOR" />
      <Arrow x1={xs[1] + bw} y1={y + bh / 2} x2={xs[2] - 4} y2={y + bh / 2} />
      <text x={xs[1] + bw + gap / 2} y={y + bh / 2 - 10} textAnchor="middle" fontSize={9} className="tabular" fill="var(--color-faint)">
        DECLARES
      </text>

      <Box x={xs[2]} y={y} w={bw} h={bh} title="declared" sub="24H CONTEST" hero />
      <Arrow x1={xs[2] + bw} y1={y + bh / 2} x2={xs[3] - 4} y2={y + bh / 2} />
      <text x={xs[2] + bw + gap / 2} y={y + bh / 2 - 10} textAnchor="middle" fontSize={9} className="tabular" fill="var(--color-faint)">
        24H
      </text>

      <Box x={xs[3]} y={y} w={bw} h={bh} title="resolved" sub="PAYOUT AT CLOSE" hero />

      {/* the two roads to invalid */}
      <Box x={xs[1] + 66} y={y + 118} w={bw} h={bh} title="invalid" sub="ALL STAKES REFUNDED" />
      <path
        d={`M ${xs[1] + 66} ${y + bh} C ${xs[1] + 40} ${y + 110}, ${xs[1] + 60} ${y + 118}, ${xs[1] + 96} ${y + 118}`}
        fill="none"
        stroke="var(--color-line-3)"
        strokeDasharray="3 4"
        markerEnd="url(#tip)"
      />
      <text x={xs[1] - 4} y={y + 104} fontSize={9} className="tabular" fill="var(--color-faint)">
        7 DAYS, NO DECLARATION
      </text>
      <path
        d={`M ${xs[2] + 66} ${y + bh} C ${xs[2] + 66} ${y + 110}, ${xs[2] + 30} ${y + 118}, ${xs[1] + 66 + bw} ${y + 138}`}
        fill="none"
        stroke="var(--color-line-3)"
        strokeDasharray="3 4"
        markerEnd="url(#tip)"
      />
      <text x={xs[2] + 74} y={y + 104} fontSize={9} className="tabular" fill="var(--color-faint)">
        &gt;50% CONTEST
      </text>

      <text x={8} y={26} fontSize={9.5} className="tabular" fill="var(--color-faint)">
        LIVE IN PRODUCTION — SETTLEMENT RUNS IN POSTGRES EVERY 10 MINUTES
      </text>
    </Canvas>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   5.1 — The zero-sum loop
   ────────────────────────────────────────────────────────────────────────── */

export function ZeroSumLoop() {
  // The canvas is wider than the ring so the side labels have somewhere to go.
  const w = 660;
  const h = 430;
  const cx = w / 2;
  const cy = h / 2;
  const r = 118;
  const nodes = [
    { a: -90, t: "Friends stake\nagainst each other", n: "01" },
    { a: 0, t: "Some end\nwith nothing", n: "02" },
    { a: 90, t: "They buy\nmore credits", n: "03" },
    { a: 180, t: "Leaders recruit\nto defend a lead", n: "04" },
  ];

  return (
    <Canvas w={w} h={h}>
      <Defs />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--color-line)" strokeDasharray="2 6" />
      <g className="orbit" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <circle cx={cx + r} cy={cy} r={3.5} fill="var(--color-fg)" />
      </g>

      {nodes.map((node) => {
        const rad = (node.a * Math.PI) / 180;
        const x = cx + Math.cos(rad) * r;
        const y = cy + Math.sin(rad) * r;
        const lines = node.t.split("\n");
        const anchor = node.a === 0 ? "start" : node.a === 180 ? "end" : "middle";
        const ox = node.a === 0 ? 18 : node.a === 180 ? -18 : 0;
        const oy = node.a === -90 ? -46 : node.a === 90 ? 26 : -8;
        return (
          <g key={node.n}>
            <circle cx={x} cy={y} r={5} fill="var(--color-bg)" stroke="var(--color-fg)" strokeWidth={1.4} />
            <text
              x={x + ox}
              y={y + oy}
              textAnchor={anchor}
              fontSize={9}
              className="tabular"
              fill="var(--color-faint)"
            >
              {node.n}
            </text>
            {lines.map((l, i) => (
              <text
                key={i}
                x={x + ox}
                y={y + oy + 14 + i * 14}
                textAnchor={anchor}
                fontSize={12}
                fontFamily="var(--font-serif)"
                fill="var(--color-fg)"
              >
                {l}
              </text>
            ))}
          </g>
        );
      })}

      <text x={cx} y={cy - 10} textAnchor="middle" fontSize={10.5} className="tabular" fill="var(--color-faint)">
        NET CREDITS CREATED
      </text>
      <text x={cx} y={cy + 22} textAnchor="middle" fontSize={32} className="tabular" fontWeight={600} fill="var(--color-fg)">
        0
      </text>
      <text x={cx} y={cy + 42} textAnchor="middle" fontSize={10.5} fontFamily="var(--font-serif)" fill="var(--color-muted)">
        per market, by construction
      </text>
    </Canvas>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   4.1 — The sensor
   ────────────────────────────────────────────────────────────────────────── */

export function SensorDiagram() {
  const w = 780;
  const h = 330;
  const left = [
    "Opening a market",
    "Sizing a stake",
    "Changing your mind",
    "Arguing in comments",
    "Declaring an outcome",
    "Contesting a call",
  ];
  const right = [
    "Probability time-series",
    "Conviction weights",
    "Belief-diffusion edges",
    "Reasoning text",
    "Ground-truth labels",
    "Trust signal on truth",
  ];

  return (
    <Canvas w={w} h={h}>
      <Defs />
      <text x={8} y={20} fontSize={9.5} className="tabular" fill="var(--color-faint)">
        WHAT THE USER DOES
      </text>
      <text x={w - 8} y={20} textAnchor="end" fontSize={9.5} className="tabular" fill="var(--color-faint)">
        WHAT IT DEPOSITS
      </text>

      {left.map((l, i) => (
        <g key={l}>
          <text x={8} y={58 + i * 44} fontSize={12.5} fontFamily="var(--font-serif)" fill="var(--color-muted)">
            {l}
          </text>
          <line
            x1={180}
            y1={54 + i * 44}
            x2={300}
            y2={h / 2}
            stroke="var(--color-line-2)"
            strokeWidth={1}
          />
        </g>
      ))}

      <rect x={302} y={h / 2 - 46} width={176} height={92} rx={5} fill="var(--color-surface-2)" stroke="var(--color-line-3)" />
      <text x={390} y={h / 2 - 16} textAnchor="middle" fontSize={9.5} className="tabular" fill="var(--color-faint)">
        THE PRODUCT
      </text>
      <text x={390} y={h / 2 + 8} textAnchor="middle" fontSize={19} fontFamily="var(--font-serif)" fontWeight={600} fill="var(--color-fg)">
        Consensus
      </text>
      <text x={390} y={h / 2 + 28} textAnchor="middle" fontSize={10.5} fontFamily="var(--font-serif)" fill="var(--color-muted)">
        the instrument
      </text>

      {right.map((l, i) => (
        <g key={l}>
          <line
            x1={480}
            y1={h / 2}
            x2={596}
            y2={54 + i * 44}
            stroke="var(--color-line-2)"
            strokeWidth={1}
          />
          <text x={604} y={58 + i * 44} fontSize={12.5} fontFamily="var(--font-serif)" fill="var(--color-fg)">
            {l}
          </text>
        </g>
      ))}
    </Canvas>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   1.2 — The forecast is the unit of decision
   ────────────────────────────────────────────────────────────────────────── */

export function DecisionLadder() {
  const rows = [
    { who: "A board", q: "Will this market still exist in five years?", stake: "the strategy" },
    { who: "A hiring manager", q: "Will this person still be here in two?", stake: "the team" },
    { who: "A product lead", q: "Will anybody use the thing we are about to build?", stake: "the roadmap" },
    { who: "A voter", q: "Will they do what they said they would do?", stake: "the country" },
    { who: "You, this morning", q: "Will it rain before I get there?", stake: "an umbrella" },
  ];
  const w = 760;
  const rowH = 52;
  const h = rows.length * rowH + 30;

  return (
    <Canvas w={w} h={h}>
      {rows.map((r, i) => {
        const y = 30 + i * rowH;
        return (
          <g key={r.who}>
            <line x1={0} x2={w} y1={y - 18} y2={y - 18} stroke="var(--color-line)" />
            <text x={0} y={y + 2} fontSize={11} className="tabular" fill="var(--color-faint)">
              {r.who.toUpperCase()}
            </text>
            <text x={186} y={y + 4} fontSize={14} fontFamily="var(--font-serif)" fill="var(--color-fg)">
              {r.q}
            </text>
            <text x={w} y={y + 2} textAnchor="end" fontSize={11} fontFamily="var(--font-serif)" fontStyle="italic" fill="var(--color-muted)">
              {r.stake}
            </text>
          </g>
        );
      })}
      <line x1={0} x2={w} y1={rows.length * rowH + 16} y2={rows.length * rowH + 16} stroke="var(--color-line)" />
    </Canvas>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   2.2 — Anatomy of a market
   ────────────────────────────────────────────────────────────────────────── */

export function MarketAnatomy() {
  const w = 1040;
  const h = 404;
  const bx = 340; // wireframe left edge
  const bw = 360;

  const call = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    label: string,
    anchor: "start" | "end" = "start",
  ) => (
    <g key={label}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--color-line-3)" strokeWidth={1} />
      <circle cx={x1} cy={y1} r={2.5} fill="var(--color-fg)" />
      <text
        x={anchor === "start" ? x2 + 10 : x2 - 10}
        y={y2 + 3.5}
        textAnchor={anchor}
        fontSize={11.5}
        fontFamily="var(--font-serif)"
        fill="var(--color-muted)"
      >
        {label}
      </text>
    </g>
  );

  return (
    <Canvas w={w} h={h}>
      {/* the wireframe */}
      <rect x={bx} y={24} width={bw} height={356} rx={6} fill="var(--color-surface)" stroke="var(--color-line-2)" />
      <line x1={bx} y1={64} x2={bx + bw} y2={64} stroke="var(--color-line)" />
      <text x={bx + 16} y={48} fontSize={12} fontFamily="var(--font-serif)" fill="var(--color-fg)">
        Will the Q3 launch ship on time?
      </text>
      <rect x={bx + 16} y={80} width={bw - 32} height={104} fill="var(--color-surface-2)" stroke="var(--color-line)" />
      <path
        d={`M ${bx + 22} 158 C ${bx + 58} 150, ${bx + 82} 122, ${bx + 120} 132 C ${bx + 162} 143, ${bx + 194} 100, ${bx + 238} 104 C ${bx + 284} 108, ${bx + 312} 90, ${bx + 338} 94`}
        fill="none"
        stroke="var(--color-fg)"
        strokeWidth={1.4}
      />
      <path
        d={`M ${bx + 22} 132 C ${bx + 64} 138, ${bx + 90} 156, ${bx + 134} 152 C ${bx + 182} 148, ${bx + 214} 166, ${bx + 256} 158 C ${bx + 298} 150, ${bx + 318} 160, ${bx + 338} 156`}
        fill="none"
        stroke="var(--color-ghost)"
        strokeWidth={1.2}
      />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={bx + 16} y={198 + i * 34} width={bw - 32} height={26} fill="var(--color-surface-2)" stroke="var(--color-line)" />
          <rect x={bx + 16} y={198 + i * 34} width={[204, 89, 36][i]} height={26} fill="var(--color-fg)" fillOpacity={[0.14, 0.09, 0.05][i]} />
          <text x={bx + 26} y={215 + i * 34} fontSize={10.5} fontFamily="var(--font-serif)" fill="var(--color-fg)">
            {["On time", "One month late", "Cancelled"][i]}
          </text>
          <text x={bx + bw - 26} y={215 + i * 34} textAnchor="end" fontSize={10.5} className="tabular" fill="var(--color-muted)">
            {["62%", "27%", "11%"][i]}
          </text>
        </g>
      ))}
      <rect x={bx + 16} y={304} width={bw - 32} height={58} fill="var(--color-surface-2)" stroke="var(--color-line)" />
      <text x={bx + 26} y={324} fontSize={10} className="tabular" fill="var(--color-faint)">
        YOUR STAKE
      </text>
      <text x={bx + 26} y={346} fontSize={16} className="tabular" fill="var(--color-fg)">
        250 CR
      </text>
      <text x={bx + bw - 26} y={346} textAnchor="end" fontSize={11} className="tabular" fill="var(--color-muted)">
        &rarr; 403 CR IF RIGHT
      </text>

      {/* callouts — left */}
      {call(bx + 16, 46, 300, 46, "A question anybody can ask", "end")}
      {call(bx + 90, 120, 300, 126, "Live implied probability, per outcome", "end")}
      {call(bx + 16, 275, 300, 262, "Every outcome is its own pool", "end")}
      {call(bx + 90, 332, 300, 344, "One tap to take a position", "end")}

      {/* callouts — right */}
      {call(bx + bw - 16, 92, 740, 78, "Realtime, over websockets")}
      {call(bx + bw - 16, 211, 740, 178, "Multi-outcome, not a binary")}
      {call(bx + 120, 249, 740, 256, "Conviction, in credits")}
      {call(bx + bw - 26, 346, 740, 340, "Payout is parimutuel — no house")}
    </Canvas>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   6.1 — Three layers
   ────────────────────────────────────────────────────────────────────────── */

export function LayerStack() {
  const w = 760;
  const h = 300;
  const layers = [
    { n: "03", t: "Data & index licensing", who: "Funds, media, research", y: 20, op: 0.05 },
    { n: "02", t: "Enterprise decision markets", who: "Teams and companies", y: 110, op: 0.09 },
    { n: "01", t: "The consumer product", who: "Friends, free, habitual", y: 200, op: 0.14 },
  ];
  return (
    <Canvas w={w} h={h}>
      <Defs />
      {layers.map((l, i) => (
        <g key={l.n}>
          <rect x={0} y={l.y} width={w - 150} height={74} rx={4} fill="var(--color-fg)" fillOpacity={l.op} stroke="var(--color-line-2)" />
          <text x={20} y={l.y + 30} fontSize={10} className="tabular" fill="var(--color-faint)">
            LAYER {l.n}
          </text>
          <text x={20} y={l.y + 54} fontSize={16} fontFamily="var(--font-serif)" fontWeight={600} fill="var(--color-fg)">
            {l.t}
          </text>
          <text x={w - 168} y={l.y + 44} textAnchor="end" fontSize={11} fontFamily="var(--font-serif)" fill="var(--color-muted)">
            {l.who}
          </text>
          {i < layers.length - 1 ? null : null}
        </g>
      ))}
      {/* the upward dependency */}
      <path
        d={`M ${w - 132} 262 L ${w - 132} 42`}
        stroke="var(--color-line-3)"
        strokeWidth={1}
        strokeDasharray="3 4"
        className="march"
        markerEnd="url(#tip)"
      />
      <text
        x={w - 118}
        y={150}
        fontSize={11}
        fontFamily="var(--font-serif)"
        fill="var(--color-muted)"
      >
        each layer is
      </text>
      <text x={w - 118} y={166} fontSize={11} fontFamily="var(--font-serif)" fill="var(--color-muted)">
        worthless without
      </text>
      <text x={w - 118} y={182} fontSize={11} fontFamily="var(--font-serif)" fill="var(--color-muted)">
        the one beneath it
      </text>
    </Canvas>
  );
}
