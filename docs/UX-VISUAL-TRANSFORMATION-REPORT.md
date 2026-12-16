# Tech Playground — Visual UX & Learning Experience Report

## 1. Visual Design System & Identity
- **Colour Palette (`src/app.css`):** Deep Navy (`#0f172a`) for structural depth and adventure hero scenes, Electric Blue (`#2563eb`) and Exploration Cyan (`#06b6d4`) for interactive controls, Creative Violet (`#7c3aed`) for AI & Machine Learning, Teal/Emerald (`#0d9488`) for Data Science, and Deep Navy + Electric Amber (`#f59e0b`) for Cybersecurity. All colour signals are paired with icons and explicit text labels.
- **Typography:** Clean modern sans-serif stack (`Plus Jakarta Sans` / `Inter` / geometric system stack) with clear heading hierarchy, readable body copy, and monospace code blocks.
- **Motion & Accessibility:** Subtle, purposeful animations (`animate-signal-flow`, `animate-node-appear`, `animate-gentle-float`) wrapped in `@media (prefers-reduced-motion: reduce)` safeguards. Skip-to-main-content link, keyboard-navigable tabs, ARIA landmarks, and descriptive `aria-label`s on all SVG illustrations.

## 2. Original Visual Asset Inventory

| Asset / Component | File Path | Educational Role |
| --- | --- | --- |
| **Pip the Guide Mascot (6 Moods)** | `src/lib/components/illustrations/MascotPip.svelte` | Welcomes learners, explains analogies, celebrates completions, and guides error recovery |
| **Track Hero Illustrations (4 Distinct Worlds)** | `src/lib/components/illustrations/tracks/TrackHeroIllustration.svelte` | Unique original SVG artwork for Programming, AI & ML, Data Science, and Cybersecurity |
| **Programming Concept Infographics** | `src/lib/components/illustrations/infographics/ProgrammingInfographic.svelte` | Visual diagrams for Algorithms, Variable Memory Boxes, If/Else Diamonds, Loop Cycles, and Functions |
| **Data Science & SQL Infographics** | `src/lib/components/illustrations/infographics/DataScienceInfographic.svelte` | Visual diagrams for Tables/Rows/Columns, Zero-Baseline Bar Charts, and SQL Query Pipelines |
| **Cybersecurity Infographics** | `src/lib/components/illustrations/infographics/CybersecurityInfographic.svelte` | Visual diagrams for Passphrase Entropy, 3-Step Phishing Defence, and Symmetric Encryption |
| **AI & ML Infographics & Sequences (Preserved)** | `src/lib/components/illustrations/infographics/*` & `sequences/*` | 10 original diagrams covering AI vs. Rules, Datasets, Train/Val/Test, Neurons, Forward & Backprop |
| **Interactive Robot Grid Mini-Activity** | `src/lib/components/discovery/RobotGridMiniActivity.svelte` | Live 4×3 robot instruction puzzle on Homepage & Programming Track Intro |
| **Track-Specific First Activities** | `src/lib/components/discovery/TrackFirstActivity.svelte` | Interactive first discovery challenge for every active track (Robot Grid, Pattern Ring, Solar Chart, Phishing Trap) |
| **Data-Driven Track Intro Template** | `src/lib/components/tracks/TrackIntroTemplate.svelte` + `src/lib/domains/track-intros.ts` | Reusable 9-section Track Introduction experience (`/learn/[domain]`) |

## 3. Evidence-Informed Learning Design
- **Discovery Before Lecture:** Both the Homepage (`/`) and every Track Introduction page (`/learn/[domain]`) include a live, hands-on interactive discovery challenge before lengthy explanation.
- **Cognitive Load & Progressive Disclosure:** Lessons split cleanly into 3 tabs (Discover & Understand → Explore & Experiment → Quick Check & Reflect), with optional Technical Deep Dives hidden behind native `<details>` disclosures.
- **Mastery-Oriented Motivation (No Dark Patterns):** Discovery XP and Explorer Ranks (`New Explorer` → `Curious Investigator` → `Hands-On Builder` → `Tech Innovator`) are computed strictly from genuine completed missions, projects, and milestones—zero fabricated progress or manipulative streaks.
- **Encouraging Feedback:** Wrong choices in Quick Checks, Robot Grid runs, and First Activities always provide specific, supportive next-step guidance.
