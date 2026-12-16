# 12 — Product Scope & Recommendations

> Evidence-based product audit recommending what to **Keep**, **Merge**, **Defer**, and **Remove/Clean Up** in future iterations.  
> **Note:** Everything below represents **recommendations for future milestones**, explicitly distinct from the currently implemented state on `master` (`4f0ac41`).

---

## 1. Current Navigation & Feature Dependency Map

| Route / Section ID (`App.svelte`)                              | Visible in Sidebar? | Current Implementation State                                  | Recommendation                                                                                                                                                                                                    |
| -------------------------------------------------------------- | ------------------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dashboard` (`DashboardView.svelte`)                           | Yes                 | Rebuilt editorial two-track home screen                       | **KEEP** — Clean entry point; optionally add a subtle "Reset Demo" or "Export Progress" utility later.                                                                                                            |
| `learning` (`LearningHubView` + 5 `GuidedModuleShell` modules) | Yes (Accordion)     | Fully implemented 5 tabbed modules embedding live engines     | **KEEP** — Core pedagogical spine of the platform.                                                                                                                                                                |
| `builder` (`VisualBuilderView.svelte`)                         | Yes                 | Fully implemented Blockly v13 + safe compiler + 5-tab results | **KEEP & REFINE** — Remove unused `Control & Logic` toolbox category; add JSON pipeline save/load.                                                                                                                |
| `progress` (`MyProgressView.svelte`)                           | Yes                 | Clean local progress view + reset control                     | **KEEP** — Extend with optional JSON export/import for shared school lab computers.                                                                                                                               |
| `neural-network` (`NeuralNetworkExplorerView.svelte`)          | Hidden              | Full standalone explorer (components reused in Modules 1 & 4) | **MERGE / RETAIN AS INTERNAL COMPONENT LIBRARY** — Keep its reusable child components (`NetworkSvgGraph`, `PropagationPlayer`, etc.) powering Modules 1 & 4; no need to re-expose as a competing top-level route. |
| `training-lab` (`TrainingLabView.svelte`)                      | Hidden              | Full standalone lab (components reused in Modules 2, 3 & 4)   | **MERGE / RETAIN AS INTERNAL COMPONENT LIBRARY** — Keep its child components (`DatasetScatterPlot`, `DecisionBoundaryCanvas`, `TrainingMetricsCharts`, etc.) powering Modules 2–4.                                |
| `challenges` (`ChallengesView.svelte`)                         | Hidden              | Placeholder `"Challenges Coming Soon"` empty state            | **DEFER (Next Functional Milestone)** — Either implement 3–5 real auto-graded challenges using `executeWorkflow()` rubrics, or remove the dormant route until built.                                              |

---

## 2. Targeted Technical Cleanups (High Value, Low Effort)

1. **Fix `'uniform'` initialisation (`parameter-init.ts:64–76`):** Sample genuinely from $\mathcal{U}(-a, a)$ using `rng.nextInRange(-limit, limit)` so the code matches the UI label.
2. **Enforce Sigmoid for BCE or implement exact general BCE derivative (`workflow-validator.ts` / `backpropagation.ts`):** Prevents the silent MSE-gradient fallback if a user pairs BCE with a Linear/ReLU output.
3. **Remove unused `Control & Logic` blocks from `DEFAULT_AI_TOOLBOX` (`blockly-service.ts:90–103`):** Eliminates dead blocks that learners can drag onto the canvas without being able to connect.
4. **Remove 6 unused Milestone 1 dashboard files (`src/lib/features/dashboard/*.svelte`):** Reduces codebase noise for collaborators and reviewers.
5. **Add lightweight URL hash sync to `navigationStore`:** Enables browser Back/Forward navigation and direct links like `#/module/3` or `#/builder` without introducing SvelteKit.
6. **Add `@vitest/coverage-v8` and `@axe-core/playwright`:** Provides quantitative test coverage and automated WCAG 2.2 AA regression checks.

---

## 3. Recommended Post-Prototype Roadmap (Research-Aligned)

1. **Phase A — Small-Scale Usability & Learning Pilot (Highest Priority):** Test the existing Two-Track flow (`Modules 1–5` → `Visual AI Builder`) with 10–20 beginners before adding more ML algorithms. Let real misconceptions guide the next UX iteration.
2. **Phase B — Auto-Graded Interactive Challenges:** Wire `ChallengesView` to `executeWorkflow()` with concrete verifiable missions (e.g., _"Achieve $\ge 90\%$ unseen Test Accuracy on Concentric Circles using $\le 6$ hidden neurons"_).
3. **Phase C — Engine Extensions (Only if Pedagogically Justified):** Stratified splitting, optional Momentum/Adam toggle for comparing optimisers on Two Spirals, and Web Worker execution if deeper/larger networks are added.
