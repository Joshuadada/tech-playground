# Tech Playground — Voice, Character Animation & Scene-Based Learning Architecture

## 1. Visual-First Learning Philosophy
All Programming, Data Science, and Cybersecurity lessons follow **"ONE SCREEN. ONE PRIMARY IDEA. ONE PRIMARY ACTION."** via a 5-scene progression (`src/lib/features/scenes/scene-engine.ts`):
1. **Scene 1 — Curiosity Hook:** Character-led spoken introduction (`BYTE`, `PIXEL`, or `SHIELD`), live captions, and 3 concise mission objectives.
2. **Scene 2 — Visual Discovery:** Topic-specific SVG infographic, short everyday analogy, and progressive-disclosure `<details>` Technical Deep Dive + vocabulary.
3. **Scene 3 — Experiment Live:** Embedded interactive laboratory (`ProgrammingLabWidget`, `DataLabWidget`, or `CyberLabWidget`) with guided steps.
4. **Scene 4 — Quick Check:** Mastery check with immediate encouraging feedback; awards idempotent Gamification XP (`+100 XP`) strictly on mastery (never for clicking Next or playing audio).
5. **Scene 5 — Summary & Reflection:** Character celebration state, optional private reflection note, and Next Mission / Playground action.

AI & Machine Learning lessons (`GuidedModuleShell.svelte`) integrate **AIDA**'s Voice Guide & Animated Character Stage directly atop the preserved 3-tab neural network, dataset, training, and Blockly pipeline labs.

## 2. Shared Character Voice Narration System (`src/lib/features/voice/`)
- **Service:** `narration.svelte.ts` wraps the Web Speech API (`window.speechSynthesis`) with SSR guards, per-character pitch/rate voice profiles (`BYTE`, `AIDA`, `PIXEL`, `SHIELD`, `Pip`), persisted preferences (`muted`, `rate`, `showCaptions`), and **zero unexpected autoplay**.
- **Controls:** `NarrationControls.svelte` provides Play/Pause/Resume, Stop, Replay, Speed (`0.85×`, `1.0×`, `1.2×`), Mute, Live Captions, and expandable Full Scene Transcript.
- **Fallback & Production Note:** When browser speech synthesis is unavailable (or voices vary across devices), captions and transcripts remain 100% accessible. Pre-recorded studio voice assets can be plugged into `narrationService.speak()` later without changing any lesson component.

## 3. Character Animation System (`src/lib/features/characters/AnimatedCharacterStage.svelte`)
- Supports all **10 contextual animation states**: `idle`, `speaking`, `listening`, `thinking`, `explaining`, `pointing`, `encouraging`, `surprised`, `celebrating`, and `cautioning`.
- Displays a live animated voice-wave equalizer indicator whenever narration is actively playing (honestly reflecting playback state rather than simulating fake lip-sync).
- All CSS animations respect `@media (prefers-reduced-motion: reduce)`.
