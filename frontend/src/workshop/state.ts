// The workshop's state in the plan: what each kit is made of, and the furniture items it generated. Kept in
// `settings.mods` (parameters) and `settings.items` (pack items), so a plan carries its workshop furniture with it
// and every device draws it, with or without the module.

import type { Building, Furniture } from "../model.ts";
import type { ModuleHost } from "../modules.ts";
import type { PackItem } from "../packs.ts";
import { KITCHEN_DEFAULTS, buildIsland, buildKitchen, normaliseKitchen, type KitchenParams } from "./kitchen.ts";
import { STAIR_DEFAULTS, buildStair, normaliseStair, type StairParams } from "./stair.ts";

export const WORKSHOP_ID = "homeplan3d.workshop";
/** The ids the generated items are kept under; the furniture references them as "pack:plan:<id>". */
export const STAIR_ITEM = "stair";
export const KITCHEN_ITEM = "kitchen";
export const ISLAND_ITEM = "kitchen-island";

export interface WorkshopState {
  stair: StairParams;
  kitchen: KitchenParams;
}

interface RawState {
  stair?: Partial<StairParams> | null;
  kitchen?: Partial<KitchenParams> | null;
}

export function workshopState(building: Building | null | undefined): WorkshopState {
  const raw = (building?.settings?.mods?.[WORKSHOP_ID] ?? null) as RawState | null;
  return {
    stair: normaliseStair(raw?.stair ?? STAIR_DEFAULTS),
    kitchen: normaliseKitchen(raw?.kitchen ?? KITCHEN_DEFAULTS),
  };
}

/** The type a placed copy of a plan item has. */
export function planItemType(id: string): string {
  return `pack:plan:${id}`;
}

/**
 * Writes the parameters and the items they make in one save. Every placed copy of a kit takes the item's size, so
 * a changed stair or kitchen moves and grows with it (`fixed_size` drawing scales from the furniture's w/d/h).
 */
export function saveWorkshop(host: ModuleHost, state: WorkshopState, items: readonly PackItem[]): void {
  host.updateBuilding?.((doc) => {
    const mods = { ...(doc.settings.mods ?? {}) };
    mods[WORKSHOP_ID] = { stair: state.stair, kitchen: state.kitchen } as Record<string, unknown>;
    const next = { ...(doc.settings.items ?? {}) };
    for (const item of items) next[item.id] = item;
    doc.settings.mods = mods;
    doc.settings.items = next;
    for (const item of items) {
      const type = planItemType(item.id);
      for (const floor of doc.floors) {
        for (const piece of floor.furniture) {
          if (piece.type !== type) continue;
          piece.w = item.size[0];
          piece.d = item.size[1];
          piece.h = item.size[2];
        }
      }
    }
  });
  host.refresh?.();
}

/** Buildings the defaults were already written to: one attempt per plan, so a render never loops. */
const seeded = new WeakSet<Building>();

/** The items a kit definition makes: always the stair and the kitchen, the island only while it is switched on. */
export function kitItems(state: WorkshopState): PackItem[] {
  const items = [buildStair(state.stair, STAIR_ITEM, "Stair"), buildKitchen(state.kitchen, KITCHEN_ITEM, "Kitchen")];
  if (state.kitchen.island) items.push(buildIsland(state.kitchen, ISLAND_ITEM, "Kitchen island"));
  return items;
}

/** Changes the stair's parameters, rebuilds both kits' items and saves: every placed stair takes the new shape. */
export function applyStair(host: ModuleHost, patch: Partial<StairParams>): void {
  const building = host.building();
  if (!building || !host.canEdit?.()) return;
  const state = workshopState(building);
  state.stair = normaliseStair({ ...state.stair, ...patch });
  saveWorkshop(host, state, kitItems(state));
}

/** Changes the kitchen's parameters, rebuilds both kits' items and saves: every placed kitchen takes the new plan. */
export function applyKitchen(host: ModuleHost, patch: Partial<KitchenParams>): void {
  const building = host.building();
  if (!building || !host.canEdit?.()) return;
  const state = workshopState(building);
  state.kitchen = normaliseKitchen({ ...state.kitchen, ...patch });
  saveWorkshop(host, state, kitItems(state));
}

/**
 * Puts the kits' items into the plan the first time the library asks for them (the card pictures are drawn from
 * them); a page change keeps them current through `saveWorkshop`.
 */
export function ensureItems(host: ModuleHost, items: readonly PackItem[]): void {
  const building = host.building();
  if (!building || !host.canEdit?.()) return;
  const have = building.settings.items ?? {};
  const missing = items.filter((it) => !have[it.id]);
  if (!missing.length || seeded.has(building)) return;
  seeded.add(building);
  host.updateBuilding?.((doc) => {
    const next = { ...(doc.settings.items ?? {}) };
    for (const item of missing) next[item.id] = item;
    doc.settings.items = next;
  });
}

/** One copy the workshop drops: the type it references, its size and where it stands relative to the tapped spot. */
export interface PlaceSpec {
  type: string;
  size: [number, number, number];
  dx?: number;
  dz?: number;
}

/**
 * Drops copies into the plan on the floor shown: the middle of the selected room (or of the plan in view), then
 * selects the first, like the editor does for its own furniture. `group` ties pieces together (a kitchen and its
 * island move, turn and select as one block).
 */
export function placeItems(host: ModuleHost, specs: readonly PlaceSpec[], hint: string, group?: string): void {
  const building = host.building();
  if (!building || !host.canEdit?.() || !specs.length) return;
  void (async () => {
    const spot = await host.pickSpot?.(hint);
    if (!spot) return;
    const ids: string[] = [];
    host.updateBuilding?.((doc) => {
      const floor = doc.floors.find((f) => f.id === spot.floorId);
      if (!floor) return;
      for (const spec of specs) {
        const id = host.newId?.("furniture") ?? `furniture-${Date.now()}`;
        const item: Furniture = {
          id,
          type: spec.type,
          x: spot.x + (spec.dx ?? 0),
          z: spot.z + (spec.dz ?? 0),
          rotation: 0,
          w: spec.size[0],
          d: spec.size[1],
          h: spec.size[2],
          variant: null,
          ...(group ? { group } : {}),
        };
        floor.furniture.push(item);
        ids.push(id);
      }
    });
    if (ids.length) host.select?.(ids[0]);
  })();
}

/** Drops one copy, like the editor places a piece of furniture. */
export function placeItem(host: ModuleHost, type: string, size: [number, number, number], group?: string): void {
  placeItems(host, [{ type, size }], "Tap a spot to place the workshop furniture.", group);
}
