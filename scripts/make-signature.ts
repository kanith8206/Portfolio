/**
 * make-signature.ts — generates a CUSTOM handwritten signature path set for
 * "Kishore Kanitkan" (no cursive font — real single-stroke pen geometry).
 *
 * How it works:
 *  1. Each letter is a hand-designed skeleton (a sequence of x/y points in
 *     "design units": baseline = 100, x-height = 72, ascender ≈ 54).
 *  2. Letters are chained into continuous word strokes (like real writing,
 *     the pen only lifts for i-dots, the t-cross and the final flourish).
 *  3. A Catmull-Rom spline converts the point chains into smooth cubic
 *     Béziers, then an italic slant + scale are applied for a human look.
 *
 * Output:
 *  - src/data/signature-paths.ts  (imported by the SignatureLoader)
 *  - /tmp/signature-preview.html  (static preview for visual inspection)
 *
 * Run: bun scripts/make-signature.ts
 */

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

type Pt = [number, number];

/* ----------------------------- design constants ---------------------------- */

const TRACKING = 2.2; // gap between letters (design units)
const SLANT = 0.12; // italic shear (rightward lean above the baseline)
const SCALE = 1.95; // design units → viewBox units
const BASELINE_Y = 128; // final y of the design baseline
const LEFT = 24; // final left margin

interface Letter {
  pts: Pt[];
  w: number;
  dot?: Pt;
  cross?: Pt[];
}

/* ------------------------- letterform skeletons --------------------------- */
/* Baseline = 100 · x-height top = 72 · ascender ≈ 54 · descender ≈ 122       */

const LETTERS: Record<string, Letter> = {
  // Signature capital K: tall stem, then the pen LOOPS back across the stem
  // (classic cursive junction) and sweeps out wide into the leg.
  K: {
    pts: [
      [0, 114], [3, 98], [6, 78], [9, 58], [12, 48], [14, 46], [15, 52],
      [14, 64], [12, 82], [11, 94], [11, 100], [8, 88], [6, 74], [10, 64],
      [16, 66], [22, 74], [29, 86], [36, 100],
    ],
    w: 36,
  },
  k: {
    pts: [
      [0, 100], [4, 72], [7, 55], [9, 68], [10, 88], [11, 100], [12, 100],
      [9, 90], [7, 80], [10, 72], [15, 72], [19, 78], [23, 88], [27, 100],
    ],
    w: 27,
  },
  i: {
    pts: [[0, 100], [3, 78], [5, 72], [7, 82], [8, 96], [9, 100], [11, 100]],
    w: 11,
    dot: [5.5, 57],
  },
  s: {
    pts: [
      [0, 100], [4, 80], [7, 73], [9, 75], [8, 83], [6, 91], [4, 98],
      [3, 100], [7, 99], [11, 100],
    ],
    w: 12,
  },
  h: {
    pts: [
      [0, 100], [3, 74], [6, 55], [8, 64], [9, 88], [10, 100], [11, 100],
      [14, 76], [16, 74], [18, 84], [20, 96], [21, 100],
    ],
    w: 21,
  },
  o: {
    pts: [
      [0, 100], [3, 80], [6, 73], [10, 72], [13, 75], [14, 82], [12, 92],
      [8, 98], [5, 98], [3, 94], [4, 88], [7, 85], [10, 86], [13, 92], [16, 100],
    ],
    w: 16,
  },
  r: {
    pts: [
      [0, 100], [3, 80], [6, 73], [8, 72], [10, 76], [9, 83], [8, 88],
      [12, 91], [15, 96], [16, 100],
    ],
    w: 16,
  },
  e: {
    pts: [
      [0, 100], [3, 84], [6, 75], [9, 72], [12, 74], [13, 79], [11, 87],
      [7, 94], [4, 99], [3, 100], [7, 100], [12, 100],
    ],
    w: 12,
  },
  a: {
    pts: [
      [0, 100], [3, 80], [6, 73], [10, 72], [13, 75], [14, 82], [12, 92],
      [8, 98], [5, 98], [3, 94], [4, 88], [8, 86], [12, 87], [14, 92],
      [15, 100], [16, 100],
    ],
    w: 16,
  },
  n: {
    pts: [
      [0, 100], [3, 76], [5, 72], [6, 84], [7, 97], [8, 100], [9, 100],
      [12, 76], [14, 72], [16, 80], [17, 92], [18, 100],
    ],
    w: 18,
  },
  t: {
    pts: [
      [0, 100], [3, 68], [5, 62], [7, 80], [8, 94], [9, 100], [10, 100],
      [13, 93], [16, 96], [19, 100],
    ],
    w: 19,
    cross: [[2, 70], [8, 66], [13, 68]],
  },
};

/* ------------------------------ helpers ----------------------------------- */

/** Chain letters of a word into one continuous point chain (plus dots/cross). */
function wordStrokes(word: string, startX: number) {
  const pts: Pt[] = [];
  const dots: Pt[] = [];
  let cross: Pt[] | null = null;
  let x = startX;
  for (const ch of word) {
    const L = LETTERS[ch];
    if (!L) {
      x += 12; // unknown char = wide space
      continue;
    }
    for (const [px, py] of L.pts) pts.push([x + px, py]);
    if (L.dot) dots.push([x + L.dot[0], L.dot[1]]);
    if (L.cross) cross = L.cross.map(([px, py]) => [x + px, py]);
    x += L.w + TRACKING;
  }
  return { pts, dots, cross, end: x - TRACKING };
}

/** Design-space transform: italic slant + scale + placement. */
function tx([x, y]: Pt): Pt {
  return [
    +(LEFT + (x + SLANT * (100 - y)) * SCALE).toFixed(2),
    +(BASELINE_Y + (y - 100) * SCALE).toFixed(2),
  ];
}

/** Approximate rendered length (for tuning animation durations). */
function approxLen(raw: Pt[]): number {
  const pts = raw.map(tx);
  let len = 0;
  for (let i = 1; i < pts.length; i++) {
    len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  }
  return Math.round(len);
}

/* ------------------------------- build ------------------------------------ */

// `bun scripts/make-signature.ts --isolate K` renders one giant letter for tuning
const isolateIdx = process.argv.indexOf("--isolate");
const isolate = isolateIdx > -1 ? process.argv[isolateIdx + 1] : null;

const w1 = isolate
  ? wordStrokes(isolate, 0)
  : wordStrokes("Kishore", 0);
const GAP_WORDS = 26;
const w2 = isolate
  ? { pts: [] as Pt[], dots: [] as Pt[], cross: null as Pt[] | null, end: w1.end }
  : wordStrokes("Kanitkan", w1.end + GAP_WORDS);

// Underline flourish: flick out past the name, then a long sweep back left.
const fx = w2.end;
const flourishRaw: Pt[] = [
  [fx + 1, 103], [fx + 9, 110], [fx - 3, 120], [fx - 69, 130], [fx - 149, 134],
  [fx - 229, 130], [fx - 257, 118],
];

// ViewBox from the bounding box of every transformed point.
const all: Pt[] = [
  ...w1.pts, ...w2.pts,
  ...(w2.cross ?? []), ...flourishRaw,
  ...w1.dots, ...w2.dots,
].map(tx);
const pad = 12;
const minX = Math.min(...all.map((p) => p[0])) - pad;
const minY = Math.min(...all.map((p) => p[1])) - pad;
const maxX = Math.max(...all.map((p) => p[0])) + pad;
const maxY = Math.max(...all.map((p) => p[1])) + pad;
const viewBox = `0 0 ${Math.round(maxX - minX)} ${Math.round(maxY - minY)}`;
const offsetX = -minX; // shift so everything sits inside the viewBox
const offsetY = -minY;

function shiftPts(raw: Pt[]): Pt[] {
  return raw.map((p) => {
    const [px, py] = tx(p);
    return [+(px + offsetX).toFixed(2), +(py + offsetY).toFixed(2)] as Pt;
  });
}

/** Catmull-Rom spline through (already shifted) points → smooth Bézier path. */
function toPathShifted(raw: Pt[]): string {
  const pts = shiftPts(raw);
  if (pts.length === 0) return "";
  if (pts.length === 1) return `M ${pts[0][0]} ${pts[0][1]}`;
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1x = +(p1[0] + (p2[0] - p0[0]) / 6).toFixed(2);
    const c1y = +(p1[1] + (p2[1] - p0[1]) / 6).toFixed(2);
    const c2x = +(p2[0] - (p3[0] - p1[0]) / 6).toFixed(2);
    const c2y = +(p2[1] - (p3[1] - p1[1]) / 6).toFixed(2);
    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}

/** Tiny stroke that renders as an ink dot (round linecap does the rest). */
function dotPathShifted(p: Pt): string {
  const [x, y] = shiftPts([p])[0];
  return `M ${x} ${y} L ${(x + 0.8).toFixed(2)} ${y}`;
}

const strokes: { kind: string; d: string; width: number; len: number }[] = isolate
  ? [{ kind: "word", d: toPathShifted(w1.pts), width: 3.4, len: approxLen(w1.pts) }]
  : [
      { kind: "word", d: toPathShifted(w1.pts), width: 3.4, len: approxLen(w1.pts) },
      ...w1.dots.map((p) => ({ kind: "dot", d: dotPathShifted(p), width: 4.4, len: 2 })),
      { kind: "word", d: toPathShifted(w2.pts), width: 3.4, len: approxLen(w2.pts) },
      ...w2.dots.map((p) => ({ kind: "dot", d: dotPathShifted(p), width: 4.4, len: 2 })),
      ...(w2.cross
        ? [{ kind: "cross", d: toPathShifted(w2.cross), width: 3, len: approxLen(w2.cross) }]
        : []),
      { kind: "flourish", d: toPathShifted(flourishRaw), width: 2.6, len: approxLen(flourishRaw) },
    ];

/* ------------------------------- emit ------------------------------------- */

const outFile = `/**
 * GENERATED FILE — do not edit by hand.
 * Regenerate with: bun scripts/make-signature.ts
 *
 * Custom handwritten signature geometry for "Kishore Kanitkan".
 * Each stroke is a continuous pen path (the pen lifts only for the
 * i-dots, the t-cross and the final underline flourish).
 */

export type SignatureStrokeKind = "word" | "dot" | "cross" | "flourish";

export interface SignatureStroke {
  kind: SignatureStrokeKind;
  /** SVG path data (viewBox coordinates) */
  d: string;
  /** Suggested stroke width (viewBox units) */
  width: number;
  /** Approximate path length (for duration tuning) */
  length: number;
}

export const SIGNATURE_STROKES: SignatureStroke[] = ${JSON.stringify(strokes, null, 2)};

export const SIGNATURE_VIEWBOX = ${JSON.stringify(viewBox)};
`;

const outPath = new URL("../src/data/signature-paths.ts", import.meta.url).pathname;
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, outFile);

/* --------------------------- static preview ------------------------------- */

const preview = `<!doctype html>
<html><head><style>
  body { margin:0; height:100vh; display:grid; place-items:center; background:#faf9f7; }
  svg { width:min(640px, 90vw); height:auto; }
  path { fill:none; stroke:#7c3aed; stroke-linecap:round; stroke-linejoin:round; }
</style></head>
<body>
  <svg viewBox="${viewBox}" role="img" aria-label="Signature preview">
    ${strokes.map((s) => `<path d="${s.d}" stroke-width="${s.width}"/>`).join("\n    ")}
  </svg>
</body></html>`;
writeFileSync("/tmp/signature-preview.html", preview);

console.log("viewBox:", viewBox);
for (const s of strokes) console.log(`  ${s.kind.padEnd(9)} len≈${s.len}`);
console.log("Wrote", outPath, "and /tmp/signature-preview.html");
