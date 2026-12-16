# Tech Playground — Software Architecture Overview

## 1. Framework & Core Stack
Tech Playground is built as a **SvelteKit 3 + Svelte 5 (runes) + TypeScript (strict mode) + Vite 8 + Tailwind CSS v4** application.

### Why SvelteKit?
- **File-Based Routing & Deep Linking:** Every domain, course, lesson, interactive lab, and project has a stable, shareable URL (`/learn/programming/programming-foundations/variables-and-types`, `/playground/ai/visual-ai-builder`, `/projects/solve-xor-puzzle`).
- **SSR + Client-Side Lab Hydration:** Public pages, curriculum overviews, and lesson shells render cleanly on the server, while heavy interactive laboratories (such as Blockly) are dynamically imported strictly on the client.
- **Route-Level Code Splitting:** Visiting `/` or `/explore` does not download Blockly's ~756 kB bundle.
- **Server Capability Readiness:** Server-only modules live under `src/lib/server/` and power endpoints like `/api/health`, preparing the codebase for future authentication, teacher/school accounts, and cloud progress sync without exposing server code to client bundles.

## 2. Architectural Principles & Dependency Direction

```text
src/routes/            (Presentation & Route Loading)
      │
      ▼
src/lib/features/      (Bounded Domain Features: programming, builder, neural-network, training-lab, data-science, cybersecurity, dashboard, explore, projects, progress)
      │
      ├──► src/lib/platform/   (Domain Registry, Curriculum Lookup, Routing Slugs)
      ├──► src/lib/components/ (Shared UI Primitives, Layout Shell, Educational Shells & Infographics)
      └──► src/lib/engines/    (Framework-Agnostic Computational Engines — Zero Svelte imports)
```

### Strict Dependency Rules
1. **Engines are framework-agnostic:** Neural network forward/backward propagation (`src/lib/engines/neural-network/`, `src/lib/engines/training/`), Blockly workflow compilation (`src/lib/engines/workflow/`), the programming AST stepper (`src/lib/engines/programming/`), the SQL engine (`src/lib/engines/data/`), and cybersecurity tools (`src/lib/engines/cybersecurity/`) contain zero Svelte imports and are unit-tested independently.
2. **No cross-domain feature coupling:** Programming does not import from AI; Data Science does not import from Cybersecurity.
3. **Shared modules never import individual features:** Shared UI primitives (`src/lib/components/ui/`) and storage utilities (`src/lib/utils/storage.ts`) have zero dependencies on domain features.
4. **Server isolation:** Code inside `src/lib/server/` (e.g., `src/lib/server/health.ts`) may only be imported by `+server.ts`, `+page.server.ts`, or `+layout.server.ts`.

## 3. How to Extend Tech Playground

### Adding a New Learning Domain (e.g., Robotics)
1. Register the domain metadata in `src/lib/domains/registry.ts` (`LEARNING_DOMAINS`).
2. Add its route slug mapping in `src/lib/platform/routing.ts` (`DOMAIN_ROUTE_MAP` & `LESSON_SLUG_MAP`).
3. Author typed lesson definitions in `src/lib/domains/curriculum.ts` (implementing `DomainLessonDefinition`).
4. Create a pure computational engine in `src/lib/engines/robotics/` with Vitest unit tests.
5. Create the domain UI & interactive lab widget in `src/lib/features/robotics/`.
6. Expose the lab route under `src/routes/playground/robotics/+page.svelte` (using dynamic `import()` inside `onMount` if the lab uses browser-only or heavy libraries).
