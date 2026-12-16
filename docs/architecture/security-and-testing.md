# Security, Performance & Testing Architecture

## 1. Security & Sandboxing
- **Zero `eval()` Execution:** Neither the Visual AI Builder (`workflow-compiler.ts`), the Programming Playground (`interpreter.ts`), nor the SQL Runner (`sql-engine.ts`) uses `eval()` or `new Function()`. All learner inputs execute against strictly typed ASTs or constrained parsers with hard execution limits (e.g., 250-step cap against infinite loops).
- **Defensive-Only Cybersecurity:** All cybersecurity tools operate on sample strings and mock messages locally in the browser; no network scanning, credential harvesting, or offensive utilities exist.
- **Server/Client Isolation:** Server-only logic resides in `src/lib/server/` and SvelteKit `+server.ts` endpoints. No secrets or server credentials are referenced in client bundles.
- **Future Auth Readiness:** `/dashboard/progress` and `/api/health` establish clear route namespaces for future authenticated learner/teacher accounts without pretending routes are protected today.

## 2. Performance & Lazy Loading
- **Route-Level Code Splitting:** SvelteKit automatically splits each route under `src/routes/`.
- **Blockly Lazy Loading:** `/playground/ai/visual-ai-builder/+page.svelte` dynamically imports `VisualBuilderView.svelte` inside `onMount`, keeping Blockly's ~756 kB bundle completely off the homepage, Explore, Programming, Data, and Cybersecurity routes.

## 3. Testing Strategy
- **Type & Svelte Diagnostics:** `npm run check` (`svelte-kit sync && svelte-check --tsconfig ./tsconfig.json`).
- **Static Analysis:** `npm run lint` (ESLint 10 + `eslint-plugin-svelte` + `typescript-eslint`).
- **Unit & Engine Tests:** `npx vitest run src/` tests all pure TypeScript engines (Neural Network, Backprop, Datasets, Workflow, Programming Interpreter, SQL Engine, Cybersecurity Tools, Platform Routing, Storage, Navigation).
- **End-to-End Browser Tests:** `npm run test:e2e` (Playwright Chromium) verifies real SvelteKit URLs, 404 error handling, `/api/health`, Programming Lab, Data & SQL Lab, Cybersecurity Lab, Visual AI Builder, Neural Network Explorer, Dataset Explorer, and Training Lab with zero console errors.
