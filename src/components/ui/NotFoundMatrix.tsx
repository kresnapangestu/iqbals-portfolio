import type { CSSProperties } from "react";

const PITCH = 14;
const WIDTH = 24 * PITCH;
const HEIGHT = 18 * PITCH;
const FIRST_ROW = 4;

const FOUR = [
  "##..##",
  "##..##",
  "##..##",
  "##..##",
  "##..##",
  "######",
  "######",
  "....##",
  "....##",
  "....##",
];

const ZERO = [
  ".####.",
  "######",
  "##..##",
  "##..##",
  "##..##",
  "##..##",
  "##..##",
  "##..##",
  "######",
  ".####.",
];

const DIGITS = [
  { glyph: FOUR, column: 1 },
  { glyph: ZERO, column: 9 },
  { glyph: FOUR, column: 17 },
];

const centre = (cell: number) => cell * PITCH + PITCH / 2;

const LIT_HOLES = DIGITS.flatMap(({ glyph, column }) =>
  glyph.flatMap((line, row) =>
    [...line].flatMap((cell, offset) =>
      cell === "#"
        ? [{ x: centre(column + offset), y: centre(FIRST_ROW + row) }]
        : [],
    ),
  ),
  // Stepping by 14 modulo 23 scatters the order without randomness, which
  // would break hydration.
).map((hole, index) => ({ ...hole, order: (index * 14) % 23 }));

/** The hero's speaker grille with "404" lit in its holes. */
export function NotFoundMatrix() {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      aria-hidden
      className="block h-auto w-full"
    >
      <defs>
        <pattern
          id="grille-holes"
          width={PITCH}
          height={PITCH}
          patternUnits="userSpaceOnUse"
        >
          <circle cx={PITCH / 2} cy={PITCH / 2} r="3.3" className="fill-ink" />
        </pattern>
      </defs>
      <rect width={WIDTH} height={HEIGHT} fill="url(#grille-holes)" />
      <g className="fill-orange">
        {LIT_HOLES.map(({ x, y, order }) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r="4.6"
            style={{ "--order": order } as CSSProperties}
            className="animate-catch [animation-delay:calc(500ms+var(--order)*35ms)]"
          />
        ))}
      </g>
    </svg>
  );
}
