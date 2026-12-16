# Folder Structure & Module Boundaries

```text
src/
├── app.html                          # SvelteKit HTML shell
├── app.css                           # Tailwind v4 + semantic design tokens + skip-link
├── routes/                           # SvelteKit file-based routes (+layout, +error, pages, /api/health)
└── lib/
    ├── platform/                     # Cross-domain routing slugs & platform contracts
    │   ├── routing.ts
    │   └── routing.test.ts
    ├── domains/                      # Typed domain registry & structured curriculum definitions
    │   ├── registry.ts
    │   └── curriculum.ts
    ├── data/                         # Preserved AI guided curriculum & sample activity metadata
    ├── engines/                      # Pure TypeScript computational engines (zero Svelte imports)
    │   ├── programming/              # AST step-by-step execution tracer & JS generator
    │   ├── neural-network/           # Forward pass, activations, presets
    │   ├── training/                 # Backpropagation, gradient descent, loss, synthetic datasets
    │   ├── workflow/                 # Blockly AST compiler, validator, executor
    │   ├── data/                     # Browser SQL parser/executor & summary statistics
    │   └── cybersecurity/            # Password entropy, phishing scenarios, Caesar cipher
    ├── features/                     # Bounded domain & capability UI modules
    │   ├── dashboard/                # Home launchpad
    │   ├── explore/                  # Domain discovery & roadmap
    │   ├── learning/                 # Multi-domain learning hub + AI Modules 0–5
    │   ├── playground/               # Unified Playgrounds hub
    │   ├── programming/              # Programming Playground widget & view
    │   ├── builder/                  # Blockly Visual AI Builder (lazy-loaded on route)
    │   ├── neural-network/           # Neural Network Explorer
    │   ├── training-lab/             # Dataset & Training Lab
    │   ├── data-science/             # Data & SQL Playground widget & view
    │   ├── cybersecurity/            # Cybersecurity Lab widget & view
    │   ├── projects/                 # Guided practical projects hub
    │   └── progress/                 # Multi-domain progress & milestones
    ├── components/                   # Shared UI primitives, layout shell, illustrations & lesson shells
    ├── stores/                       # Navigation bridge & SSR-safe progress persistence store
    ├── types/                        # Shared TypeScript interfaces (domain, navigation, progress)
    ├── utils/                        # Pure utilities (cn, safeStorage)
    └── server/                       # Server-only modules (never imported in client code)
        └── health.ts
```

### Boundary Notes
- No empty placeholder directories are created for unbuilt future domains (`web-development`, `robotics`, etc.). Future domains are tracked in `PLANNED_DOMAINS` inside `src/lib/domains/registry.ts` until real engines and lessons exist.
- Heavy browser-only dependencies (`blockly`) are isolated inside `src/lib/features/builder/` and dynamically imported on `/playground/ai/visual-ai-builder`.
