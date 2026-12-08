import assert from "node:assert/strict";
import { test } from "node:test";
import type { PackPart } from "../packs.ts";
import { KITCHEN_DEFAULTS, KITCHEN_UNIT_KINDS, buildIsland, buildKitchen, islandSize, kitchenSize, nextKind, normaliseKitchen } from "./kitchen.ts";

const COLORS = new Set(["body", "fabric", "cushion", "wood", "white", "front", "metal", "dark", "glass", "plant", "pot", "accent"]);

function checkPart(p: PackPart): void {
  assert.ok(p.x >= -0.5 && p.x <= 0.5, `x ${p.x}`);
  assert.ok(p.z >= -0.5 && p.z <= 0.5, `z ${p.z}`);
  assert.ok(p.w >= 0.001 && p.w <= 1, `w ${p.w}`);
  assert.ok(p.d >= 0.001 && p.d <= 1, `d ${p.d}`);
  assert.ok(p.y >= 0 && p.y <= 1, `y ${p.y}`);
  assert.ok(p.h >= 0.001 && p.h <= 1, `h ${p.h}`);
  assert.ok(p.y + p.h <= 1.0005, `top ${p.y + p.h}`);
  assert.ok(COLORS.has(p.color), `color ${p.color}`);
}

test("a kitchen item follows the schema and its own size", () => {
  for (const layout of ["line", "l", "u"] as const) {
    const params = { ...KITCHEN_DEFAULTS, layout };
    const item = buildKitchen(params);
    assert.deepEqual(item.size, kitchenSize(params));
    assert.equal(item.fixed_size, true);
    assert.equal(item.mount, "floor");
    for (const [i, v] of item.size.entries()) assert.ok(v >= 0.01 && v <= 10, `${layout} size[${i}] ${v}`);
    assert.ok(item.parts.length >= 1 && item.parts.length <= 400);
    item.parts.forEach(checkPart);
    const top = Math.max(...item.parts.map((p) => p.y + p.h));
    assert.ok(Math.abs(top - 1) < 2e-3, `${layout}: top ${top}`);
  }
});

test("the same kitchen makes the same item, byte for byte", () => {
  assert.equal(JSON.stringify(buildKitchen(KITCHEN_DEFAULTS)), JSON.stringify(buildKitchen(KITCHEN_DEFAULTS)));
  assert.equal(JSON.stringify(buildIsland({ ...KITCHEN_DEFAULTS, island: true })), JSON.stringify(buildIsland({ ...KITCHEN_DEFAULTS, island: true })));
});

test("more units make a longer run; a corner and a U add their side runs", () => {
  const one = kitchenSize({ ...KITCHEN_DEFAULTS, units: [{ kind: "door", width: 0.6 }] });
  const two = kitchenSize({ ...KITCHEN_DEFAULTS, units: [{ kind: "door", width: 0.6 }, { kind: "door", width: 0.6 }] });
  assert.ok(two[0] > one[0]);
  assert.equal(one[1], two[1]);
  const l = kitchenSize({ ...KITCHEN_DEFAULTS, layout: "l" });
  const u = kitchenSize({ ...KITCHEN_DEFAULTS, layout: "u" });
  const line = kitchenSize(KITCHEN_DEFAULTS);
  assert.ok(l[0] > line[0]);
  assert.ok(u[0] > l[0]);
  assert.ok(u[1] > line[1]);
});

test("tapping a unit turns it into the next kind, round again", () => {
  let kind = KITCHEN_UNIT_KINDS[0].id;
  for (let i = 0; i < KITCHEN_UNIT_KINDS.length; i++) kind = nextKind(kind);
  assert.equal(kind, KITCHEN_UNIT_KINDS[0].id);
  assert.equal(nextKind("door"), "drawers");
});

test("units are kept to the widths and the total the plan allows", () => {
  const p = normaliseKitchen({ units: Array.from({ length: 30 }, () => ({ kind: "door", width: 2 })) });
  assert.ok(p.units.length <= 16);
  const total = p.units.reduce((s, u) => s + u.width, 0);
  assert.ok(total <= 8.4 + 1e-9, `total ${total}`);
  for (const u of p.units) assert.ok(u.width >= 0.3 && u.width <= 1.2);
});

test("an island keeps the run's depth and height and its own width", () => {
  const p = { ...KITCHEN_DEFAULTS, island: true, islandWidth: 2.4 };
  const [w, d, h] = islandSize(p);
  const [rw, rd, rh] = kitchenSize(p);
  assert.ok(w > 2);
  assert.equal(d, rd);
  assert.equal(h, rh);
  assert.ok(w < rw);
});
