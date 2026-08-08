"use client";

import { useCallback, useEffect, useState } from "react";
import { SLIDES, SLIDE_COUNT, contents } from "@/lib/deck";

/**
 * Deck navigation.
 *
 * A hairline progress bar at the top, a tick rail down the right edge, and a
 * contents overlay on `c`. Arrow keys, space and Page keys move a whole slide
 * at a time, because a deck that scrolls freely reads as a web page and a deck
 * that snaps reads as a talk.
 */
export function Nav() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const nodes = SLIDES.map((s) => document.getElementById(s.id)).filter(
      (n): n is HTMLElement => Boolean(n),
    );
    if (!nodes.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        // The slide covering the middle of the viewport is the current one.
        let best: { i: number; ratio: number } | null = null;
        for (const e of entries) {
          const i = nodes.indexOf(e.target as HTMLElement);
          if (i < 0) continue;
          if (!best || e.intersectionRatio > best.ratio) {
            best = { i, ratio: e.intersectionRatio };
          }
        }
        if (best && best.ratio > 0.25) setActive(best.i);
      },
      { threshold: [0.25, 0.5, 0.75] },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const goto = useCallback((i: number) => {
    const clamped = Math.max(0, Math.min(SLIDE_COUNT - 1, i));
    document
      .getElementById(SLIDES[clamped].id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;

      if (e.key === "Escape") return setOpen(false);
      if (e.key === "c" || e.key === "C") return setOpen((v) => !v);

      const forward = ["ArrowRight", "ArrowDown", "PageDown", " "];
      const back = ["ArrowLeft", "ArrowUp", "PageUp"];
      if (forward.includes(e.key)) {
        e.preventDefault();
        setOpen(false);
        goto(active + 1);
      } else if (back.includes(e.key)) {
        e.preventDefault();
        setOpen(false);
        goto(active - 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        goto(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goto(SLIDE_COUNT - 1);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, goto]);

  const pct = ((active + 1) / SLIDE_COUNT) * 100;

  return (
    <>
      <div className="no-print fixed inset-x-0 top-0 z-50 h-px bg-line">
        <div
          className="h-px bg-fg transition-[width] duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Tick rail */}
      <nav
        aria-label="Slides"
        className="no-print fixed top-1/2 right-3 z-40 hidden -translate-y-1/2 flex-col items-end gap-[5px] lg:flex"
      >
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goto(i)}
            aria-label={s.title}
            className="group flex h-[7px] items-center"
          >
            <span
              className={[
                "block h-px transition-all duration-300",
                i === active
                  ? "w-5 bg-fg"
                  : s.section === null
                    ? "w-3 bg-line-3 group-hover:bg-muted"
                    : "w-2 bg-line-2 group-hover:bg-muted",
              ].join(" ")}
            />
          </button>
        ))}
      </nav>

      {/* Contents key */}
      <button
        onClick={() => setOpen(true)}
        className="no-print fixed bottom-6 left-[6vw] z-40 hidden items-center gap-2 border border-line bg-surface/80 px-3 py-1.5 backdrop-blur transition-colors hover:border-line-3 md:left-[8vw] md:flex"
      >
        <span className="smallcaps">Contents</span>
        <kbd className="tabular border border-line-2 px-1 text-[0.6rem] text-faint">
          C
        </kbd>
      </button>

      {open ? (
        <ContentsOverlay
          onClose={() => setOpen(false)}
          onPick={(id) => {
            setOpen(false);
            document
              .getElementById(id)
              ?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        />
      ) : null}
    </>
  );
}

function ContentsOverlay({
  onClose,
  onPick,
}: {
  onClose: () => void;
  onPick: (id: string) => void;
}) {
  const groups = contents();
  return (
    <div
      className="no-print fixed inset-0 z-50 overflow-y-auto bg-bg/96 px-[6vw] py-16 backdrop-blur-md md:px-[8vw]"
      onClick={onClose}
    >
      <div
        className="mx-auto max-w-[1100px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-10 flex items-baseline justify-between border-b border-line-2 pb-4">
          <h2 className="font-serif text-3xl font-semibold">Contents</h2>
          <button onClick={onClose} className="smallcaps hover:text-fg">
            Close · Esc
          </button>
        </div>
        <div className="grid gap-x-14 gap-y-9 md:grid-cols-2">
          {groups.map(({ part, entries }) => (
            <section key={part.numeral}>
              <p className="smallcaps mb-3">
                Part {part.numeral} — {part.title}
              </p>
              <ul className="m-0 list-none p-0">
                {entries.map((e) => (
                  <li key={e.id}>
                    <button
                      onClick={() => onPick(e.id)}
                      className="flex w-full items-baseline gap-3 border-b border-line py-2 text-left transition-colors hover:text-fg"
                    >
                      <span className="tabular w-8 shrink-0 text-[0.7rem] text-faint">
                        {e.section}
                      </span>
                      <span className="font-serif text-[0.95rem] text-muted transition-colors hover:text-fg">
                        {e.title}
                      </span>
                      <span className="tabular ml-auto text-[0.68rem] text-ghost">
                        {String(e.page).padStart(2, "0")}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
