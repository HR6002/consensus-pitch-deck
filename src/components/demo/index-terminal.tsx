"use client";

import { AppFrame, useTick } from "./chrome";
import { noise, smoothPath, type Pt } from "../viz/primitives";

/**
 * §6.3 — Layer 3, the index.
 *
 * What the corpus becomes when it is sold rather than played: a small number of
 * continuously-updating, calibration-weighted probabilities over questions that
 * a fund, a newsroom or a policy team would pay to have a running number on.
 */

const SERIES = [
  { code: "CNS.UK.SPEND", name: "UK household spend, next quarter", base: 0.42, drift: 0.9, n: 18_400 },
  { code: "CNS.LAB.HIRE", name: "Net hiring intent, tech, 90d", base: 0.31, drift: -1.4, n: 12_100 },
  { code: "CNS.SHIP.Q4", name: "Shipping-on-time index, software", base: 0.55, drift: 0.4, n: 31_900 },
  { code: "CNS.RENT.LDN", name: "London rents up, next 6m", base: 0.71, drift: 1.8, n: 9_640 },
  { code: "CNS.TRUST.GOV", name: "Policy follow-through index", base: 0.24, drift: -0.6, n: 22_750 },
];

export function IndexTerminal() {
  const tick = useTick(1900);

  return (
    <AppFrame
      route="api.consensus.solar/v1/index"
      footnote={
        <>
          Not sentiment — sentiment is what everybody already sells. These are
          probabilities, weighted by proven forecasters, marked against outcomes
          that actually resolved. The methodology is the product; the corpus is
          the barrier.
        </>
      }
    >
      <div className="tabular flex items-baseline gap-4 border-b border-line px-4 py-2 text-[0.58rem] tracking-[0.12em] text-faint">
        <span className="w-32">SERIES</span>
        <span className="flex-1">QUESTION</span>
        <span className="w-24 text-right">FORECASTERS</span>
        <span className="w-16 text-right">LEVEL</span>
        <span className="w-16 text-right">1D</span>
        <span className="w-24 text-right">30D</span>
      </div>

      <ul className="m-0 list-none p-0">
        {SERIES.map((s, si) => {
          const wobble = noise(tick * 3.1 + si * 9.7) * 0.018;
          const level = Math.max(0.02, Math.min(0.98, s.base + wobble));
          const change = s.drift + noise(tick * 5.3 + si * 2.2) * 0.6;
          return (
            <li
              key={s.code}
              className="flex items-center gap-4 border-b border-line px-4 py-2.5 last:border-b-0"
            >
              <span className="tabular w-32 text-[0.72rem] text-fg">
                {s.code}
              </span>
              <span className="flex-1 font-serif text-[0.84rem] text-muted">
                {s.name}
              </span>
              <span className="tabular w-24 text-right text-[0.68rem] text-faint">
                {(s.n + tick * 3).toLocaleString("en-GB")}
              </span>
              <span
                key={`${s.code}-${(level * 1000).toFixed(0)}`}
                className="tabular w-16 text-right text-[0.86rem] text-fg"
              >
                {(level * 100).toFixed(1)}
              </span>
              <span
                className="tabular w-16 text-right text-[0.72rem]"
                style={{
                  color: change >= 0 ? "var(--color-fg)" : "var(--color-ghost)",
                }}
              >
                {change >= 0 ? "+" : ""}
                {change.toFixed(1)}
              </span>
              <span className="w-24">
                <Spark seed={si} tick={tick} rising={s.drift > 0} />
              </span>
            </li>
          );
        })}
      </ul>
    </AppFrame>
  );
}

function Spark({
  seed,
  tick,
  rising,
}: {
  seed: number;
  tick: number;
  rising: boolean;
}) {
  const n = 26;
  const pts: Pt[] = Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1);
    const trend = rising ? t * 0.5 : (1 - t) * 0.5;
    const v = 0.25 + trend + noise(i * 4.4 + seed * 17 + tick) * 0.16;
    return { x: (i / (n - 1)) * 92, y: 22 - v * 20 };
  });
  return (
    <svg viewBox="0 0 92 26" className="w-full" role="img">
      <path
        d={smoothPath(pts)}
        fill="none"
        stroke={rising ? "var(--color-fg)" : "var(--color-ghost)"}
        strokeWidth={1.1}
      />
    </svg>
  );
}
