"use client";

import { useMemo } from "react";
import { AppFrame, Bar, Pill, useTick } from "./chrome";
import { noise } from "../viz/primitives";

/**
 * §2.3 — The feed.
 *
 * The point of this slide is breadth: the questions are personal, local and
 * numerous, which is precisely the corpus an exchange listing forty contracts
 * cannot produce. The probabilities drift on a clock so the room can see that
 * a feed of markets is a feed of moving numbers, not a list of polls.
 */

type Market = {
  q: string;
  who: string;
  closes: string;
  stakers: number;
  vol: number;
  outcomes: { name: string; p: number }[];
  tag: string;
};

const MARKETS: Market[] = [
  {
    q: "Will Maya actually run the marathon in under four hours?",
    who: "@dcooper",
    closes: "3d",
    stakers: 34,
    vol: 18_400,
    tag: "FRIENDS",
    outcomes: [
      { name: "Under 4:00", p: 0.41 },
      { name: "4:00 – 4:30", p: 0.38 },
      { name: "Over 4:30", p: 0.21 },
    ],
  },
  {
    q: "Does the Camden lease get signed before the end of the month?",
    who: "@northbridge",
    closes: "11d",
    stakers: 12,
    vol: 62_100,
    tag: "PRIVATE · TEAM",
    outcomes: [
      { name: "Signed", p: 0.58 },
      { name: "Slips", p: 0.42 },
    ],
  },
  {
    q: "Will our Q3 release ship without a rollback?",
    who: "@eng-leads",
    closes: "26d",
    stakers: 61,
    vol: 140_900,
    tag: "PRIVATE · ORG",
    outcomes: [
      { name: "Clean ship", p: 0.34 },
      { name: "Ships, one hotfix", p: 0.47 },
      { name: "Rolled back", p: 0.19 },
    ],
  },
  {
    q: "Sam says he'll be at the airport by six. Will he?",
    who: "@priya",
    closes: "9h",
    stakers: 21,
    vol: 4_250,
    tag: "FRIENDS",
    outcomes: [
      { name: "On time", p: 0.23 },
      { name: "Late", p: 0.77 },
    ],
  },
];

const TAPE = [
  { who: "amara", act: "staked 500 on", what: "Under 4:00" },
  { who: "j_whitfield", act: "opened", what: "Will the pitch land?" },
  { who: "rk", act: "contested", what: "Camden lease" },
  { who: "noor", act: "staked 1,200 on", what: "Ships, one hotfix" },
  { who: "dcooper", act: "resolved", what: "Sunday five-a-side" },
  { who: "priya", act: "staked 75 on", what: "Late" },
];

export function FeedDemo() {
  const tick = useTick(2600);

  const drifted = useMemo(
    () =>
      MARKETS.map((m, mi) => {
        const raw = m.outcomes.map(
          (o, oi) => o.p + noise(tick * 7.3 + mi * 13 + oi * 3.1) * 0.055,
        );
        const clamped = raw.map((v) => Math.max(0.04, v));
        const sum = clamped.reduce((a, b) => a + b, 0);
        return {
          ...m,
          vol: m.vol + tick * (37 + mi * 11),
          stakers: m.stakers + Math.floor(tick / (3 + mi)),
          outcomes: m.outcomes.map((o, oi) => ({
            ...o,
            p: clamped[oi] / sum,
          })),
        };
      }),
    [tick],
  );

  const tapeItem = TAPE[tick % TAPE.length];

  return (
    <AppFrame
      route="/feed"
      footnote={
        <>
          Four markets, four different reasons to open the app — a friend&rsquo;s
          promise, a lease, a release, an airport run. Three of them would never
          be listed on an exchange, and all four resolve.
        </>
      }
    >
      <div className="flex items-center gap-3 border-b border-line px-4 py-2">
        <Pill active>All</Pill>
        <Pill>Friends</Pill>
        <Pill>Private</Pill>
        <Pill>Closing soon</Pill>
        <div className="ml-auto overflow-hidden">
          <p
            key={tick}
            className="tape-in tabular text-right text-[0.62rem] whitespace-nowrap text-faint"
          >
            <span className="text-muted">@{tapeItem.who}</span> {tapeItem.act}{" "}
            <span className="text-fg">{tapeItem.what}</span>
          </p>
        </div>
      </div>

      <ul className="m-0 list-none p-0">
        {drifted.map((m) => (
          <li key={m.q} className="border-b border-line px-4 py-3.5 last:border-b-0">
            <div className="flex items-baseline gap-3">
              <p className="font-serif text-[0.95rem] leading-snug text-fg">
                {m.q}
              </p>
              <span className="tabular ml-auto shrink-0 text-[0.58rem] tracking-[0.1em] text-ghost">
                {m.tag}
              </span>
            </div>

            <div className="mt-3 grid gap-2 md:grid-cols-3">
              {m.outcomes.map((o, i) => (
                <div key={o.name}>
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-[0.8rem] text-muted">
                      {o.name}
                    </span>
                    <span className="tabular text-[0.8rem] text-fg">
                      {(o.p * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="mt-1.5">
                    <Bar pct={o.p * 100} bright={i === 0} />
                  </div>
                </div>
              ))}
            </div>

            <div className="tabular mt-3 flex gap-5 text-[0.62rem] text-faint">
              <span>{m.who}</span>
              <span>{m.stakers} STAKERS</span>
              <span>{m.vol.toLocaleString("en-GB")} CR POOL</span>
              <span className="ml-auto">CLOSES IN {m.closes}</span>
            </div>
          </li>
        ))}
      </ul>
    </AppFrame>
  );
}
