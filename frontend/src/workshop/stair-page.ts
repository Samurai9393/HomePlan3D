// The stair kit's page in the editor's settings: the shape and its measures, beside the stair in 3D. Every change
// writes the plan's workshop state and rebuilds the plan item, so all placed stairs follow at once.

import type { ModuleField, ModuleHost, ModulePage } from "../modules.ts";
import { STAIR_SHAPES, buildStair, stairSize, type StairShape } from "./stair.ts";
import { STAIR_ITEM, applyStair, workshopState } from "./state.ts";

export const STAIR_PAGE_ID = "homeplan3d.workshop/stair";

const round = (v: number, digits = 2) => String(Math.round(v * 10 ** digits) / 10 ** digits);

/** Whether a shape turns a corner (only then the turning direction matters). */
const turns = (shape: StairShape): boolean => shape.startsWith("l_") || shape.startsWith("u_");

export function stairPage(host: ModuleHost): ModulePage {
  const building = host.building();
  const state = workshopState(building).stair;
  const [w, d] = stairSize(state);
  const fields: ModuleField[] = [
    {
      kind: "select",
      label: "Shape",
      value: state.shape,
      options: STAIR_SHAPES.map((s) => ({ id: s.id, label: s.label })),
      set: (v) => applyStair(host, { shape: v as StairShape }),
    },
    { kind: "number", label: "Floor to floor (m)", value: state.height, step: 0.01, min: 1.8, max: 4.5, set: (v) => v !== null && applyStair(host, { height: v }) },
    { kind: "number", label: "Flight width (m)", value: state.width, step: 0.05, min: 0.6, max: 1.6, set: (v) => v !== null && applyStair(host, { width: v }) },
    { kind: "number", label: "Steps", value: state.steps, step: 1, min: 3, max: 26, set: (v) => v !== null && applyStair(host, { steps: Math.round(v) }) },
    { kind: "number", label: "Going of one step (m)", value: state.tread, step: 0.01, min: 0.18, max: 0.34, set: (v) => v !== null && applyStair(host, { tread: v }) },
  ];
  if (turns(state.shape)) {
    fields.push({
      kind: "select",
      label: "Turns",
      value: state.turn,
      options: [
        { id: "left", label: "Left" },
        { id: "right", label: "Right" },
      ],
      set: (v) => applyStair(host, { turn: v === "right" ? "right" : "left" }),
    });
  }
  fields.push(
    { kind: "check", label: "Handrail", value: state.rail, set: (v) => applyStair(host, { rail: v }) },
    {
      kind: "text",
      text: `${round(w)} × ${round(d)} m, ${state.steps} steps of ${round(state.height / state.steps, 3)} m rise.`,
    },
  );
  return {
    id: STAIR_PAGE_ID,
    title: "Stairs",
    fields,
    preview: buildStair(state, STAIR_ITEM, "Stair"),
  };
}
