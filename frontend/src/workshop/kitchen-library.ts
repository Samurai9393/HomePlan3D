// The kitchen kit in the editor's furniture library: a tap drops the run and, when it is switched on, its island,
// tied together so the whole kitchen selects, moves and turns as one block.

import type { ModuleHost, ModuleLibraryEntry } from "../modules.ts";
import { setPlanItems } from "../packs.ts";
import { islandSize, kitchenSize } from "./kitchen.ts";
import { ISLAND_ITEM, KITCHEN_ITEM, ensureItems, kitItems, placeItems, planItemType, workshopState, type PlaceSpec } from "./state.ts";

const round = (v: number) => Math.round(v * 10) / 10;

export function kitchenEntry(host: ModuleHost): ModuleLibraryEntry {
  const building = host.building();
  const state = workshopState(building);
  // the plan items the card is drawn from (once; a page change keeps them current)
  ensureItems(host, kitItems(state));
  const after = host.building();
  if (after) setPlanItems("editor", after.settings.items);
  const [w] = kitchenSize(state.kitchen);
  const layout = state.kitchen.layout === "line" ? "one run" : state.kitchen.layout === "l" ? "L" : "U";
  const k = state.kitchen;
  return {
    label: `Kitchen, ${layout}, ${round(w)} m`,
    kind: "kitchen",
    picture: planItemType(KITCHEN_ITEM),
    note: "Workshop",
    // the card's picture changes with every measure the kitchen is built from
    revision: `${k.layout}:${k.side}:${k.units.map((u) => `${u.kind}${u.width}`).join(",")}:${k.island}:${k.islandWidth}:${k.depth}:${k.height}:${k.color}`,
    onTap: () => {
      const now = workshopState(host.building()).kitchen;
      ensureItems(host, kitItems(workshopState(host.building())));
      const run: [number, number, number] = kitchenSize(now);
      const island: [number, number, number] = islandSize(now);
      const specs: PlaceSpec[] = [{ type: planItemType(KITCHEN_ITEM), size: run }];
      if (now.island) specs.push({ type: planItemType(ISLAND_ITEM), size: island, dz: -(run[1] / 2 + island[1] / 2 + 1) });
      const group = host.newId?.("group") ?? undefined;
      placeItems(host, specs, "Tap a spot to place the workshop kitchen.", group);
    },
  };
}
