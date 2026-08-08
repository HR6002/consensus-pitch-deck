"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { SLIDE_COUNT, slideMeta } from "@/lib/deck";

/**
 * One page of the deck.
 *
 * A slide is a full-viewport spread with a running head, a folio, and a body
 * that is held to a book measure. It adds `in-view` to itself the first time it
 * is more than a third on screen, which is what starts every drawn line and
 * staged fade inside it — so a chart animates when it is reached rather than
 * silently playing to an empty room.
 */
export function Slide({
  id,
  children,
  align = "center",
  wide = false,
}: {
  id: string;
  children: ReactNode;
  align?: "center" | "top";
  wide?: boolean;
}) {
  const meta = slideMeta(id);
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setSeen(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.28 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      data-slide={meta.page}
      className={[
        "relative flex min-h-screen w-full flex-col border-b border-line px-[6vw] py-14 md:px-[8vw] md:py-16",
        align === "center" ? "justify-center" : "justify-start pt-24",
        seen ? "in-view" : "",
      ].join(" ")}
    >
      <RunningHead head={meta.head} section={meta.section} />
      <div
        className={[
          "mx-auto w-full",
          wide ? "max-w-[1180px]" : "max-w-[980px]",
        ].join(" ")}
      >
        {children}
      </div>
      <Folio page={meta.page} part={meta.part} />
    </section>
  );
}

function RunningHead({
  head,
  section,
}: {
  head: string;
  section: string | null;
}) {
  return (
    <div className="no-print pointer-events-none absolute inset-x-0 top-7 flex justify-between px-[6vw] md:px-[8vw]">
      <span className="smallcaps">{head}</span>
      <span className="smallcaps">{section ? `§ ${section}` : " "}</span>
    </div>
  );
}

function Folio({ page, part }: { page: number; part: string | null }) {
  return (
    <div className="no-print pointer-events-none absolute inset-x-0 bottom-7 flex justify-between px-[6vw] md:px-[8vw]">
      <span className="smallcaps tabular">
        {String(page).padStart(2, "0")} / {SLIDE_COUNT}
      </span>
      <span className="smallcaps">
        {part ? `Part ${part}` : "consensus.solar"}
      </span>
    </div>
  );
}

/* ── Headings ──────────────────────────────────────────────────────────── */

export function Display({ children }: { children: ReactNode }) {
  return (
    <h1 className="reveal font-serif text-[clamp(2.6rem,6vw,5.2rem)] leading-[1.02] font-semibold tracking-[-0.025em] text-balance">
      {children}
    </h1>
  );
}

export function Heading({
  children,
  eyebrow,
}: {
  children: ReactNode;
  eyebrow?: string;
}) {
  return (
    <header className="reveal mb-6">
      {eyebrow ? <p className="smallcaps mb-4">{eyebrow}</p> : null}
      <h2 className="font-serif text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.06] font-semibold tracking-[-0.022em] text-balance">
        {children}
      </h2>
    </header>
  );
}

export function Lede({ children }: { children: ReactNode }) {
  return (
    <p className="reveal max-w-[62ch] font-serif text-[clamp(1rem,1.3vw,1.18rem)] leading-[1.6] text-muted">
      {children}
    </p>
  );
}

export function Body({ children }: { children: ReactNode }) {
  return (
    <p className="max-w-[68ch] font-serif text-[0.93rem] leading-[1.65] text-muted md:text-[0.97rem]">
      {children}
    </p>
  );
}

/** In-line emphasis that lifts a phrase to full brightness without bolding it. */
export function Em({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-fg">{children}</strong>;
}

/* ── Figures ───────────────────────────────────────────────────────────── */

/**
 * A numbered figure with a caption, set the way a paper sets one: the number in
 * monospace, the caption in serif, the whole thing hung on a hairline.
 */
export function Figure({
  n,
  caption,
  children,
  frame = true,
}: {
  n: string;
  caption: ReactNode;
  children: ReactNode;
  frame?: boolean;
}) {
  return (
    <figure className="my-2 w-full">
      <div
        className={
          frame
            ? "rounded-lg border border-line bg-surface p-4 md:p-6"
            : undefined
        }
      >
        {children}
      </div>
      <figcaption className="mt-2.5 flex gap-3 border-t border-line pt-2.5">
        <span className="tabular shrink-0 text-[0.68rem] tracking-[0.12em] text-faint uppercase">
          Fig. {n}
        </span>
        <span className="font-serif text-[0.86rem] leading-[1.55] text-faint">
          {caption}
        </span>
      </figcaption>
    </figure>
  );
}

/** A boxed claim — the deck's equivalent of a theorem environment. */
export function Claim({
  label = "Claim",
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <div className="reveal border-l border-line-3 bg-surface/60 py-4 pr-5 pl-5">
      <p className="smallcaps mb-3">{label}</p>
      <p className="font-serif text-[clamp(1rem,1.35vw,1.22rem)] leading-[1.5] text-fg italic">
        {children}
      </p>
    </div>
  );
}

/** A margin note — the aside a paper would set in the gutter. */
export function Note({ children }: { children: ReactNode }) {
  return (
    <p className="border-t border-line pt-3 font-serif text-[0.82rem] leading-[1.6] text-faint">
      {children}
    </p>
  );
}

/* ── Lists and tables ──────────────────────────────────────────────────── */

export function NumberedList({
  items,
}: {
  items: { term: ReactNode; body: ReactNode }[];
}) {
  return (
    <ol className="fade-seq m-0 list-none p-0">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex gap-5 border-t border-line py-3 last:border-b md:gap-7"
        >
          <span className="tabular shrink-0 pt-1 text-[0.7rem] text-faint">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <p className="font-serif text-[1.02rem] leading-snug font-semibold text-fg">
              {item.term}
            </p>
            <p className="mt-1.5 max-w-[70ch] font-serif text-[0.9rem] leading-[1.6] text-muted">
              {item.body}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function DefList({
  rows,
}: {
  rows: { k: ReactNode; v: ReactNode }[];
}) {
  return (
    <dl className="fade-seq m-0">
      {rows.map((r, i) => (
        <div
          key={i}
          className="grid grid-cols-1 gap-2 border-t border-line py-3 last:border-b md:grid-cols-[260px_1fr] md:gap-8"
        >
          <dt className="font-serif text-[0.98rem] font-semibold text-fg">
            {r.k}
          </dt>
          <dd className="m-0 max-w-[70ch] font-serif text-[0.92rem] leading-[1.62] text-muted">
            {r.v}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** A statistic set as a display figure with a label under it. */
export function Stat({
  value,
  label,
  sub,
}: {
  value: ReactNode;
  label: ReactNode;
  sub?: ReactNode;
}) {
  return (
    <div className="border-t border-line pt-4">
      <p className="tabular text-[clamp(1.7rem,3.2vw,2.8rem)] leading-none font-semibold tracking-[-0.04em] text-fg">
        {value}
      </p>
      <p className="mt-3 font-serif text-[0.9rem] leading-snug text-fg">
        {label}
      </p>
      {sub ? (
        <p className="mt-1.5 font-serif text-[0.8rem] leading-[1.5] text-faint">
          {sub}
        </p>
      ) : null}
    </div>
  );
}
