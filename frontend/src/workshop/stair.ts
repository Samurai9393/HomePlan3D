// Stair kit: pure geometry for the workshop's stairs. A parameter set becomes one pack item (parts in fractions of
// its size), which the plan keeps in `settings.items` and draws like any pack item. No host access here, so the
// same parameters always give the same item, on every device, and the geometry is easy to test.

import type { PackItem, PackPart } from "../packs.ts";

export type StairShape = "straight" | "l_landing" | "l_winders" | "u_landing" | "u_winders" | "space_saving" | "spiral";
export type StairTurn = "left" | "right";

export interface StairParams {
  shape: StairShape;
  /** Floor to floor, metres. */
  height: number;
  /** Flight width (a spiral's diameter grows from it), metres. */
  width: number;
  /** Risers; the last one reaches the floor above. */
  steps: number;
  /** Going of one step, metres. */
  tread: number;
  /** Which way an L or U stair turns. */
  turn: StairTurn;
  rail: boolean;
}

export const STAIR_SHAPES: readonly { id: StairShape; label: string }[] = [
  { id: "straight", label: "Straight" },
  { id: "l_landing", label: "L with landing" },
  { id: "l_winders", label: "L with winders" },
  { id: "u_landing", label: "U with landing" },
  { id: "u_winders", label: "U with winders" },
  { id: "space_saving", label: "Space-saving" },
  { id: "spiral", label: "Spiral" },
];

export const STAIR_DEFAULTS: StairParams = {
  shape: "straight",
  height: 2.8,
  width: 0.9,
  steps: 16,
  tread: 0.26,
  turn: "left",
  rail: true,
};

const round3 = (v: number) => Math.round(v * 1000) / 1000;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function normaliseStair(raw: Partial<StairParams> | null | undefined): StairParams {
  const p = { ...STAIR_DEFAULTS, ...(raw ?? {}) };
  const num = (v: unknown, fallback: number) => (typeof v === "number" && Number.isFinite(v) ? v : fallback);
  return {
    shape: STAIR_SHAPES.some((s) => s.id === p.shape) ? p.shape : "straight",
    height: round3(clamp(num(p.height, STAIR_DEFAULTS.height), 1.8, 4.5)),
    width: round3(clamp(num(p.width, STAIR_DEFAULTS.width), 0.6, 1.6)),
    steps: Math.round(clamp(num(p.steps, STAIR_DEFAULTS.steps), 3, 26)),
    tread: round3(clamp(num(p.tread, STAIR_DEFAULTS.tread), 0.18, 0.34)),
    turn: p.turn === "right" ? "right" : "left",
    rail: !!p.rail,
  };
}

/** A part in metres; `pts` are fractions of the part's own box (a polygon pushed along `axis`). */
interface Raw {
  shape: "box" | "cyl" | "poly";
  x: number;
  z: number;
  w: number;
  d: number;
  y: number;
  h: number;
  color: string;
  axis?: "x" | "y" | "z";
  pts?: [number, number][];
  rot?: number;
}

interface Plan {
  W: number;
  D: number;
  H: number;
  parts: Raw[];
  holes: [number, number][][];
}

const GAP = 0.004;
const CAP = 0.035;
const SLAB = 0.06;
const HAND = 0.9;
const POST = 0.042;
const RAIL = 0.042;

function box(parts: Raw[], x: number, z: number, w: number, d: number, y: number, h: number, color: string): void {
  parts.push({ shape: "box", x, z, w, d, y, h, color });
}

/** One solid tread block with a wooden nose: it stands from the floor, so the flight looks closed. */
function step(parts: Raw[], x: number, z: number, w: number, d: number, top: number): void {
  box(parts, x, z, w, d, 0, top, "body");
  const cap = Math.min(CAP, top);
  box(parts, x, z, w, Math.max(0.02, d - GAP), top - cap, cap, "wood");
}

function post(parts: Raw[], x: number, z: number, bottom: number, top: number): void {
  const h = top - bottom;
  if (h < 0.08) return;
  parts.push({ shape: "cyl", x, z, w: POST, d: POST, y: bottom, h, color: "metal" });
}

/** A sloped handrail band along z: `zFront` is the lower end. */
function railZ(parts: Raw[], x: number, zFront: number, zBack: number, yFront: number, yBack: number, H: number): void {
  const d = Math.abs(zBack - zFront);
  if (d < 0.05) return;
  const zc = (zFront + zBack) / 2;
  const uf = (zFront - zc) / d;
  const ub = (zBack - zc) / d;
  const yf = clamp(yFront, 0.02, H - 0.03);
  const yb = clamp(yBack, 0.02, H - 0.03);
  const t = Math.min(RAIL, H - yf - 0.005, H - yb - 0.005);
  if (t < 0.012) return;
  parts.push({
    shape: "poly",
    axis: "x",
    x,
    z: zc,
    w: RAIL,
    d,
    y: 0,
    h: H,
    color: "metal",
    pts: [
      [round3(uf), round3(yf / H - 0.5)],
      [round3(uf), round3((yf + t) / H - 0.5)],
      [round3(ub), round3((yb + t) / H - 0.5)],
      [round3(ub), round3(yb / H - 0.5)],
    ],
  });
}

/** A sloped handrail band along x: `xFront` is the lower end. */
function railX(parts: Raw[], z: number, xFront: number, xBack: number, yFront: number, yBack: number, H: number): void {
  const w = Math.abs(xBack - xFront);
  if (w < 0.05) return;
  const xc = (xFront + xBack) / 2;
  const uf = (xFront - xc) / w;
  const ub = (xBack - xc) / w;
  const yf = clamp(yFront, 0.02, H - 0.03);
  const yb = clamp(yBack, 0.02, H - 0.03);
  const t = Math.min(RAIL, H - yf - 0.005, H - yb - 0.005);
  if (t < 0.012) return;
  parts.push({
    shape: "poly",
    axis: "z",
    x: xc,
    z,
    w,
    d: RAIL,
    y: 0,
    h: H,
    color: "metal",
    pts: [
      [round3(uf), round3(yf / H - 0.5)],
      [round3(uf), round3((yf + t) / H - 0.5)],
      [round3(ub), round3((yb + t) / H - 0.5)],
      [round3(ub), round3(yb / H - 0.5)],
    ],
  });
}

const rect = (x0: number, z0: number, x1: number, z1: number): [number, number][] => [
  [round3(x0), round3(z0)],
  [round3(x1), round3(z0)],
  [round3(x1), round3(z1)],
  [round3(x0), round3(z1)],
];

function straight(p: StairParams): Plan {
  const n = p.steps;
  const H = p.height;
  const W = p.width;
  const D = n * p.tread;
  const rise = H / n;
  const parts: Raw[] = [];
  for (let i = 0; i < n; i++) step(parts, 0, D / 2 - (i + 0.5) * p.tread, W, p.tread, (i + 1) * rise);
  if (p.rail) {
    railZ(parts, W / 2 - 0.06, D / 2, -D / 2, rise + HAND, H - 0.02, H);
    for (let i = 1; i < n; i += 4) post(parts, W / 2 - 0.06, D / 2 - (i + 0.5) * p.tread, (i + 1) * rise, Math.min(H, (i + 1) * rise + HAND));
  }
  return { W, D, H, parts, holes: [rect(-W / 2, -D / 2, W / 2, D / 2)] };
}

function spaceSaving(p: StairParams): Plan {
  const n = p.steps;
  const H = p.height;
  const W = p.width;
  const D = n * p.tread * 0.86;
  const rise = H / n;
  const parts: Raw[] = [];
  for (let i = 0; i < n; i++) {
    const x = (i % 2 ? 1 : -1) * (W / 4);
    step(parts, x, D / 2 - (i + 0.5) * (D / n), W / 2, D / n, (i + 1) * rise);
  }
  if (p.rail) {
    for (let i = 1; i < n; i += 3) {
      const z = D / 2 - (i + 0.5) * (D / n);
      post(parts, W / 2 - 0.05, z, (i + 1) * rise, Math.min(H, (i + 1) * rise + HAND));
      post(parts, -W / 2 + 0.05, z, (i + 1) * rise, Math.min(H, (i + 1) * rise + HAND));
    }
  }
  return { W, D, H, parts, holes: [rect(-W / 2, -D / 2, W / 2, D / 2)] };
}

/** The three winder treads of an L's corner square, fanning from the inner corner at (+0.5, +0.5). */
const L_WEDGES: [number, number][][] = [
  [
    [0.5, 0.5],
    [-0.5, 0.5],
    [-0.5, 0],
  ],
  [
    [0.5, 0.5],
    [-0.5, 0],
    [-0.5, -0.5],
  ],
  [
    [0.5, 0.5],
    [-0.5, -0.5],
    [0.5, -0.5],
  ],
];

function landing(parts: Raw[], x: number, z: number, w: number, d: number, top: number): void {
  box(parts, x, z, w, d, Math.max(0, top - 0.08), 0.08, "body");
  box(parts, x, z, w, d, Math.max(0, top - CAP), CAP, "wood");
}

function lStair(p: StairParams): Plan {
  const winders = p.shape === "l_winders";
  const turns = winders ? 3 : 1;
  const n = Math.max(p.steps, turns + 2);
  const n1 = Math.floor((n - turns) / 2);
  const n2 = n - turns - n1;
  const W = p.width + Math.max(1, n2) * p.tread;
  const run1 = Math.max(1, n1) * p.tread;
  const D = p.width + run1;
  const H = p.height;
  const rise = H / n;
  const parts: Raw[] = [];
  const x1 = -W / 2 + p.width / 2;
  for (let i = 0; i < n1; i++) step(parts, x1, D / 2 - (i + 0.5) * p.tread, p.width, p.tread, (i + 1) * rise);
  const cx = -W / 2 + p.width / 2;
  const cz = -D / 2 + p.width / 2;
  if (winders) {
    L_WEDGES.forEach((pts, k) => {
      const top = (n1 + 1 + k) * rise;
      const outline = pts.map(([x, z]) => [x, z] as [number, number]);
      parts.push({ shape: "poly", axis: "y", x: cx, z: cz, w: p.width, d: p.width, y: Math.max(0, top - SLAB), h: Math.min(SLAB, top), color: "body", pts: outline });
      parts.push({ shape: "poly", axis: "y", x: cx, z: cz, w: p.width, d: p.width, y: Math.max(0, top - CAP), h: Math.min(CAP, top), color: "wood", pts: outline.map(([x, z]) => [x, z] as [number, number]) });
    });
  } else {
    landing(parts, cx, cz, p.width, p.width, (n1 + 1) * rise);
  }
  const x2 = -W / 2 + p.width;
  for (let j = 0; j < n2; j++) {
    step(parts, x2 + (j + 0.5) * p.tread, cz, p.tread, p.width, (n1 + turns + j + 1) * rise);
  }
  if (p.rail) {
    railZ(parts, -W / 2 + 0.06, D / 2, -D / 2 + p.width, rise + HAND, (n1 + 1) * rise + HAND, H);
    railX(parts, -D / 2 + 0.06, -W / 2 + p.width, W / 2, (n1 + turns + 1) * rise + HAND, H - 0.02, H);
    for (let i = 1; i < n1; i += 4) post(parts, -W / 2 + 0.06, D / 2 - (i + 0.5) * p.tread, (i + 1) * rise, Math.min(H, (i + 1) * rise + HAND));
    for (let j = 1; j < n2; j += 4) {
      const x = x2 + (j + 0.5) * p.tread;
      post(parts, x, -D / 2 + 0.06, (n1 + turns + j + 1) * rise, Math.min(H, (n1 + turns + j + 1) * rise + HAND));
    }
  }
  const holes = [rect(-W / 2, -D / 2, x1 + p.width / 2, -D / 2 + p.width), rect(x1 - p.width / 2, -D / 2 + p.width, x1 + p.width / 2, D / 2), rect(x1 + p.width / 2, -D / 2, W / 2, -D / 2 + p.width)];
  return { W, D, H, parts, holes };
}

/** Eight winder treads across a U's back strip, fanning from the front middle of the strip. */
const U_WEDGES: [number, number][][] = [
  [
    [0, 0.5],
    [-0.5, 0.5],
    [-0.5, 0],
  ],
  [
    [0, 0.5],
    [-0.5, 0],
    [-0.5, -0.5],
  ],
  [
    [0, 0.5],
    [-0.5, -0.5],
    [-0.25, -0.5],
  ],
  [
    [0, 0.5],
    [-0.25, -0.5],
    [0.25, -0.5],
  ],
  [
    [0, 0.5],
    [0.25, -0.5],
    [0.5, -0.5],
  ],
  [
    [0, 0.5],
    [0.5, -0.5],
    [0.5, 0],
  ],
  [
    [0, 0.5],
    [0.5, 0],
    [0.5, 0.5],
  ],
];

function uStair(p: StairParams): Plan {
  const winders = p.shape === "u_winders";
  const turns = winders ? U_WEDGES.length : 1;
  const n = Math.max(p.steps, turns + 2);
  const n1 = Math.floor((n - turns) / 2);
  const n2 = n - turns - n1;
  const run1 = Math.max(1, n1) * p.tread;
  const run2 = Math.max(1, n2) * p.tread;
  const run = Math.max(run1, run2);
  const W = 2 * p.width;
  const D = p.width + run;
  const H = p.height;
  const rise = H / n;
  const parts: Raw[] = [];
  const zStart1 = -D / 2 + p.width + run1;
  for (let i = 0; i < n1; i++) step(parts, -p.width / 2, zStart1 - (i + 0.5) * p.tread, p.width, p.tread, (i + 1) * rise);
  const cz = -D / 2 + p.width / 2;
  if (winders) {
    U_WEDGES.forEach((pts, k) => {
      const top = (n1 + 1 + k) * rise;
      const outline = pts.map(([x, z]) => [x, z] as [number, number]);
      parts.push({ shape: "poly", axis: "y", x: 0, z: cz, w: W, d: p.width, y: Math.max(0, top - SLAB), h: Math.min(SLAB, top), color: "body", pts: outline });
      parts.push({ shape: "poly", axis: "y", x: 0, z: cz, w: W, d: p.width, y: Math.max(0, top - CAP), h: Math.min(CAP, top), color: "wood", pts: outline.map(([x, z]) => [x, z] as [number, number]) });
    });
  } else {
    landing(parts, 0, cz, W, p.width, (n1 + 1) * rise);
  }
  for (let j = 0; j < n2; j++) step(parts, p.width / 2, -D / 2 + p.width + (j + 0.5) * p.tread, p.width, p.tread, (n1 + turns + j + 1) * rise);
  if (p.rail) {
    railZ(parts, -W / 2 + 0.06, zStart1, -D / 2 + p.width, rise + HAND, (n1 + 1) * rise + HAND, H);
    railZ(parts, W / 2 - 0.06, -D / 2 + p.width + run2, -D / 2 + p.width, (n1 + turns + n2) * rise + HAND, (n1 + turns + 1) * rise + HAND, H);
    for (let i = 1; i < n1; i += 4) post(parts, -W / 2 + 0.06, zStart1 - (i + 0.5) * p.tread, (i + 1) * rise, Math.min(H, (i + 1) * rise + HAND));
    for (let j = 1; j < n2; j += 4) {
      const top = (n1 + turns + j + 1) * rise;
      post(parts, W / 2 - 0.06, -D / 2 + p.width + (j + 0.5) * p.tread, top, Math.min(H, top + HAND));
    }
  }
  const holes = [
    rect(-W / 2, -D / 2, W / 2, -D / 2 + p.width),
    rect(-W / 2, zStart1, 0, D / 2),
    rect(0, -D / 2 + p.width, W / 2, -D / 2 + p.width + run2),
  ];
  return { W, D, H, parts, holes };
}

function spiral(p: StairParams): Plan {
  const n = p.steps;
  const H = p.height;
  const diameter = clamp(p.width + 0.5, 1.2, 1.8);
  const W = diameter;
  const D = diameter;
  const R = diameter / 2;
  const r0 = 0.11;
  const rise = H / n;
  const parts: Raw[] = [];
  parts.push({ shape: "cyl", x: 0, z: 0, w: 0.2, d: 0.2, y: 0, h: H, color: "metal" });
  const at = (r: number, deg: number): [number, number] => {
    const a = (deg * Math.PI) / 180;
    return [(r * Math.cos(a)) / diameter, (-r * Math.sin(a)) / diameter];
  };
  for (let k = 0; k < n; k++) {
    const a0 = 90 + (k * 360) / n;
    const a1 = a0 + 360 / n;
    const am = (a0 + a1) / 2;
    const top = (k + 1) * rise;
    const pts: [number, number][] = [at(r0, a0), at(r0, a1), at(R, a1), at(R, am), at(R, a0)];
    parts.push({ shape: "poly", axis: "y", x: 0, z: 0, w: 1, d: 1, y: Math.max(0, top - 0.05), h: Math.min(0.05, top), color: "wood", pts: pts.map(([x, z]) => [round3(x), round3(z)] as [number, number]) });
    if (p.rail && k % 2 === 0 && k > 0) {
      const [x, z] = at(R - 0.05, a0);
      post(parts, x * diameter, z * diameter, top, Math.min(H, top + HAND));
    }
  }
  const hole: [number, number][] = [];
  for (let k = 0; k < 12; k++) {
    const a = (-90 + k * 30) * (Math.PI / 180);
    hole.push([round3(R * Math.cos(a)), round3(R * Math.sin(a))]);
  }
  return { W, D, H, parts, holes: [hole] };
}

function mirrorX(plan: Plan): void {
  for (const part of plan.parts) {
    part.x = -part.x;
    if (part.rot) part.rot = -part.rot;
    if (part.pts) part.pts = part.pts.map(([x, y]) => [-x, y] as [number, number]).reverse();
  }
  for (const hole of plan.holes) {
    for (const point of hole) point[0] = -point[0];
    hole.reverse();
  }
}

function geometry(p: StairParams): Plan {
  let plan: Plan;
  switch (p.shape) {
    case "space_saving":
      plan = spaceSaving(p);
      break;
    case "spiral":
      plan = spiral(p);
      break;
    case "l_landing":
    case "l_winders":
      plan = lStair(p);
      break;
    case "u_landing":
    case "u_winders":
      plan = uStair(p);
      break;
    default:
      plan = straight(p);
  }
  if (p.turn === "right" && (p.shape === "l_landing" || p.shape === "l_winders" || p.shape === "u_landing" || p.shape === "u_winders")) mirrorX(plan);
  return plan;
}

function toPart(p: Raw, plan: Plan): PackPart | null {
  const w = clamp(p.w, 0.001, plan.W);
  const d = clamp(p.d, 0.001, plan.D);
  const x = clamp(p.x, -plan.W / 2 + w / 2, plan.W / 2 - w / 2);
  const z = clamp(p.z, -plan.D / 2 + d / 2, plan.D / 2 - d / 2);
  const y = clamp(p.y, 0, plan.H - 0.001);
  const h = clamp(p.h, 0.001, plan.H - y);
  if (h < 0.001 || w < 0.001 || d < 0.001) return null;
  // round the bottom and the top (not both and their height apart), so no part ends above the item
  const yf = round3(y / plan.H);
  const hf = Math.max(0.001, round3(clamp((y + h) / plan.H, 0, 1) - yf));
  const part: PackPart = {
    shape: p.shape,
    x: round3(x / plan.W),
    z: round3(z / plan.D),
    w: round3(w / plan.W),
    d: round3(d / plan.D),
    y: yf,
    h: hf,
    color: p.color,
  };
  if (p.axis) part.axis = p.axis;
  if (p.pts) part.pts = p.pts.map(([px, py]) => [round3(px), round3(py)] as [number, number]);
  if (p.rot) part.rot = round3(p.rot);
  return part;
}

export function stairSize(input: Partial<StairParams> | null | undefined): [number, number, number] {
  const plan = geometry(normaliseStair(input));
  return [round3(plan.W), round3(plan.D), round3(plan.H)];
}

/** The whole stair as one pack item the plan carries itself. */
export function buildStair(input: Partial<StairParams> | null | undefined, id = "stair", name = "Stair"): PackItem {
  const p = normaliseStair(input);
  const plan = geometry(p);
  const parts: PackPart[] = [];
  for (const raw of plan.parts) {
    const part = toPart(raw, plan);
    if (part) parts.push(part);
  }
  const symbol =
    p.shape === "spiral"
      ? [{ shape: "circle" as const, x: 0, z: 0, r: 0.49 }]
      : [{ shape: "line" as const, x1: -0.4, z1: 0.4, x2: 0.4, z2: -0.4, strong: true }];
  return {
    id,
    name: { en: name },
    size: [round3(plan.W), round3(plan.D), round3(plan.H)],
    mount: "floor",
    hole: true,
    fixed_size: true,
    parts,
    holes: plan.holes.map((hole) => hole.map(([x, z]) => [round3(x), round3(z)] as [number, number])),
    symbol,
  };
}
