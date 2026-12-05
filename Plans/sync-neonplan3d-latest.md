# Plan: sync latest upstream `neonplan3d` into HomePlan 3D

Status: for review only. No fetch, branch or file change happens until you approve this plan and confirm the network fetch for the run. Date: 2026-12-04.

Skill: `neonplan-sync` (`.opencode/skills/neonplan-sync/SKILL.md` plus `references/protected-surfaces.md` and `references/merge-recipe.md`). That skill is the only sanctioned upstream fetch path and `AGENTS.md` continues to forbid normal upstream syncing.

## Goal

Take upstream `neonplan3d` code newer than what is in `main` (currently 4.0.2) while keeping every fork guarantee: MIT/open-source config with all features enabled, no shop/licence/account/telemetry, unsigned `fp3dpack` v1 plus module approval, local-only diagnostics, English-only UI/docs, local-only tooling and demo data, and locally rebuilt bundles.

## Verified starting state

- `main` is at `5e25ccff` ("sync"), equal to `HomePlan3D/main`; `custom_components/homeplan3d/manifest.json` says `4.0.2`.
- Working tree is **not** clean: `Plans/sync-homeplan3d-with-neonplan3d.md` is deleted but uncommitted (pre-existing user change, left untouched by this plan).
- Branch `sync/neonplan-20261203-wip` is `main` + one commit `c9314a10` "backup: neonplan 4.0.7 sync attempt before restart": 80 files, +3506/-1369, manifest bumped to `4.0.7`, including the 4.0.7 changelog entry (furniture workshop / stair kit) and 9 regenerated bundles.
  - Already checked on that commit: `open-source-config.json`, `frontend/src/features.ts`, `websocket.py` and `diagnostics_report.py` are unchanged versus `main`; no `frontend/lang/` and only `translations/en.json`. So the obvious protected edits were not made.
  - Not checked: whether it was ever built/tested, and `packs.py` (+36) / `schema.py` (+53) / `test_packs.py` / `test_schema.py` changes now contain signature, licence or locale logic.
- Branches `sync/neonplan-20261203` and `sync/neonplan-20261125` are identical to `main` (empty).
- Leftover scratch dir `%TEMP%\opencode\neonplan-sync-20261125` with `merge-*.txt` notes from the 11-25 run; no worktrees are registered now.
- Pre-existing unresolved merge markers in `.claude/memory/memory.md` and `.claude/memory/domain/stl-converter-tool.md` (local-only files).
- Environment: Node 24.1.0, npm 11.4.1, Python 3.14.7, dotnet 10.0.401, git 2.56.1. Known baselines: `mypy` 126 errors in 8 files, pytest 159/159 with the Windows `ha_sockets_plugin` shim, bundle budgets in `frontend/build.mjs` (`homeplan3d-3d.js` 940 KB, editor 1160 KB, main 870 KB, ...).

## Decisions to confirm before execution

1. **Branch base (recommended: resume `sync/neonplan-20261203-wip`).** Reuse `c9314a10` instead of starting over, after re-verifying it hunk by hunk. Fallback: create `sync/neonplan-20261204` from `main` and redo the 4.0.7 apply if the WIP commit fails review. A literal new branch from `main` means throwing away 80 files of already-applied work.
2. **Dirty deletion.** Restore `Plans/sync-homeplan3d-with-neonplan3d.md` (`git restore`) so the skill's clean-tree gate is met, or commit its deletion as a separate user commit first. It stays untouched unless you pick one.
3. **Upstream target.** If fetched `HEAD` is still 4.0.7, the job is verifying and finishing the WIP attempt. If it is newer, merge only the delta from 4.0.7 to `HEAD` on top, and report both SHAs.
4. **Memory markers.** Fix the two conflict-marker files in the same branch (local-only, no upstream risk) or leave them for a separate change. Recommend leaving them for a separate change so this branch stays a pure sync.

## Steps

### 0. Gate

- [ ] Load the skill and read both reference files.
- [ ] Get your explicit "fetch approved" for this run. Approval is run-scoped; do not edit `AGENTS.md`, add a remote, or push.
- [ ] Confirm decisions 1 and 2 above.

### 1. Prepare

- [ ] Make the tree clean per decision 2, verify `git status --short` is empty on `main`.
- [ ] Either `git switch sync/neonplan-20261203-wip` (decision 1a) or `git switch main; git switch -c sync/neonplan-20261204` (decision 1b, add `-2`, `-3` if taken).
- [ ] Do not merge `sync/neonplan-20261203` / `sync/neonplan-20261125`; they carry no work.

### 2. Fetch

- [ ] `git fetch --no-tags https://github.com/Mastershort/neonplan3d.git "+HEAD:refs/tmp/neonplan-sync/latest"`.
- [ ] `git rev-parse refs/tmp/neonplan-sync/latest`; record and compare with the 4.0.7 snapshot behind `c9314a10` (confirm the WIP commit really is upstream 4.0.7 by checking `CHANGELOG.md` and `manifest.json` in that tree).
- [ ] No `remote add`, `pull`, `push`, `merge` or upstream PR.

### 3. Compare trees

- [ ] Temporary worktrees: `base` at local import commit `b63d2ca`, `theirs` at the fetched ref, under `%TEMP%\opencode\neonplan-sync-20261204`.
- [ ] `git diff --name-status b63d2ca <ref>` (all upstream changes since the copy) and `git diff --name-status b63d2ca HEAD` (all fork changes). For a resumed WIP branch, also diff the WIP commit against the fetched ref to see what is still missing.
- [ ] Build the path inventory and classify: protected, shared, local-only, upstream-new, upstream-deleted.

### 4. Audit the WIP commit (skip if started fresh)

- [ ] Diff `main..c9314a10` file by file for the high-risk shared files: `packs.py`, `schema.py`, `tests/test_packs.py`, `tests/test_schema.py`, `locate/scanners.py`, `frontend/src/i18n.ts`, `i18n-editor.ts`, `components/editor.ts`, `components/view3d.ts`, `build.mjs`, `CHANGELOG.md`, `docs/*`.
- [ ] Confirm nothing in it reintroduces signatures/publisher keys/`licensee`/`instance` checks, shop/licence commands or vendor telemetry; confirm new UI/prose strings are English and locale branches are stripped.
- [ ] Confirm `preview/` changes are demo-only (no real plans/device names) and that `site/import/neonplan-import.js` is treated as build output, not hand-merged.
- [ ] Check new upstream feature IDs against `open-source-config.json` / `features.ts` round-trip test (`features.test.ts`): any new feature must be enabled and listed, never `UNRELEASED` or gated.

### 5. Apply the remaining delta

- [ ] Protected files: hand-merge hunks only, never take the upstream file wholesale.
- [ ] Shared files: keep fork edits, take upstream improvements.
- [ ] Local-only: leave untouched (`furniture-packs/`, `tools/StlToFp3dPack*`, `Plans/`, `Prompts/`, `.claude/memory/`, `preview/demo-*`, `site/` content not produced by the build).
- [ ] Upstream-new: copy, then strip shop/licence/locale/branding before saving.
- [ ] Upstream-deleted: keep local file when it has local changes.
- [ ] Never copy upstream bundles.
- [ ] Stop and ask with file and line detail if a protected guarantee cannot be preserved or a hunk is ambiguous.

### 6. Verify

Frontend, in CI order from `frontend/`:

- [ ] `npm ci`
- [ ] `npm run typecheck`
- [ ] `npm test` (compare the test count with the current `main` baseline, not just "green")
- [ ] `npm run build` (watch the 940 KB 3D and 1160 KB editor budgets; the stair-workshop feature is a likely size risk — fix by trimming, not by raising budgets silently)
- [ ] `git add -A custom_components/homeplan3d/frontend site/import` then `git diff --exit-code -- ../custom_components/homeplan3d/frontend`

Python, from the repository root:

- [ ] `pip install -r requirements_test.txt ruff mypy`
- [ ] `ruff check custom_components tests`
- [ ] `ruff format --check custom_components tests`
- [ ] `mypy custom_components/homeplan3d` (compare against the 126-error/8-file baseline)
- [ ] `PYTHONPATH=<ha-stubs>;<opencode-temp> python -m pytest -q -p ha_sockets_plugin` (Windows needs the recorded shim; otherwise the default HA plugin imports `fcntl`)
- [ ] `python -c "from pathlib import Path; from custom_components.homeplan3d.packs import read_pack; [read_pack(p.read_text(encoding='utf-8')) for p in Path('furniture-packs').glob('*.fp3dpack')]"`

Conditional:

- [ ] `dotnet build` / `dotnet test` for `tools/StlToFp3dPack*` only if those files changed.
- [ ] Spot-check `tests/test_packs.py::test_shop_and_license_commands_are_gone`, `tests/test_diagnostics_report.py`, and `frontend/src/features.test.ts` explicitly.

### 7. Protected-surface re-check

- [ ] `open-source-config.json` is `open-source`/MIT, every implemented feature enabled, no shop/bundle/supporter keys.
- [ ] `hasFeature()` reads shipped config only; `released()` true; `labOn()` false; `packLacksModule()` false; JSON import keeps `with { type: "json" }`.
- [ ] No `homeplan3d/license/*`, `packs/install`, `previews/get`; `modules/code|review|approve` intact with admin approval.
- [ ] Packs remain unsigned `fp3dpack` v1 with `module_sha()` and the pending-approval path; no signature/publisher/instance fields.
- [ ] Diagnostics local-only, no `endpoint` field, delete clears data.
- [ ] No `frontend/lang/`, no non-English `translations/*.json`, `translate()` still ignores `hass.language`, no German prose; stable identifiers (`docs/anleitung.md`, `cover.wohnzimmer`, `light.stehlampe`, `binary_sensor.fenster`) untouched.
- [ ] Old-WebView guards still fail on `?.(...spread)`, `Object.hasOwn`, `findLast*`, `toSorted*`, bare `dvh`; build targets unchanged.
- [ ] Bundles are locally regenerated and match the index; no upstream bundle, no `deploy.local.json`, `private/`, `frontend/_*`, `preview/screenshots/`, real plans/IPs/device names.

### 8. Report

- [ ] Report: previous and new upstream SHAs, version change (4.0.2 → target), files changed by category, guarantees preserved, hunk-level resolutions of note, unresolved conflicts, and full verification output summary.
- [ ] Note the WIP commit outcome explicitly: which of its changes were kept, corrected or dropped.
- [ ] Leave the branch unmerged. Commit only if you ask.

## Cleanup

- [ ] `git worktree remove --force` both comparison worktrees.
- [ ] `git update-ref -d refs/tmp/neonplan-sync/latest`.
- [ ] Remove the stale `%TEMP%\opencode\neonplan-sync-20261125` scratch dir after confirming the WIP/current run does not need its `merge-*.txt` notes.
- [ ] `git diff --check`; `git status --short --untracked-files=all` shows only intended changes.
- [ ] Update `.claude/memory/` with the new upstream SHA, version and verification baseline (unless decision 4 defers memory work, in which case record it as a pending task in the plan/report only).
- [ ] Delete or archive the WIP branch name once adopted, so the next sync does not mistake it for live work.

## Likely conflict areas

- `custom_components/homeplan3d/packs.py`, `schema.py` (unsigned pack + module approval guarantees) and their tests.
- `custom_components/homeplan3d/websocket.py`, `diagnostics_report.py`, `open-source-config.json`.
- `frontend/src/features.ts`, `i18n.ts`, `i18n-editor.ts`, `components/editor.ts`, `build.mjs`.
- New UI areas from 4.0.7+ (furniture workshop / stair kit, module settings page, "My furniture") for locale branches, module install/store wording and bundle size.
- `CHANGELOG.md`, `docs/*` prose for vendor names, Slovak/German text and store links.
- Committed bundles under `custom_components/homeplan3d/frontend/` and `site/import/neonplan-import.js`.

## Exclusions

- No real floor plans, IPs, device names, `deploy.local.json`, `private/`, `frontend/_*.{mjs,mts,ts}`, `preview/screenshots/`.
- No commit, merge to `main`, push, remote change or upstream PR.
- No raising build budgets or disabling tests to make the build pass.
