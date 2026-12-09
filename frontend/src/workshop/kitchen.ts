// Kitchen kit: pure geometry for the workshop's kitchens. A parameter set becomes one or two pack items (the run and
// an island), kept in the plan's `settings.items` like the stair. No host access here, so the same parameters always
// give the same item and the geometry can be tested.

import type { PackItem, PackPart } from "../packs.ts";

export type KitchenLayout = "line" | "l" | "u";
export type KitchenUnitKind = "door" | "drawers" | "sink" | "hob" | "oven" | "dishwasher" | "fridge" | "open";

export interface KitchenUnit {
  kind: KitchenUnitKind;
  /** Metres along the run. */
  width: number;
}

export interface KitchenParams {
  layout: KitchenLayout;
  /** Length of the side run (L and U), metres. */
  side: number;
  units: KitchenUnit[];
  island: boolean;
  islandWidth: number;
  /** Carcass depth (the doors add 2 cm), metres. */
  depth: number;
  /** Worktop height, metres. */
  height: number;
  /** A palette role of the fronts ("front" follows the plan's finish). */
  color: string;
}

export const KITCHEN_LAYOUTS: readonly { id: KitchenLayout; label: string }[] = [
  { id: "line", label: "One run" },
  { id: "l", label: "L (one corner)" },
  { id: "u", label: "U (two corners)" },
];

export const KITCHEN_UNIT_KINDS: readonly { id: KitchenUnitKind; label: string; tall: boolean }[] = [
  { id: "door", label: "Door", tall: false },
  { id: "drawers", label: "Drawers", tall: false },
  { id: "sink", label: "Sink", tall: false },
  { id: "hob", label: "Hob", tall: false },
  { id: "oven", label: "Oven", tall: true },
  { id: "dishwasher", label: "Dishwasher", tall: false },
  { id: "fridge", label: "Fridge", tall: true },
  { id: "open", label: "Open shelves", tall: false },
];

export const KITCHEN_COLORS: readonly { id: string; label: string }[] = [
  { id: "front", label: "Plan finish" },
  { id: "white", label: "White" },
  { id: "body", label: "Carcass" },
  { id: "wood", label: "Wood" },
  { id: "dark", label: "Dark" },
  { id: "metal", label: "Metal" },
];

export const KITCHEN_DEFAULTS: KitchenParams = {
  layout: "line",
  side: 1.8,
  units: [
    { kind: "door", width: 0.6 },
    { kind: "sink", width: 0.6 },
    { kind: "drawers", width: 0.6 },
    { kind: "hob", width: 0.6 },
    { kind: "door", width: 0.6 },
    { kind: "door", width: 0.6 },
  ],
  island: false,
  islandWidth: 1.8,
  depth: 0.6,
  height: 0.9,
  color: "front",
};

const round3 = (v: number) => Math.round(v * 1000) / 1000;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const TALL = 1.9;
// a U's run plus its two side runs still fits the plan item limit of 10 m per side (schema._METRES)
const MAX_RUN = 8.4;

const kindOf = (id: unknown): KitchenUnitKind => (KITCHEN_UNIT_KINDS.some((k) => k.id === id) ? (id as KitchenUnitKind) : "door");

/** The kind a tap on a unit turns it into. */
export function nextKind(kind: KitchenUnitKind): KitchenUnitKind {
  const i = KITCHEN_UNIT_KINDS.findIndex((k) => k.id === kind);
  return KITCHEN_UNIT_KINDS[(i + 1) % KITCHEN_UNIT_KINDS.length].id;
}

export function normaliseKitchen(raw: Partial<KitchenParams> | null | undefined): KitchenParams {
  const p = { ...KITCHEN_DEFAULTS, ...(raw ?? {}) };
  const num = (v: unknown, fallback: number) => (typeof v === "number" && Number.isFinite(v) ? v : fallback);
  const units: KitchenUnit[] = [];
  let total = 0;
  for (const u of Array.isArray(p.units) ? p.units : []) {
    if (units.length >= 16) break;
    const width = round3(clamp(num(u?.width, 0.6), 0.3, 1.2));
    if (total + width > MAX_RUN) break;
    total += width;
    units.push({ kind: kindOf(u?.kind), width });
  }
  if (!units.length) units.push(...KITCHEN_DEFAULTS.units.map((u) => ({ ...u })));
  return {
    layout: KITCHEN_LAYOUTS.some((l) => l.id === p.layout) ? p.layout : "line",
    side: round3(clamp(num(p.side, KITCHEN_DEFAULTS.side), 0.6, 6)),
    units,
    island: !!p.island,
    islandWidth: round3(clamp(num(p.islandWidth, KITCHEN_DEFAULTS.islandWidth), 0.9, 3.6)),
    depth: round3(clamp(num(p.depth, KITCHEN_DEFAULTS.depth), 0.45, 0.75)),
    height: round3(clamp(num(p.height, KITCHEN_DEFAULTS.height), 0.8, 1.0)),
    color: KITCHEN_COLORS.some((c) => c.id === p.color) ? p.color : "front",
  };
}

/** A part in the run's own frame (front at +z); `turn` later turns the whole run. */
interface Raw {
  x: number;
  z: number;
  w: number;
  d: number;
  y: number;
  h: number;
  color: string;
}

interface Run {
  units: KitchenUnit[];
  /** Carcass depth (the doors add 2 cm). */
  depth: number;
  /** Worktop height for the base units. */
  height: number;
  color: string;
}

const GAP = 0.005;

function box(out: Raw[], x: number, z: number, w: number, d: number, y: number, h: number, color: string): void {
  out.push({ x, z, w, d, y, h, color });
}

/** One unit with its front at +z, its back at -depth/2. */
function unitParts(run: Run, u: KitchenUnit, cx: number): Raw[] {
  const out: Raw[] = [];
  const tall = KITCHEN_UNIT_KINDS.find((k) => k.id === u.kind)?.tall ?? false;
  const h = tall ? TALL : run.height;
  const depth = run.depth + 0.02;
  const back = -depth / 2;
  const w = u.width - GAP;
  // carcass: its back at the run's back, the doors reach the run's front
  box(out, cx, back + (run.depth - 0.02) / 2, w - 0.004, run.depth - 0.02, 0, h, "body");
  // worktop on base units (a tall unit reaches higher, without one)
  if (!tall) box(out, cx, 0, w, depth, h - 0.04, 0.04, "wood");
  const face = back + run.depth - 0.009;
  const panel = (y0: number, y1: number, color = run.color): void => {
    if (y1 - y0 < 0.02) return;
    box(out, cx, face, w - 0.008, 0.018, y0, y1 - y0, color);
  };
  const handle = (y: number): void => {
    box(out, cx + Math.min(0.12, w / 2 - 0.03), back + run.depth + 0.005, 0.14, 0.01, y, 0.018, "metal");
  };
  const top = h - 0.02;
  if (u.kind === "open") {
    box(out, cx, back + 0.18, w - 0.02, 0.018, 0.3, Math.max(0.02, top - 0.3), "wood");
    box(out, cx, back + 0.18, w - 0.02, 0.018, 0.62, Math.max(0.02, top - 0.62), "wood");
    box(out, cx, back + 0.18, w - 0.02, 0.018, 0.9, Math.max(0.02, top - 0.9), "wood");
  } else if (u.kind === "drawers" || u.kind === "hob") {
    const y0 = tall ? 0.12 : 0.1;
    const bands = [0.24, 0.34, top - y0 - 0.24 - 0.34 - 0.008];
    let y = y0;
    for (const bh of bands) {
      panel(y, y + bh);
      handle(y + bh - 0.06);
      y += bh + 0.004;
    }
  } else if (u.kind === "fridge") {
    panel(0.1, 1.02);
    handle(0.94);
    panel(1.03, top);
    handle(1.1);
  } else if (u.kind === "oven") {
    panel(0.1, top);
    box(out, cx, face, w - 0.12, 0.026, 1.02, 0.5, "dark");
    handle(1.6);
  } else if (u.kind === "dishwasher") {
    panel(0.1, top);
    box(out, cx, face, w - 0.05, 0.022, top - 0.09, 0.06, "dark");
    handle(top - 0.05);
  } else {
    panel(0.1, top);
    handle(top - 0.08);
  }
  if (u.kind === "sink") {
    box(out, cx, 0.02, Math.min(w - 0.16, 0.46), Math.min(depth - 0.2, 0.4), h - 0.002, 0.006, "metal");
    box(out, cx, back + run.depth - 0.06, 0.03, 0.03, h, 0.16, "metal");
  }
  if (u.kind === "hob") box(out, cx, 0.01, Math.min(w - 0.08, 0.56), Math.min(depth - 0.08, 0.48), h, 0.006, "dark");
  return out;
}

/** A row of units along x (front at +z), centred on x=0. */
function runParts(run: Run): Raw[] {
  const out: Raw[] = [];
  const total = run.units.reduce((s, u) => s + u.width, 0);
  let x = -total / 2;
  for (const u of run.units) {
    out.push(...unitParts(run, u, x + u.width / 2));
    x += u.width;
  }
  return out;
}

/** Turns a run's parts to face a side and moves them; `turn` counts quarter turns to the right. */
function place(out: Raw[], run: Raw[], cx: number, cz: number, turn: number, H: number): void {
  const a = (turn * Math.PI) / 2;
  const c = Math.round(Math.cos(a));
  const s = Math.round(Math.sin(a));
  for (const p of run) {
    const x = p.x * c + p.z * s;
    const z = -p.x * s + p.z * c;
    const w = turn % 2 ? p.d : p.w;
    const d = turn % 2 ? p.w : p.d;
    out.push({ x: cx + x, z: cz + z, w, d, y: p.y, h: Math.min(p.h, H), color: p.color });
  }
}

interface Parts {
  W: number;
  D: number;
  H: number;
  parts: Raw[];
}

/** The side run's units: plain doors and drawers filling `side`. */
function sideUnits(side: number): KitchenUnit[] {
  const count = Math.max(1, Math.round(side / 0.6));
  const width = side / count;
  return Array.from({ length: count }, (_, i) => ({ kind: i % 3 === 1 ? "drawers" : "door", width }));
}

function kitchenParts(p: KitchenParams, units: KitchenUnit[], layout: KitchenLayout, side: number): Parts {
  const run: Run = { units, depth: p.depth, height: p.height, color: p.color };
  const main = runParts(run);
  const runW = units.reduce((s, u) => s + u.width, 0);
  const d0 = p.depth + 0.02;
  const H = Math.max(p.height, ...units.map((u) => (KITCHEN_UNIT_KINDS.find((k) => k.id === u.kind)?.tall ? TALL : p.height)));
  const parts: Raw[] = [];
  if (layout === "line") {
    place(parts, main, 0, 0, 0, H);
    return { W: runW + 0.02, D: d0, H, parts };
  }
  const sides = layout === "u" ? 2 : 1;
  const W = runW + sides * d0 + 0.02;
  const D = d0 + side;
  place(parts, main, 0, D / 2 - d0 / 2, 0, H);
  const sideRun = { ...run, units: sideUnits(side) };
  place(parts, runParts(sideRun), -W / 2 + d0 / 2, D / 2 - d0 - side / 2, 1, H);
  if (sides === 2) place(parts, runParts(sideRun), W / 2 - d0 / 2, D / 2 - d0 - side / 2, 3, H);
  return { W, D, H, parts };
}

function toParts(parts: Raw[], W: number, D: number, H: number): PackPart[] {
  const out: PackPart[] = [];
  for (const p of parts) {
    const w = clamp(p.w, 0.001, W);
    const d = clamp(p.d, 0.001, D);
    const h = clamp(p.h, 0.001, H);
    const x = clamp(p.x, -W / 2 + w / 2, W / 2 - w / 2);
    const z = clamp(p.z, -D / 2 + d / 2, D / 2 - d / 2);
    const y = clamp(p.y, 0, H - 0.001);
    const yf = round3(y / H);
    const hf = Math.max(0.001, round3(clamp((y + h) / H, 0, 1) - yf));
    out.push({
      shape: "box",
      x: round3(x / W),
      z: round3(z / D),
      w: round3(w / W),
      d: round3(d / D),
      y: yf,
      h: hf,
      color: p.color,
    });
  }
  return out;
}

export function kitchenSize(input: Partial<KitchenParams> | null | undefined): [number, number, number] {
  const p = normaliseKitchen(input);
  const plan = kitchenParts(p, p.units, p.layout, p.side);
  return [round3(plan.W), round3(plan.D), round3(plan.H)];
}

export function islandSize(input: Partial<KitchenParams> | null | undefined): [number, number, number] {
  const p = normaliseKitchen(input);
  const count = Math.max(1, Math.round(p.islandWidth / 0.6));
  const units = Array.from({ length: count }, (_, i) => ({ kind: i % 2 ? "drawers" : "door", width: p.islandWidth / count })) as KitchenUnit[];
  const plan = kitchenParts(p, units, "line", 0);
  return [round3(plan.W), round3(plan.D), round3(plan.H)];
}

/** The kitchen run as one pack item the plan carries itself (an L or U included). */
export function buildKitchen(input: Partial<KitchenParams> | null | undefined, id = "kitchen", name = "Kitchen"): PackItem {
  const p = normaliseKitchen(input);
  const plan = kitchenParts(p, p.units, p.layout, p.side);
  return {
    id,
    name: { en: name },
    size: [round3(plan.W), round3(plan.D), round3(plan.H)],
    mount: "floor",
    fixed_size: true,
    parts: toParts(plan.parts, plan.W, plan.D, plan.H),
  };
}

/** The island as a pack item of its own. */
export function buildIsland(input: Partial<KitchenParams> | null | undefined, id = "kitchen-island", name = "Island"): PackItem {
  const p = normaliseKitchen(input);
  const count = Math.max(1, Math.round(p.islandWidth / 0.6));
  const units = Array.from({ length: count }, (_, i) => ({ kind: i % 2 ? "drawers" : "door", width: p.islandWidth / count })) as KitchenUnit[];
  const plan = kitchenParts(p, units, "line", 0);
  return {
    id,
    name: { en: name },
    size: [round3(plan.W), round3(plan.D), round3(plan.H)],
    mount: "floor",
    fixed_size: true,
    parts: toParts(plan.parts, plan.W, plan.D, plan.H),
  };
}
