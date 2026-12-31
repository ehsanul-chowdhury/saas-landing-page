import Link from "next/link";
import type { CSSProperties } from "react";

const COLS = 128,
  ROWS = 16;
const b2 = (x: number, y: number) => ((x % 2) / 2 + (y % 2) * 0.75) % 1;
const bayer = (x: number, y: number) => b2(x >> 2, y >> 2) / 16 + b2(x >> 1, y >> 1) / 4 + b2(x, y);

const bands = Array.from({ length: ROWS }, (_, row) => {
  let d = "";
  for (let x = 0; x < COLS; x++) {
    const reach = 0.3 + 0.06 * Math.sin(x / 9) + 0.05 * Math.sin(x / 3.7 + 1);
    const density = Math.max(0, 1 - row / ROWS / reach) * (0.75 + 0.25 * Math.sin(x / 6 + row / 2));
    if (density * 0.9 > bayer(x, row)) d += `M${x} ${ROWS - 1 - row}h1v1h-1z`;
  }
  return d;
}).filter(Boolean);

export function Cta({
  href,
  children,
  inverted,
  quiet,
  className = "",
}: {
  href: string;
  children: string;
  inverted?: boolean;
  quiet?: boolean;
  className?: string;
}) {
  const line = [...children].map((char, i) => (
    <span className="cta-char" key={i} style={{ "--i": i } as CSSProperties}>
      {char === " " ? "\u00a0" : char}
    </span>
  ));
  return (
    <Link
      href={href}
      aria-label={children}
      className={`cta ${inverted ? "cta-inverted" : ""} ${quiet ? "cta-quiet" : ""} ${className}`}
    >
      <svg
        className="cta-bands"
        viewBox={`0 0 ${COLS} ${ROWS}`}
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {bands.map((d, row) => (
          <path key={row} d={d} style={{ "--r": row } as CSSProperties} />
        ))}
      </svg>
      <span className="cta-clip" aria-hidden="true">
        <span className="cta-line">{line}</span>
        <span className="cta-line">{line}</span>
      </span>
    </Link>
  );
}
