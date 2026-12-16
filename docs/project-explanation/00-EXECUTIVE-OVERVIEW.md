# 00 — Executive Overview: AI Playground

> **Audience:** Project owner, technical reviewers, and academic researchers (including meeting preparation for Dr. Anton Ragni, University of Sheffield).  
> **Codebase Snapshot:** Branch `master`, HEAD commit `4f0ac41` (`fixed UI alignment`), clean working tree.

---

## 1. What Is AI Playground?

### One-Sentence Description

**AI Playground** is a client-side educational web application that teaches secondary-school and early-university beginners how neural networks compute and learn—combining five structured interactive modules with a Blockly-based visual pipeline builder powered by genuine, deterministic TypeScript implementations of forward propagation, analytical backpropagation, and gradient descent.

### Short Elevator Pitch (30 seconds)

AI Playground is a browser-native learning lab for beginners (ages 13–18 and introductory university learners) who want to understand how neural networks actually work rather than treating AI as a black box. It pairs a structured 5-module guided track (neurons, datasets, loss & gradient descent, hidden layers, and full pipelines) with a visual Blockly workspace where learners snap together datasets, neural layers, and training settings to train real models locally in the browser—seeing live loss curves, 2D decision boundaries, and individual predictions without needing Python or cloud infrastructure.

### Two-Minute Explanation

Most introductory AI resources fall into two extremes: either high-level conceptual articles that never let learners touch real math, or Python/PyTorch notebooks that immediately confront beginners with syntax errors, tensor shapes, and environment setup.

**AI Playground** sits in the middle. Built with **Svelte 5**, **TypeScript (strict mode)**, **Tailwind CSS v4**, and **Google Blockly v13**, it runs 100% locally in the browser with zero backend or external AI APIs.

The experience is organised into **two primary tracks**:

1. **Track 1 — Guided Learning:** Five focused, tabbed modules (`1. Learn` → `2. Try It` → `3. Quick Check`) that progressively introduce artificial neurons, 2D datasets & train/validation/test splits, loss & gradient descent, multi-layer non-linear boundaries, and full pipeline design—embedding real interactive simulations directly inside each lesson.
2. **Track 2 — Visual AI Builder:** A Blockly workspace with custom typed AI blocks. Instead of generating and executing arbitrary JavaScript via `eval()`, a custom **Workflow Compiler** traverses the block graph into a strongly typed `WorkflowConfig` AST, runs a **Semantic Validator** with plain-language educational feedback, and executes real training through pure TypeScript mathematical engines.

Every metric, weight update, gradient, and decision boundary is computed analytically from scratch and verified against two-sided finite-difference numerical gradients in automated tests.

---

## 2. Core Problem, Audience & Value Proposition

| Dimension                                 | Grounded Reality in AI Playground                                                                                                                                                                                                                                                                                                                                                                                       |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Problem Addressed**                     | Beginners struggle to bridge abstract mathematical concepts (weighted sums, activation functions, loss surfaces, backpropagation, train/val/test separation) with concrete observable behaviour—and often hit a steep coding barrier before grasping the fundamentals.                                                                                                                                                  |
| **Target Audience**                       | Secondary-school learners (ages 13–18) and introductory university/self-taught learners with no prior Python or machine-learning background.                                                                                                                                                                                                                                                                            |
| **Core Value Proposition**                | Zero-setup, privacy-preserving, deterministic experimentation where learners can manipulate weights, datasets, architectures, and hyperparameters and immediately see genuine mathematical consequences.                                                                                                                                                                                                                |
| **Difference vs. Conventional Tutorials** | Unlike static tutorials or pre-baked animations, every experiment runs real forward passes, analytical backpropagation, and batch gradient descent on seeded synthetic datasets. Unlike raw code notebooks, visual blocks and semantic validation eliminate syntax friction. _(Note: empirical educational effectiveness has not yet been evaluated with students; this is a design hypothesis ready for pilot study.)_ |

---

## 3. High-Level System Architecture

```mermaid
flowchart TB
  subgraph UI["Presentation Layer (Svelte 5 + Tailwind CSS v4)"]
    Dash["DashboardView"]
    Track1["Track 1: Guided Learning\n(5 Tabbed Modules)"]
    Track2["Track 2: Visual AI Builder\n(Blockly v13 + Results Panel)"]
    Prog["MyProgressView"]
  end

  subgraph State["Reactive State & Persistence (.svelte.ts)"]
    Nav["navigationStore"]
    PStore["progressStore + SafeStorageService"]
    BState["VisualBuilderState"]
    TState["trainingLabStore & datasetExplorerStore"]
    NState["networkExplorerStore"]
  end

  subgraph Engines["Pure Mathematical & Workflow Engines (Zero Svelte/DOM Dependencies)"]
    WF["Workflow Engine\n(Compiler → Validator → Executor)"]
    DATA["Dataset Engine\n(Mulberry32 PRNG, 4 Generators, Stats, Split)"]
    NN["Neural Network Engine\n(Activations, Forward Pass, Step Trace)"]
    TRAIN["Training Engine\n(Xavier/He Init, BCE/MSE, Analytical Backprop, Batch GD)"]
  end

  Dash --> Nav
  Track1 --> NState & TState & PStore
  Track2 --> BState
  Prog --> PStore

  BState --> WF
  WF --> DATA & TRAIN
  TState --> DATA & TRAIN
  NState --> NN
  TRAIN --> NN
```

---

## 4. Current Implementation Status (Verified Against Codebase)

| Area                                                                            | Status                               | Evidence in Repository                                                                                                                                                                                                         |
| ------------------------------------------------------------------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Application Shell & Fixed Two-Track Sidebar**                                 | **Fully Implemented**                | `src/lib/components/layout/AppShell.svelte`, `Sidebar.svelte`, `Header.svelte`; 4-item navigation (`Dashboard`, `Guided Learning` accordion, `Visual AI Builder`, `My Progress`).                                              |
| **Dashboard**                                                                   | **Fully Implemented**                | `src/lib/features/dashboard/DashboardView.svelte` (rebuilt editorial hero + asymmetric two-track grid + progress strip). _Note: 6 legacy Milestone 1 dashboard sub-components remain unused in `src/lib/features/dashboard/`._ |
| **Track 1: Guided Learning (5 Modules)**                                        | **Fully Implemented**                | `src/lib/data/guided-curriculum.ts`, `GuidedModuleShell.svelte`, `ModuleQuickCheck.svelte`, `modules/Module1–5*.svelte`. Each module has `1. Learn`, `2. Try It`, `3. Quick Check` tabs and embeds live engines.               |
| **Track 2: Visual AI Builder (Blockly v13)**                                    | **Fully Implemented**                | `src/lib/features/builder/` — 12 custom AI blocks, lazy-loaded `BlocklyWorkspaceService`, starter XOR workflow, orientation banner, progressive-disclosure advanced settings, 5-tab `VisualBuilderResultsPanel`.               |
| **Workflow Compiler, Validator & Executor**                                     | **Fully Implemented**                | `src/lib/engines/workflow/` — pure AST traversal, semantic validation with student-friendly explanations, cooperative async execution with cancellation.                                                                       |
| **Neural Network Forward-Pass Engine**                                          | **Fully Implemented**                | `src/lib/engines/neural-network/` — ReLU, Sigmoid, Linear + step-by-step `ForwardPassStep[]` trace.                                                                                                                            |
| **Dataset Engine (4 Synthetic 2D Benchmarks)**                                  | **Fully Implemented**                | `src/lib/engines/training/` — Mulberry32 PRNG, Linearly Separable, XOR, Concentric Circles, Two Spirals, descriptive stats, deterministic Fisher-Yates train/val/test splitter.                                                |
| **Training & Backpropagation Engine**                                           | **Fully Implemented**                | `src/lib/engines/training/` — Xavier/He init, BCE & MSE loss, analytical chain-rule backprop verified against finite differences, batch gradient descent with component-wise clipping (`±15.0`), 2D decision boundary grid.    |
| **Local Progress Persistence**                                                  | **Fully Implemented**                | `src/lib/utils/storage.ts` (`SafeStorageService`) + `src/lib/stores/progress.svelte.ts` (versioned `localStorage` with in-memory fallback and corrupt-JSON recovery).                                                          |
| **Standalone Sandbox Pages (`Neural Network Explorer`, `Data & Training Lab`)** | **Implemented, Hidden from Sidebar** | Still wired in `src/App.svelte` and `navigation.svelte.ts`, but removed from `Sidebar.svelte` because their interactive components are now embedded directly inside Modules 1–4.                                               |
| **AI Challenges (`ChallengesView.svelte`)**                                     | **Placeholder / Not Implemented**    | `src/lib/features/challenges/ChallengesView.svelte` renders an intentional `EmptyState` ("Challenges Coming Soon"). Hidden from sidebar.                                                                                       |
| **Student User Study / Empirical Evaluation**                                   | **Not Yet Conducted**                | No classroom or learner trials have been run yet. See [07-EDUCATIONAL-DESIGN-AND-RESEARCH.md](./07-EDUCATIONAL-DESIGN-AND-RESEARCH.md).                                                                                        |

---

## 5. Git Evolution Summary (35 Commits on `master`)

1. **Milestone 1 — Foundation (`e27e978` → `c6a40d5`):** Svelte 5 + TypeScript strict mode, Tailwind v4, responsive shell, navigation store, initial dashboard, Blockly integration boundary, `SafeStorageService`, engine contracts, initial tests, and docs.
2. **Milestone 2 — Neural Network Engine & Explorer (`4e48ec5` → `1547256`):** Pure forward-propagation engine, SVG network graph, step-by-step propagation player, numerical table, educational guide, and unit/E2E tests.
3. **Milestone 3A — Dataset Engine & Explorer (`a350997` → `471af51`):** Seeded Mulberry32 PRNG, 4 synthetic 2D dataset generators, descriptive statistics, Fisher-Yates train/val/test splitting, scatter plot, inspection table, and tests.
4. **Milestone 3B — Training & Backpropagation + Technical Audit (`fd7e383` → `903d64e`):** Parameter initialisation, BCE/MSE loss, analytical backpropagation, finite-difference gradient checks, batch gradient descent, live training loop, decision boundary canvas, prediction inspector, parameter diff modal, and audit fix (`903d64e`).
5. **Milestone 4 — Blockly Visual AI Builder (`3e6df9c` → `c1d51b2`):** Pure typed workflow compiler/validator/executor, 12 custom Blockly AI blocks, starter XOR workflow, `VisualBuilderState`, 5-tab results panel, and E2E journey.
6. **UX Refinement & Two-Track Architecture (`3117357` → `4f0ac41`):** Fixed desktop sidebar, two-track navigation (`Guided Learning` 5-module accordion + `Visual AI Builder`), tabbed module shell, progressive disclosure of advanced builder settings, removal of redundant sandbox sidebar links, and rebuilt Dashboard.

---

## 6. Document Index

| #   | Document                                                                                           | Purpose                                                                        |
| --- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| 00  | [00-EXECUTIVE-OVERVIEW.md](./00-EXECUTIVE-OVERVIEW.md)                                             | High-level summary, status matrix, and Git evolution                           |
| 01  | [01-PRODUCT-AND-USER-GUIDE.md](./01-PRODUCT-AND-USER-GUIDE.md)                                     | Complete beginner manual, navigation, XOR walkthrough & experiments            |
| 02  | [02-SOFTWARE-ARCHITECTURE.md](./02-SOFTWARE-ARCHITECTURE.md)                                       | Frontend architecture, Svelte 5 runes, state, storage & accessibility          |
| 03  | [03-BLOCKLY-AND-WORKFLOW-ENGINE.md](./03-BLOCKLY-AND-WORKFLOW-ENGINE.md)                           | Blockly v13 lifecycle, 12 custom blocks, AST compiler, validator, executor     |
| 04  | [04-DATASET-AND-NEURAL-NETWORK-ENGINES.md](./04-DATASET-AND-NEURAL-NETWORK-ENGINES.md)             | Synthetic datasets, splitting, neural network math & forward pass              |
| 05  | [05-TRAINING-AND-BACKPROPAGATION.md](./05-TRAINING-AND-BACKPROPAGATION.md)                         | Initialisation, BCE/MSE, chain-rule backprop, batch GD & training loop         |
| 06  | [06-TESTING-AND-ENGINEERING-QUALITY.md](./06-TESTING-AND-ENGINEERING-QUALITY.md)                   | Vitest (160 tests), Playwright (9 tests), build bundles & performance          |
| 07  | [07-EDUCATIONAL-DESIGN-AND-RESEARCH.md](./07-EDUCATIONAL-DESIGN-AND-RESEARCH.md)                   | Pedagogical rationale, learning objectives, evaluation plan & research framing |
| 08  | [08-DR-RAGNI-MEETING-PREPARATION.md](./08-DR-RAGNI-MEETING-PREPARATION.md)                         | Pitches, 32+ technical/research Q&As, whiteboard scripts & honest limitations  |
| 09  | [09-CODEBASE-REFERENCE-MAP.md](./09-CODEBASE-REFERENCE-MAP.md)                                     | File-by-file lookup table, key functions & architectural trade-offs            |
| 10  | [10-GLOSSARY-AND-LEARNING-ROADMAP.md](./10-GLOSSARY-AND-LEARNING-ROADMAP.md)                       | Technical/ML glossary + structured study sequence before the meeting           |
| 11  | [11-IMPLEMENTATION-VERIFICATION-AND-EVIDENCE.md](./11-IMPLEMENTATION-VERIFICATION-AND-EVIDENCE.md) | Claim-by-claim verification matrix grounded in code, tests & commits           |
| 12  | [12-PRODUCT-SCOPE-AND-RECOMMENDATIONS.md](./12-PRODUCT-SCOPE-AND-RECOMMENDATIONS.md)               | Keep/merge/defer/remove analysis & future product roadmap                      |
