import type { ReactNode } from "react";

/**
 * The comparison table, set the way a paper sets one: rules above and below the
 * head, no vertical lines, no fills, and the column being argued for held at
 * full brightness while the rest sit back.
 */
export function Matrix({
  columns,
  rows,
  heroColumn = 0,
}: {
  columns: string[];
  rows: { label: string; cells: (string | boolean)[] }[];
  heroColumn?: number;
}) {
  return (
    <div className="-mx-2 overflow-x-auto px-2">
      <table className="w-full min-w-[720px] border-collapse">
        <thead>
          <tr>
            <th className="border-b border-line-2 py-3 pr-4 text-left align-bottom">
              <span className="smallcaps">Signal</span>
            </th>
            {columns.map((c, i) => (
              <th
                key={c}
                className="border-b border-line-2 px-3 py-3 text-left align-bottom"
              >
                <span
                  className={
                    i === heroColumn
                      ? "font-serif text-[0.92rem] font-semibold text-fg"
                      : "font-serif text-[0.82rem] text-faint"
                  }
                >
                  {c}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="fade-seq">
          {rows.map((r) => (
            <tr key={r.label}>
              <td className="border-b border-line py-3 pr-4 font-serif text-[0.88rem] text-fg">
                {r.label}
              </td>
              {r.cells.map((cell, i) => (
                <td
                  key={i}
                  className={[
                    "border-b border-line px-3 py-3 font-serif text-[0.84rem]",
                    i === heroColumn ? "text-fg" : "text-faint",
                  ].join(" ")}
                >
                  {typeof cell === "boolean" ? (
                    <Mark on={cell} hero={i === heroColumn} />
                  ) : (
                    cell
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Mark({ on, hero }: { on: boolean; hero: boolean }) {
  if (!on) {
    return (
      <span className="tabular text-[0.9rem] text-ghost" aria-label="no">
        ·
      </span>
    );
  }
  return (
    <span
      className={[
        "tabular text-[0.9rem]",
        hero ? "text-fg" : "text-muted",
      ].join(" ")}
      aria-label="yes"
    >
      ●
    </span>
  );
}

/** A part divider — the half-title page that opens a chapter. */
export function PartTitle({
  numeral,
  title,
  blurb,
  sections,
}: {
  numeral: string;
  title: string;
  blurb: string;
  sections: { section: string | null; title: string }[];
}) {
  return (
    <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-end">
      <div>
        <p className="smallcaps mb-6">Part {numeral}</p>
        <h2 className="reveal font-serif text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] font-semibold tracking-[-0.03em]">
          {title}
        </h2>
        <hr className="rule-double my-8" />
        <p className="max-w-[46ch] font-serif text-[clamp(1.05rem,1.5vw,1.3rem)] leading-[1.55] text-muted">
          {blurb}
        </p>
      </div>
      <ul className="fade-seq m-0 list-none p-0">
        {sections.map((s) => (
          <li
            key={s.title}
            className="flex items-baseline gap-4 border-t border-line py-2 last:border-b"
          >
            <span className="tabular w-8 shrink-0 text-[0.66rem] text-faint">
              {s.section}
            </span>
            <span className="font-serif text-[0.92rem] text-muted">
              {s.title}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A grid of statements that read as one exhibit. */
export function Cards({
  items,
}: {
  items: { n?: string; title: ReactNode; body: ReactNode }[];
}) {
  return (
    <div className="fade-seq grid gap-px bg-line md:grid-cols-3">
      {items.map((it, i) => (
        <div key={i} className="bg-bg p-4 md:p-5">
          {it.n ? <p className="smallcaps mb-3">{it.n}</p> : null}
          <p className="font-serif text-[1.02rem] leading-snug font-semibold text-fg">
            {it.title}
          </p>
          <p className="mt-2 font-serif text-[0.86rem] leading-[1.6] text-muted">
            {it.body}
          </p>
        </div>
      ))}
    </div>
  );
}
