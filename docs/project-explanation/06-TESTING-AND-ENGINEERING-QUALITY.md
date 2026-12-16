# 06 — Testing, Quality Assurance & Performance

> Factual inventory of all automated tests, static checks, build artefacts, bundle sizes, and known performance or verification boundaries observed directly in the repository.

---

## 1. Automated Verification Summary (Executed on Current Codebase)

| Check / Suite                 | Command                                                        | Actual Observed Result                                                                                                 |
| ----------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **Formatting**                | `npm run format:check`                                         | **Pass** — All matched files conform to Prettier (`prettier-plugin-svelte`, `prettier-plugin-tailwindcss`).            |
| **TypeScript & Svelte Check** | `npm run check` (`svelte-check` + `tsc -p tsconfig.node.json`) | **Pass** — **0 errors, 0 warnings** under strict TS (`noImplicitAny`, `strictNullChecks`, `noUncheckedIndexedAccess`). |
| **Linting**                   | `npm run lint` (`eslint .`)                                    | **Pass** — **0 errors, 0 warnings** (`eslint-plugin-svelte`, `typescript-eslint`).                                     |
| **Unit & Component Tests**    | `npm run test` (`vitest run`)                                  | **Pass** — **19 test files, 160 / 160 tests passed** (Vitest v5.1.2, jsdom).                                           |
| **End-to-End Tests**          | `npm run test:e2e` (`playwright test --project=chromium`)      | **Pass** — **5 spec files, 9 / 9 tests passed** against live Vite dev server in headless Chromium (~14s).              |
| **Production Build**          | `npm run build` (`vite build`)                                 | **Pass** — Built cleanly in ~7–13s (`vite v8.4.0`).                                                                    |

> **Honest note on code coverage:** A line/branch coverage report (`vitest --coverage`) is not configured in `package.json`, so exact coverage percentages are **unknown** and should not be claimed.

---

## 2. Test Suite Breakdown: What Each Suite Proves (and Does Not Prove)

### A. Pure Engine Unit Tests (10 Files, 110 Tests)

| Test File                                                                                                                  | Tests | What It Proves                                                                                                                                                                             | What It Does NOT Prove                                                                  |
| -------------------------------------------------------------------------------------------------------------------------- | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| `src/lib/engines/neural-network/forward-pass.test.ts`                                                                      |    19 | Exact activation outputs (ReLU/Sigmoid/Linear), weighted sums, biases, multi-layer forward pass, step traces, invalid input handling.                                                      | Does not test SVG rendering.                                                            |
| `src/lib/engines/training/dataset-generators.test.ts`                                                                      |    26 | Sample counts, seeded determinism, distinct seeds, geometric validity of Linear/XOR/Circle/Spiral, invalid config rejection.                                                               | Does not test scatter plot visuals.                                                     |
| `src/lib/engines/training/dataset-splitting.test.ts`                                                                       |    13 | Exact split counts, seeded reproducibility, zero overlap, zero dropped points, invalid ratio rejection.                                                                                    | Does not test stratified class balancing (splitting is uniform random, not stratified). |
| `src/lib/engines/training/dataset-statistics.test.ts`                                                                      |     3 | Exact min/max/mean/range, class distribution, empty dataset handling.                                                                                                                      | —                                                                                       |
| `src/lib/engines/training/parameter-init.test.ts`                                                                          |     4 | Seeded determinism, Xavier/He shapes and variance bounds, invalid architecture errors.                                                                                                     | Does not catch that `'uniform'` currently samples Gaussian `stdDev=0.5`.                |
| `src/lib/engines/training/loss-functions.test.ts`                                                                          |     6 | Exact BCE & MSE values, epsilon clamping near 0 and 1, `evaluateDataset` accuracy/loss.                                                                                                    | —                                                                                       |
| `src/lib/engines/training/backpropagation.test.ts`                                                                         |     7 | **Two-sided finite-difference gradient checking** (`relError < 1e-4`, $\varepsilon=10^{-5}$) across single-layer, Sigmoid MLP, MSE linear-output, ReLU MLP, and 2-hidden-layer deep MLP.   | Does not test non-differentiable ReLU kink at exact $z=0$.                              |
| `src/lib/engines/training/training-engine.test.ts`                                                                         |     5 | Single epoch update, Linearly Separable convergence ($\ge 95\%$), **XOR 2–4–1 convergence ($\ge 95\%$ train acc, loss $< 0.3$)**, dataset immutability, decision boundary grid dimensions. | Tests one curated XOR seed (`101`); does not guarantee every random seed converges.     |
| `src/lib/engines/workflow/workflow-engine.test.ts`                                                                         |    11 | Block compilation (`ml_training_simple` & `ml_training_config`, all 5 dataset blocks), semantic validation errors & XOR warning, end-to-end async execution, cancellation.                 | Uses structural mock blocks rather than live Blockly DOM (covered by Playwright E2E).   |
| `src/lib/utils/storage.test.ts` + `src/lib/stores/navigation.test.ts` + `src/lib/features/builder/blockly-service.test.ts` |    16 | Corrupt JSON recovery, schema migration, memory fallback, navigation state transitions, Blockly non-browser safety.                                                                        | —                                                                                       |

### B. Svelte Component Tests (7 Files, 50 Tests — `tests/unit/components/`)

- `Button.test.ts` (3), `Card.test.ts` (2)
- `NeuralNetworkExplorer.test.ts` (9) — SVG graph, propagation player, state reactivity.
- `DatasetExplorer.test.ts` (10) — Scatter plot, dataset switching, controls, stats.
- `TrainingLab.test.ts` (13) — Store reactivity, preset loading, epoch stepping, live train/val prediction selection, dataset-switch auto-reset, controls, parameter diff modal, educational guide quiz.
- `VisualBuilder.test.ts` (7) — `VisualBuilderState` lifecycle, `VisualBuilderResultsPanel` tab switching.
- `TwoTrackNavigation.test.ts` (6) — 4-item sidebar without Sandbox Tools, Guided Learning accordion, tabbed `GuidedModuleShell` keyboard navigation (`ArrowRight`), `ModuleQuickCheck` scoring & progress persistence, `VisualBuilderOrientationBanner`, `VisualBuilderSettingsPanel` progressive disclosure.

### C. Playwright End-to-End Tests (5 Files, 9 Tests — `tests/e2e/`)

1. `navigation.spec.ts` (2 tests): Two-track Dashboard → sidebar accordion → Module 1 tabbed journey (`1. Learn` → `2. Try It` → `3. Quick Check` 2/2) → Module 5 → Track 2 Visual Builder handoff → persisted `2 / 5 Modules` on Dashboard; verifies 4-item sidebar and `0` sandbox buttons.
2. `neural-explorer.spec.ts` (4 tests): Embedded explorer in Modules 1 & 4 — SVG diagram, step-by-step math calculations, multi-layer activations, zero uncaught errors.
3. `training-lab.spec.ts` (1 test): Embedded Dataset Explorer in Module 2 — XOR selection, scatter plot point inspection, sample count & split changes, Quick Check.
4. `neural-training-journey.spec.ts` (1 test): Embedded live training in Module 3 — Epoch 0 KPIs, Step 1 Epoch, Start Training to Epoch $\ge 15$, Pause, click sample on Decision Boundary Canvas to inspect prediction, open/close Parameter Evolution modal.
5. `visual-builder-journey.spec.ts` (1 test): Full Blockly E2E — mounts real Blockly v13 canvas, loads starter XOR workflow, validates, clicks **Run Pipeline**, observes real training completion, inspects Summary/Boundary/Curves/Predictions/Architecture tabs with zero console errors.

> **Accessibility testing limitation:** No automated `axe-core` / Playwright accessibility audit plugin is currently integrated; accessibility checks are based on semantic HTML/ARIA implementation and keyboard tab unit tests.

---

## 3. Production Build & Performance Profile

From `npm run build` (`vite v8.4.0`):

| Asset                      | Minified Size |     Gzip Size | Loading Behaviour                                                                  |
| -------------------------- | ------------: | ------------: | ---------------------------------------------------------------------------------- |
| `dist/index.html`          |       0.77 kB |       0.46 kB | Initial entry                                                                      |
| `dist/assets/index-*.css`  |      74.36 kB |      11.99 kB | Initial entry                                                                      |
| `dist/assets/index-*.js`   |     429.44 kB |     124.84 kB | Initial app bundle (Dashboard, Guided Learning, Engines)                           |
| `dist/assets/blockly-*.js` | **756.24 kB** | **204.81 kB** | **Lazy-loaded via dynamic `import('blockly')`** only when Visual AI Builder mounts |

### Build Warning & Performance Characteristics

- **Vite 500 kB chunk warning:** Triggered solely by `dist/assets/blockly-*.js` (756.24 kB). Because it is already dynamically imported inside `BlocklyWorkspaceService.mount()`, learners visiting Dashboard, Guided Learning, or My Progress **never download Blockly**.
- **Main-thread execution:** Both `TrainingLabStore` (`setInterval`) and `executeWorkflow()` (`setTimeout(0)` every 4 epochs) run on the main thread. Decision boundary evaluation computes $28 \times 28 = 784$ forward passes per full refresh. This is fast for 2D educational networks ($\le 16$ neurons/layer) but would require a Web Worker for larger networks or higher-resolution grids.
