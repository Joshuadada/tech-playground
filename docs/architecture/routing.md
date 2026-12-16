# Routing Architecture

Tech Playground uses **SvelteKit file-based routing** under `src/routes/`, backed by a strongly typed slug and parameter resolver in `src/lib/platform/routing.ts`.

## Route Map

| URL Pattern | Route File | Purpose | SSR / Client Strategy |
| --- | --- | --- | --- |
| `/` | `src/routes/+page.svelte` | Home launchpad | SSR + Client Hydration |
| `/explore` | `src/routes/explore/+page.svelte` | Technology domains & roadmap | SSR + Client Hydration |
| `/learn` | `src/routes/learn/+page.svelte` | Guided pathways index | SSR + Client Hydration |
| `/learn/[domain]` | `src/routes/learn/[domain]/+page.{ts,svelte}` | Domain curriculum overview | Validated in `+page.ts` (`404` on unknown domain) |
| `/learn/[domain]/[course]/[lesson]` | `src/routes/learn/[domain]/[course]/[lesson]/+page.{ts,svelte}` | Interactive guided lesson | Validated in `+page.ts` (`404` on unknown domain/course/lesson) |
| `/playground` | `src/routes/playground/+page.svelte` | All interactive labs hub | SSR + Client Hydration |
| `/playground/programming` | `src/routes/playground/programming/+page.svelte` | Programming Playground | SSR + Interactive Client |
| `/playground/ai/visual-ai-builder` | `src/routes/playground/ai/visual-ai-builder/+page.svelte` | Blockly Visual AI Builder | **Client-only lazy import** (`onMount`) |
| `/playground/ai/neural-network-explorer` | `src/routes/playground/ai/neural-network-explorer/+page.svelte` | Neural Network Explorer | SSR + Interactive SVG |
| `/playground/ai/training-lab` | `src/routes/playground/ai/training-lab/+page.svelte` | Data & Training Lab | SSR + Interactive Canvas |
| `/playground/data` | `src/routes/playground/data/+page.svelte` | Data & SQL Playground | SSR + Interactive Client |
| `/playground/cybersecurity` | `src/routes/playground/cybersecurity/+page.svelte` | Cybersecurity & Safety Lab | SSR + Interactive Client |
| `/projects` | `src/routes/projects/+page.svelte` | Guided Practical Projects hub | SSR + Client Hydration |
| `/projects/[projectSlug]` | `src/routes/projects/[projectSlug]/+page.{ts,svelte}` | Project brief & workspace launcher | Validated in `+page.ts` (`404` on unknown slug) |
| `/dashboard/progress` | `src/routes/dashboard/progress/+page.svelte` | My Progress & Milestones | SSR + Client Storage Hydration |
| `/api/health` | `src/routes/api/health/+server.ts` | Server health & capability JSON | Server-only (`$lib/server/health.ts`) |

## Parameter Validation & Error Handling
- All dynamic routes (`[domain]`, `[course]`, `[lesson]`, `[projectSlug]`) validate parameters in `+page.ts` using `error(404, ...)` from `@sveltejs/kit`.
- Unknown routes render `src/routes/+error.svelte`, displaying Pip, the HTTP status code, an explanatory message, and recovery buttons back to Home (`/`) and Explore (`/explore`).
