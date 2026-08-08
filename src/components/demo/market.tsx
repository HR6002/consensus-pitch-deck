"use client";

import { useEffect, useMemo, useState } from "react";
import { AppFrame } from "./chrome";
import { noise, smoothPath, type Pt } from "../viz/primitives";

/**
 * §2.4 — Taking a position.
 *
 * The working model, not a mock-up. Pools are parimutuel: an outcome's implied
 * probability is its share of the pool, and a winning stake takes its share of
 * the whole pool. Move the slider and both numbers move the way they move in
 * the product, including the part investors always ask about — that a large
 * stake moves the price against itself.
 */

const OUTCOMES = ["Ships on time", "Slips one month", "Cancelled"] as const;
const INITIAL_POOLS = [12_400, 7_300, 3_100];
const HISTORY_LEN = 44;

type Pools = number[];

const probs = (pools: Pools) => {
  const total = pools.reduce((a, b) => a + b, 0);
  return pools.map((p) => p / total);
};

/** Deterministic opening history, so the chart is identical on server and client. */
function seedHistory(): number[][] {
  return Array.from({ length: HISTORY_LEN }, (_, i) => {
    const t = i / (HISTORY_LEN - 1);
    const a = 0.38 + 0.2 * t + noise(i * 2.7) * 0.05;
    const b = 0.4 - 0.09 * t + noise(i * 5.3) * 0.045;
    const c = 0.22 - 0.09 * t + noise(i * 8.1) * 0.03;
    const s = a + b + c;
    return [a / s, b / s, c / s];
  });
}

/** Pools and their recorded history move together, so they are one state. */
type Book = { pools: Pools; history: number[][] };

/** Apply a stake to the book and record the resulting probabilities. */
function stake(book: Book, outcome: number, amount: number): Book {
  const pools = book.pools.map((v, i) => (i === outcome ? v + amount : v));
  return { pools, history: [...book.history.slice(1), probs(pools)] };
}

export function MarketDemo() {
  const [book, setBook] = useState<Book>(() => ({
    pools: INITIAL_POOLS,
    history: seedHistory(),
  }));
  const [pick, setPick] = useState(0);
  const [size, setSize] = useState(250);
  const [balance, setBalance] = useState(4_820);
  const [ticket, setTicket] = useState<{
    outcome: string;
    size: number;
    payout: number;
  } | null>(null);

  // Other people keep staking while you decide. The drift is deterministic in
  // the step counter, so the figure is reproducible for anyone driving the deck
  // twice — and it is applied inside the updater, never as an effect body.
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    let step = 0;
    const id = window.setInterval(() => {
      step += 1;
      const which = Math.abs(Math.round(noise(step * 11.3) * 3)) % 3;
      const amount = 60 + Math.abs(Math.round(noise(step * 4.1) * 900));
      setBook((b) => stake(b, which, amount));
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  const { pools, history } = book;
  const p = probs(pools);
  const total = pools.reduce((a, b) => a + b, 0);

  // Parimutuel: your stake joins the pool, then takes its share of the whole.
  const after = useMemo(() => {
    const next = pools.map((v, i) => (i === pick ? v + size : v));
    const nextTotal = next.reduce((a, b) => a + b, 0);
    const payout = (size * nextTotal) / next[pick];
    return {
      prob: next[pick] / nextTotal,
      payout,
      multiple: payout / size,
    };
  }, [pools, pick, size]);

  function place() {
    setBook((b) => stake(b, pick, size));
    setBalance((b) => Math.max(0, b - size));
    setTicket({
      outcome: OUTCOMES[pick],
      size,
      payout: Math.round(after.payout),
    });
  }

  return (
    <AppFrame
      route="/market/q3-launch"
      footnote={
        <>
          Drag the stake. The implied probability moves against you as you buy
          into an outcome, and the return per credit falls with it — the same
          pool arithmetic the production app runs, with no house on the other
          side of it.
        </>
      }
    >
      <div className="grid gap-0 md:grid-cols-[1.35fr_1fr]">
        {/* ── Chart side ─────────────────────────────────────────────── */}
        <div className="border-line p-4 md:border-r">
          <p className="font-serif text-[1.05rem] leading-snug text-fg">
            Will the Q3 launch ship on time?
          </p>
          <p className="tabular mt-1.5 text-[0.6rem] tracking-[0.1em] text-faint">
            OPENED BY @eng-leads · CLOSES IN 26D · {total.toLocaleString("en-GB")} CR
            POOL
          </p>

          <ProbabilityChart history={history} />

          <ul className="m-0 mt-3 list-none p-0">
            {OUTCOMES.map((name, i) => (
              <li
                key={name}
                className="flex items-center gap-3 border-t border-line py-2"
              >
                <span
                  className="block h-px w-5"
                  style={{
                    background: [
                      "var(--color-fg)",
                      "var(--color-muted)",
                      "var(--color-ghost)",
                    ][i],
                  }}
                />
                <span className="font-serif text-[0.86rem] text-fg">{name}</span>
                <span className="tabular ml-auto text-[0.86rem] text-fg">
                  {(p[i] * 100).toFixed(1)}%
                </span>
                <span className="tabular w-20 text-right text-[0.68rem] text-faint">
                  {Math.round(pools[i]).toLocaleString("en-GB")} CR
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Stake side ─────────────────────────────────────────────── */}
        <div className="p-4">
          <div className="flex items-baseline justify-between">
            <p className="tabular text-[0.6rem] tracking-[0.12em] text-faint">
              TAKE A POSITION
            </p>
            <p className="tabular text-[0.68rem] text-muted">
              BAL {balance.toLocaleString("en-GB")} CR
            </p>
          </div>

          <div className="mt-3 grid gap-1.5">
            {OUTCOMES.map((name, i) => (
              <button
                key={name}
                onClick={() => setPick(i)}
                className={[
                  "flex items-center justify-between border px-3 py-2 text-left transition-colors",
                  i === pick
                    ? "border-line-3 bg-surface-2 text-fg"
                    : "border-line text-muted hover:border-line-2 hover:text-fg",
                ].join(" ")}
              >
                <span className="font-serif text-[0.86rem]">{name}</span>
                <span className="tabular text-[0.76rem]">
                  {(p[i] * 100).toFixed(0)}%
                </span>
              </button>
            ))}
          </div>

          <div className="mt-4">
            <div className="flex items-baseline justify-between">
              <span className="tabular text-[0.6rem] tracking-[0.12em] text-faint">
                STAKE
              </span>
              <span className="tabular text-[1.05rem] text-fg">
                {size.toLocaleString("en-GB")} CR
              </span>
            </div>
            <input
              type="range"
              min={25}
              max={4000}
              step={25}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              aria-label="Stake size in credits"
              className="mt-2 w-full accent-[var(--color-fg)]"
            />
            <div className="tabular mt-1 flex justify-between text-[0.58rem] text-ghost">
              <span>25</span>
              <span>4,000</span>
            </div>
          </div>

          <dl className="mt-4 grid gap-0">
            <Row
              k="Implied probability"
              v={`${(p[pick] * 100).toFixed(1)}% → ${(after.prob * 100).toFixed(1)}%`}
            />
            <Row
              k="Return if right"
              v={`${Math.round(after.payout).toLocaleString("en-GB")} CR`}
            />
            <Row k="Per credit" v={`×${after.multiple.toFixed(2)}`} />
          </dl>

          <button
            onClick={place}
            disabled={size > balance}
            className="mt-4 w-full border border-line-3 bg-fg px-4 py-2.5 font-serif text-[0.9rem] font-semibold text-black transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-30"
          >
            Stake {size.toLocaleString("en-GB")} on {OUTCOMES[pick]}
          </button>

          {ticket ? (
            <p
              key={`${ticket.outcome}-${ticket.size}-${balance}`}
              className="flash tabular mt-3 border border-line px-3 py-2 text-[0.66rem] leading-relaxed text-muted"
            >
              POSITION OPEN — {ticket.size.toLocaleString("en-GB")} CR ON{" "}
              {ticket.outcome.toUpperCase()} · SETTLES{" "}
              {ticket.payout.toLocaleString("en-GB")} CR IF DECLARED AND
              UNCONTESTED
            </p>
          ) : null}
        </div>
      </div>
    </AppFrame>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between border-t border-line py-2">
      <dt className="font-serif text-[0.8rem] text-muted">{k}</dt>
      <dd className="tabular m-0 text-[0.82rem] text-fg">{v}</dd>
    </div>
  );
}

function ProbabilityChart({ history }: { history: number[][] }) {
  const w = 480;
  const h = 150;
  const padL = 4;
  const padR = 38;
  const plotW = w - padL - padR;

  const series = [0, 1, 2].map((oi) =>
    history.map<Pt>((row, i) => ({
      x: padL + (i / (history.length - 1)) * plotW,
      y: 8 + (1 - row[oi]) * (h - 24),
    })),
  );

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mt-3 w-full select-none" role="img">
      {[0, 0.25, 0.5, 0.75, 1].map((g) => (
        <line
          key={g}
          x1={padL}
          x2={padL + plotW}
          y1={8 + g * (h - 24)}
          y2={8 + g * (h - 24)}
          stroke="var(--color-line)"
        />
      ))}
      {series.map((pts, i) => {
        const last = pts[pts.length - 1];
        return (
          <g key={i}>
            <path
              d={smoothPath(pts)}
              fill="none"
              stroke={
                ["var(--color-fg)", "var(--color-muted)", "var(--color-ghost)"][i]
              }
              strokeWidth={i === 0 ? 1.6 : 1.2}
              strokeLinecap="round"
            />
            <circle
              cx={last.x}
              cy={last.y}
              r={i === 0 ? 2.6 : 2}
              fill={
                ["var(--color-fg)", "var(--color-muted)", "var(--color-ghost)"][i]
              }
            />
            <text
              x={last.x + 6}
              y={last.y + 3.5}
              fontSize={9.5}
              className="tabular"
              fill={
                ["var(--color-fg)", "var(--color-muted)", "var(--color-ghost)"][i]
              }
            >
              {(history[history.length - 1][i] * 100).toFixed(0)}%
            </text>
          </g>
        );
      })}
    </svg>
  );
}
