"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * The frame every in-deck demo sits in.
 *
 * These are working replicas of the product's own surfaces, built in the deck
 * rather than screenshotted, so a slide can be driven live in a room: the
 * numbers actually move, the maths is the product's parimutuel maths, and
 * nothing goes stale between here and the next release.
 */
export function AppFrame({
  route,
  children,
  live = true,
  footnote,
}: {
  route: string;
  children: ReactNode;
  live?: boolean;
  footnote?: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-line-2 bg-surface">
      <div className="flex items-center gap-3 border-b border-line bg-surface-2 px-4 py-2.5">
        <span className="font-serif text-[0.82rem] font-semibold tracking-tight text-fg">
          Consensus
        </span>
        <span className="tabular text-[0.62rem] tracking-[0.1em] text-ghost">
          {route}
        </span>
        <span className="ml-auto flex items-center gap-1.5">
          {live ? (
            <>
              <span className="live-dot block h-1.5 w-1.5 rounded-full bg-fg" />
              <span className="tabular text-[0.6rem] tracking-[0.12em] text-faint">
                LIVE
              </span>
            </>
          ) : null}
        </span>
      </div>
      <div className="bg-bg">{children}</div>
      {footnote ? (
        <div className="border-t border-line bg-surface-2 px-4 py-2">
          <p className="font-serif text-[0.74rem] leading-snug text-faint">
            {footnote}
          </p>
        </div>
      ) : null}
    </div>
  );
}

/** A deterministic clock that only starts once mounted, so SSR stays stable. */
export function useTick(ms: number, enabled = true) {
  const [tick, setTick] = useState(0);
  const paused = useRef(false);

  useEffect(() => {
    if (!enabled) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const onVis = () => {
      paused.current = document.hidden;
    };
    document.addEventListener("visibilitychange", onVis);
    const id = window.setInterval(() => {
      if (!paused.current) setTick((t) => t + 1);
    }, ms);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [ms, enabled]);

  return tick;
}

export function Pill({
  children,
  active = false,
}: {
  children: ReactNode;
  active?: boolean;
}) {
  return (
    <span
      className={[
        "tabular rounded-full border px-2 py-0.5 text-[0.6rem] tracking-[0.1em]",
        active
          ? "border-line-3 text-fg"
          : "border-line-2 text-faint",
      ].join(" ")}
    >
      {children}
    </span>
  );
}

export function Bar({ pct, bright = false }: { pct: number; bright?: boolean }) {
  return (
    <div className="h-1 w-full overflow-hidden bg-surface-2">
      <div
        className="h-1 transition-[width] duration-700 ease-out"
        style={{
          width: `${Math.max(1, Math.min(100, pct))}%`,
          background: bright ? "var(--color-fg)" : "var(--color-line-3)",
        }}
      />
    </div>
  );
}
