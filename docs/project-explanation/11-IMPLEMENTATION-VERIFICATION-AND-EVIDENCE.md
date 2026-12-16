# 11 — Implementation Verification & Evidence Ledger

> Strict claim-by-claim audit distinguishing **verified implementation**, **automated test evidence**, **known defects/rough edges**, and **unverified claims** as of commit `4f0ac41` on `master`.

---

## 1. Evidence Matrix for Every Major Project Claim

| Project Claim                                                                         | Verification Status              | Concrete Source / Test / Commit Evidence                                                                                                                                                                                            |
| ------------------------------------------------------------------------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pure TypeScript forward propagation (ReLU, Sigmoid, Linear) with step trace**       | **Verified (Code + Unit + E2E)** | `src/lib/engines/neural-network/activations.ts`, `forward-pass.ts`; 19 unit tests (`forward-pass.test.ts`); 4 E2E tests (`neural-explorer.spec.ts`); commit `4e48ec5`.                                                              |
| **4 deterministic 2D synthetic datasets with seeded PRNG**                            | **Verified (Code + Unit + E2E)** | `prng.ts` (Mulberry32 + Box-Muller), `dataset-generators.ts`; 26 unit tests (`dataset-generators.test.ts`); E2E (`training-lab.spec.ts`); commit `a350997`.                                                                         |
| **Disjoint reproducible Train/Validation/Test splitting**                             | **Verified (Code + Unit)**       | `dataset-splitting.ts` (Fisher-Yates); 13 unit tests (`dataset-splitting.test.ts`) verifying zero duplicates & exact counts; commit `6f6c059`.                                                                                      |
| **Analytical backpropagation verified against finite-difference numerical gradients** | **Verified (Code + Unit)**       | `backpropagation.ts`; `backpropagation.test.ts` (7 tests, `relError < 1e-4` across single-layer, Sigmoid MLP, MSE, ReLU MLP, and 2-hidden-layer deep MLP); commits `fd7e383`, `903d64e`.                                            |
| **Genuine XOR (2–4–1) & Linearly Separable convergence ($\ge 95\%$)**                 | **Verified (Code + Unit + E2E)** | `training-engine.test.ts` (XOR 2–4–1 seed `101`, lr `0.8`, 250 epochs → $\ge 95\%$ train acc, loss $< 0.3$; Linear 2–1 → $\ge 95\%$); E2E (`neural-training-journey.spec.ts`, `visual-builder-journey.spec.ts`); commit `2fffeee`.  |
| **Strict Test Set isolation (no data leakage into gradients)**                        | **Verified (Code + Unit)**       | `stepEpoch()` only receives `trainData` and `valData`; `executeWorkflow()` evaluates `datasetSplit.test` only once after the epoch loop (`workflow-executor.ts:206–210`); immutability tested in `training-engine.test.ts:126–156`. |
| **Safe Blockly AST compilation without `eval()`**                                     | **Verified (Code + Unit + E2E)** | `workflow-compiler.ts`, `workflow-validator.ts`, `workflow-executor.ts`; 11 unit tests (`workflow-engine.test.ts`); E2E (`visual-builder-journey.spec.ts`); commit `3e6df9c`.                                                       |
| **Lazy-loaded Blockly bundle (not downloaded on Dashboard / Track 1)**                | **Verified (Code + Build)**      | Dynamic `import('blockly')` in `blockly-service.ts:138`; Vite build emits separate `dist/assets/blockly-CaJMA94v.js` (`756.24 kB` / `204.81 kB` gzip).                                                                              |
| **Two-Track UX (5 tabbed Guided Modules + Visual Builder + 4-item fixed sidebar)**    | **Verified (Code + Unit + E2E)** | `Sidebar.svelte`, `DashboardView.svelte`, `GuidedModuleShell.svelte`; 6 unit tests (`TwoTrackNavigation.test.ts`); 2 E2E tests (`navigation.spec.ts`); commit `4f0ac41`.                                                            |
| **Fault-tolerant localStorage persistence with corrupt-JSON recovery**                | **Verified (Code + Unit + E2E)** | `src/lib/utils/storage.ts`; 5 unit tests (`storage.test.ts`); persistence verified across views in `navigation.spec.ts:97–102`; commit `1d3445e`.                                                                                   |
| **TypeScript strictness, linting & formatting**                                       | **Verified (Automated Checks)**  | `npm run check` (0 errors, 0 warnings), `npm run lint` (0 errors, 0 warnings), `npm run format:check` (pass), `npm run test` (160/160 pass), `npm run test:e2e` (9/9 pass), `npm run build` (pass).                                 |

---

## 2. Subtle Code-Level Discrepancies Discovered During Audit

1. **`'uniform'` weight initialisation (`src/lib/engines/training/parameter-init.ts:64–76`):** Sets `stdDev = 0.5` and calls `rng.nextGaussian(0, stdDev)` instead of sampling from a uniform range.
2. **BCE with non-sigmoid output (`src/lib/engines/training/backpropagation.ts:78–87`):** Falls back to `(a - y) * f'(z)`, which is exact for MSE, not BCE+linear/ReLU (mitigated by validator warning, not hard-blocked).
3. **Unused Blockly toolbox category (`src/lib/features/builder/blockly-service.ts:90–103`):** `Control & Logic` (`controls_if`, `logic_compare`) cannot connect to `ml_pipeline` and is ignored by `compileWorkflow()`.
4. **Unused legacy components:** 6 Milestone 1 dashboard files (`WelcomeBanner.svelte`, `ProgressOverview.svelte`, `QuickBuilderCard.svelte`, `LearningModulesSection.svelte`, `RecentActivitySection.svelte`, `RecommendedLessonCard.svelte`) remain in `src/lib/features/dashboard/` unimported by `DashboardView.svelte`.
5. **Hidden placeholder route:** `ChallengesView.svelte` is an intentional `"Challenges Coming Soon"` empty state, hidden from `Sidebar.svelte`.

---

## 3. Unverified Claims (Must NOT Be Stated as Proven)

- **Educational effectiveness / learning gains:** No student pilot, pre/post test, or classroom study has been conducted.
- **Automated WCAG / screen-reader certification:** No `axe-core` scan or assistive-technology user study has been run.
- **Exact code coverage percentage:** Coverage instrumentation is not configured in `vitest.config.ts`.
- **Web Worker concurrency:** Training runs cooperatively on the main thread, not in a Web Worker.
- **Universal convergence across all seeds/datasets:** Only specific configurations (e.g., XOR 2–4–1, Linear 2–1) are asserted in automated tests; Two Spirals and arbitrary seeds are not guaranteed to converge with batch GD.
