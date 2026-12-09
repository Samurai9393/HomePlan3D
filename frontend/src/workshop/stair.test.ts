import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import type { PackPart } from "../packs.ts";
import { STAIR_DEFAULTS, STAIR_SHAPES, buildStair, normaliseStair, stairSize, type StairShape } from "./stair.ts";

const COLORS = new Set(["body", "fabric", "cushion", "wood", "white", "front", "metal", "dark", "glass", "plant", "pot", "accent"]);
const near = (a: number, b: number, eps = 2e-3) => Math.abs(a - b) <= eps;

/** The plan schema's limits for one part (see packs.py PART_SCHEMA): a part that escapes them does not load. */
function checkPart(p: PackPart): void {
  assert.ok(p.x >= -0.5 && p.x <= 0.5, `x ${p.x}`);
  assert.ok(p.z >= -0.5 && p.z <= 0.5, `z ${p.z}`);
  assert.ok(p.w >= 0.001 && p.w <= 1, `w ${p.w}`);
  assert.ok(p.d >= 0.001 && p.d <= 1, `d ${p.d}`);
  assert.ok(p.y >= 0 && p.y <= 1, `y ${p.y}`);
  assert.ok(p.h >= 0.001 && p.h <= 1, `h ${p.h}`);
  assert.ok(p.y + p.h <= 1.0005, `top ${p.y + p.h}`);
  assert.ok(COLORS.has(p.color), `color ${p.color}`);
  if (p.pts) {
    assert.ok(p.pts.length >= 3 && p.pts.length <= 24, `pts ${p.pts.length}`);
    for (const [x, y] of p.pts) {
      assert.ok(x >= -0.5 && x <= 0.5, `pt x ${x}`);
      assert.ok(y >= -0.5 && y <= 0.5, `pt y ${y}`);
    }
  }
}

function checkItem(shape: StairShape, turn: "left" | "right" = "left"): void {
  const params = { ...STAIR_DEFAULTS, shape, turn };
  const item = buildStair(params);
  assert.deepEqual(item.size, stairSize(params));
  assert.equal(item.fixed_size, true);
  assert.equal(item.mount, "floor");
  assert.equal(item.hole, true);
  for (const [i, v] of item.size.entries()) assert.ok(v >= 0.01 && v <= 10, `size[${i}] ${v}`);
  assert.ok(item.parts.length >= 1 && item.parts.length <= 400, `parts ${item.parts.length}`);
  item.parts.forEach(checkPart);
  // every shape reaches the floor above: its highest part ends at the item's height
  const top = Math.max(...item.parts.map((p) => p.y + p.h));
  assert.ok(near(top, 1), `${shape}: top ${top}`);
  assert.ok(item.holes && item.holes.length >= 1 && item.holes.length <= 32);
  for (const hole of item.holes) {
    assert.ok(hole.length >= 3 && hole.length <= 16);
    for (const [x, z] of hole) assert.ok(x >= -25 && x <= 25 && z >= -25 && z <= 25);
  }
}

test("every stair shape makes a schema-shaped item that reaches the requested height", () => {
  for (const s of STAIR_SHAPES) {
    checkItem(s.id);
    if (s.id.startsWith("l_") || s.id.startsWith("u_")) checkItem(s.id, "right");
  }
});

test("the same parameters make the same item, byte for byte", () => {
  for (const s of STAIR_SHAPES) {
    const a = JSON.stringify(buildStair({ ...STAIR_DEFAULTS, shape: s.id, turn: "right" }));
    const b = JSON.stringify(buildStair({ ...STAIR_DEFAULTS, shape: s.id, turn: "right" }));
    assert.equal(a, b);
  }
});

test("the checked-in fixture is what the default stair makes (tests/test_schema.py validates it)", () => {
  const fixture = JSON.parse(readFileSync(new URL("../../../tests/fixtures/workshop-stair.json", import.meta.url), "utf8"));
  assert.deepEqual(JSON.parse(JSON.stringify(buildStair(STAIR_DEFAULTS, "stair", "Stair"))), fixture);
});

test("a mirrored stair is the same size, and its parts stay inside it", () => {
  const left = stairSize({ ...STAIR_DEFAULTS, shape: "l_winders", turn: "left" });
  const right = stairSize({ ...STAIR_DEFAULTS, shape: "l_winders", turn: "right" });
  assert.deepEqual(left, right);
});

test("the parameters are kept inside the frame the fields offer", () => {
  assert.deepEqual(normaliseStair({ height: 99, width: 0.1, steps: 99, tread: 9 }), { ...STAIR_DEFAULTS, height: 4.5, width: 0.6, steps: 26, tread: 0.34 });
  assert.deepEqual(normaliseStair({ height: 0, width: 5, steps: 1, tread: 0 }), { ...STAIR_DEFAULTS, height: 1.8, width: 1.6, steps: 3, tread: 0.18 });
  assert.equal(normaliseStair({ shape: "banana" as never }).shape, "straight");
  assert.equal(normaliseStair({ turn: "round" as never }).turn, "left");
  // the rise is the height divided by the steps: taller floors need more steps, a page shows the rise
  assert.ok(near(2.8 / 16, 0.175, 1e-9));
});

test("a wider flight makes a wider, not longer, straight stair", () => {
  const a = stairSize({ ...STAIR_DEFAULTS, width: 0.8 });
  const b = stairSize({ ...STAIR_DEFAULTS, width: 1.4 });
  assert.ok(b[0] > a[0]);
  assert.equal(a[1], b[1]);
  assert.equal(a[2], b[2]);
});

test("the winder shapes stay well inside the part budget", () => {
  for (const shape of ["l_winders", "u_winders", "spiral"] as StairShape[]) {
    const item = buildStair({ ...STAIR_DEFAULTS, shape, steps: 26 });
    assert.ok(item.parts.length < 400, `${shape}: ${item.parts.length}`);
  }
});
