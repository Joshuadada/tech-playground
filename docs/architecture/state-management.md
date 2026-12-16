# State Management Strategy (Svelte 5 Runes + SSR Safety)

Tech Playground separates state into five explicit tiers:

1. **Component-Local State (`$state`, `$derived`):**
   - Temporary UI state such as active tab selection, slider values, reflection text, and quiz radio selections lives strictly inside the owning component (e.g., `UnifiedLessonShell.svelte`, `ProgrammingLabWidget.svelte`, `CyberLabWidget.svelte`).
   - Whenever props change (e.g., switching lessons), writable `$derived` or `$effect` resets local lab state cleanly.

2. **Feature-Level State Classes (`*.svelte.ts`):**
   - Complex interactive labs encapsulate state in dedicated feature classes:
     - `src/lib/features/builder/visual-builder-state.svelte.ts`
     - `src/lib/features/neural-network/network-explorer-state.svelte.ts`
     - `src/lib/features/training-lab/training-lab-state.svelte.ts`
     - `src/lib/features/training-lab/dataset-explorer-state.svelte.ts`
   - These classes are instantiated per view and disposed on `onDestroy`, preventing state leaks across routes.

3. **Route-Synchronised Navigation State (`src/lib/stores/navigation.svelte.ts`):**
   - SvelteKit's URL (`page.url.pathname`) is the single source of truth for the active route.
   - `src/routes/+layout.svelte` connects SvelteKit's `goto()` via `navigationStore.setRouter(...)` and synchronizes UI state on pathname changes via `navigationStore.syncFromPathname(...)`.
   - Keeping `goto` injected avoids coupling unit tests in Vitest to SvelteKit virtual modules.

4. **SSR-Safe Persisted Learner State (`src/lib/stores/progress.svelte.ts`):**
   - During SSR (`typeof window === 'undefined'`), `progressStore` initializes cleanly with `INITIAL_USER_PROGRESS` without accessing `localStorage`.
   - On client mount (`+layout.svelte`), `progressStore.hydrate()` reads versioned JSON from `safeStorage` (`src/lib/utils/storage.ts`), automatically migrating schema v2 → v3 if needed.

5. **Server-Loaded / Route-Loaded Data (`+page.ts`):**
   - Dynamic lesson, domain, and project pages receive validated `data: PageData` from SvelteKit load functions, ensuring invalid URLs fail fast with HTTP 404 before rendering.
