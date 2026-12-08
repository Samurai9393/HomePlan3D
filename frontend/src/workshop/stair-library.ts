// The stair kit in the editor's furniture library: a tap drops the stair as built on its page, so the library card
// shows the same piece the page previews.

import type { ModuleHost, ModuleLibraryEntry } from "../modules.ts";
import { setPlanItems } from "../packs.ts";
import { STAIR_SHAPES, stairSize } from "./stair.ts";
import { STAIR_ITEM, ensureItems, kitItems, placeItem, planItemType, workshopState } from "./state.ts";

const round = (v: number) => Math.round(v * 10) / 10;

export function stairEntry(host: ModuleHost): ModuleLibraryEntry {
  const building = host.building();
  const state = workshopState(building);
  // the plan items the card is drawn from (once; a page change keeps them current)
  ensureItems(host, kitItems(state));
  const after = host.building();
  if (after) setPlanItems("editor", after.settings.items);
  const shape = STAIR_SHAPES.find((s) => s.id === state.stair.shape)?.label ?? "Straight";
  const size = stairSize(state.stair);
  return {
    label: `${shape} stair, ${round(state.stair.height)} m`,
    kind: "stairs",
    picture: planItemType(STAIR_ITEM),
    note: "Workshop",
    // the card's picture changes with every measure the stair is built from
    revision: `${state.stair.shape}:${state.stair.height}:${state.stair.width}:${state.stair.steps}:${state.stair.tread}:${state.stair.turn}:${state.stair.rail}`,
    onTap: () => {
      ensureItems(host, kitItems(workshopState(host.building())));
      placeItem(host, planItemType(STAIR_ITEM), size);
    },
  };
}
