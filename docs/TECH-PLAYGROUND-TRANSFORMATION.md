# Tech Playground — Master Product Transformation Documentation

## 1. Product Vision Document

### 1.1 Identity & Brand Positioning Assessment
- **Working & Implemented Name:** **Tech Playground** — *"Interactive Technology Learning Ecosystem"*
- **Assessment of "Tech Playground":**
  - **Strengths:** Immediately communicates hands-on experimentation and broad technology scope; provides a natural, coherent evolution from the original AI Playground; remains accessible to learners aged 13–18 without feeling childish to university students or career-transitioning adults.
  - **Trade-offs:** Moderately generic in global search/trademark contexts compared to a coined brand name.
  - **Recommended Long-Term Alternatives (for future brand scaling):**
    1. **KodaLab** — Blends "code" and "laboratory" with crisp phonetic warmth across African and global markets; domain-agnostic across programming, AI, data, and robotics.
    2. **ZuriTech Lab** — Derived from Swahili *zuri* (good/beautiful), signalling African roots with international clarity.
- **Audience:** Secondary school students (13–18), university students, self-taught beginners, and career switchers. Initial geographical focus on Nigeria and Africa (reflected in relatable examples such as Lagos/Nairobi/Kigali datasets, ₦ allowance/savings simulations, and local digital safety scenarios) with global applicability.
- **Core Philosophy:** *Technology should be learned by seeing it, experimenting with it, building with it, and understanding how it works.* Every lesson pairs visual explanations with a live, browser-based interactive simulation—never passive video/text walls.

### 1.2 Visual Design Language
- **Semantic Colour System (always paired with icons and text labels for WCAG accessibility):**
  - Platform Brand: Deep Cobalt (`#2563eb`) + Slate canvas (`#f8fafc`)
  - Programming & Software Development: Teal (`#0d9488`)
  - Artificial Intelligence & Machine Learning: Royal Purple (`#7c3aed`) + Blue (`#2563eb`)
  - Data & Data Science: Sky Blue (`#0284c7`)
  - Cybersecurity & Digital Safety: Amber (`#d97706`)
- **Mascot:** **Pip** (`MascotPip.svelte`), an original SVG robot companion with 6 moods (`welcoming`, `thinking`, `explaining`, `celebrating`, `curious`, `encouraging`) guiding learners across every domain.

---

## 2. Product Architecture Document

### 2.1 Information Architecture & Navigation
The application shell (`src/lib/components/layout/AppShell.svelte`, `Sidebar.svelte`, `Header.svelte`) provides a unified 6-section navigation:
1. **Home (`dashboard`):** Multi-domain orientation hero, active domain cards, featured interactive labs, learning rhythm overview, and real local progress summary.
2. **Explore (`explore`):** Browse all active technology domains with difficulty filtering (`All`, `Beginner`, `Intermediate`), prerequisites, learning outcomes, and clearly labelled **Future Roadmap Domains** (`Coming Later`).
3. **Learn (`learning`):** Cross-domain guided curriculum switcher serving **Programming Foundations**, **AI & Machine Learning**, **Data Foundations**, and **Cybersecurity & Digital Safety**.
4. **Playground (`playground`):** Unified Interactive Laboratory Hub plus direct sidebar shortcuts to all 6 live labs:
   - Programming Playground (`programming-lab`)
   - Visual AI Builder (`builder`)
   - Neural Network Explorer (`neural-network`)
   - Data & Training Lab (`training-lab`)
   - Data & SQL Playground (`data-lab`)
   - Cybersecurity & Safety Lab (`cyber-lab`)
5. **Projects (`projects`):** Practical project-based learning hub with 6 guided projects across all 4 active domains, each detailing *What you build*, *Why it matters*, *Concepts involved*, *Steps*, *Expected outcome*, and *Experiment beyond* prompts.
6. **My Progress (`progress`):** Cross-domain completion ring, per-domain progress bars, project completion count, and 13 earned learning milestones saved privately in local browser storage.

### 2.2 Unified Pedagogical Framework
Both `UnifiedLessonShell.svelte` (used for Programming, Data, and Cybersecurity) and `GuidedModuleShell.svelte` (preserved for AI & ML) follow a consistent 3-tab progression mapped to the 7-stage learning journey:
1. **Discover & Understand:** Pip's real-world story scene, topic-specific SVG infographic, learning objectives, everyday analogy, why it matters, progressive-disclosure `<details>` Technical Deep Dive, and key terms.
2. **Explore & Experiment:** Guided step-by-step experiment instructions paired directly with an embedded live computational tool.
3. **Evaluate & Reflect:** Interactive Quick Check (`ModuleQuickCheck.svelte`) with immediate explanatory feedback + optional private Reflection prompt.

---

## 3. Technical Architecture Document

### 3.1 Modular Separation
- **Application Shell:** `src/App.svelte`, `src/lib/components/layout/{AppShell,Sidebar,Header}.svelte`, `src/lib/components/onboarding/OnboardingModal.svelte`.
- **Domain & Content Registry (Extensibility):**
  - `src/lib/types/domain.ts`: Strongly typed interfaces (`LearningDomainDefinition`, `DomainLessonDefinition`, `PlaygroundLabDefinition`, `GuidedProjectDefinition`).
  - `src/lib/domains/registry.ts`: Single source of truth for active/planned domains, playground labs, and guided projects. Adding a future domain (e.g. Web Dev, Robotics) requires registering its metadata and lesson definitions without rewriting existing domains.
  - `src/lib/domains/curriculum.ts`: Structured lesson definitions for Programming (6), Data Science (3), and Cybersecurity (3), integrated alongside the preserved AI curriculum (`src/lib/data/guided-curriculum.ts`, 6 modules) for 18 total interactive lessons.
- **Reusable Educational Components:** `src/lib/components/learning/UnifiedLessonShell.svelte`, `src/lib/features/learning/ModuleQuickCheck.svelte`, `src/lib/components/illustrations/MascotPip.svelte`, `MascotSpeechScene.svelte`, and domain-specific SVG infographics.
- **Computational Engines (Zero `eval()`, Client-Side, Deterministic):**
  - *New:* `src/lib/engines/programming/interpreter.ts` (AST step-by-step execution tracer, live memory snapshots, equivalent JavaScript generator, 250-step infinite-loop guard).
  - *New:* `src/lib/engines/data/sql-engine.ts` (safe browser SQL parser/executor supporting `SELECT`, `WHERE`, `ORDER BY`, `LIMIT`, plus summary statistics).
  - *New:* `src/lib/engines/cybersecurity/safety-tools.ts` (password entropy analyser, phishing scenarios, Caesar cipher).
  - *Preserved Intact:* `src/lib/engines/neural-network/*`, `src/lib/engines/training/*`, `src/lib/engines/workflow/*`, and `src/lib/features/builder/*` (Blockly visual ML builder).
- **State & Persistence:**
  - `src/lib/stores/navigation.svelte.ts`: Multi-domain Svelte 5 rune store preserving full backward compatibility for all original routes and methods.
  - `src/lib/stores/progress.svelte.ts`: Schema v3 local storage with automatic migration from v2 (`completedProjectIds` and 13 cross-domain `AchievementId` milestones).

---

## 4. Curriculum Roadmap

| Domain | Status | Lessons | Interactive Labs | Guided Projects |
| --- | --- | --- | --- | --- |
| **Programming Foundations** | Active | 6 (Algorithms, Variables & Types, Conditions, Loops, Functions, Problem Solving & JS) | Programming Playground | Smart Savings Simulator, Exam Grade Evaluator |
| **AI & Machine Learning** | Active (Preserved & Integrated) | 6 (Intro to AI, Data & Splitting, Single Neuron, Multi-Layer Networks, Training & Gradient Descent, Full Pipelines) | Visual AI Builder, Neural Network Explorer, Data & Training Lab | Solve Non-Linear XOR, Learning Rate Comparison |
| **Data & Data Science** | Active | 3 (Tables & Statistics, Data Visualisation, Intro to SQL Queries) | Data & SQL Playground | African Cities Tech & Climate Explorer |
| **Cybersecurity & Digital Safety** | Active | 3 (Passwords & Auth, Phishing & Scams, Encryption Basics) | Cybersecurity & Safety Lab | Personal Digital Safety Audit |
| **Web Development** | Planned (`Coming Later`) | — | — | — |
| **Networking & Cloud** | Planned (`Coming Later`) | — | — | — |
| **Robotics & IoT** | Planned (`Coming Later`) | — | — | — |

---

## 5. Research & Evidence Integrity

- **Educational Principles Applied in Design:** Cognitive load management (3-tab progressive disclosure), multimedia learning (original SVG infographics paired with short text), scaffolding & active learning (guided experiment prompts inside every lab), retrieval practice & immediate feedback (`ModuleQuickCheck` explanations), and project-based learning (`ProjectsView`).
- **Distinction Between Intention and Empirical Proof:**
  - *Implemented & Technically Verified:* All 18 lessons, 6 interactive labs, 6 guided projects, local persistence, accessibility semantics (skip link, ARIA tabs, `aria-sort` tables, keyboard navigation, reduced-motion CSS), and automated unit/E2E tests.
  - *Not Yet Empirically Evaluated:* No classroom trials, student usability studies, or learning-gain measurements have been conducted on the expanded Tech Playground platform yet. No student feedback or outcome claims are fabricated. The architecture is ready for future IRB-approved usability studies and pre/post learning assessments.

---

## 6. Outstanding Work & Next-Stage Roadmap

### Outstanding Work / Technical Debt
1. **Free-Form Code Editor Mode:** The Programming Playground currently uses parameterised AST presets with live JavaScript display; adding a safe sandboxed free-edit Python (via Pyodide) or JavaScript AST editor is the logical next step.
2. **Code Splitting:** Vite production bundle (`index.js` ~689 kB, `blockly.js` ~756 kB) can be further split via dynamic imports per domain/lab for lower-bandwidth mobile networks in Africa.
3. **Optional Cloud Sync:** Progress is currently local-only (`localStorage`) for privacy and zero-friction onboarding; optional teacher/student accounts can be layered onto `progressStore` later.

### Highest-Value Next Priorities
1. **Web Development Interactive Lab:** Live sandboxed HTML/CSS/Layout playground (Flexbox & Grid visualiser).
2. **Free-Form Blockly-to-JS Programming Lab:** Extend the existing Blockly infrastructure to let beginners snap programming blocks and watch real JavaScript execute line-by-line.
3. **Offline-First PWA Support:** Add a Service Worker so learners in low-connectivity environments can load lessons and labs reliably offline.
4. **Classroom Usability Study:** Conduct structured usability testing with secondary school learners (ages 13–18) in Nigeria to empirically evaluate comprehension, cognitive load, and accessibility.
