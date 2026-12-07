# Plan: sync latest upstream `neonplan3d` into HomePlan 3D (2026-12-06)

Status: for review only. No fetch, branch, merge or file change happens until you approve this plan and confirm the network fetch for this run.
Skill: `neonplan-sync` (`.opencode/skills/neonplan-sync/SKILL.md` + `references/protected-surfaces.md`, `references/merge-recipe.md`). That skill is the only sanctioned upstream fetch path; `AGENTS.md` keeps banning normal upstream syncing.
Supersedes the execution part of `Plans/sync-neonplan3d-latest.md` (2026-12-04); that file stays as a record.

## Goal

Bring `main` (currently upstream 4.0.2) up to current upstream `neonplan3d` `HEAD` while keeping every fork guarantee: MIT/open-source config with all implemented features enabled, no shop/licence/account/telemetry, unsigned `fp3dpack` v1 plus module approval, local-only diagnostics, English-only product, local-only tooling/demo data, and bundles rebuilt locally.

## Verified starting state (read-only checks done today)

- `main` is `5d3db322` ("new plan"), in sync with `HomePlan3D/main`. `custom_components/homeplan3d/manifest.json` says `4.0.2`. Working tree is clean.
- **The 4.0.9 sync already exists but is unmerged**: branch `sync/neonplan-20261204` (also on origin) = single commit `939fa3f8` "sync: neonplan 4.0.9", built from upstream `fbbea155` on top of the 4.0.7 tree.
  - 90 files, +4123/-1482: 9 regenerated bundles, `site/import/neonplan-import.js`, `manifest.json` 4.0.9, `packs.py`, `schema.py`, `locate/scanners.py`, `frontend/build.mjs`, ~45 `frontend/src` files + tests, `docs/*`, 5 new workshop images, `preview/index.html`, `tests/test_{locate,packs,schema}.py`.
  - Protected files **not** touched by that commit: `open-source-config.json`, `frontend/src/features.ts`, `websocket.py`, `diagnostics_report.py`. No `frontend/lang/`, no extra `translations/*.json`.
  - `packs.py` / `schema.py` hunks are type/validation changes only (no signature, publisher, licence, instance or telemetry strings in the diff), but they still need the full hunk audit in step 4.
  - No 2026-12 entry exists in `.claude/memory/`, and no evidence the branch was ever typechecked, tested or built. Treat it as **unverified**, not done.
- Other sync branches are dead weight: `sync/neonplan-20261125` and `sync/neonplan-20261203` are identical to `main` (zero work); `sync/neonplan-20261203-wip` (`c9314a10`) is the older 4.0.7 attempt, superseded by 4.0.9. No worktrees registered, no `refs/tmp/neonplan-sync/*`.
- `main` carries unresolved conflict markers in local-only memory files: `.claude/memory/memory.md` (lines 9-17) and `.claude/memory/domain/stl-converter-tool.md` (lines 10-29).
- Baseline from the 12-04 run (re-measure, do not trust blindly): Node 24 / npm 11, Python 3.14 with the `ha_sockets_plugin` shim, `mypy` 126 errors in 8 files, pytest 159 passing, bundle budgets 940 KB 3D / 1160 KB editor / 870 KB main.

## Decisions to confirm before execution

1. **Base branch — decided: start fresh from `main`.** `sync/neonplan-20261206` is cut from `main` at `5d3db322`, and the whole 4.0.2 → fetched `HEAD` change set is applied from upstream source, per the skill. `939fa3f8` (4.0.9) is used only as a **reference diff**, never as the branch base: it can show what upstream 4.0.9 contained and which fork edits the previous run made, but nothing is carried over unless independently re-derived and audited.
2. **Upstream target.** If fetched `HEAD` is still `fbbea155`/4.0.9, the job is audit + verify only (no upstream delta). If it is newer, merge just the newer delta on top and report both SHAs and version(s).
3. **Memory markers.** Fix the two local-only conflict-marker files on a separate commit before the sync commit (they are currently broken on `main`), so the sync commit stays a pure upstream apply. Alternative: separate `fix/memory-conflict` branch first, then sync from `main`.

## Steps

### 0. Gate

- [ ] Get explicit "fetch approved" for this run (run-scoped only; no `AGENTS.md` edit, no remote add, no push, no upstream PR).
- [ ] Confirm decisions 1-3.

### 1. Prepare

- [ ] Confirm clean `git status --short` on `main`; create `sync/neonplan-20261206` from `main` (add `-2`, `-3` if taken).
- [ ] `git switch main; git switch -c sync/neonplan-20261206`.
- [ ] Do not base on or merge `939fa3f8`; keep `sync/neonplan-20261125`, `sync/neonplan-20261203`, `sync/neonplan-20261203-wip` and `sync/neonplan-20261204` untouched during the sync.

### 2. Fetch

- [ ] `git fetch --no-tags https://github.com/Mastershort/neonplan3d.git "+HEAD:refs/tmp/neonplan-sync/latest"`.
- [ ] `git rev-parse refs/tmp/neonplan-sync/latest`; record the SHA, compare `CHANGELOG.md`/`manifest.json` against the 4.0.9 tree (`fbbea155`).
- [ ] No `remote add`, `pull`, `push`, `merge`, `cherry-pick` or upstream PR.

### 3. Compare trees

- [ ] Temporary worktrees under `%TEMP%\opencode\neonplan-sync-20261206`: `base` at import commit `b63d2ca`, `upstream` at the fetched ref.
- [ ] `git diff --name-status b63d2ca $ref` (all upstream changes since the copy), `git diff --name-status b63d2ca HEAD` (all fork changes), and `git diff --name-status 939fa3f8 $ref` (what is still missing from 4.0.9).
- [ ] Classify every path: protected / shared / local-only / upstream-new / upstream-deleted. Note that a single upstream module can need hunks from several upstream commits.

### 4. Use the 4.0.9 commit as reference only

- [ ] Build the path inventory for the full 4.0.2 → `HEAD` range; do not copy files from `939fa3f8`.
- [ ] Diff `main..939fa3f8` per path to see how upstream 4.0.9 surfaces changed and which fork edits the previous run made; use it to spot hunks that are easy to miss, then re-derive them from the upstream worktree.
- [ ] Spot-check the riskiest shared files against the reference (`packs.py`, `schema.py`, `tests/test_{packs,schema}.py`, `locate/scanners.py`, `frontend/build.mjs`, `frontend/src/{i18n,i18n-editor,features,packs}.ts`, `components/editor.ts`, `components/view3d.ts`, `CHANGELOG.md`, `docs/*`), then verify the fresh result independently.
- [ ] Confirm no signature/publisher/`licensee`/`instance` checks, no shop/licence commands, no telemetry, no `UNRELEASED`/disabled feature IDs, no German/locale branches reintroduced; `docs/anleitung.md` filename and stable identifiers kept.
- [ ] Confirm `preview/index.html` is demo-only and `site/import/neonplan-import.js` is treated as build output, not hand-merged.
- [ ] Report the differences found between the fresh result and the inherited 4.0.9 commit (that gap is the value of this audit).

### 5. Apply the full delta (4.0.2 → fetched HEAD)

- [ ] Protected files: hand-merge hunks only, never take the upstream file wholesale (`open-source-config.json`, `features.ts` + tests, `websocket.py`, `packs.py`, `diagnostics_report.py`, English-only surfaces, `build.mjs` guards/budgets).
- [ ] Shared files: take upstream improvements while keeping fork edits.
- [ ] Local-only stays untouched: `furniture-packs/`, `tools/StlToFp3dPack*`, `Plans/`, `Prompts/`, `.claude/memory/`, `preview/demo-*`, `site/` static content.
- [ ] Upstream-new: copy, then strip shop/licence/locale/branding before saving. Upstream-deleted: keep the local file when it has local changes.
- [ ] New feature IDs, if any: add to `open-source-config.json` and `features.ts` lists as `enabled: true`, never `UNRELEASED`; update `features.test.ts` coverage.
- [ ] Never copy upstream bundles.
- [ ] Stop and ask with file and line detail if a protected guarantee cannot be preserved or a hunk is ambiguous.

### 6. Verify (CI order)

Frontend, from `frontend/`:

- [ ] `npm ci`
- [ ] `npm run typecheck`
- [ ] `npm test` (compare test count with the current `main` baseline, not just green)
- [ ] `npm run build` (940 KB 3D / 1160 KB editor budgets — trim, never silently raise)
- [ ] `git diff --exit-code -- ../custom_components/homeplan3d/frontend` after the rebuild

Python, from the repo root:

- [ ] `pip install -r requirements_test.txt ruff mypy`
- [ ] `ruff check custom_components tests`
- [ ] `ruff format --check custom_components tests`
- [ ] `mypy custom_components/homeplan3d` (diff against the recorded 126-error/8-file baseline; only new errors are regressions)
- [ ] `pytest -q` with the Windows `ha_sockets_plugin` shim if the default HA plugin fails on `fcntl`
- [ ] `python -c "from pathlib import Path; from custom_components.homeplan3d.packs import read_pack; [read_pack(p.read_text(encoding='utf-8')) for p in Path('furniture-packs').glob('*.fp3dpack')]"`

Conditional:

- [ ] `dotnet build`/`dotnet test` under `tools/StlToFp3dPack*` only if those files changed.
- [ ] Explicitly re-run `tests/test_packs.py::test_shop_and_license_commands_are_gone`, `tests/test_diagnostics_report.py`, `frontend/src/features.test.ts`.

### 7. Protected-surface re-check

- [ ] Config is `open-source`/MIT, every implemented feature enabled, no shop/bundle/supporter keys.
- [ ] `hasFeature()` reads shipped config only; `released()` true; `labOn()` false; `packLacksModule()` false; JSON import keeps `with { type: "json" }`.
- [ ] No `homeplan3d/license/*`, `packs/install`, `previews/get`; `modules/code|review|approve` intact with admin approval.
- [ ] Packs stay unsigned `fp3dpack` v1 with `module_sha()` and pending approval; no signature/publisher/instance fields.
- [ ] Diagnostics local-only, no `endpoint` field, delete clears data.
- [ ] No `frontend/lang/`, no non-English `translations/*.json`, `translate()` ignores `hass.language`, no German prose in UI/docs/comments.
- [ ] Old-WebView guards still fail on `?.(...spread)`, `Object.hasOwn`, `findLast*`, `toSorted*`, bare `dvh`.
- [ ] No `deploy.local.json`, `private/`, `frontend/_*`, `preview/screenshots/`, real plans/IPs/device names.

### 8. Report

- [ ] Report: previous and new upstream SHAs, version change (4.0.2 → target), changed files by category, guarantees preserved, notable hunk resolutions, unresolved conflicts, verification numbers.
- [ ] Compare the result with the unmerged `939fa3f8` (4.0.9) work: list what the fresh apply did differently or missed, so you can decide whether to discard or keep that branch afterwards.
- [ ] Leave `sync/neonplan-20261206` unmerged; commit only if you ask.

## Cleanup

- [ ] Remove both comparison worktrees and delete `refs/tmp/neonplan-sync/latest`.
- [ ] `git diff --check`; `git status --short --untracked-files=all` shows only intended changes.
- [ ] Update `.claude/memory/` with the new upstream SHA, version, verification baseline (part of decision 3).
- [ ] Propose (do not execute) deleting the empty `sync/neonplan-20261125` / `sync/neonplan-20261203` branches and the superseded `sync/neonplan-20261203-wip`.

## Likely conflict areas

- `packs.py` / `schema.py` + `test_packs.py` / `test_schema.py` (unsigned pack, module approval).
- `frontend/build.mjs` (old-WebView guards + budgets) and the 9 bundles.
- `frontend/src/i18n*.ts`, `components/editor.ts`, `components/view3d.ts`, new workshop/kitchen/stair UI for locale branches and store wording.
- `open-source-config.json` / `features.ts` if upstream adds feature IDs.
- `CHANGELOG.md` and `docs/*` prose (vendor names, non-English text, store links), while keeping `docs/anleitung.md` and fixture identifiers.

## Exclusions

- No real floor plans, IPs, device names, `deploy.local.json`, `private/`, `frontend/_*.{mjs,mts,ts}`, `preview/screenshots/`.
- No commit, merge to `main`, push, remote change or upstream PR; no budget raises or test disabling to make checks pass.
