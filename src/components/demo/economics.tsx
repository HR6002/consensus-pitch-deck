"use client";

import { useMemo, useState } from "react";
import { smoothPath, type Pt } from "../viz/primitives";

/**
 * §5.2 — The repurchase model, driveable.
 *
 * A currency that is bought and never sold has one revenue equation, and it is
 * short enough to put on a slide and let the room push on. Every assumption is
 * a control; nothing is hidden behind the chart.
 */

const PRESETS = [
  { name: "Conservative", bust: 0.14, repurchase: 0.42, basket: 6, referral: 0.08 },
  { name: "Base", bust: 0.22, repurchase: 0.55, basket: 9, referral: 0.16 },
  { name: "Observed in v1", bust: 0.31, repurchase: 0.61, basket: 12, referral: 0.24 },
];

export function EconomicsModel() {
  const [bust, setBust] = useState(0.22);
  const [repurchase, setRepurchase] = useState(0.55);
  const [basket, setBasket] = useState(9);
  const [referral, setReferral] = useState(0.16);
  const cohort = 10_000;
  const cac = 2.4;

  const model = useMemo(() => {
    // Each month: some share of active players are cleaned out by the zero-sum
    // pools; a share of those buy again; each buyer brings some referrals.
    let active = cohort;
    const months = 24;
    const revenue: number[] = [];
    let cumulative = 0;
    for (let m = 0; m < months; m++) {
      const wiped = active * bust;
      const buyers = wiped * repurchase;
      const rev = buyers * basket;
      cumulative += rev;
      revenue.push(cumulative);
      // Non-buyers churn; buyers stay and bring friends.
      active = active - wiped + buyers + buyers * referral;
    }
    const ltv = cumulative / cohort;
    return {
      revenue,
      ltv,
      payback: cac / (ltv / 24),
      m24: cumulative,
      ratio: ltv / cac,
    };
  }, [bust, repurchase, basket, referral]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
      <div>
        <div className="flex gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.name}
              onClick={() => {
                setBust(p.bust);
                setRepurchase(p.repurchase);
                setBasket(p.basket);
                setReferral(p.referral);
              }}
              className="tabular border border-line px-2.5 py-1 text-[0.6rem] tracking-[0.08em] text-faint transition-colors hover:border-line-3 hover:text-fg"
            >
              {p.name.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="mt-5 grid gap-4">
          <Slider
            label="Players wiped out per month"
            hint="the zero-sum pools do this on their own"
            value={bust}
            min={0.05}
            max={0.45}
            step={0.01}
            format={(v) => `${(v * 100).toFixed(0)}%`}
            onChange={setBust}
          />
          <Slider
            label="Of those, who buy again"
            hint="zero credits, friends still playing"
            value={repurchase}
            min={0.15}
            max={0.85}
            step={0.01}
            format={(v) => `${(v * 100).toFixed(0)}%`}
            onChange={setRepurchase}
          />
          <Slider
            label="Average pack"
            hint="credits are bought, never sold"
            value={basket}
            min={3}
            max={25}
            step={1}
            format={(v) => `£${v.toFixed(0)}`}
            onChange={setBasket}
          />
          <Slider
            label="Friends brought per buyer"
            hint="a lead is only worth defending against people"
            value={referral}
            min={0}
            max={0.5}
            step={0.01}
            format={(v) => v.toFixed(2)}
            onChange={setReferral}
          />
        </div>
      </div>

      <div>
        <CumulativeChart series={model.revenue} />
        <div className="mt-4 grid grid-cols-2 gap-x-8 md:grid-cols-4">
          <Out k="24-month LTV" v={`£${model.ltv.toFixed(2)}`} />
          <Out k="LTV / CAC" v={`${model.ratio.toFixed(1)}×`} />
          <Out k="Payback" v={`${model.payback.toFixed(1)} mo`} />
          <Out
            k="Cohort revenue"
            v={`£${(model.m24 / 1000).toFixed(0)}k`}
          />
        </div>
        <p className="mt-4 border-t border-line pt-3 font-serif text-[0.78rem] leading-relaxed text-faint">
          A cohort of 10,000 players at £2.40 blended acquisition cost. There is
          no rake and no trading fee in this model, because there is no trade —
          every pound of it is somebody buying credits back after the pools took
          theirs.
        </p>
      </div>
    </div>
  );
}

function Slider({
  label,
  hint,
  value,
  min,
  max,
  step,
  format,
  onChange,
}: {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between">
        <span className="font-serif text-[0.88rem] text-fg">{label}</span>
        <span className="tabular text-[0.86rem] text-fg">{format(value)}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full accent-[var(--color-fg)]"
      />
      <span className="tabular block text-[0.6rem] text-ghost">{hint}</span>
    </label>
  );
}

function Out({ k, v }: { k: string; v: string }) {
  return (
    <div className="border-t border-line pt-3">
      <p className="tabular text-[1.35rem] leading-none font-semibold tracking-[-0.03em] text-fg">
        {v}
      </p>
      <p className="tabular mt-2 text-[0.58rem] tracking-[0.1em] text-faint">
        {k.toUpperCase()}
      </p>
    </div>
  );
}

function CumulativeChart({ series }: { series: number[] }) {
  const w = 520;
  const h = 200;
  const pad = 8;
  const max = Math.max(...series, 1);
  const pts: Pt[] = series.map((v, i) => ({
    x: pad + (i / (series.length - 1)) * (w - pad * 2),
    y: pad + (1 - v / max) * (h - pad * 2 - 16),
  }));
  const d = smoothPath(pts);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full select-none" role="img">
      {[0, 0.25, 0.5, 0.75, 1].map((g) => (
        <line
          key={g}
          x1={pad}
          x2={w - pad}
          y1={pad + g * (h - pad * 2 - 16)}
          y2={pad + g * (h - pad * 2 - 16)}
          stroke="var(--color-line)"
        />
      ))}
      <path
        d={`${d} L ${pts[pts.length - 1].x} ${h - pad - 16} L ${pad} ${h - pad - 16} Z`}
        fill="var(--color-fg)"
        fillOpacity={0.07}
      />
      <path d={d} fill="none" stroke="var(--color-fg)" strokeWidth={1.8} />
      <circle
        cx={pts[pts.length - 1].x}
        cy={pts[pts.length - 1].y}
        r={3}
        fill="var(--color-fg)"
      />
      <text x={pad} y={h - 3} fontSize={9} className="tabular" fill="var(--color-faint)">
        M0
      </text>
      <text
        x={w - pad}
        y={h - 3}
        textAnchor="end"
        fontSize={9}
        className="tabular"
        fill="var(--color-faint)"
      >
        M24 — CUMULATIVE COHORT REVENUE
      </text>
    </svg>
  );
}
