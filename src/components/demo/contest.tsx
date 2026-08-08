"use client";

import { useMemo, useState } from "react";
import { AppFrame } from "./chrome";

/**
 * §2.7 — The contest window.
 *
 * The mechanism that makes a human-declared outcome trustworthy enough to be
 * training data. The creator declares; every staker gets one vote for 24 hours;
 * a strict majority refunds the whole market. Toggle the voters and watch the
 * outcome flip — nothing here is animation, it is the rule.
 */

const VOTERS = [
  "amara",
  "dcooper",
  "priya",
  "noor",
  "j_whitfield",
  "rk",
  "sam.l",
  "tobi",
  "wren",
];

export function ContestDemo() {
  const [contested, setContested] = useState<Set<string>>(new Set(["rk"]));

  const toggle = (who: string) =>
    setContested((prev) => {
      const next = new Set(prev);
      if (next.has(who)) next.delete(who);
      else next.add(who);
      return next;
    });

  const count = contested.size;
  const threshold = Math.floor(VOTERS.length / 2) + 1;
  const overturned = count >= threshold;

  const state = useMemo(
    () =>
      overturned
        ? {
            label: "INVALID",
            headline: "Overturned. Every stake refunded.",
            body: "A strict majority of the people with money on this market did not accept the creator's call. Nobody wins, nobody loses, and the market is recorded as contested — which is itself a data point about how much the crowd trusted the declaration.",
          }
        : {
            label: "DECLARED",
            headline: "Standing. Payout when the window shuts.",
            body: "The creator's declaration holds. Nothing pays out until the twenty-four hours are up, which is what makes “funds are locked for a day” true by construction rather than by a lock somewhere that has to be remembered.",
          },
    [overturned],
  );

  return (
    <AppFrame
      route="/market/five-a-side/resolve"
      live={false}
      footnote={
        <>
          Nine people staked. Five is a strict majority. Click the sixth and the
          market invalidates — including against the creator, who does not get a
          vote in their own market.
        </>
      }
    >
      <div className="grid gap-0 md:grid-cols-[1fr_1fr]">
        <div className="border-line p-4 md:border-r">
          <div className="flex items-baseline gap-3">
            <span
              className={[
                "tabular border px-2 py-0.5 text-[0.6rem] tracking-[0.12em]",
                overturned
                  ? "border-line-3 text-fg"
                  : "border-line-2 text-faint",
              ].join(" ")}
            >
              {state.label}
            </span>
            <span className="tabular text-[0.6rem] text-faint">
              14H 22M REMAINING
            </span>
          </div>

          <p className="mt-4 font-serif text-[1.02rem] leading-snug text-fg">
            Sunday five-a-side: who took it?
          </p>
          <p className="mt-2 font-serif text-[0.84rem] leading-relaxed text-muted">
            Creator <span className="text-fg">@dcooper</span> declared{" "}
            <span className="text-fg">“Reds, by two”</span> and attached a photo
            of the whiteboard.
          </p>

          <div className="mt-4 border border-line bg-surface-2 p-3">
            <p className="tabular text-[0.58rem] tracking-[0.12em] text-faint">
              EVIDENCE
            </p>
            <div className="mt-2 flex h-24 items-center justify-center border border-line bg-bg">
              <span className="tabular text-[0.6rem] text-ghost">
                PHOTO — whiteboard.jpg
              </span>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-baseline justify-between">
              <span className="tabular text-[0.6rem] tracking-[0.12em] text-faint">
                CONTEST TALLY
              </span>
              <span className="tabular text-[0.8rem] text-fg">
                {count} / {VOTERS.length} · NEEDS {threshold}
              </span>
            </div>
            <div className="mt-2 flex gap-1">
              {VOTERS.map((v, i) => (
                <span
                  key={v}
                  className="h-2 flex-1"
                  style={{
                    background:
                      i < count ? "var(--color-fg)" : "var(--color-surface-2)",
                    outline:
                      i === threshold - 1
                        ? "1px solid var(--color-line-3)"
                        : undefined,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="p-4">
          <p className="tabular text-[0.6rem] tracking-[0.12em] text-faint">
            THE PEOPLE WITH MONEY ON IT
          </p>
          <ul className="m-0 mt-2 grid list-none grid-cols-1 gap-1 p-0 sm:grid-cols-2">
            {VOTERS.map((v) => {
              const on = contested.has(v);
              return (
                <li key={v}>
                  <button
                    onClick={() => toggle(v)}
                    className={[
                      "flex w-full items-center justify-between border px-2.5 py-1.5 text-left transition-colors",
                      on
                        ? "border-line-3 bg-surface-2 text-fg"
                        : "border-line text-muted hover:border-line-2",
                    ].join(" ")}
                  >
                    <span className="tabular text-[0.72rem]">@{v}</span>
                    <span className="tabular text-[0.58rem] tracking-[0.08em]">
                      {on ? "CONTESTED" : "ACCEPTS"}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div
            key={String(overturned)}
            className="flash mt-4 border-l border-line-3 py-3 pl-4"
          >
            <p className="font-serif text-[1rem] leading-snug font-semibold text-fg">
              {state.headline}
            </p>
            <p className="mt-2 font-serif text-[0.84rem] leading-relaxed text-muted">
              {state.body}
            </p>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
