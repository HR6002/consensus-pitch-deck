"use client";

import { useState } from "react";

/**
 * §4.2 — What one resolved market leaves behind.
 *
 * Investors ask what "the data" actually is. This is what it is: one row, six
 * ways, all of it generated as a by-product of people enjoying themselves.
 */

const FIELDS = [
  {
    k: "question",
    v: '"Will the Q3 launch ship on time?"',
    note: "Asked by a person about their own life or work — not selected by a research team.",
  },
  {
    k: "belief_series",
    v: "[ 0.38 → 0.41 → 0.36 → … → 0.62 ] · 2,914 revisions",
    note: "The full path of the crowd's probability, not one point on it. This is the field nobody else has.",
  },
  {
    k: "conviction",
    v: "22,800 CR staked across 61 forecasters · median 180 CR",
    note: "A sized answer. Five credits and five hundred credits are different statements.",
  },
  {
    k: "social_edges",
    v: "61 stakers · 118 friend edges · 9 influence cascades",
    note: "Who moved after whom. Belief diffusion, observed rather than inferred.",
  },
  {
    k: "reasoning",
    v: "37 comments attached to positions · 8,400 words",
    note: "The why, in the forecaster's own words, timestamped against their stake.",
  },
  {
    k: "resolution",
    v: 'declared "Ships on time" · contested 2/61 · resolved',
    note: "Ground truth, plus a record of how much the crowd trusted the person who called it.",
  },
  {
    k: "scoring",
    v: "61 Brier updates written · corpus n = 1,284,551",
    note: "Every participant's track record moves. This is the compounding part.",
  },
];

export function RecordAnatomy() {
  const [open, setOpen] = useState<string | null>("belief_series");

  return (
    <div className="overflow-hidden rounded-lg border border-line-2 bg-surface">
      <div className="flex items-baseline gap-3 border-b border-line bg-surface-2 px-4 py-2.5">
        <span className="tabular text-[0.62rem] tracking-[0.1em] text-faint">
          RESOLVED_MARKET
        </span>
        <span className="tabular text-[0.62rem] text-ghost">
          #8f21c4 · 26 DAYS OPEN
        </span>
      </div>
      <ul className="m-0 list-none p-0">
        {FIELDS.map((f) => {
          const isOpen = open === f.k;
          return (
            <li key={f.k} className="border-b border-line last:border-b-0">
              <button
                onClick={() => setOpen(isOpen ? null : f.k)}
                className="flex w-full items-baseline gap-4 px-4 py-2.5 text-left transition-colors hover:bg-surface-2"
              >
                <span className="tabular w-36 shrink-0 text-[0.7rem] text-muted">
                  {f.k}
                </span>
                <span className="tabular flex-1 text-[0.72rem] text-fg">
                  {f.v}
                </span>
                <span className="tabular text-[0.6rem] text-ghost">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              {isOpen ? (
                <p className="border-t border-line px-4 py-2.5 pl-[10.5rem] font-serif text-[0.82rem] leading-relaxed text-muted">
                  {f.note}
                </p>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
