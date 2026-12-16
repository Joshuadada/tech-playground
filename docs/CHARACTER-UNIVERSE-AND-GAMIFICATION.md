# Tech Playground — Character Universe & Gamification Architecture

## 1. Modern Anime Character Universe (`src/lib/features/characters/`)

### Visual Direction
Polished modern anime cel-shaded character portraits with expressive faces, inclusive representation, clean studio lighting, and domain-aligned accents—avoiding preschool aesthetics, stereotypes, or text baked into images.

### Character Specifications & Asset Inventory

| Character | Full Name | World & Domain | Archetype | Accent | Asset File | Status |
| --- | --- | --- | --- | --- | --- | --- |
| **Pip** | Pip (Robot Companion) | Ecosystem-Wide Guide | Friendly, expressive companion (10 moods) | Cobalt / Cyan | `src/lib/components/illustrations/MascotPip.svelte` | Active |
| **BYTE** | Kofi "Byte" Mensah | Programming Workshop (`programming`) | Analytical Problem-Solver | Electric Blue / Cyan (`#0ea5e9`) | `public/images/characters/character-byte-portrait.jpg` | Active |
| **AIDA** | Zainab "Aida" Bello | AI Experimentation Lab (`ai-ml`) | Curious Inventor | Violet / Indigo (`#7c3aed`) | `public/images/characters/character-aida-portrait.jpg` | Active |
| **PIXEL** | Amara "Pixel" Okafor | Data Discovery Observatory (`data-science`) | Visual Pattern Detective | Teal / Emerald (`#0d9488`) | `public/images/characters/character-pixel-portrait.jpg` | Active |
| **SHIELD** | Tobi "Shield" Adeyemi | Cyber Defence Command (`cybersecurity`) | Strategic Defender | Deep Navy / Amber (`#f59e0b`) | `public/images/characters/character-shield-portrait.jpg` | Active |
| **NOVA** | Lina "Nova" Diallo | Web Creation Studio (`web-dev`) | Creative Designer | Coral (`#f97316`) | Planned | Coming Later |
| **SPARK** | Chinedu "Spark" Eze | Robotics & Hardware Bay (`robotics-iot`) | Hands-On Maker | Orange (`#ea580c`) | Planned | Coming Later |

## 2. Gamification Engine (`src/lib/features/gamification/gamification-engine.ts`)

### Configurable XP Rules (Idempotent Event Ledger)
Every learning event generates a deterministic key (`${type}:${targetId}`). Replaying a lesson, refreshing a page, or clicking a button twice awards **0 duplicate XP**.
- `lesson_completed`: **+100 XP**
- `project_completed`: **+150 XP**
- `boss_challenge_completed`: **+200 XP**
- `daily_discovery_completed`: **+50 XP**
- `achievement_earned`: **+50 XP**
- `domain_explored`: **+25 XP**

### Levels
1. **Level 1 (0 XP):** Tech Explorer
2. **Level 2 (200 XP):** Code Apprentice
3. **Level 3 (500 XP):** Pattern Seeker
4. **Level 4 (900 XP):** System Builder
5. **Level 5 (1400 XP):** Innovation Architect
6. **Level 6 (2000 XP):** Tech Master

### Healthy Engagement Safeguards
- **Zero punitive streaks:** Missing a day on Daily Discovery never resets or penalises progress.
- **Zero loot boxes or pay-to-win:** Cosmetic avatar outfits and accessories unlock solely through genuine learning milestones.
- **Privacy by default:** Learner display name, avatar, XP, and passport stay strictly on the learner's device (`localStorage`, schema v4 with automatic v3→v4 migration).

## 3. Implementation Status Summary
- **Fully Implemented:** 4 generated modern anime domain guide portraits (`BYTE`, `AIDA`, `PIXEL`, `SHIELD`), 10-mood Pip robot companion, idempotent XP/level engine + unit tests, interactive Learner Avatar Studio with unlockable outfits/gear, Tech Playground Passport (`/dashboard/passport`), Technology World Stamps, Interactive Skill Trees, Optional Daily Discovery puzzles, Stage Boss Challenges, and Creator's Laboratory real project portfolio.
- **Designed / Deferred:** Full-body pose sheets, backend-synced multi-user accounts, Weekly Adventures with server-side leaderless cohorts, and planned future worlds (`NOVA` Web Studio, `SPARK` Robotics Bay).
