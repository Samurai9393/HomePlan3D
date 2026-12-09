import assert from "node:assert/strict";
import { test } from "node:test";
import { emptyBuilding, newFloor, type Building } from "../model.ts";
import { MODULE_API, type ModuleHost } from "../modules.ts";
import { buildStair } from "./stair.ts";
import { STAIR_PAGE_ID, stairPage } from "./stair-page.ts";
import { stairEntry } from "./stair-library.ts";
import { WORKSHOP_ID } from "./state.ts";

const tick = () => new Promise((r) => setTimeout(r, 0));

/** The editor's host, cut down to what the workshop uses: a plan that changes, a tap, a selection. */
function makeHost() {
  let building: Building = emptyBuilding();
  building.floors = [newFloor("f1", "Ground", 0)];
  let refreshed = 0;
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
    updateBuilding: (mutate: (next: Building) => void) => {
      const next = structuredClone(building);
      mutate(next);
      building = next;
    },
    refresh: () => void refreshed++,
    newId: (prefix: string) => `${prefix}-${++n}`,
    pickSpot: async () => ({ floorId: "f1", x: 1, z: 2 }),
    select: (id: string) => void (selected = id),
  } as ModuleHost;
  return {
    host,
    get building() {
      return building;
    },
    get refreshed() {
      return refreshed;
    },
    get selected() {
      return selected;
    },
  };
}

test("the stair page carries the shape fields and the stair in 3D", () => {
  const h = makeHost();
  const page = stairPage(h.host);
  assert.equal(page.id, STAIR_PAGE_ID);
  assert.equal(page.title, "Stairs");
  assert.equal(page.preview?.id, "stair");
  const labels = page.fields.map((f) => (f.kind === "select" || f.kind === "number" || f.kind === "check" ? f.label : f.kind));
  assert.deepEqual(labels.slice(0, 6), ["Shape", "Floor to floor (m)", "Flight width (m)", "Steps", "Going of one step (m)", "Handrail"]);
});

test("changing the shape writes the plan and its item, and makes the page anew", () => {
  const h = makeHost();
  const page = stairPage(h.host);
  const shape = page.fields.find((f) => f.kind === "select" && f.label === "Shape");
  assert.ok(shape?.kind === "select");
  shape.set("spiral");
  assert.equal(h.refreshed, 1);
  const saved = h.building.settings.mods?.[WORKSHOP_ID] as { stair?: { shape?: string } } | undefined;
  assert.equal(saved?.stair?.shape, "spiral");
  const item = h.building.settings.items?.stair;
  assert.ok(item);
  assert.deepEqual(item.size, buildStair({ shape: "spiral" }).size);
  // the turning direction only shows for a shape that turns
  const again = stairPage(h.host);
  assert.equal(again.fields.some((f) => f.kind === "select" && f.label === "Turns"), false);
});

test("changing a measure updates the stair item every placed stair is drawn from", () => {
  const h = makeHost();
  h.building.floors[0].furniture = [{ id: "s1", type: "pack:plan:stair", x: 0, z: 0, rotation: 0, w: 0.9, d: 4, h: 2.8, variant: null }];
  const before = stairEntry(h.host).revision;
  const height = stairPage(h.host).fields.find((f) => f.kind === "number" && f.label === "Floor to floor (m)");
  assert.ok(height?.kind === "number");
  height.set(3.2);
  const item = h.building.settings.items?.stair;
  assert.ok(item);
  const piece = h.building.floors[0].furniture[0];
  assert.deepEqual([piece.w, piece.d, piece.h], item.size);
  // the library card's picture is drawn anew when a measure changes
  assert.notEqual(stairEntry(h.host).revision, before);
});

test("the library offers the stair as built and drops one copy on a tap", async () => {
  const h = makeHost();
  const entry = stairEntry(h.host);
  assert.equal(entry.kind, "stairs");
  assert.equal(entry.picture, "pack:plan:stair");
  assert.equal(entry.note, "Workshop");
  entry.onTap();
  await tick();
  const pieces = h.building.floors[0].furniture;
  assert.equal(pieces.length, 1);
  assert.equal(pieces[0].type, "pack:plan:stair");
  const item = h.building.settings.items?.stair;
  assert.ok(item);
  assert.deepEqual([pieces[0].w, pieces[0].d, pieces[0].h], item.size);
  assert.equal(h.selected, pieces[0].id);
  assert.equal(pieces[0].group, undefined);
});
