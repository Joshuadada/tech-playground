# AI Playground - System Architecture & Technical Design

## 1. Architectural Philosophy

The AI Playground is architected around four core engineering tenets:

1. **Separation of Concerns:** Strict isolation between presentation components, visual orchestration (Blockly), pure mathematical simulation engines, and persistence layers.
2. **Pedagogical Clarity:** Designed specifically for secondary school students (ages 13–18). The interface avoids excessive cognitive load, maintains high visual legibility, uses accessible color contrast, and avoids confusing administrative paradigms.
3. **Privacy by Design:** Zero backend infrastructure, database servers, or telemetry tracking. All student actions, experimentation graphs, and progress data remain completely local to the user's browser.
4. **Resilience & Extensibility:** Pure TypeScript mathematical simulation engines that can be tested in isolation in node/jsdom without DOM or rendering dependencies.

---

## 2. Component Organization & Feature Boundaries

The frontend application follows a feature-oriented module architecture:

```
src/lib/
├── components/           # Generic, domain-agnostic UI primitives
│   ├── ui/               # Button, Card, Badge, PageHeader
│   ├── layout/           # AppShell, Header, Sidebar
│   ├── navigation/       # NavItem
│   └── feedback/         # EmptyState, LoadingState, ErrorState
├── features/             # Domain-specific modules representing user workflows
│   ├── dashboard/        # Welcome banner, progress metrics, curriculum preview
│   ├── learning/         # Curriculum catalog and thematic breakdown
│   ├── builder/          # Visual AI Builder: custom blocks, workspace service, state, and results panel
│   ├── neural-network/   # Interactive layer and activation visualizer
│   ├── training-lab/     # Loss landscape, training controls, and decision boundary
│   ├── challenges/       # Problem sets and challenge evaluation views
│   └── progress/         # Verified local progress dashboard
├── engines/              # Pure computational engines (Zero Svelte / DOM dependencies)
│   ├── neural-network/   # Forward propagation, activation math, tensor structs
│   ├── training/         # Gradient descent, analytical backprop, loss functions, datasets
│   └── workflow/         # Safe AST compiler, semantic validator, and execution engine
├── stores/               # Svelte 5 reactive stores (.svelte.ts)
├── data/                 # Curriculum definitions and demo activity feeds
├── types/                # Central TypeScript interfaces and union types
└── utils/                # Cross-cutting utilities (SafeStorage, className merger)
```

### Boundary Rules

- **Rule 1: Presentation components must never compute raw tensor operations directly.** All forward propagation, loss calculations, and weight updates must be executed by services inside `engines/`.
- **Rule 2: Feature views must not import from sibling features.** Shared components or logic must be elevated to `src/lib/components/` or `src/lib/utils/`.
- **Rule 3: Browser storage must never be accessed directly via `localStorage.getItem/setItem` inside components.** All persistence operations must flow through `safeStorage` in `src/lib/utils/storage.ts` or designated stores.
- **Rule 4: Visual block programming must never use unsafe `eval()` or unconstrained code execution.** Blockly workspaces are parsed into strongly typed AST representations (`WorkflowConfig`) validated through pure semantic rules before mathematical execution.

---

## 3. State Management & Persistence Architecture

### Reactive State (Svelte 5 Runes)

The platform avoids third-party external state management libraries (such as Redux or Pinia) in favor of native Svelte 5 runes (`$state`, `$derived`, `$props`) encapsulated inside `.svelte.ts` modules:

- **`navigationStore` (`src/lib/stores/navigation.svelte.ts`):** Manages the active application section (`dashboard`, `learning`, `builder`, `neural-network`, `training-lab`, `challenges`, `progress`) and coordinates the mobile responsive navigation drawer.
- **`progressStore` (`src/lib/stores/progress.svelte.ts`):** Reactive store holding the user's persisted learning records (completed modules, challenges solved, streak counter).
- **`VisualBuilderState` (`src/lib/features/builder/visual-builder-state.svelte.ts`):** Reactive class managing Blockly workspace synchronization, live AST compilation, semantic validation messages, and real-time training progress updates.

### Storage Service (`SafeStorageService`)

Located at `src/lib/utils/storage.ts`, this service provides:

1. **Storage Availability Detection:** Probes browser availability before interacting with `window.localStorage` to prevent unhandled exceptions in sandboxed iframes or private browsing modes.
2. **In-Memory Fallback:** When `localStorage` is disabled or blocked by security policies, data seamlessly falls back to a memory map so the application continues functioning without disruption.
3. **JSON Fault Tolerance:** Wraps deserialization in `try/catch` handlers and falls back to typed default schemas when encountering corrupt values.
4. **Schema Versioning & Migration:** Stores payloads with explicit metadata (`{ version, timestamp, data }`). Outdated schemas trigger migration hooks instead of discarding user data.

---

## 4. Blockly Visual AI Builder Architecture (Milestone 4)

The visual programming canvas is powered by **Google Blockly v13** and managed via an isolated service boundary: `BlocklyWorkspaceService` (`src/lib/features/builder/blockly-service.ts`).

### Custom Educational AI Block Catalog (`src/lib/features/builder/blocks/`)

1. **Pipeline Container (`ml_pipeline`):**
   - Blue root block with input slots for Dataset (`input_value`), Neural Network Layers (`input_statement`), and Training Setup (`input_value`).
   - Checkbox field for test split evaluation.
2. **Dataset Blocks (`ml_dataset_select`, `ml_dataset_xor`, `ml_dataset_linear`, `ml_dataset_circle`, `ml_dataset_spiral`):**
   - Configurable sample counts (20–600), noise levels (0.0–0.8), and train/val/test partition ratios.
3. **Neural Layer Blocks (`ml_input_layer`, `ml_hidden_layer`, `ml_output_layer`, `ml_create_network`):**
   - Statement stack blocks configuring neuron counts (1–16) and activation functions (`relu`, `sigmoid`, `linear`).
   - Strictly enforces 2 input neurons matching 2D coordinate features ($x_1, x_2$) and 1 output neuron with sigmoid activation for binary classification.
4. **Training Configuration Block (`ml_training_config`):**
   - Configures learning rate (0.01–2.0), epochs (10–1000), loss functions (`binary-cross-entropy`, `mean-squared-error`), weight initialisation strategies (`xavier`, `he`, `uniform`), and random seed for reproducibility.

### Key Lifecycle Principles:

1. **Dynamic Module Loading:** `import('blockly')` is performed asynchronously inside browser-safe methods (`mountWorkspace`). This guarantees that importing the builder service during server-side evaluation, static analysis, or Node.js test execution never triggers `document is not defined` errors.
2. **Clean Lifecycle Disposal:** The Svelte component (`BlocklyWorkspace.svelte`) mounts Blockly inside `onMount` and explicitly invokes `workspace.dispose()` and disconnects resize observers inside `onDestroy`.
3. **Automated Responsive Resizing:** A native `ResizeObserver` monitors the workspace container element. When the sidebar toggles or the window resizes, `Blockly.svgResize(workspace)` is triggered automatically to maintain SVG alignment.
4. **Categorized AI Toolbox:** Implements structured categories (`Pipelines & Workflows`, `Inputs & Data`, `Network Layers`, `Training & Loss`, `Control & Logic`) providing a clean, color-coded foundation.

---

## 5. Pure Mathematical Engines (`src/lib/engines/`)

### A. Neural Network Simulation Engine (`src/lib/engines/neural-network/`)

- Pure TypeScript implementation of artificial feed-forward neural networks.
- Vectorized input multiplication: $z = W \cdot x + b$.
- Activation implementations:
  - $\text{ReLU}(z) = \max(0, z)$
  - $\text{Sigmoid}(z) = \frac{1}{1 + e^{-z}}$
  - $\text{Linear}(z) = z$
- Decoupled from SVG rendering: The engine computes numeric layer states; SVG components subscribe to reactive state and render interactive nodes, connection weights, and color-coded signal pulses.

### B. Training & Optimisation Engine (`src/lib/engines/training/`)

- Pure, deterministic synthetic 2D dataset generation with seeded Mulberry32 PRNG.
- 4 Benchmark Patterns:
  - **Linearly Separable:** Points separated by a linear decision hyperplane.
  - **XOR (Exclusive OR):** Four quadrant clusters with non-linear diagonal classification.
  - **Concentric Circles:** Radial distance separation ($r = \sqrt{x_1^2 + x_2^2}$).
  - **Two Spirals:** Archimedean spiral arms winding through 2D space.
- Real-time descriptive statistics engine computing sample counts, feature dimensions, min/max/mean/range, and class distributions.
- Deterministic Fisher-Yates dataset partitioner dividing data into Train, Validation, and Test subsets with disjoint completeness guarantees.
- **Analytical Training Engine:**
  - **Parameter Initialisation (`parameter-init.ts`):** Xavier/Glorot ($U[-\sqrt{6/(n_{in}+n_{out})}, \sqrt{6/(n_{in}+n_{out})}]$) and He/Kaiming ($N(0, \sqrt{2/n_{in}})$) strategies using seeded Mulberry32 PRNG.
  - **Loss Functions (`loss-functions.ts`):** Numerically clamped Binary Cross-Entropy ($L = -[y \ln(\hat{y}) + (1-y)\ln(1-\hat{y})]$ with $\epsilon = 10^{-15}$) and Mean Squared Error ($L = \frac{1}{2}(\hat{y} - y)^2$).
  - **Analytical Backpropagation (`backpropagation.ts`):** Matrix-free pure calculus implementation of the chain rule producing exact gradients $\partial L / \partial W^{[l]}$ and $\partial L / \partial b^{[l]}$. Verified via finite-difference numerical gradients ($< 10^{-4}$ relative error).
  - **Gradient Descent (`gradient-descent.ts`):** Parameter update rule $W \leftarrow W - \eta \cdot \nabla_W L$ with component-wise gradient clipping ($\pm 15.0$) and numerical sanity protection.
  - **Training Orchestration (`training-engine.ts`):** Pure `stepEpoch`, `trainNetwork`, and continuous 2D decision boundary spatial grid generation ($26 \times 26 = 676$ points).
  - **Proven Convergence:** Achieves $\ge 95\%$ accuracy on Linearly Separable and XOR benchmark distributions using standard MLP configurations.

### C. Visual Pipeline Execution Engine (`src/lib/engines/workflow/`)

- **Typed AST Compiler (`workflow-compiler.ts`):** Pure function extracting a `WorkflowConfig` AST from Blockly workspace blocks or mock structures without runtime code generation.
- **Semantic Validator (`workflow-validator.ts`):** Enforces dimensionality matching (2 input neurons for 2D data, 1 output neuron for binary classification), hidden layer neuron bounds (1–16), hyperparameter bounds, and surfaces student-friendly pedagogical guidance (e.g. warning that a Perceptron with no hidden layers cannot solve XOR).
- **Mathematical Executor (`workflow-executor.ts`):** Connects the compiled workflow configuration to the authentic dataset generator, parameter initialiser, epoch stepper with backpropagation, progress updates, test set evaluation, and continuous 2D decision boundary grid calculation.

---

## 6. Implementation Status Verification

| Subsystem                                        | Status                             | Milestone Phase |
| :----------------------------------------------- | :--------------------------------- | :-------------- |
| **Svelte 5 + Vite Shell**                        | Implemented & Verified             | Milestone 1     |
| **Tailwind CSS v4 Design Tokens**                | Implemented & Verified             | Milestone 1     |
| **7-Section Navigation**                         | Implemented & Verified             | Milestone 1     |
| **Dashboard Experience**                         | Implemented & Verified             | Milestone 1     |
| **Blockly Integration Boundary**                 | Implemented & Verified             | Milestone 1     |
| **Typed Storage Engine**                         | Implemented & Verified             | Milestone 1     |
| **Neural Network Simulation Engine**             | Implemented & Verified (100% Pass) | Milestone 2     |
| **Interactive SVG Neural Explorer**              | Implemented & Verified (100% Pass) | Milestone 2     |
| **Deterministic Synthetic Dataset Engine**       | Implemented & Verified (100% Pass) | Milestone 3A    |
| **Interactive 2D Dataset Explorer & Partitions** | Implemented & Verified (100% Pass) | Milestone 3A    |
| **Analytical Neural Network Training Engine**    | Implemented & Verified (100% Pass) | Milestone 3B    |
| **Interactive Training Lab & Decision Boundary** | Implemented & Verified (100% Pass) | Milestone 3B    |
| **Blockly Visual AI Builder Engine & Workflow**  | Implemented & Verified (100% Pass) | Milestone 4     |
| **Integrated Results Panel & Boundary Field**    | Implemented & Verified (100% Pass) | Milestone 4     |
| **Automated Challenges & Guided Quizzes**        | Architecture Prepared              | Milestone 5     |

---

## 7. Learner-First Visual Experience & Reusable Lesson Architecture

AI Playground is designed for learners aged 13–18 (and introductory university students) around the philosophy: **let learners see, explore, experiment with, and understand real ML models rather than reading static walls of text.**

### Semantic Colour System (`src/app.css`)

Every colour is paired with an icon and text label (never colour alone):

- **Blue (`--color-semantic-data`):** Input data, features, and datasets.
- **Purple (`--color-semantic-network`):** Neural network layers, neurons, weights, and activations.
- **Orange (`--color-semantic-training`):** Training loops, gradient descent, and hyperparameter adjustments.
- **Green (`--color-semantic-prediction`):** Predictions, completed lessons, and earned achievements.
- **Red (`--color-semantic-error`):** Validation errors and misclassified examples.

### Simplified Learner Navigation (`Sidebar.svelte` & `navigation.svelte.ts`)

- **Home (`dashboard`):** Welcoming hero with animated reduced-motion-safe signal diagram, non-blocking Quick Tour banner (`OnboardingModal.svelte`), Continue Learning card, 5 Learning Adventure cards, and real progress summary.
- **Learn (`learning`):** 6 structured, tabbed lessons (`1. Learn` → `2. Try It` → `3. Quick Check`) with optional expandable **Technical Deep Dive** (`<details>`) disclosures:
  1. `module-0-intro-ai` — Introduction to AI & Machine Learning (with interactive Pattern Mini-Challenge)
  2. `module-1-neurons` — How Artificial Neurons Think
  3. `module-2-data` — Data, Patterns & Splitting
  4. `module-3-training` — How a Network Learns (Loss & Gradient Descent)
  5. `module-4-layers` — Inside Multi-Layer Networks
  6. `module-5-pipelines` — Building & Testing Full AI Pipelines
- **Playground:** Direct access to the **Visual AI Builder** (with touch-friendly `VisualBuilderBlockGuide.svelte`), **Dataset & Training Lab**, and **Neural Network Explorer**—reusing the exact same underlying engines.
- **My Progress (`progress`):** Displays real completed lessons and 6 genuinely earned achievement badges (`ACHIEVEMENT_DEFINITIONS`, persisted via `SafeStorageService` schema v2 with automatic v1 → v2 migration).

### How to Add a New Lesson or Interactive Activity

1. Add a new `GuidedModuleId` to `src/lib/types/navigation.ts`.
2. Add the lesson definition (plain-language analogy, optional `technicalDeepDive`, `beforeYouRun` steps, and `quickCheck` items) to `GUIDED_MODULES` in `src/lib/data/guided-curriculum.ts`.
3. Create a Svelte 5 component under `src/lib/features/learning/modules/` wrapping `<GuidedModuleShell {module}>` and providing the `#snippet simulation()` interactive lab.
4. Register the new module ID in `src/lib/features/learning/LearningHubView.svelte`.
