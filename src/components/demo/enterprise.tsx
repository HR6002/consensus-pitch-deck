"use client";

import { useMemo, useState } from "react";
import { AppFrame, Bar } from "./chrome";

/**
 * §6.2 — Layer 2, the wedge.
 *
 * A private market is not the product. The product is that the private market
 * arrives already weighted by how right these specific people have been before,
 * scored on a public corpus no internal tool has access to. The toggle is the
 * whole sales meeting: same nine people, two very different answers.
 */

type Forecaster = {
  who: string;
  role: string;
  /** Brier score on resolved public markets. Lower is better. */
  brier: number;
  resolved: number;
  says: number;
};

const TEAM: Forecaster[] = [
  { who: "r.okafor", role: "Staff eng", brier: 0.11, resolved: 214, says: 0.31 },
  { who: "m.lindqvist", role: "EM", brier: 0.14, resolved: 168, says: 0.38 },
  { who: "s.arya", role: "QA lead", brier: 0.16, resolved: 302, says: 0.29 },
  { who: "d.mensah", role: "Design", brier: 0.19, resolved: 96, says: 0.62 },
  { who: "p.whitfield", role: "PM", brier: 0.24, resolved: 74, says: 0.81 },
  { who: "a.chen", role: "Eng", brier: 0.26, resolved: 51, says: 0.74 },
  { who: "t.bello", role: "Eng", brier: 0.28, resolved: 33, says: 0.88 },
  { who: "n.harper", role: "Director", brier: 0.33, resolved: 19, says: 0.92 },
  { who: "j.ives", role: "Sales eng", brier: 0.36, resolved: 12, says: 0.85 },
];

export function EnterpriseDemo() {
  const [weighted, setWeighted] = useState(true);

  const { raw, cal } = useMemo(() => {
    const raw = TEAM.reduce((a, f) => a + f.says, 0) / TEAM.length;
    // Inverse-Brier weighting: a forecaster who has been right counts for more.
    const ws = TEAM.map((f) => 1 / Math.pow(f.brier, 1.6));
    const wsum = ws.reduce((a, b) => a + b, 0);
    const cal = TEAM.reduce((a, f, i) => a + f.says * ws[i], 0) / wsum;
    return { raw, cal };
  }, []);

  const shown = weighted ? cal : raw;

  return (
    <AppFrame
      route="/org/northbridge/markets/atlas"
      footnote={
        <>
          Same nine people, same week, same question. A headcount poll says the
          launch is fine. Weighted by who has actually been right before, it is a
          coin flip that lands badly — and the four people driving the difference
          are named.
        </>
      }
    >
      <div className="grid gap-0 md:grid-cols-[1fr_1.15fr]">
        <div className="border-line p-4 md:border-r">
          <p className="tabular text-[0.58rem] tracking-[0.12em] text-faint">
            NORTHBRIDGE · PRIVATE · NEVER LEAVES THE ORG
          </p>
          <p className="mt-3 font-serif text-[1.05rem] leading-snug text-fg">
            Will Project Atlas ship by 14 November?
          </p>

          <div className="mt-6">
            <p className="tabular text-[0.58rem] tracking-[0.12em] text-faint">
              {weighted ? "CALIBRATION-WEIGHTED" : "ONE PERSON, ONE VOTE"}
            </p>
            <p className="tabular mt-2 text-[3.4rem] leading-none font-semibold tracking-[-0.05em] text-fg">
              {(shown * 100).toFixed(0)}%
            </p>
            <p className="mt-2 font-serif text-[0.84rem] text-muted">
              probability it ships on the committed date
            </p>
            <div className="mt-4">
              <Bar pct={shown * 100} bright />
            </div>
          </div>

          <button
            onClick={() => setWeighted((v) => !v)}
            className="mt-6 w-full border border-line-3 px-4 py-2.5 font-serif text-[0.86rem] text-fg transition-colors hover:bg-surface-2"
          >
            {weighted ? "Show the raw poll" : "Apply calibration weighting"}
          </button>

          <dl className="mt-4">
            <div className="flex justify-between border-t border-line py-2">
              <dt className="font-serif text-[0.8rem] text-muted">Raw poll</dt>
              <dd className="tabular m-0 text-[0.82rem] text-fg">
                {(raw * 100).toFixed(0)}%
              </dd>
            </div>
            <div className="flex justify-between border-t border-line py-2">
              <dt className="font-serif text-[0.8rem] text-muted">
                Calibration-weighted
              </dt>
              <dd className="tabular m-0 text-[0.82rem] text-fg">
                {(cal * 100).toFixed(0)}%
              </dd>
            </div>
            <div className="flex justify-between border-t border-b border-line py-2">
              <dt className="font-serif text-[0.8rem] text-muted">
                Decision gap
              </dt>
              <dd className="tabular m-0 text-[0.82rem] text-fg">
                {Math.round((raw - cal) * 100)} pts
              </dd>
            </div>
          </dl>
        </div>

        <div className="p-4">
          <div className="tabular flex items-baseline gap-3 text-[0.58rem] tracking-[0.12em] text-faint">
            <span className="flex-1">FORECASTER</span>
            <span className="w-14 text-right">BRIER</span>
            <span className="w-14 text-right">RESOLVED</span>
            <span className="w-12 text-right">SAYS</span>
            <span className="w-12 text-right">WEIGHT</span>
          </div>
          <ul className="m-0 mt-1 list-none p-0">
            {TEAM.map((f) => {
              const w = 1 / Math.pow(f.brier, 1.6);
              const wmax = 1 / Math.pow(TEAM[0].brier, 1.6);
              const rel = weighted ? w / wmax : 1 / TEAM.length / (1 / TEAM.length);
              return (
                <li
                  key={f.who}
                  className="flex items-center gap-3 border-t border-line py-1"
                >
                  <span className="flex-1">
                    <span className="tabular block text-[0.72rem] text-fg">
                      {f.who}
                    </span>
                    <span className="tabular block text-[0.58rem] text-ghost">
                      {f.role.toUpperCase()}
                    </span>
                  </span>
                  <span className="tabular w-14 text-right text-[0.72rem] text-muted">
                    {f.brier.toFixed(2)}
                  </span>
                  <span className="tabular w-14 text-right text-[0.72rem] text-faint">
                    {f.resolved}
                  </span>
                  <span className="tabular w-12 text-right text-[0.72rem] text-fg">
                    {(f.says * 100).toFixed(0)}%
                  </span>
                  <span className="w-12">
                    <Bar pct={rel * 100} bright={weighted && w / wmax > 0.55} />
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 border-t border-line pt-3 font-serif text-[0.78rem] leading-relaxed text-faint">
            Brier scores come from these employees&rsquo; own public Consensus
            history — hundreds of resolved markets each, earned on their own
            time, before this company ever bought a seat. That history is what a
            survey tool cannot buy and cannot fake.
          </p>
        </div>
      </div>
    </AppFrame>
  );
}
