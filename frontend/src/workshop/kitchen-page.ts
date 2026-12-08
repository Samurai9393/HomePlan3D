// The kitchen kit's page in the editor's settings: the run's layout and measures, and a front elevation to tap the
// units in. Every change writes the plan's workshop state and rebuilds the plan items, so all placed kitchens follow.

import type { ModuleHost, ModulePage } from "../modules.ts";
import { KITCHEN_COLORS, KITCHEN_LAYOUTS, KITCHEN_UNIT_KINDS, buildKitchen, kitchenSize, nextKind, type KitchenParams, type KitchenUnit, type KitchenUnitKind } from "./kitchen.ts";
import { KITCHEN_ITEM, applyKitchen, workshopState } from "./state.ts";

export const KITCHEN_PAGE_ID = "homeplan3d.workshop/kitchen";

const round = (v: number) => String(Math.round(v * 100) / 100);

/** Short names for the small fronts of the elevation. */
const SHORT: Record<KitchenUnitKind, string> = {
  door: "Door",
  drawers: "Drawers",
  sink: "Sink",
  hob: "Hob",
  oven: "Oven",
  dishwasher: "Dishwasher",
  fridge: "Fridge",
  open: "Open",
};

const FRONT: Record<string, string> = {
  front: "#d8d2c6",
  white: "#f2f0ea",
  body: "#b9b2a6",
  wood: "#a97c50",
  dark: "#3a3f44",
  metal: "#9aa3a8",
};

const tall = (kind: KitchenUnitKind): boolean => KITCHEN_UNIT_KINDS.find((k) => k.id === kind)?.tall ?? false;

/** Replaces the unit at `index` (a tap turns it into the next kind). */
function withUnit(units: KitchenUnit[], index: number, patch: Partial<KitchenUnit>): KitchenUnit[] {
  return units.map((u, i) => (i === index ? { ...u, ...patch } : u));
}

function smallButton(label: string, title: string, run: () => void): HTMLButtonElement {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = label;
  b.title = title;
  b.style.cssText = "width:18px;height:18px;padding:0;font-size:11px;line-height:1;cursor:pointer";
  b.addEventListener("click", run);
  return b;
}

/** The front elevation and its controls, in plain DOM (the host's form classes apply inside). */
function elevation(host: ModuleHost, units: KitchenUnit[], color: string): HTMLElement {
  const wrap = document.createElement("div");
  wrap.style.cssText = "display:flex;flex-direction:column;gap:8px;padding:2px 0";
  const row = document.createElement("div");
  row.style.cssText = "display:flex;gap:3px;align-items:flex-end;min-height:136px;overflow-x:auto;padding:2px;border-bottom:2px solid var(--fp3d-line,#c9c5bd)";
  units.forEach((u, i) => {
    const cell = document.createElement("div");
    cell.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:2px;flex:0 0 auto";
    const front = document.createElement("button");
    front.type = "button";
    front.title = "Tap to change the unit";
    const px = Math.max(26, Math.round(u.width * 64));
    const ph = tall(u.kind) ? 126 : 58;
    front.style.cssText = `width:${px}px;height:${ph}px;border:1px solid #8b857b;border-radius:3px;font-size:10px;line-height:1.1;cursor:pointer;padding:1px;color:#222;background:${FRONT[color] ?? FRONT.front}`;
    front.textContent = SHORT[u.kind];
    front.addEventListener("click", () => applyKitchen(host, { units: withUnit(units, i, { kind: nextKind(u.kind) }) }));
    const width = document.createElement("div");
    width.style.cssText = "display:flex;gap:1px";
    width.append(
      smallButton("−", "Narrower", () => applyKitchen(host, { units: withUnit(units, i, { width: Math.round((u.width - 0.1) * 100) / 100 }) })),
      smallButton("+", "Wider", () => applyKitchen(host, { units: withUnit(units, i, { width: Math.round((u.width + 0.1) * 100) / 100 }) })),
    );
    cell.append(front, width);
    row.append(cell);
  });
  if (!units.length) {
    const empty = document.createElement("span");
    empty.textContent = "No units yet: add one below.";
    row.append(empty);
  }
  const controls = document.createElement("div");
  controls.style.cssText = "display:flex;gap:6px;flex-wrap:wrap";
  const button = (label: string, run: () => void): HTMLButtonElement => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "fp3d-btn";
    b.textContent = label;
    b.addEventListener("click", run);
    return b;
  };
  controls.append(
    button("Add unit", () => applyKitchen(host, { units: [...units, { kind: "door", width: 0.6 }] })),
    button("Duplicate last", () => (units.length ? applyKitchen(host, { units: [...units, { ...units[units.length - 1] }] }) : undefined)),
    button("Remove last", () => (units.length ? applyKitchen(host, { units: units.slice(0, -1) }) : undefined)),
  );
  wrap.append(row, controls);
  return wrap;
}

export function kitchenPage(host: ModuleHost): ModulePage {
  const building = host.building();
  const state = workshopState(building).kitchen;
  const units = state.units.map((u) => ({ ...u }));
  const [w, d] = kitchenSize(state);
  const fields: ModulePage["fields"] = [
    {
      kind: "select",
      label: "Layout",
      value: state.layout,
      options: KITCHEN_LAYOUTS.map((l) => ({ id: l.id, label: l.label })),
      set: (v) => applyKitchen(host, { layout: v as KitchenParams["layout"] }),
    },
    { kind: "number", label: "Side run (m)", value: state.side, step: 0.1, min: 0.6, max: 6, set: (v) => v !== null && applyKitchen(host, { side: v }) },
    { kind: "number", label: "Carcass depth (m)", value: state.depth, step: 0.05, min: 0.45, max: 0.75, set: (v) => v !== null && applyKitchen(host, { depth: v }) },
    { kind: "number", label: "Worktop height (m)", value: state.height, step: 0.01, min: 0.8, max: 1, set: (v) => v !== null && applyKitchen(host, { height: v }) },
    {
      kind: "select",
      label: "Fronts",
      value: state.color,
      options: KITCHEN_COLORS.map((c) => ({ id: c.id, label: c.label })),
      set: (v) => applyKitchen(host, { color: v }),
    },
    { kind: "check", label: "Island", value: state.island, set: (v) => applyKitchen(host, { island: v }) },
  ];
  if (state.island) {
    fields.push({ kind: "number", label: "Island width (m)", value: state.islandWidth, step: 0.1, min: 0.9, max: 3.6, set: (v) => v !== null && applyKitchen(host, { islandWidth: v }) });
  }
  fields.push(
    { kind: "text", text: "Tap a front to change the unit; the buttons under it make it narrower or wider." },
    { kind: "custom", key: "homeplan3d.workshop/elevation", mount: (el) => el?.replaceChildren(elevation(host, units, state.color)) },
    {
      kind: "text",
      text: `${round(w)} × ${round(d)} m, ${units.length} units${state.island ? `, island ${round(state.islandWidth)} m` : ""}.`,
    },
  );
  return {
    id: KITCHEN_PAGE_ID,
    title: "Kitchen",
    fields,
    preview: buildKitchen(state, KITCHEN_ITEM, "Kitchen"),
  };
}
