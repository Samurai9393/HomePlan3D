# Bundled furniture workshop kits

Status: for review only. No implementation code is written until you approve this plan and confirm the scope.

Branch: `feat/bundled-workshop-kits`, cut from `main` at `84442da5`.
Note: the unmerged `sync/neonplan-20261206` branch is **not** an ancestor of this branch. Merge order is yours.

## Goal

Replace the shop-only, Supporter-Pass-gated *furniture workshop* with first-party modules that ship inside this
repository and are always available:

- a **stair kit** (straight, L, U, winders, landings, space-saving, spiral),
- a **kitchen kit** (line/L/U with or without an island, unit types, front elevation to tap units in).

No packs, no signing, no licence, no vendor links, no locale machinery. Module code is bundled and runs locally.

## What already exists (verified on `main`)

- `frontend/src/modules.ts` implements the whole `NeonModule` contract: `pages`, `libraryEntries`, `areaFields`,
  `furnitureFields`, `settings`, `scene`, `watch`, voice, etc.
- The editor renders module pages with a **3D preview** (`renderModulePage`, `pageStage`) and a **"My furniture"**
  library section fed by `moduleLibraryEntries`.
- The host given to modules (`editorHost`) offers `building()`, `updateBuilding()`, `newId()`, `select()`,
  `openPage()`, `refresh()`, `pickSpot()`, `canEdit()`.
- Plans already carry module-made furniture:
  - `settings.items` (`Record<string, PackItem>`, max 80, up to 400 parts each, `holes`, `fixed_size`,
    validated by `_plan_items` in `schema.py`),
  - furniture of type `pack:plan:<id>` is drawn on every device by `setPlanItems()` in the editor and 3D bundles,
  - `settings.mods` keeps per-module JSON (max 20 module ids).
- Library kinds already include `stairs` (`lib_kind_stairs: "Stairs & railings"`) and `kitchen`.

So the host side needs **no new API**. The missing pieces are the module code itself, a built-in registration path,
and tests.

## Design decisions

1. **One bundled module, registered statically.** `frontend/src/workshop/index.ts` imports
   `registerBuiltin(WORKSHOP_MODULE)` once; `frontend/src/modules.ts` imports that file for its side effect.
   The workshop never appears in the pack list and is not gated by a feature id.
2. **Built-ins survive pack sync.** `syncModules()` currently deletes every loaded module that is not in the
   installed pack list. It gets a `builtin?: boolean` flag on the loaded entry and skips built-ins when pruning.
   `clearModules()` still clears everything (tests).
3. **State lives in the plan**, so it is saved and shared like any other plan data:
   - kit definitions: `settings.mods["homeplan3d.workshop"]` (`Record<string, unknown>`),
   - generated furniture: `settings.items["stair-1"]`, `settings.items["kitchen-1"]`, …
   - placed copies reference `pack:plan:<id>`, so editing a kit updates every copy in the plan.
4. **Deterministic, pure geometry.** `buildStair(params): PackItem` and `buildKitchen(params): PackItem` are pure
   functions with no host access — easy to unit test, and the same output on every device.
5. **English-only.** Page titles, field labels and notes are module strings (English literals); no i18n keys and no
   new catalogue. Existing UI chrome keeps using `i18n.ts`.

## Phase A — infrastructure (small, low risk)

Files:

- `frontend/src/modules.ts`
  - add `builtin` to `Loaded`, `registerBuiltin(module, release = 1)`, and keep built-ins in `syncModules`.
  - `import "./workshop/index.ts";` at the end (type-only import back from the workshop module avoids a cycle).
- `frontend/src/workshop/index.ts` — creates the module object, merges kit pages/library entries, registers it.
- `frontend/src/workshop/state.ts` — typed read/write helpers for `settings.mods` and `settings.items` with
  safe defaults and id allocation (`stair-1`, `stair-2`, … ≤ 80).
- `frontend/src/modules.test.ts` — adjust expectations; new test that a built-in survives `syncModules([])`.

Exit criteria: typecheck and existing tests green; nothing user-visible yet.

## Phase B — stair kit (the deliverable)

Files:

- `frontend/src/workshop/stair.ts` — parameters, defaults, `buildStair(params): PackItem`, `stairSize(params)`.
- `frontend/src/workshop/stair-page.ts` — the `ModulePage`: `preview` = generated item; fields:
  - shape (`straight` / `L with landing` / `L with winders` / `U with landing` / `U with winders` /
    `space-saving` / `spiral`),
  - floor-to-floor height (default 2.80 m), width (0.90 m), number of steps, tread depth, going,
  - handrail on/off, closed or open risers, turning direction (left/right).
  - every `set()` writes the parameters, regenerates `settings.items`, then calls `host.refresh()`.
- `frontend/src/workshop/stair-library.ts` — one `libraryEntries` entry in kind `stairs`, `picture` =
  `pack:plan:<id>`, note "Workshop", `onTap` drops a copy at `host.pickSpot()` and calls `host.select(newId)`.

Geometry notes (must stay inside the schema):

- Parts are `box`/`poly` (a winder's wedge, a spiral tread as a polygon) with palette-role colours (`body`, `wood`,
  `front`), so finishes still apply.
- `fixed_size: true`, `mount: "floor"`, `hole: true`, and `holes` (convex polygons, ≤ 32 pieces, ≤ 16 points each)
  for the stairwell opening.
- Part budget ≤ 400 per item; a 16-step spiral with treads, newel and rail stays well below that.
- `symbol`: a `line` for the walking line, like the built-in stairs.

Acceptance for the kit:

- each shape reaches the requested floor height exactly (sum of rises = height ± 1 mm),
- footprint stays inside `size`, no part escapes the bounding box,
- L/U winder angles sum correctly; spiral radius and tread count consistent,
- regenerating the same parameters yields byte-identical JSON,
- editing parameters moves every placed copy (covered by a test on the plan item reference).

## Phase C — kitchen kit (separate commit, can be dropped)

Files:

- `frontend/src/workshop/kitchen.ts` — unit model (type, width, front, colour, handle), ~30 unit types in the
  usual widths, `buildKitchen(params): PackItem`.
- `frontend/src/workshop/kitchen-page.ts` — page with a `custom` field that mounts an SVG/CSS **front elevation**
  (plain DOM, host CSS classes) to tap/insert/duplicate/delete units, plus width/depth/height/colour fields.
- `frontend/src/workshop/kitchen-library.ts` — entry in kind `kitchen`, `group` set so the whole kitchen selects,
  moves and turns as one block; wall units generated as separate items hung at `wall_y` if needed.

Scope guard: if this phase grows beyond the stair kit in effort, it is split into its own branch.

## Tests

- `frontend/src/workshop/stair.test.ts` — geometry and determinism (the acceptance list above).
- `frontend/src/workshop/stair-page.test.ts` — field callbacks update `settings.mods` + `settings.items`;
  `refresh()` is called; library `onTap` appends exactly one furniture item and selects it.
- `frontend/src/workshop/kitchen.test.ts` — unit layout, widths, group id, front elevation hit-testing helpers.
- `frontend/src/modules.test.ts` — built-in registration/pruning.
- `tests/test_schema.py` — a real generated item (checked in as a JSON fixture produced by the TS test) passes
  `_plan_items`, including `holes` and 400-part cap.
- Guard test still green: no `private/`, no tracked bundles hand-edited, English-only.

## Validation (CI order)

Frontend: `npm run typecheck` → `npm test` → `npm run build` (size budgets and old-WebView guards), then confirm
`git diff --exit-code -- ../custom_components/homeplan3d/frontend` after committing the rebuilt bundles.

Python: `ruff check custom_components tests` → `ruff format --check` → `pytest -q` (locally with
`$env:PYTHONPATH = "$env:TEMP\opencode\fcntl_stub"`).

## Risks

- **Bundle size**: the workshop adds code to the editor bundle only; the plan's parts data is not code. Budget check
  must pass, otherwise the kitchen elevation is trimmed to CSS-only.
- **Plan size**: one plan item per kit definition (≤ 80) and one entry in `settings.mods` (≤ 20); fine, but the
  state helpers must refuse runaway growth.
- **Editor memoisation**: `_pagesMemo`/`_moduleFieldMemo` are invalidated by `host.refresh()`; every parameter change
  must call it.
- **Old WebViews**: no `Object.hasOwn`, `toSorted`, `findLast*`, optional-call spreads or bare `dvh`.
- **Cross-branch drift**: `sync/neonplan-20261206` also edits `editor.ts`/`modules.ts`; merging both will need a
  small conflict resolution, but no semantic overlap (the sync does not touch module pages).

## Out of scope

- Importing the upstream workshop packs or their images.
- Any shop, Supporter Pass, trial, signing or licence code.
- Additional module kinds beyond stairs and kitchen.

## Open questions

1. Scope: stair kit first (Phase A+B) and kitchen kit only after review, or both in this branch?
2. Should the workshop be an extra id in `open-source-config.json` (enabled), or an always-on built-in with no
   feature id at all? Recommendation: always-on, no id — it is not a gated add-on.
