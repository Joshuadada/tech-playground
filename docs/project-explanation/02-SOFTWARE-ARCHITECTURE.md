# 02 — Software Architecture

> Deep-dive into AI Playground's frontend structure, Svelte 5 reactivity model, navigation mechanism, persistence layer, accessibility practices, and component communication.

---

## 1. Directory Architecture & Responsibilities

```
ai-playground/
├── index.html                        # SPA mount point (<div id="app">)
├── package.json                      # Scripts & minimal runtime deps (blockly, lucide, clsx, tailwind-merge)
├── vite.config.ts                    # Vite 8 + @tailwindcss/vite + @sveltejs/vite-plugin-svelte
├── tsconfig.app.json                 # Strict TypeScript (~6.0.3, noUncheckedIndexedAccess)
├── playwright.config.ts              # Chromium E2E test runner against Vite dev server
├── vitest.config.ts                  # jsdom unit/component test runner
├── src/
│   ├── main.ts                       # Svelte 5 mount(App, { target })
│   ├── App.svelte                    # Top-level section switcher inside AppShell
│   ├── app.css                       # Tailwind v4 import + CSS custom property tokens
│   └── lib/
│       ├── components/               # Domain-agnostic UI primitives
│       │   ├── layout/               # AppShell, Fixed Sidebar, Header
│       │   ├── navigation/           # NavItem
│       │   ├── ui/                   # Button, Card, Badge, PageHeader
│       │   └── feedback/             # EmptyState, LoadingState, ErrorState
│       ├── data/                     # Static curriculum content (guided-curriculum.ts, sample-*)
│       ├── engines/                  # PURE TypeScript math & workflow engines (0 Svelte/DOM imports)
│       │   ├── neural-network/       # Activations, forward pass, presets, types
│       │   ├── training/             # Mulberry32 PRNG, 4 datasets, stats, splitting, init, loss, backprop, GD, training loop
│       │   └── workflow/             # Blockly AST compiler, semantic validator, async executor
│       ├── features/                 # Domain-specific feature modules
│       │   ├── dashboard/            # DashboardView (+ 6 unused legacy M1 components)
│       │   ├── learning/             # LearningHubView, GuidedModuleShell, ModuleQuickCheck, Module1–5
│       │   ├── builder/              # BlocklyWorkspace, blockly-service, 12 custom blocks, VisualBuilder*
│       │   ├── neural-network/       # NetworkSvgGraph, PropagationPlayer, NeuronInspectorPanel, etc.
│       │   ├── training-lab/         # DatasetScatterPlot, DecisionBoundaryCanvas, TrainingMetricsCharts, etc.
│       │   ├── challenges/           # Placeholder EmptyState view
│       │   └── progress/             # MyProgressView
│       ├── stores/                   # Global Svelte 5 rune stores (navigation, progress)
│       ├── types/                    # Shared TypeScript interfaces
│       └── utils/                    # SafeStorageService (storage.ts), cn.ts
└── tests/
    ├── setup.ts                      # @testing-library/jest-dom setup
    ├── unit/components/              # 7 Svelte Testing Library component test suites
    └── e2e/                          # 5 Playwright end-to-end journey specs
```

### Architectural Dependency Rules

1. **Unidirectional Engine Isolation:** `src/lib/engines/**` never imports from Svelte, `window`, `document`, or `src/lib/features/**`. Every engine function can run identically in Node.js (Vitest) and the browser.
2. **Feature Composition (Controlled Reuse):** `src/lib/features/learning/modules/Module1–4*.svelte` compose reusable interactive components from `neural-network/` and `training-lab/` (e.g., `NetworkSvgGraph`, `PropagationPlayer`, `DatasetScatterPlot`, `DecisionBoundaryCanvas`, `TrainingMetricsCharts`) so Track 1 Guided Learning uses the exact same real simulation components rather than duplicating them.
3. **Storage Abstraction:** No component reads or writes `window.localStorage` directly; all persistence goes through `safeStorage` (`src/lib/utils/storage.ts`).

---

## 2. Frontend Architecture & Svelte 5 Runes

AI Playground uses **Svelte 5** (`^5.59.1`) in SPA mode via Vite (`src/main.ts:5–7`), without SvelteKit or external state libraries (no Redux/Zustand/Pinia).

### How Svelte 5 Runes Are Used Across the Codebase

- **`$state`**: Fine-grained reactive class fields inside `.svelte.ts` store modules and local component state.
  - Example (`src/lib/stores/navigation.svelte.ts:57–62`): `currentSection = $state<NavigationSectionId>('dashboard')`, `activeModuleId = $state<GuidedModuleId>('module-1-neurons')`.
  - Example (`src/lib/features/training-lab/training-lab-state.svelte.ts:98–128`): `currentEpoch`, `status`, `history`, `currentState`, `decisionGrid`.
- **`$derived` & `$derived.by`**: Pure computed values that automatically recalculate only when their tracked dependencies change.
  - Example (`src/lib/features/training-lab/training-lab-state.svelte.ts:141–188`): `trainData`, `valData`, `latestMetrics`, `predictions`, `valPredictions`, and `selectedPrediction` automatically re-evaluate whenever `currentState` or `datasetExplorerStore.split` changes.
- **`$effect`**: Used sparingly for targeted reactive side effects—for example, resetting the active tab back to `'learn'` whenever `module.id` changes in `src/lib/features/learning/GuidedModuleShell.svelte:30–33`.
- **`$props` & `Snippet`**: Typed component props and Svelte 5 composable slots (e.g., `simulation?: Snippet` in `GuidedModuleShell.svelte:20`, `actions?: Snippet` in `PageHeader.svelte`).

### Component & Data Flow Diagram

```mermaid
flowchart LR
  User["Learner Interaction"] --> Comp["Svelte 5 Feature Component"]
  Comp --> Store["Reactive Store (.svelte.ts)\n$state / $derived"]
  Store --> Engine["Pure TS Engine\n(src/lib/engines/)"]
  Engine -->|Immutable Result| Store
  Store -->|Fine-Grained Signal| Comp
  Store -.->|Versioned JSON| Storage["SafeStorageService\n(localStorage / Map fallback)"]
```

---

## 3. Navigation & Routing Mechanism

Navigation is **state-driven client-side switching** rather than URL/History-API routing:

- `src/lib/stores/navigation.svelte.ts` holds `currentSection` (`'dashboard' | 'learning' | 'builder' | 'neural-network' | 'training-lab' | 'challenges' | 'progress'`) and `activeModuleId` (`'module-1-neurons'` … `'module-5-pipelines'`).
- `src/App.svelte:17–31` renders the active feature view via a reactive `{#if currentSection === ...}` block inside `<AppShell>`.
- Cross-track handoff is supported cleanly via `navigationStore.launchBuilderWithPrompt(prompt)` (lines 89–92), which stores a contextual prompt for `VisualBuilderOrientationBanner.svelte` and switches to `'builder'`.

**Honest Trade-off:** Because navigation does not sync with `window.location.hash` or `history.pushState`, there is zero router boilerplate, but browser Back/Forward buttons and direct deep-link URLs to specific modules are not currently supported.

---

## 4. State Management & Persistence (`SafeStorageService`)

### Global & Feature Stores

| Store                  | File                                                               | Scope                        | Role                                                                                                 |
| ---------------------- | ------------------------------------------------------------------ | ---------------------------- | ---------------------------------------------------------------------------------------------------- |
| `navigationStore`      | `src/lib/stores/navigation.svelte.ts`                              | Global singleton             | Active section, active module, mobile drawer, accordion state, starter prompt                        |
| `progressStore`        | `src/lib/stores/progress.svelte.ts`                                | Global singleton (persisted) | `completedModuleIds`, `resetProgress()`, `completeModule()`                                          |
| `networkExplorerStore` | `src/lib/features/neural-network/network-explorer-state.svelte.ts` | Feature singleton            | Architecture, weights/biases, forward-pass step playback                                             |
| `datasetExplorerStore` | `src/lib/features/training-lab/dataset-explorer-state.svelte.ts`   | Feature singleton            | Active dataset, sample count, seed, split ratios, change subscriber hook                             |
| `trainingLabStore`     | `src/lib/features/training-lab/training-lab-state.svelte.ts`       | Feature singleton            | Live training loop, presets, epoch history, decision grid, prediction inspector                      |
| `VisualBuilderState`   | `src/lib/features/builder/visual-builder-state.svelte.ts`          | Instantiated per view        | Blockly service binding, live compilation, validation, progressive-disclosure sync, async run/cancel |

### Fault-Tolerant Persistence (`src/lib/utils/storage.ts`)

`SafeStorageService` wraps `localStorage` with four defensive guarantees:

1. **Runtime Probe (`isStorageAvailable`, lines 18–30):** Writes and deletes `__storage_test_probe__` inside `try/catch` to detect private-browsing or sandboxed-iframe blocks safely.
2. **In-Memory Fallback (`memoryFallback: Map<string, string>`):** If `localStorage` is unavailable, reads/writes continue seamlessly for the session without throwing.
3. **Corrupt-JSON Recovery (`get`, lines 66–103):** Wraps `JSON.parse` in `try/catch` and returns the typed `fallback` value if storage data is malformed.
4. **Schema Versioning & Migration (`set`, lines 108–120):** Stores `{ version, timestamp, data }` envelopes and runs `options.migrate(storedData, oldVersion)` when schema versions evolve (`STORAGE_KEY = 'ai_playground_user_progress_v1'`, `SCHEMA_VERSION = 1`).

---

## 5. Lifecycle, Error Handling & Accessibility

- **Lifecycle Hygiene:**
  - `BlocklyWorkspace.svelte` mounts Blockly inside `onMount` and calls `service.dispose()` inside `onDestroy` (disconnecting the `ResizeObserver` and removing the Blockly change listener).
  - `VisualBuilderView.svelte:48–51` cancels any active workflow execution (`builderState.cancel()`) and detaches the service on unmount so navigating away never leaves background loops updating unmounted UI.
- **Error Handling:**
  - Engine functions validate inputs and return structured `{ isValid, error }` results (`computeForwardPass`) or throw explicit descriptive `Error`s (`validateGeneratorOptions`, `validateSplitRatios`, `applyGradientDescent`).
  - `BlocklyWorkspace.svelte` renders an inline error overlay if dynamic import or injection fails.
- **Accessibility (WCAG 2.2 AA Targets):**
  - Semantic landmarks (`<aside aria-label="Main">`, `<nav aria-label="Primary">`, `<main id="main-content" tabindex="-1">`).
  - ARIA tabs with full keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`) in `GuidedModuleShell.svelte:49–62`.
  - Accessible `aria-expanded` / `aria-controls` on the sidebar accordion (`Sidebar.svelte:93–94`) and `aria-current="page"` on active modules.
  - `role="status" aria-live="polite"` on live training progress banners (`VisualBuilderView.svelte:135–136`).
  - `NumericalTableView.svelte` provides a tabular numerical alternative to colour-coded SVG weights in the Neural Network Explorer.
  - High-contrast cool blue/indigo/slate palette (avoiding yellow as a primary brand colour) with visible `focus-visible:ring-2` outlines.
