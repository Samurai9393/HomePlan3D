import assert from "node:assert/strict";
import { test } from "node:test";
import { emptyBuilding, newFloor, type Building } from "../model.ts";
import { MODULE_API, type ModuleHost } from "../modules.ts";
import { KITCHEN_DEFAULTS } from "./kitchen.ts";
import { kitchenEntry } from "./kitchen-library.ts";
import { WORKSHOP_ID } from "./state.ts";

const tick = () => new Promise((r) => setTimeout(r, 0));

/** The editor's host, cut down to what the kitchen entry uses. */
function makeHost() {
  const building: Building = emptyBuilding();
  building.floors = [newFloor("f1", "Ground", 0)];
  let n = 0;
  let selected: string | null = null;
  const host = {
    api: MODULE_API,
    hass: () => ({}) as never,
    building: () => building,
    language: () => "en",
    devices: () => [],
    findDevice: () => null,
    openings: () => [],
    energy: () => null,
    consumers: () => [],
    canEdit: () => true,
    updateBuilding: (mutate: (next: Building) => void) => mutate(building),
    refresh: () => {},
    newId: (prefix: string) => `${prefix}-${++n}`,
    pickSpot: async () => ({ floorId: "f1", x: 1, z: 2 }),
    select: (id: string) => void (selected = id),
  } as ModuleHost;
  return { host, building, get selected() { return selected; } };
}

test("the kitchen library offers the run and drops it with its island in one group", async () => {
  const h = makeHost();
  h.building.settings.mods = { [WORKSHOP_ID]: { kitchen: { ...KITCHEN_DEFAULTS, island: true, islandWidth: 1.8 } } };
  const entry = kitchenEntry(h.host);
  assert.equal(entry.kind, "kitchen");
  assert.equal(entry.picture, "pack:plan:kitchen");
  assert.equal(entry.note, "Workshop");
  entry.onTap();
  await tick();
  const pieces = h.building.floors[0].furniture;
  assert.deepEqual(pieces.map((p) => p.type), ["pack:plan:kitchen", "pack:plan:kitchen-island"]);
  const group = pieces[0].group;
  assert.ok(group);
  assert.equal(pieces[1].group, group);
  assert.equal(h.selected, pieces[0].id);
  // a changed unit makes the card draw its picture again
  const before = entry.revision;
  const unit = h.building.settings.mods?.[WORKSHOP_ID] as { kitchen?: { units?: { kind: string; width: number }[] } };
  assert.ok(unit.kitchen?.units?.length);
  unit.kitchen.units[0].width += 0.1;
  assert.notEqual(kitchenEntry(h.host).revision, before);
});
