# City of Memphis — Apple Cider Autonomous Build Plan

**Target:** `ljrseals-dev/City-of-Memphis`  
**Conductor:** `ljrseals-dev/apple-cider`  
**Execution runner:** `ljrseals-dev/Coding-agent` (C++20 `cma`)  
**Integration branch:** `apple-cider/memphis-autonomous-build`  
**Baseline:** `b406c5740ca9ca3efaf47b5270891c4d206ca4fb`  
**Base branch:** `feat/memphis-bike-city-mvp`  
**Main protection:** do not push directly to `main`; do not merge while required CI is failing or missing.

## 1. Purpose

Use Apple Cider as the conductor, work-order/evidence/review authority, and Coding-agent as the isolated coding runner. Keep the repositories separate: do not vendor or copy either tool into City-of-Memphis.

The existing MVP is a Vite + TypeScript + Three.js illustrative Memphis riverfront/downtown scene with bicycle controls, HUD, and browser recording. It is not yet an authoritative GIS reconstruction. The first objective is to improve the existing application incrementally, not replace it wholesale.

## 2. Verified baseline

- Existing implementation branch: `feat/memphis-bike-city-mvp`
- Existing PR: [#1](https://github.com/ljrseals-dev/City-of-Memphis/pull/1)
- Baseline commit: `b406c5740ca9ca3efaf47b5270891c4d206ca4fb`
- Base `main`: `fc2a57088c3beb60cdcb54300836b046f0fb7f46`
- GitHub Actions build checks observed for the baseline: SUCCESS (run IDs `50962288080` and `50962281645`).
- The PR description says local typecheck/build were written but not run; browser, recording playback, visual regression, and real-device performance were not tested.

Re-check the current PR head and CI immediately before execution. Do not rely on this snapshot if the branch has moved.

## 3. Agent roles and work orders

The current Apple Cider bridge starts **Research and Builder concurrently**, then runs **Critic** against the Builder's isolated worktree. Coding-agent also contains dedicated research, test, security, critic, and builder role prompts/skills. Use distinct, bounded work orders; do not have concurrent builders edit the same files.

### WO-MEM-01 — Repository characterization and GIS data plan
- Research agent: inspect the complete repository, app entry points, coordinate conventions, render loop, controls, and existing tests.
- Research authoritative Memphis open-data/GIS sources for street centerlines, bike facilities, trails, parcels/buildings, parks, riverfront, and landmarks.
- Record source owner, exact dataset/page, license/terms, attribution, update date, coordinate reference system, coverage, and download/API method.
- Do not download or commit map tiles, proprietary imagery, or data with unclear redistribution rights.
- Deliver a source register and a proposed normalized GeoJSON schema. Mark unavailable facts `INSUFFICIENT_EVIDENCE`.

### WO-MEM-02 — GIS ingestion and geographic foundation
- Implement a small, deterministic import/normalization path for explicitly approved open datasets.
- Preserve source attribution and license metadata alongside every imported dataset.
- Validate CRS, bounds, geometry validity, feature IDs, and missing attributes.
- Keep geographic data separate from renderer code.
- Include fixture-based tests; never claim geographic accuracy beyond the input data.

### WO-MEM-03 — Memphis 3D world
- Build a data-driven Three.js scene from the normalized geometry.
- Separate terrain, road network, buildings, parks, riverfront, and landmark layers.
- Use documented approximate/procedural geometry only where authoritative geometry is unavailable; label it as illustrative.
- Add deterministic scene fixtures and camera/navigation smoke tests.

### WO-MEM-04 — Cycling and route network
- Model bike lanes, shared-use paths, trails, crossings, and road segments as distinct feature classes.
- Add a route graph with explicit connectivity and safe handling of disconnected/missing edges.
- Keep routing claims limited to the verified network; do not label a route safe or accessible without evidence.
- Test route connectivity, turn transitions, and route reset behavior.

### WO-MEM-05 — Bicycle physics and interaction
- Characterize existing acceleration, braking, steering, camera, collision, and reset behavior before editing.
- Use delta-time-stable motion and explicit units.
- Add tests for speed bounds, braking, steering, collision response, and reset.
- Preserve keyboard and touch accessibility.

### WO-MEM-06 — UI, recording, and accessibility
- Improve HUD, map/route selection, pause/reset, camera modes, and recording feedback.
- Feature-detect browser recording support and handle permission/codec failures without crashing.
- Test keyboard navigation, reduced-motion behavior, resize handling, and unsupported browser APIs.

### WO-MEM-07 — QA, performance, security, and licensing
- Independently inspect all changes and data provenance.
- Run typecheck, build, automated tests, and available browser tests.
- Measure scene object counts, frame-time behavior, and memory growth on a documented device/browser.
- Check dependency changes, unsafe HTML, remote asset loading, secret exposure, and license/attribution completeness.
- Report unrun checks as `NOT RUN`; no fabricated visual/device/GIS evidence.

## 4. Execution protocol

Apple Cider's documented command is `apple-cider-agents`. It requires:
- A clean Git checkout of City-of-Memphis at the approved baseline.
- A built Coding-agent executable (`cma`).
- A reachable local OpenAI-compatible model server.
- A disposable container or VM for live execution. Coding-agent's command policy and Git worktree isolation are not OS-level isolation.

Example setup (adjust paths and model to the operator's environment):

```bash
# Build the separate runner
cd /path/to/Coding-agent
make test
make
CMA_BIN="$(pwd)/build/cma"

# Start a local model server separately, then configure:
export CMA_LOCAL_BASE=http://127.0.0.1:8080
export CMA_LOCAL_MODEL=qwen2.5-coder

# Use a clean City-of-Memphis checkout on the approved integration branch.
cd /path/to/City-of-Memphis
git status --short
git switch apple-cider/memphis-autonomous-build

# First pass: repository research + one bounded Builder + independent Critic.
apple-cider-agents "Execute WO-MEM-01 only. Inspect the repository and research Memphis open GIS/bicycle data. Do not modify application code. Produce a source register, licensing/attribution assessment, normalized schema proposal, exact evidence, and unresolved questions. Do not invent sources or claim GIS accuracy." \
  --workspace "$PWD" --binary "$CMA_BIN" --model "$CMA_LOCAL_MODEL" \
  --local-url "$CMA_LOCAL_BASE" --execute
```

After review of WO-MEM-01, issue each implementation work order separately. Keep each Builder isolated. Do not launch overlapping Builders against the same files. The current adapter's built-in team is Research + Builder + Critic; it is **not** a general-purpose nine-process parallel scheduler. If independent specialist runs are added, they must have disjoint file ownership and separately recorded worktrees/branches.

## 5. Evidence and acceptance

Every work order must record:
- Repository, branch, baseline SHA, resulting worktree/branch, and changed-file list.
- Exact agent mode, model identifier, command, start/end result, and exit code.
- Exact test/build commands and complete relevant output.
- Data source URLs, licenses, attribution, hashes, CRS, and import validation where data is involved.
- Critic findings, fixes, and unresolved blockers.
- `NOT RUN` for every unexecuted test or device/browser validation.

Only Apple Cider's independent review/falsification paths may mark work orders VERIFIED. Builder completion or a green unit-test run alone is not verification. Preserve append-only evidence and SHA-256 content addressing.

## 6. Git and merge policy

1. Never write directly to `main`.
2. Do not force-push.
3. Builder work happens in Coding-agent's isolated Git worktree.
4. Review the exact diff and evidence before applying any patch.
5. Keep each milestone in a focused feature branch/PR.
6. No merge with failing, missing, stale, or unreviewed required CI.
7. Record PR number, base/head SHAs, workflow run IDs, and final review result.
8. Do not claim deployment, real-world geographic fidelity, or hardware/browser acceptance without direct evidence.

## 7. First execution gate

Start with WO-MEM-01. Do not begin GIS ingestion until its source register confirms the dataset's public availability, license/terms, CRS, coverage, and attribution requirements. Do not replace the existing MVP while the baseline characterization is incomplete.
