import type { ReactNode } from "react";

/**
 * Drawing primitives shared by every figure in the deck.
 *
 * Everything is hand-rolled SVG. No charting library: the house style is one
 * hairline weight, one type family for numerals, and no fill that a printer
 * would turn to mud — which is faster to hit directly than to argue a library
 * out of its defaults.
 */

export type Pt = { x: number; y: number };

/** A deterministic wobble, so server and client render the same figure. */
export function noise(seed: number) {
  const s = Math.sin(seed * 127.1) * 43758.5453;
  return s - Math.floor(s) - 0.5;
}

/** Catmull–Rom through the points, emitted as a cubic Bézier path. */
export function smoothPath(pts: Pt[]): string {
  if (pts.length < 2) return "";
  let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C ${c1.x.toFixed(2)} ${c1.y.toFixed(2)}, ${c2.x.toFixed(2)} ${c2.y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return d;
}

/** Rough path length, used to seed the stroke-dash draw-on animation. */
export function pathLength(pts: Pt[]): number {
  let len = 0;
  for (let i = 1; i < pts.length; i++) {
    len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  }
  return Math.ceil(len * 1.25);
}

export function Frame({
  x,
  y,
  w,
  h,
  rows = 4,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  rows?: number;
}) {
  return (
    <g>
      {Array.from({ length: rows + 1 }, (_, i) => {
        const yy = y + (h / rows) * i;
        return (
          <line
            key={i}
            x1={x}
            x2={x + w}
            y1={yy}
            y2={yy}
            stroke="var(--color-line)"
            strokeWidth={1}
          />
        );
      })}
      <line
        x1={x}
        x2={x}
        y1={y}
        y2={y + h}
        stroke="var(--color-line-2)"
        strokeWidth={1}
      />
    </g>
  );
}

export function AxisLabel({
  x,
  y,
  children,
  anchor = "start",
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      className="tabular"
      fontSize={9.5}
      fill="var(--color-faint)"
      letterSpacing="0.08em"
    >
      {children}
    </text>
  );
}

export function SeriesLabel({
  x,
  y,
  children,
  bright = false,
}: {
  x: number;
  y: number;
  children: ReactNode;
  bright?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={11}
      fontFamily="var(--font-serif)"
      fill={bright ? "var(--color-fg)" : "var(--color-muted)"}
    >
      {children}
    </text>
  );
}

/** The chart canvas: responsive, non-selectable, with a fixed viewBox. */
export function Canvas({
  w,
  h,
  children,
  className,
}: {
  w: number;
  h: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={["w-full select-none", className].filter(Boolean).join(" ")}
      role="img"
    >
      {children}
    </svg>
  );
}
