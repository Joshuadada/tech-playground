# AI Playground - Interactive AI Education Platform

> An interactive, accessible web application designed to teach foundational artificial intelligence concepts to secondary school students (learners aged ~13–18) through structured visual simulations, visual block programming, and hands-on experiments.

[![Svelte 5](https://img.shields.io/badge/Svelte-5.59-FF3E00?logo=svelte&logoColor=white)](https://svelte.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Blockly](https://img.shields.io/badge/Blockly-v13-4285F4?logo=google&logoColor=white)](https://developers.google.com/blockly)
[![Vitest](https://img.shields.io/badge/Vitest-Unit_Tested-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev)
[![Playwright](https://img.shields.io/badge/Playwright-E2E_Verified-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev)

---

## 1. Project Overview & Product Objectives

**AI Playground** is an independent educational web application built specifically for secondary school students. Inspired by the approachability of MIT Scratch but purpose-built as a dedicated environment for artificial intelligence, the platform allows young learners to inspect, modify, and build AI models without requiring complex mathematical notation or raw Python boilerplate.

### Foundational Learning Themes

1. **Neural Networks**: Artificial neurons, inputs, weights, bias, and non-linear activation functions.
2. **Neural Network Layers**: Input layer, hidden feature representations, and output decision nodes.
3. **Data and Datasets**: Training sets, validation splits, noisy samples, feature balance, and normalization.
4. **Optimisation and Model Training**: Loss landscapes, gradient descent step sizes, underfitting, and overfitting.
5. **Scheduling**: Learning rate decay schedules and adaptive training dynamics.

### Product Scope & Educational Boundaries

- **Client-Side Sandbox**: Operates 100% locally in the student's browser with zero backend telemetry, user profiling, or personal data collection.
- **Independent Project**: This is an independent educational portfolio project. It is not affiliated with any proprietary institutional research platform.
- **Simulation Transparency**: All educational demonstrations explicitly distinguish between authentic client-side computation, simplified educational simulations, and illustrative explanations.

---

## 2. Technology Stack

- **UI Framework:** [Svelte 5](https://svelte.dev) (leveraging runes `$state`, `$derived`, and `$props` for fine-grained reactivity).
- **Language:** TypeScript with strict type checking (`strict: true`, `noImplicitAny: true`, `noUncheckedIndexedAccess: true`).
- **Build Tool:** [Vite 8](https://vite.dev) with `@tailwindcss/vite` and `@sveltejs/vite-plugin-svelte`.
- **Styling:** Tailwind CSS v4 with an accessible, friendly design palette (avoiding yellow as a primary brand colour and adhering to WCAG 2.2 AA contrast standards).
- **Visual Programming:** [Google Blockly](https://developers.google.com/blockly) (v13) wrapped within a resilient Svelte lifecycle boundary.
- **Testing:**
  - **Unit & Component Testing:** [Vitest](https://vitest.dev) + `@testing-library/svelte` + `@testing-library/jest-dom` + `jsdom`.
  - **End-to-End Testing:** [Playwright](https://playwright.dev) with automated browser testing.
- **Code Quality:** ESLint 10 (Flat config with `typescript-eslint` and `eslint-plugin-svelte`) and Prettier with Svelte & Tailwind plugins.
- **Persistence:** Typed, version-controlled browser `localStorage` with in-memory fallback.

---

## 3. Prerequisites

- **Node.js:** v18.0.0 or later (v20+ recommended; verified on Node v24).
- **npm:** v9.0.0 or later.
- Modern Evergreen Browser (Chrome, Edge, Firefox, Safari).

---

## 4. Installation & Setup

Clone the repository and install dependencies:

```bash
git clone <repository-url> ai-playground
cd ai-playground
npm install
```

---

## 5. Development & Testing Commands

| Command                | Purpose                                                                       |
| :--------------------- | :---------------------------------------------------------------------------- |
| `npm run dev`          | Launches the local Vite development server with Hot Module Replacement (HMR). |
| `npm run build`        | Builds the optimized production bundle in `dist/`.                            |
| `npm run preview`      | Previews the production build locally.                                        |
| `npm run check`        | Runs Svelte component diagnostics and TypeScript strict compiler checks.      |
| `npm run test`         | Executes the Vitest unit and component test suites once.                      |
| `npm run test:watch`   | Starts Vitest in interactive watch mode for TDD.                              |
| `npm run test:e2e`     | Runs Playwright end-to-end tests across all navigation sections in Chromium.  |
| `npm run lint`         | Lints TypeScript and Svelte files with ESLint.                                |
| `npm run format`       | Formats all files according to Prettier specifications.                       |
| `npm run format:check` | Verifies code formatting without writing changes.                             |

---

## 6. Project Structure

The codebase is organized using a feature-oriented, modular architecture:

```
ai-playground/
├── docs/
│   └── ARCHITECTURE.md              # Detailed architectural specifications
├── public/                          # Static assets and icons
├── src/
│   ├── app.css                      # Application design tokens and Tailwind imports
│   ├── App.svelte                   # Root application shell and view router
│   ├── main.ts                      # Client-side entrypoint mounting Svelte 5 App
│   └── lib/
│       ├── components/              # Shared generic UI and layout components
│       │   ├── feedback/            # EmptyState, LoadingState, ErrorState
│       │   ├── layout/              # AppShell, Header, Sidebar
│       │   ├── navigation/          # NavItem (accessible tab navigation)
│       │   └── ui/                  # Button, Card, Badge, PageHeader
│       ├── data/                    # Curriculum definitions and demo activity records
│       │   ├── sample-curriculum.ts # 5 foundational theme module definitions
│       │   └── sample-activities.ts # Delineated demo student timeline items
│       ├── engines/                 # Pure mathematical AI logic (isolated from UI)
│       │   ├── neural-network/      # Tensor, forward-pass, and activation types
│       │   ├── training/            # Gradient descent and schedule types
│       │   └── workflow/            # Visual AST to execution graph types
│       ├── features/                # Domain-specific feature modules
│       │   ├── builder/             # BlocklyWorkspace and BlocklyWorkspaceService
│       │   ├── challenges/          # Hands-on challenge empty state and overview
│       │   ├── dashboard/           # WelcomeBanner, ProgressOverview, Curriculum list
│       │   ├── learning/            # Learning Hub 5-theme curriculum browser
│       │   ├── neural-network/      # Interactive neural network explorer preview
│       │   ├── progress/            # LocalStorage verified progress dashboard
│       │   └── training-lab/        # Training lab & scheduler view preview
│       ├── stores/                  # Svelte 5 reactive stores (.svelte.ts)
│       │   ├── navigation.svelte.ts # Active section routing and mobile drawer state
│       │   └── progress.svelte.ts   # Persistent student state backed by safeStorage
│       ├── types/                   # Central TypeScript type declarations
│       │   ├── blockly.ts           # Blockly configuration and workspace interfaces
│       │   ├── learning.ts          # Modules, themes, and activity interfaces
│       │   ├── navigation.ts        # Section IDs and navigation descriptors
│       │   └── progress.ts          # Schema version 1 persisted learner data
│       └── utils/                   # Shared utility functions
│           ├── cn.ts                # Class name concatenation (clsx + tailwind-merge)
│           └── storage.ts           # Resilient, versioned, typed storage service
├── tests/
│   ├── e2e/                         # Playwright E2E tests
│   │   └── navigation.spec.ts       # Navigation and shell verification
│   ├── setup.ts                     # Vitest jsdom setup and DOM matcher extensions
│   └── unit/                        # Component unit tests
│       └── components/              # Tests for Button, Card, etc.
├── eslint.config.js                 # ESLint 10 flat configuration
├── package.json                     # Project manifest and scripts
├── playwright.config.ts             # Playwright test configuration
├── tsconfig.app.json                # TypeScript strict application configuration
├── tsconfig.json                    # TypeScript project references
├── vite.config.ts                   # Vite build configuration and path aliases
└── vitest.config.ts                 # Vitest test runner configuration
```

---

## 7. Current Implementation Status (Milestone 1)

### Completed Foundation:

- [x] Svelte 5 + TypeScript + Vite project initialization with strict type checking.
- [x] Tailwind CSS v4 styling with accessible colour tokens and responsive layout.
- [x] Application shell with desktop sidebar, mobile responsive drawer, and header.
- [x] Functional routing between all 7 core sections:
  1. **Dashboard:** Welcome banner, curriculum progress metrics, recommended lesson card, quick builder card, 5 core modules, and clearly distinguished activity feed.
  2. **Learning Hub:** Structured curriculum overview across all 5 themes.
  3. **Visual AI Builder:** Live Blockly canvas integrated safely with lifecycle hooks, zoom/clear controls, and ResizeObserver support.
  4. **Neural Network Explorer:** Feature placeholder with architectural scope notes and empty states.
  5. **Data & Training Lab:** Feature placeholder for loss curves, datasets, and schedulers.
  6. **Challenges:** Feature placeholder for problem-solving puzzle missions.
  7. **My Progress:** Local storage verified achievement and completion tracker.
- [x] Resilient, typed, and version-controlled `localStorage` wrapper with fallback and schema migration hooks.
- [x] Automated test suite: 18 unit/component tests in Vitest and 2 E2E tests in Playwright (100% passing).
- [x] Zero TypeScript errors, zero Svelte diagnostic warnings, zero ESLint issues, and clean Prettier formatting.
- [x] Production build verified (`dist/` generated in under 3 seconds).

---

## 8. Planned Development Milestones

- **Milestone 2: Visual Simulation & Execution Engines**
  - Implement the SVG Neural Network visualizer with interactive neuron weights, bias sliders, and activation function curves (ReLU, Sigmoid, Linear).
  - Define custom Blockly AI blocks (`ai_neuron`, `ai_dense_layer`, `ai_activation`, `ai_loss_mse`).
  - Implement client-side forward pass computation in `src/lib/engines/neural-network/`.
- **Milestone 3: Data & Training Lab**
  - Interactive 2D dataset generator (concentric circles, moons, linear classification).
  - Real-time client-side gradient descent training loop with loss landscape visualization.
  - Interactive learning rate scheduler comparisons (constant vs step decay vs cosine annealing).
- **Milestone 4: Challenges & Guided Pedagogical Lessons**
  - Interactive puzzle challenges with automated local test validation.
  - Guided step-by-step interactive tutorials with hints and achievement badges.
- **Milestone 5: Accessibility & Offline Polish**
  - Full keyboard shortcuts, screen reader transcriptions for visual graphs, and PWA offline caching.
